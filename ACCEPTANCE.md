# 验收样例与真实结果（v1 终审通过）

终审时间：2026-12-01 21:31 +08:00。所有验证在本机 `D:\wasm-toolbox` 通过本地静态服务器 + 真实 Chromium（playwright-core 驱动本机 Chrome）完成；脚本可复跑。

## 样例素材

由 `samples/make_samples.py` 生成，全部位于 `D:\wasm-toolbox\samples\`：

| 文件 | 说明 |
|---|---|
| `sample.png` | 640×360 色块 + 文字图，3802 B |
| `sample.jpg` | 同图，quality=92，21003 B |
| `sample.webp` | 同图，quality=90，6298 B |
| `students.csv` | 含引号/逗号/中文的 CSV，105 B |

ffmpeg 视频样例：由 `tools/ffmpeg/_browser_test.js` 用 ffmpeg.wasm 的 `lavfi`（testsrc + sine）在浏览器现场生成 2 秒 320×240 带音轨 mp4（51469 B），不依赖系统 ffmpeg。

## 验收结果

| 工具 | 验证脚本 | 样例与操作 | 输出与判据 | 结果 |
|---|---|---|---|---|
| 站点外壳 | `node samples/verify-site.mjs` | 本地服务器加载首页 + 首页三张卡片 | 17 个页面/资源全部 HTTP 200；卡片 3 张且 href 正确；隐私标语可见；控制台 0 错误 | ✅ 通过 |
| ffmpeg | `node tools/ffmpeg/_browser_test.js` | 浏览器生成 2s 带音轨 mp4 → 转 GIF / 压缩 / 提取音频 | GIF：341 KB（24 帧 @12fps，480×360）；压缩：45.1 KB（x264+AAC）；音频：32.8 KB（mp3 44.1kHz mono 128kbps）；三者进度均 100%、预览与下载链接存在；`SUMMARY {"gif":true,"compress":true,"audio":true}` | ✅ 通过（三功能全做） |
| 图片 | `node samples/verify-image.mjs` | `sample.png` + `sample.jpg` 多选转 WebP；`sample.png` 转 JPG | 多文件进度“成功 2 张，失败 0 张”；WebP 输出 5608 B 且 RIFF/WEBP 头正确；JPG 输出 13596 B 且 FF D8 FF 头正确；控制台 0 错误 | ✅ 通过 |
| SQLite | `node samples/verify-sqlite-browser.mjs` | 示例 SQL（DROP/CREATE/INSERT/SELECT）；导入 `students.csv` 后查询；导出 CSV/JSON | 引擎标记 SQLite 3.54.1；示例 SQL “4 条语句，3 行结果”；CSV 导入“表 students，3 行，4 列”，查询结果首行 `1 Alice 95.5 hello, world`；CSV 带 BOM+表头、JSON 可解析；`SUMMARY {"sqlRan":true,"csvImported":true,"csvExport":true,"jsonExport":true,"noErrors":true}` | ✅ 通过 |
| SQLite（Node 层） | `node tools/sqlite/verify-node.mjs` + `verify-csv.mjs` + `verify-import.mjs` | 建表/插入/查询/参数绑定；10 项 CSV 解析；端到端导入 | 全 ok；CSV 10/10；导入类型推断 `['TEXT','TEXT','INTEGER']` | ✅ 通过 |

## 打开方式

在项目根目录 `D:\wasm-toolbox` 下：

```bash
python -m http.server 8080
```

浏览器访问 `http://localhost:8080/`。因使用 ES Modules 与 fetch 加载 wasm，直接双击 `index.html`（`file://`）会被浏览器跨源策略拦截，必须用静态服务器（README 已写明）。

## 离线与隐私核对

- ffmpeg 引擎：4 个 vendor 文件共约 30.75 MB，全部本地托管；wasm magic `00 61 73 6D` 正确；vendor 内原本的两处 CDN 回退已 patch 为本地路径。
- SQLite 引擎：4 个 vendor 文件（wasm 879084 B）本地托管；页面 `locateFile` 指向本地 wasm；vendor 内的 http(s) 仅为 license/文档注释，非运行期依赖。
- 图片工具：纯 Canvas，无 wasm、无 fetch/XHR/WebSocket。
- 全站页面运行代码（index/app/html、三工具 index/app、ffmpeg vendor runtime）无 CDN 外链；`grep` 命中的 http(s) 全在 `node_modules/**`（开发依赖，不打包）、vendor 注释/license、验证脚本 localhost URL。

---

