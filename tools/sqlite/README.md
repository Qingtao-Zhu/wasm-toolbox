# SQLite Playground

浏览器端 SQLite 内存数据库：在线写 SQL 并执行、建表/插入/查询、CSV 导入、查询结果导出 CSV / JSON。所有处理都在浏览器本地完成，不上传文件，不依赖 CDN。

## 打开方式

项目使用 ES Modules 和本地 wasm，需要通过静态服务器打开（直接 `file://` 会被浏览器 CORS 限制）：

```bash
# 在项目根目录 D:\wasm-toolbox 下运行（离线推荐，Python 自带，无需拉包）
python -m http.server 8080
```

若本机有网络且已缓存，也可 `npx serve .`；首次运行会联网拉包，离线场景不推荐。

然后访问 `http://localhost:8080/tools/sqlite/index.html`。

## 功能与用法

1. **SQL 编辑器**：页面打开即有一段示例 SQL（DROP / CREATE / INSERT / SELECT），点击「运行 SQL」直接执行。支持一次执行多条分号分隔的语句；结果预览显示第一个有返回值的查询。
2. **内存数据库**：引擎使用 `new sqlite3.oo1.DB(':memory:')`，不依赖 OPFS / COOP / COEP 特殊响应头，刷新页面即清空。点击「重置数据库」可随时清空重来。
3. **导入 CSV**：点击或拖放 `.csv` 文件到虚线区域 → 设置表名、分隔符、是否首行表头、空单元格是否转 NULL → 点击「导入 CSV」。导入采用 JS 解析 + 参数化 `INSERT`（`prepare/stepReset/bind/finalize`），不依赖 SQL `.import` 虚拟文件系统。导入后编辑器自动填入 `SELECT * FROM <表名> LIMIT 100;`，可直接查询。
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

## vendor 来源

引擎来自 npm 包 **@sqlite.org/sqlite-wasm@3.54.1-build1**（`npm install @sqlite.org/sqlite-wasm`），从 `node_modules/@sqlite.org/sqlite-wasm/dist/` 复制到本目录 `vendor/`：

| 本地文件 | 包内源文件 | 用途 |
| --- | --- | --- |
| `vendor/sqlite3.js` | `dist/index.mjs` | ESM 入口，默认导出 `sqlite3InitModule` |
| `vendor/sqlite-wasm.wasm` | `dist/sqlite3.wasm` | WASM 引擎二进制 |
| `vendor/sqlite3-worker1.js` | `dist/sqlite3-worker1.mjs` | Worker1 API 兼容文件（本页未使用，随包保留） |
| `vendor/sqlite3-opfs-async-proxy.js` | `dist/sqlite3-opfs-async-proxy.js` | OPFS VFS 代理（本页用内存库，未启用，随包保留） |

> 该版本 npm 包不含 `sqlite3-worker1-promiser` 文件（Worker1 / Promiser API 在上游已标记为 deprecated），因此未复制；本页使用主线程 OO1 API，不依赖这些文件。

页面通过 `import sqlite3InitModule from './vendor/sqlite3.js'` 加载，并以 `locateFile: () => './vendor/sqlite-wasm.wasm'` 指向本地 wasm。全站无 CDN 引用。

## 本地验证

```bash
# 1) Node 环境：建表 / 插入 / 查询 / 参数化绑定
node D:\wasm-toolbox\tools\sqlite\verify-node.mjs

# 2) CSV 解析器单元测试（引号、逗号、换行、CRLF、BOM、转义、未闭合引号）
node D:\wasm-toolbox\tools\sqlite\verify-csv.mjs

# 3) 端到端：用 app.js 的真实解析函数 + sqlite-wasm 走 CSV 导入 → 查询
node D:\wasm-toolbox\tools\sqlite\verify-import.mjs

# 4) 静态服务器资源可访问性（可选）
powershell -File D:\wasm-toolbox\tools\sqlite\verify-browser.ps1
```

前三个脚本成功时输出 `ok: true` / 全部通过；第四个确认页面与各 vendor 文件均返回 HTTP 200 且 MIME 正确（wasm 为 `application/wasm`）。
