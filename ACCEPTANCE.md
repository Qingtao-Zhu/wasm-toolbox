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
