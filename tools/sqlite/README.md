# SQLite Playground

浏览器端 SQLite：在线写 SQL 并执行、建表/插入/查询、CSV 导入、查询结果导出 CSV / JSON。所有处理都在浏览器本地完成，不上传文件，不依赖 CDN。

支持两种启动方式：

- **普通模式（内存库）**：刷新页面数据清空；对服务器无特殊响应头要求。
- **OPFS 持久模式**：刷新页面数据仍在；必须由带 COOP / COEP 响应头的专用服务器启动。

## 打开方式

### 1) 普通模式（内存库，v1 行为）

项目使用 ES Modules 和本地 wasm，需要通过静态服务器打开（直接 `file://` 会被浏览器 CORS 限制）：

```bash
# 在项目根目录 D:\wasm-toolbox 下运行（离线推荐，Python 自带，无需拉包）
python -m http.server 8080
```

然后访问 `http://localhost:8080/tools/sqlite/index.html`。页面会明确显示「内存库」与「当前服务器未启用 COOP/COEP，OPFS 不可用，数据仅存内存」。

### 2) OPFS 持久模式

```bash
cd /d D:\wasm-toolbox
node tools/sqlite/serve-opfs.mjs
```

然后访问 `http://localhost:8082/`（服务器根目录即 SQLite 工具目录）。`serve-opfs.mjs` 使用 Node 内置 http，返回：

- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`
- `Cross-Origin-Resource-Policy: same-origin`
- 正确 MIME（`.wasm` → `application/wasm`；`.js` / `.mjs` → `text/javascript`）

只有这些响应头齐备，浏览器才暴露 `SharedArrayBuffer`，页面才会在 Worker 线程启用 OPFS VFS。否则明确降级并提示，绝不假装做了持久化。

> 实现要点：sqlite-wasm 的经典 `opfs` VFS 依赖 `Atomics.wait()`，**必须在 Worker 线程初始化**；主线程初始化会报 `Missing required OPFS APIs.`。本工具将引擎与 OPFS VFS 全部放进 `sqlite-worker.mjs`，主线程只用 Promise RPC 调用。数据库文件：`/wasm-toolbox.sqlite3`（浏览器当前 Origin 的 OPFS 区域）。

## 功能与用法

1. **SQL 编辑器**：页面打开即有一段示例 SQL（DROP / CREATE / INSERT / SELECT），点击「运行 SQL」直接执行。支持一次执行多条分号分隔的语句；结果预览显示第一个有返回值的查询。
2. **存储模式**：OPFS 模式下数据库保存在浏览器 OPFS（`/wasm-toolbox.sqlite3`，VFS `opfs`），刷新页面数据仍在；普通模式为 `new sqlite3.oo1.DB(':memory:')`，刷新即清空。点击「重置数据库」在当前模式下清空示例表 / 重建内存库。
3. **导入 CSV**：点击或拖放 `.csv` 文件到虚线区域 → 设置表名、分隔符、是否首行表头、空单元格是否转 NULL → 点击「导入 CSV」。导入采用 JS 解析 + 参数化 `INSERT`（Worker 内 `prepare/stepReset/bind/finalize`），不依赖 SQL `.import` 虚拟文件系统。导入后编辑器自动填入 `SELECT * FROM <表名> LIMIT 100;`，可直接查询。
4. **导出**：查询结果可下载为 CSV（带 BOM，Excel 兼容）或 JSON（数组 of 对象）。预览最多 1000 行，下载导出完整结果。

## CSV 导入约定

- 编码：UTF-8（含 BOM 会自动跳过）。
- 分隔符：默认逗号，可选 `;` / Tab / `|`。
- 引号：遵循 RFC 4180，字段用双引号包裹；字段内双引号写成 `""`；引号内允许逗号与换行。
- 表头：勾选「首行作为列名」时，第一行作为列名；空列名自动填 `col1`、`col2`…；重复列名自动加 `_2`、`_3` 后缀。未勾选时列名统一为 `col1`、`col2`…
- 空值：勾选「空单元格导入为 NULL」时，空字段写入 SQL `NULL`，否则写入空字符串。
- 类型推断：按整列内容推断列类型（全整数 → `INTEGER`，含小数/科学计数法 → `REAL`，否则 `TEXT`）；带前导零的数字按 `TEXT` 保留，避免编码丢失。
- 同名表：导入会 `DROP TABLE IF EXISTS` 后重建，原表数据会被覆盖。
- 列名清洗：非 ASCII 可见字符、中日韩统一表意文字、下划线以外的字符会被替换为 `_`。

## 文件结构

| 文件 | 作用 |
| --- | --- |
| `index.html` / `app.js` | 页面与主线程 UI（能力检测、CSV 解析、导出、Worker RPC） |
| `sqlite-worker.mjs` | Worker 线程：加载 sqlite-wasm、初始化 OPFS VFS、执行 SQL / 批量插入 / 重置 |
| `serve-opfs.mjs` | OPFS 专用静态服务器（8082，COOP/COEP，正确 MIME） |
| `verify-opfs-browser.mjs` | 真实 Chrome 端到端持久化验证（建表 → 插入 → reload → SELECT） |
| `verify-node.mjs` / `verify-csv.mjs` / `verify-import.mjs` | v1 的 Node / CSV / 导入测试 |
| `verify-browser.ps1` | v1 静态资源 HTTP 200 / MIME 检查 |

## vendor 来源

引擎来自 npm 包 **@sqlite.org/sqlite-wasm@3.54.1-build1**（`npm install @sqlite.org/sqlite-wasm`），从 `node_modules/@sqlite.org/sqlite-wasm/dist/` 复制到本目录 `vendor/`：

| 本地文件 | 包内源文件 | 用途 |
| --- | --- | --- |
| `vendor/sqlite3.js` | `dist/index.mjs` | ESM 入口，默认导出 `sqlite3InitModule` |
| `vendor/sqlite-wasm.wasm` | `dist/sqlite3.wasm` | WASM 引擎二进制 |
| `vendor/sqlite3-worker1.js` | `dist/sqlite3-worker1.mjs` | Worker1 API 兼容文件（本页未使用，随包保留） |
| `vendor/sqlite3-opfs-async-proxy.js` | `dist/sqlite3-opfs-async-proxy.js` | OPFS VFS 代理（由 `vendor/sqlite3.js` 在 Worker 中自动 new Worker 加载） |

> 该版本 npm 包不含 `sqlite3-worker1-promiser` 文件（Worker1 / Promiser API 在上游已标记为 deprecated）。本页使用 OO1 API，经典 `opfs` VFS 由 Worker 内 `vendor/sqlite3.js` 自动安装。

页面通过 Worker 内的 `import sqlite3InitModule from './vendor/sqlite3.js'` 加载，并以 `locateFile: () => './vendor/sqlite-wasm.wasm'` 指向本地 wasm。全站无 CDN 引用。

## 本地验证

```bash
# 1) Node 环境：建表 / 插入 / 查询 / 参数化绑定
node D:\wasm-toolbox\tools\sqlite\verify-node.mjs

# 2) CSV 解析器单元测试（引号、逗号、换行、CRLF、BOM、转义、未闭合引号）
node D:\wasm-toolbox\tools\sqlite\verify-csv.mjs

# 3) 端到端：用 app.js 的真实解析函数 + sqlite-wasm 走 CSV 导入 → 查询
node D:\wasm-toolbox\tools\sqlite\verify-import.mjs

# 4) 普通静态服务器资源可访问性（可选）
powershell -File D:\wasm-toolbox\tools\sqlite\verify-browser.ps1

