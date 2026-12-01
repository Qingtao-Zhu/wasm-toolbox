# 本地一键启动说明页

页面：`tools/local-start/index.html`（由 Lead 注册进工具注册表）。

## 页面内容

1. 为什么双击 `index.html` 打不开：`file://` 下 ES Modules 与 `fetch` wasm 被浏览器跨源策略拦截，页面给出 CORS 报错原文形态（`origin 'null'`、`net::ERR_FAILED`、`Failed to fetch dynamically imported module`）。
2. Windows 普通启动：项目根目录执行 `python -m http.server 8080`，浏览器访问 `http://localhost:8080/`。
3. OPFS 高级启动：`node tools/sqlite/serve-opfs.mjs`，浏览器访问 `http://localhost:8082/`。
4. 离线/隐私：wasm 引擎本地 vendor 托管，零 CDN 外链；CSV / 文本只在浏览器处理，文件不出浏览器。

## 验收证据

`node D:\wasm-toolbox\tools\local-start\verify-page.mjs` 的真实 DOM 断言（Chrome headless + 本地静态服务器）输出 `ok: true`：

| 检查项 | 结果 |
| --- | --- |
| `document.title` | `本地一键启动 · WASM Toolbox` |
| `<link rel="icon" href="data:,">` | true |
| `<link rel="stylesheet" href="../../assets/styles.css">` | true |
| `.tool-page` / `.crumb` / `.tool-head` / `.local-note` / `.panel` | 全部存在（`.panel` ≥ 4） |
| file:// CORS 报错原文块 | true |
| `python -m http.server 8080` 命令块 | true |
| `http://localhost:8080/` | true |
| `node tools/sqlite/serve-opfs.mjs` + `http://localhost:8082/` | true |
| 离线/隐私说明（无 CDN、文件不上传） | true |
| 外链 `src` / `href` 数量 | 0 |
| 控制台错误 | 0 |

截图证据：`tools/local-start/preview.png`（verify-page.mjs 用 `page.screenshot({ fullPage: true })` 生成）。

命令块原文（DOM 抓取）：

```text
Access to script at 'file:///D:/wasm-toolbox/tools/sqlite/app.js' from origin 'null'
has been blocked by CORS policy: Cross origin requests are only supported
for protocol schemes: http, data, isolated-app, chrome-extension, chrome, https, chrome-untrusted.

Failed to load resource: net::ERR_FAILED
Uncaught (in promise) TypeError: Failed to fetch dynamically imported module:
file:///D:/wasm-toolbox/tools/sqlite/app.js
```

```text
cd /d D:\wasm-toolbox
python -m http.server 8080
```

```text
cd /d D:\wasm-toolbox
node tools/sqlite/serve-opfs.mjs
```
