# Graphviz DOT → SVG（tools/graphviz）

浏览器本地把 DOT 实时渲染成 SVG。引擎为 `@viz-js/viz`（Graphviz 16.1.0 的 Emscripten/WASM 构建），ESM glue 与 wasm 均随项目本地 vendor，页面运行期零 CDN/外链、输入不出浏览器。

## 文件

- `index.html`：页面外壳，沿用 v1 的 `.tool-page/.crumb/.tool-head/.local-note/.panel/.grid-2/.btn/.btn-row/.result-box/.error/.hint/.log`。
- `app.js`：300ms 防抖渲染、错误区、SVG 下载、样例填充。
- `vendor/viz.js`：`@viz-js/viz@3.31.0` 官方 ESM glue（`dist/viz.js`，1,188,719 字节）。
- `vendor/viz.wasm`：从 glue 内联的 Emscripten 二进制精确解码导出的独立 WASM 副本（1,004,108 字节），便于核验 magic 头与离线分发；当前 glue 自身内联 wasm，运行不发起网络请求。
- `vendor/package.json`：上游包元数据，记录版本与许可证（MIT）。
- `verify-browser.mjs`：Playwright + 本机 Chrome 的真实浏览器验收脚本。
- `verify-result.json`：最后一次验收的完整机器可读证据。

## 复现验收

```powershell
node tools/graphviz/verify-browser.mjs
```

脚本用本地静态服务器（端口 8083）+ `C:\Program Files\Google\Chrome\Application\chrome.exe` + 根目录 `node_modules/playwright-core`；不作任何 mock。`playwright-core` 由 ESM 解析规则从 `tools/graphviz` 向上找到根目录 `node_modules`。

## 真实验收结果（2026-12-02）

| 项 | 结果 |
|---|---|
| Chrome 页面加载 | HTTP 200，引擎徽标 `Graphviz 16.1.0 · WASM 本地` |
| DOT 输入字节数 | 374 字节（中文 + 两个 subgraph cluster 样例） |
| SVG 输出字节数 | 3,149 字节（结果区出现 1 个 `<svg>` 元素） |
| 中文标签校验 | 全部通过：`阶段一`、`阶段二`、`开始`、`处理`、`校验`、`完成`、`进入下一阶段` |
| DOM 文本证据 | `#result-box svg` 的 textContent 含上述全部中文标签 |
| 下载 SVG | `graphviz-output.svg`，3,149 字节，`<?xml version="1.0" encoding="UTF-8" standalone="no"?>` 头，含 `<svg` 标签 |
| 语法错误 DOT | 输入 `digraph { a -> }`，错误区原文：`解析错误：syntax error in line 1 near '}'` |
| 错误态 | 语法错误时清空旧 SVG，下载按钮禁用 |
| pageerror 数 | 0 |
| console error 数 | 0 |
| 外部网络请求数 | 0（验收脚本监控所有非 `127.0.0.1:8083` / `data:` / `blob:` 请求） |
| wasm 字节数 | 1,004,108 |
| wasm magic 头 | `0061736d01000000`（ASCII `\0asm` + 版本 1） |

完整证据文件：`verify-result.json`。

## 集成说明

`@viz-js/viz@3.31.0` 的 `dist/viz.js` 是官方单文件 ESM glue：Emscripten 把 wasm 以 `binaryDecode('...')` 内联，包内没有单独的 `viz.wasm`。为满足本地 vendor 与 magic 头核验，用一行 Node 代码从 glue 中按官方解码函数等价逻辑（每字节 `charCodeAt & 0xff`）导出独立 `viz.wasm`；浏览器运行仍使用官方 glue，无网络请求、无 CDN 依赖。

样例的 `fontname="Microsoft YaHei"` 会触发 Graphviz 的字体度量警告（已记录在 `verify-result.json` 的 logs 中，不进错误区），不影响中文标签在 SVG 中的文本与下载。替换为系统已有的中文字体名即可消除警告。

## 使用

- 页面加载即渲染默认 `digraph { a -> b }`。
- 编辑 textarea，停手 300ms 自动重渲染。
- 点「填入样例」加载中文 + 子图样例；点「下载 SVG」保存当前结果。
- 语法错误在错误区显示（红色文字）viz 的解析错误（含行号/上下文）；颜色沿用全站 `.error` 类（`var(--danger)`）。