# 5) OPFS 真实浏览器持久化验证（关键证据）
node D:\wasm-toolbox\tools\sqlite\verify-opfs-browser.mjs
```

前三个脚本成功时输出 `ok: true` / 全部通过；第四个确认页面与各 vendor 文件均返回 HTTP 200 且 MIME 正确（wasm 为 `application/wasm`）；第五个启动 8082 专用服务器 + Chrome，输出结构化 JSON 报告。

## OPFS 实测证据

执行时间：2026-12-02（Asia/Shanghai）。命令：

```bash
node D:\wasm-toolbox\tools\sqlite\verify-opfs-browser.mjs
```

真实结构化结果（摘录，`ok: true`）：

```json
{
  "ok": true,
  "headers": {
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "require-corp",
    "Content-Type": "text/html; charset=utf-8"
  },
  "capabilities": {
    "crossOriginIsolated": true,
    "sharedArrayBuffer": true,
    "storageManager": true,
    "fileSystemHandle": true,
    "worker": true,
    "syncAccessHandleMainThread": false,
    "opfs": true,
    "opfsVfs": true
  },
  "storageMode": "opfs",
  "storageDetail": "/wasm-toolbox.sqlite3（VFS opfs，Worker 线程）",
  "badgeBefore": "SQLite 3.54.1 · OPFS 持久库",
  "badgeAfter": "SQLite 3.54.1 · OPFS 持久库",
  "rowsBeforeReload": 3,
  "rowsAfterReload": 3,
  "persisted": true,
  "setupProgress": "SQL 执行完成：3 条语句，1 行结果",
  "afterProgress": "SQL 执行完成：1 条语句，1 行结果",
  "consoleErrors": [],
  "pageErrors": []
}
```

结论：

- OPFS 能力检测布尔值：`crossOriginIsolated=true`、`sharedArrayBuffer=true`、`storageManager=true`、`fileSystemHandle=true`、`worker=true`、`opfs=true`、`opfsVfs=true`。
- `syncAccessHandleMainThread=false` 是 Chrome 的正常表现（该 API 只在 Worker 暴露），不是失败项；Worker 内经典 `opfs` VFS 注册成功，VFS 列表含 `opfs` / `opfs-wl`。
- 刷新前行数 = 3，刷新后行数 = 3，`persisted=true`。
- 控制台错误与页面异常均为空；`/index.html` 响应头确认 COOP / COEP 已生效。

调试期间真实捕获过的报错原文（不是最终状态，保留作为排查参考）：

```text
OPFS WARNING: Missing required OPFS APIs.
SQL 执行失败：SQLITE_ERROR: sqlite3 result code 1: no such table: opfs_probe
```

根因：在**主线程**调用 `installOpfsSAHPoolVfs` / 初始化经典 `opfs` VFS 会失败，因为 `FileSystemSyncAccessHandle` 只在 Worker 暴露且经典 VFS 需要 `Atomics.wait()`。正解是把引擎初始化全部移入 `sqlite-worker.mjs`。

## v1 功能不回退核对

- SQL 编辑器 / 多语句执行 / 结果表格：保留，执行路径改为 Worker RPC，行为一致。
- CSV 导入：保留 JS 解析 + 参数化插入；批量插入改为 Worker 内 `execParamBatch`，每 500 行回报进度。
- CSV / JSON 导出：保留，主线程 `Blob` + `URL.createObjectURL`，逻辑未变。
- 普通服务器（`python -m http.server 8080`）打开时仍正常工作：Worker 内 OPFS 初始化失败后降级为 `:memory:` 并在页面明确提示，功能不回退。
- 普通模式真实浏览器回归（Chrome + `python -m http.server`，脚本临时运行后已清理）：`mode=memory`，提示含「数据仅存内存」，示例 SQL 正常返回 Alice / Carol 行，`consoleErrors=[]`，`ok=true`。`python http.server` 对 `.mjs` 返回 `application/javascript`，Worker 加载正常。
- v1 回归脚本复跑全部通过：`verify-csv.mjs`（10 项全过）、`verify-import.mjs`（`ok:true`，3 行含引号/换行/中文）、`verify-node.mjs`（`ok:true`，SQLite 3.54.1）。