# 验收样例与真实结果（R2，第二轮新增）

复跑时间：**2026-12-02 01:23 +08:00**（R2 收尾会话 fresh 复跑，非沿用主会话记录）。环境同 v1：本机 `D:\wasm-toolbox` + 本地静态服务器 + 真实 Chromium（`playwright-core` 驱动 `C:\Program Files\Google\Chrome\Application\chrome.exe`），全部脚本可复跑。

## R2 验收结果

| 工具 | 验证脚本 | 样例与操作 | 输出与判据 | 结果 |
|---|---|---|---|---|
| 站点外壳（7 卡） | `node samples/verify-site.mjs` | 静态服务器 8203 加载首页 + 全部页面/资源 | **31 个资源全部 HTTP 200**；卡片 **7** 张（ffmpeg / image / sqlite / jq / graphviz / image-pro / local-start）；隐私标语可见；控制台 0 错误 → `SUMMARY {"all200":true,"cards7":true,"privacy":true,"noErrors":true}` | ✅ 通过 |
| jq 演练场 | `node tools/jq/verify-browser.mjs` | 样例 JSON **178 B** + 表达式 `.users[] \| {name, score: .score * 2}`；再改 `.users \| map(.score) \| add`；再故意缺 `}` | 输出 **83 B**，`JSON.parse` 通过 → `[{Alice,84},{Bob,38},{Carol,14}]`；下载 `jq-result.json` 83 B 同值；防抖结果 `68`；错误定位「**第 1 行，第 35 列**」+ stderr `syntax error, unexpected end of file, expecting '}'`；引擎 `jq-1.8.2`；`jq.wasm` **928,824 B** magic `00 61 73 6d 01 00 00 00`；console 0 / pageerror 0 | ✅ 通过 |
| Graphviz | `node tools/graphviz/verify-browser.mjs` | DOT **374 B**（中文标签 + 2 个 subgraph cluster）；错误样例 `digraph { a -> }` | SVG **3,149 B**，下载 3,149 B（含 `<?xml …?>` + `<svg`）；7 个中文标签逐字命中（`chineseLabelsPassed:true`）；错误区「解析错误：syntax error in line 1 near '}'」；外部请求 **0**；`viz.wasm` **1,004,108 B** magic `0061736d01000000`；console 0 / pageerror 0 | ✅ 通过 |
| 高级图片工具 | `node tools/image-pro/verify-browser.mjs` | `sample.png` 3,802 B 单张 → 90°+10px 边框+WebP；`sample.png`+`sample.jpg` 21,003 B 批量；crop(40,20,300,200)+30°+5px；负数裁剪 | 单张 **7,930 B**、批量 **7,930 B / 9,218 B**（成功 2 失败 0）、裁剪旋转 **4,722 B**；全部 `RIFF`+`WEBP` 头正确；解码尺寸 **380×660** / **370×334** 与期望一致；并发 `already-running`；负数裁剪「参数错误：裁剪参数不能为负数（0%）」；console 0 / pageerror 0 | ✅ 通过（Canvas 降级，理由见 PROGRESS R2.2 #10） |
| SQLite OPFS 持久化 | `node tools/sqlite/verify-opfs-browser.mjs` | `serve-opfs.mjs`（8082，COOP/COEP）→ 建表 `opfs_probe` 插 3 行 → `page.reload()` → `SELECT COUNT(*)` | **刷新前 3 行 → 刷新后 3 行**，`persisted:true`；`storageMode:"opfs"`、`storageDetail:"/wasm-toolbox.sqlite3（VFS opfs，Worker 线程）"`；`COOP:same-origin`+`COEP:require-corp`；`crossOriginIsolated:true`；徽标「SQLite 3.54.1 · OPFS 持久库」前后一致；console 0 / pageerror 0 | ✅ 通过 |
| 本地启动说明页 | `node tools/local-start/verify-page.mjs` | 页面 DOM 断言 + 全页截图 | `ok:true`：标题/favicon/共享样式/`.tool-page·.crumb·.tool-head·.local-note·.panel` 全齐；三块命令原文命中（file:// CORS 报错、`python -m http.server 8080`、`node tools/sqlite/serve-opfs.mjs`）；外链 0；截图 `preview.png` **172,547 B**；console 0 | ✅ 通过 |

## R2 离线与隐私核对

