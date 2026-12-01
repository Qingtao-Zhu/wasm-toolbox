# 文档转换（tools/pandoc）

浏览器本地文档转换页：**Markdown → HTML**、**Markdown → Docx**、**HTML → Markdown** 三条路径。纯前端本地处理，输入与输出都不出浏览器，页面运行代码零 CDN / 零外链。

## 文件清单

| 文件 | 说明 |
|---|---|
| `index.html` | 页面骨架（复用 `assets/styles.css` 共享类；带 `data-i18n` 钩子） |
| `app.js` | 页面逻辑 + `DICT`（zh/en）+ `convert()`；`window.__pandoc` 暴露 `{ state, DICT, convert }`… 见下 |
| `vendor/vendor.js` | 本地打包引擎（esbuild IIFE 单文件，301 KB）：`marked` + `docx` + `turndown` + `turndown-plugin-gfm` |
| `vendor-entry.js` | vendor 打包入口源码（重打包用） |
| `pandoc-eval.log` / `pandoc-eval.json` | pandoc wasm 引擎选型实测证据 |
| `pandoc-eval.mjs` + `_eval_harness.html/js` + `pandoc.wasm` + `pandoc-bundle.mjs` | pandoc wasm 可行性实测 harness（评估期产物，保留作证据，页面不引用） |
| `verify-browser.mjs` | 浏览器验收脚本（playwright-core + 本机 Chrome，端口 8210） |
| `verify-result.json` | 验收结果 JSON |

## 引擎选型（为什么不是 pandoc wasm）

**先实测、后决定**：`pandoc-wasm@1.1.0`（pandoc 3.1.11.1）在本机 Chrome 里完整跑通了（加载 + MD→HTML 转换正确、console 0 错误），但：

- **体积**：`pandoc.wasm` 55.87 MB + bundle JS 57 KB ≈ **55.9 MB** 单页引擎，是全站其它工具体积量级的几十倍，首屏代价不可接受。
- **收益**：本页只需 md/html/docx 三个格式，pandoc 的 50+ 格式与 LaTeX/citation 能力全部用不上，且 GHC WASM 单体无法按格式裁剪。
- **实测数据与复现命令**：见 `pandoc-eval.log`（报告）与 `pandoc-eval.json`（结构化原始数据）。

**最终引擎（JS 栈）**，全部本地打包进 `vendor/vendor.js`：

- MD→HTML：`marked@18.4.0`（GFM 表格/任务列表/代码块）
- MD→Docx：`docx@9.16.2`（自写 MD 块级解析 → 标题/段落/表格/代码块/列表/引用/链接）
- HTML→MD：`turndown@7.2.5` + `turndown-plugin-gfm@1.0.2`（保留表格、删除线、任务列表、代码栅栏）

重打包命令：

```powershell
cd D:\wasm-toolbox\tools\pandoc
npx esbuild vendor-entry.js --bundle --format=iife --minify --outfile=vendor/vendor.js
```

## i18n 约定（给 Lead）

- `index.html` 所有需要翻译的文案都带 `data-i18n="key"`，默认中文写死在 HTML。
- `app.js` 导出 `DICT = { zh: {...}, en: {...} }`，key 与 `data-i18n` 一一对应。
- `window.__pandoc = { state, DICT, convert, SAMPLE_MD, SAMPLE_HTML }` 由 app.js 挂到 window（见底部），Lead 的 i18n 接线脚本可直接扫描 data-i18n + 读取 `window.__pandoc.DICT.en` 做切换。
- 页面自身 **不** import `assets/i18n.js` / `assets/lang-switch.js`（由 Lead 统一在每个页 script 前插）。

## 验收

```powershell
node tools/pandoc/verify-browser.mjs
```

- 内嵌静态服务器端口 **8210**（避开 8080/8082/8203）。
- 断言：MD→HTML 输出含 `<h1>`/`<table>`/`<pre><code>`/`<li>`/关键文本；MD→Docx 输出文件头 `PK\x03\x04`、大小 >500B、fflate 解 zip 后 `word/document.xml` 含关键文本；HTML→MD 输出含 `# `/`|` 表格分隔/反引号代码。console 错误必须为 0。
- 结果写 `verify-result.json`。
