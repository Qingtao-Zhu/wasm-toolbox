# jq Playground

浏览器端 jq 演练场：JSON 输入 + jq 表达式，300ms 防抖实时求值，结果自写轻量高亮，表达式错误给出**行/列/原文定位**，可下载结果为 `.json`。引擎为本地 vendor 的 **jq-wasm（jq-1.8.2）**，全站无 CDN / 外链，输入与结果都留在本机浏览器。

## 打开方式

ES Modules + 本地 wasm，需通过静态服务器打开（`file://` 会被 CORS 拦）：

```bash
# 在项目根目录 D:\wasm-toolbox 下
python -m http.server 8080
# 访问 http://localhost:8080/tools/jq/index.html
```

## 功能

1. **填入样例**：嵌套 JSON（3 个 user）+ 表达式 `.users[] | {name, score: .score * 2}`，输出 `name` 与翻倍后的 `score`。
2. **实时求值**：输入 JSON / 表达式后 300ms 防抖自动运行，`page click #sample-btn` 立即运行。
3. **错误定位**：解析 wasm 返回的 stderr，提取 `line N, column M` + 错误行与 `^` 指针，在错误区用「第 N 行，第 M 列」展示。
4. **结果高亮**：自己写的轻量 JSON tokenizer（字符串/键/数字/布尔/null/标点），不引第三方库。
5. **下载结果**：`jq-result.json`，UTF-8，内容为 jq 原始输出（单输出即该值，多输出为数组）。
6. **本地日志**：底部 `.log` 记录引擎加载 / 求值 / 错误 / 下载事件。

## vendor 来源（本地托管，无外链）

npm 包 **[jq-wasm@3.0.0-jq-1.8.2](https://www.npmjs.com/package/jq-wasm)**（`npm pack jq-wasm@3.0.0-jq-1.8.2` 在系统临时目录解包后，把最终文件拷入本目录 `vendor/`，未改根 `package.json` / `package-lock.json` / 根 `node_modules`）。

| 本地文件 | 包内源文件 | 用途 | 字节数 |
| --- | --- | --- | --- |
| `vendor/jq-wasm-browser.mjs` | `dist/browser.mjs` | 浏览器 ESM 入口（导出 `loadJq`） | 499 |
| `vendor/chunk-OUKQZV2W.mjs` | `dist/chunk-OUKQZV2W.mjs` | Emscripten glue + loader（入口相对导入，文件名保持一致） | 128843 |
| `vendor/jq.wasm` | `dist/build/jq.wasm` | jq 1.8.2 WASM 引擎二进制 | 928824 |

页面 `import { loadJq } from './vendor/jq-wasm-browser.mjs'`，以 `loadJq({ wasmURL: './vendor/jq.wasm' })` 指向本地 wasm。**无降级**：jq-wasm 在本机 Node 探针与 Chrome 端到端均跑通，未使用 JS 解释器降级方案。

## 验收（真实运行，非静态检查）

运行：

```bash
node D:\wasm-toolbox\tools\jq\verify-browser.mjs
```

脚本自带静态服务器（端口 **8081**，避开 8080），用 `playwright-core`（从根 `node_modules` 向上解析）+ 本机 Chrome（`C:\Program Files\Google\Chrome\Application\chrome.exe`）打开页面，真跑填样 → 求值 → 断言 → 改错表达式 → 下载 → 统计。机器可读结果见同目录 `verify-result.json`。

**本次实测结果（2026-12-02，全部 PASS）：**

| 项 | 实测值 |
| --- | --- |
| 引擎 | `本地引擎 jq jq-1.8.2` |
| 样例表达式 | `.users[] | {name, score: .score * 2}` |
| 输入字节数 | **178**（UTF-8，pretty JSON） |
| 输出字节数 | **83**（下载文件字节数，与内存 lastOutput 一致） |
| 内容校验 | `JSON.parse` 通过，数组长度 3，`[{name,score}]` = `[{Alice,84},{Bob,38},{Carol,14}]` |
| 下载文件 | `jq-result.json`，83 字节，`JSON.parse` 通过，字段值同上 |
| 错误定位 | 故意写错为 `.users[] | {name, score: .score * 2`（缺 `}`）→ 错误区显示「**第 1 行，第 35 列**」；原始 stderr：`jq: error: syntax error, unexpected end of file, expecting '}' at <top-level>, line 1, column 35:` + `^` 指针 |
| 防抖 | 改表达式为 `.users | map(.score) | add` 后自动求值，输出 `68`（42+19+7） |
| 控制台错误数 | **0**（`consoleErrors=0`） |
| 页面未捕获异常数 | **0**（`pageErrors=0`） |
| wasm 字节数 | **928824** |
| wasm magic 头 | `00 61 73 6d 01 00 00 00`（标准 `\0asm` + 版本 1） |

结论：`verify-browser.mjs` 退出码 0，`result.ok=true`。全部断言通过，无卡点。