- **无新增 CDN**：jq（`jq.wasm` 928,824 B + glue）、Graphviz（`viz.js` 1,188,719 B + `viz.wasm` 1,004,108 B）全部本地 vendor 托管；image-pro 为纯 Canvas（无 wasm、无网络 API）；local-start 为纯静态说明页（外链 0）。
- **可量化核验**：Graphviz 验收脚本统计页面全部请求，非 `127.0.0.1:8083` / `data:` / `blob:` 的请求数 = **0**；image-pro 验收 `httpErrors: []`、console 0。
- **OPFS 数据位置**：仅存于浏览器当前 Origin 的 OPFS（`/wasm-toolbox.sqlite3`），不出本机、不上传；清理浏览器站点数据即清除。

## R2 复跑命令

```powershell
cd /d D:\wasm-toolbox
node samples/verify-site.mjs
node tools/jq/verify-browser.mjs
node tools/graphviz/verify-browser.mjs
node tools/image-pro/verify-browser.mjs
node tools/sqlite/verify-opfs-browser.mjs
node tools/local-start/verify-page.mjs
```

## R3 验收（2026-12-02）

测试套件一键复跑：`node tests/run-all.mjs`，汇总报告 `tests/reports/latest.txt` + `tests/reports/run-all-2026-12-01T20-16-06.json`。**最终结果 14/14 全绿**（2026-12-02 04:16:06 +08:00）：site / i18n / ffmpeg / image / sqlite-node / sqlite-ui / sqlite-opfs / jq / graphviz / image-pro / pandoc / qrcode / regex / local-start。

1. **Pandoc 文档转换** — `tools/pandoc/verify-result.json`：`ok:true`。引擎为 JS 转换栈（marked + docx + turndown，自托管 vendor）；pandoc wasm 评估后降级，实测证据与理由见 PROGRESS R3 章节与 `tools/pandoc/pandoc-eval.json`。三路径全过：MD→HTML（9 项内容断言）、MD→Docx（产物 10,406 B，PK 头 + word/document.xml 关键文本验真）、HTML→MD（8 项断言含无残留标签）；0 页面/控制台/HTTP 错误。已知局限：MD→Docx 为轻量块级解析，嵌套列表/多级表格/脚注未覆盖（PROGRESS 有记录）。
2. **ImageMagick 真 wasm** — `tools/image-pro/_verify_out/verify-result.json`：引擎初始化 `engine: magick`、徽标「ImageMagick (wasm)」。单张转换尺寸精确（380×660）、灰度能力（IM 独有 colorspace 操作，灰度像素比 0.078→1.0）通过、批量 2/2、参数错误处理、Canvas 回退路径均通过。攻坚中发现并修复两处真问题：vendor 曾混搭 x86 的 magick.wasm 与 x64 glue 导致 `LinkError`（已换一致官方包）；J 重构误删 `decodeFile` 使 Canvas 回退失效（已从 R2 版本恢复）。证据产物：`single_magick_out.webp` / `gray_out.webp` / `batch_1|2_magick_out.webp` / `fallback_canvas_out.webp`。
3. **二维码/条码** — `tools/qrcode/verify-result.json`：`ok:true`。QR 生成（3,406 B PNG）→ zxing 识别回原文一致；Code128 生成 → 识别回 `WB3-CODE128` 一致；拖入图片识别通过；引擎徽标为本地引擎（qrcode · bwip-js · zxing）；0 错误。
4. **正则可视化** — `tools/regex/verify-result.json`：`ok:true`。日期样例 3 处匹配、9 个分组值正确；**分组树与铁路图双可视化**均渲染（铁路图 SVG 15 rect / 10 path / 15 text）；无效正则给出明确报错；0 错误 0 外部请求。
5. **全站 i18n** — 套件 i18n 项 PASS（11 页逐页：切换英文关键文案变化、切回中文恢复、reload 后保持，localStorage 键 `wb-lang`）；首页 10 张工具卡（`samples/i18n-result.json`，首页探针 enChanged/zhRestoredOk 均 true）。
6. **测试套件整合** — `tests/run-all.mjs` 一键复跑全部 14 项并输出汇总（文本 + JSON）。sqlite-ui 曾失败，根因是旧验收脚本内置静态服务器的 MIME 表缺 `.mjs`、模块 Worker 被浏览器拦截致页面永不就绪（叠加一例被中断会话遗留的僵尸验收进程占用端口）；修复为脚本 MIME 表补 `.mjs`/`.json`（页面代码未改），复跑 1.8 s PASS。
7. **全站巡检** — 套件 site 项 PASS：全资源 200、10 卡齐全、隐私断言（无外部请求）、控制台 0 错误。
