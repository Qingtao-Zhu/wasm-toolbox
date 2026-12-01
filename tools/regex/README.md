# Regex Lab

浏览器本地正则演练场（纯前端，零依赖，零外链）。

## 功能

- **正则输入 + flags**：`g / i / m / s / u / y / d` 等，输入后 300ms 自动求值。
- **匹配高亮**：整体匹配（编号 0）与捕获组 1~8 各用不同颜色 + 编号徽标区分，嵌套渲染（组 span 嵌在匹配 span 内）。
- **匹配明细表**：每条匹配的文本、位置（`@index`）、各组捕获值。
- **分组树**：自研 parser 把模式解析成 AST 后渲染 DOM 树，正确反映 `(...)`、`(?<name>...)`、`(?:...)`、前瞻后顾 `(?=...)`、交替 `|`、量词嵌套与 lazy 标记；捕获组节点带绿色编号徽标。
- **铁路图**：自研 SVG 渲染器（term 盒子、序列横排、交替上下分支 + 汇流线、量词/捕获组虚线外框 + 标注），无任何第三方库。
- **错误提示**：非法正则复用原生 `SyntaxError` 消息（如 `Invalid regular expression: ...`），显示在错误框。

## 隐私

所有解析、求值、渲染均在本地浏览器完成；无网络请求、无 CDN、无第三方库（`vendor/` 目录不存在也不需要）。

## i18n

- 界面文案元素带 `data-i18n="key"`，默认中文。
- `app.js` 暴露 `window.__regexTool = { state, DICT, evaluate, parseRegex, buildTree, buildRailroad, applyI18n, loadSample, loadAlternation, clearAll }`。
- `DICT = { zh: {...}, en: {...} }`；Lead 接线语言切换时调 `window.__regexTool.applyI18n(lang)` 即可。

## 文件

- `index.html`：页面骨架，复用共享样式 `../../assets/styles.css` 与 `.tool-page/.crumb/.tool-head/.local-note/.panel/.grid-2/label.field/.btn/.btn-row/.result-box/.log/.error/.hint` 等结构类。
- `app.js`：全部逻辑（解析器、高亮、分组树、铁路图、求值）。
- `verify-browser.mjs`：浏览器端验收脚本（自带静态服务器，端口 **8212**），用根目录 `playwright-core` + 本机 Chrome。
- `verify-result.json`：验收脚本输出（运行后生成）。

## 运行

```bash
node tools/regex/verify-browser.mjs
```

## 默认样例

- 模式 `(\d{4})-(\d{2})-(\d{2})`（flags `g`），测试串含 3 条合法日期匹配（`2026-12-02`、`2027-06-07`、`2028-01-31`），`2026-13-99` 因月份/日期不合法不被 `\d` 语义排除但仍是 `\d+` 结构 —— 注意：`\d{2}` 不做日期合法性校验，`2026-13-99` **会**匹配（月份 13 也是两位数字）；验收断言按实际匹配数核对。
- 交替样例 `(cat|dog)s?` 对 `cats dogs cows catsdog`：匹配 `cats`、`dogs`、`cats`、`dog`（4 条），组 1 分别为 `cat`/`dog`。
