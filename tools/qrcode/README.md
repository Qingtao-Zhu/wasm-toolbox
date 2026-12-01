# 二维码 / 条码工具（tools/qrcode）

浏览器本地二维码与条码工具：**生成**（文本/URL → QR Code 或 Code128 条码，canvas 渲染 + PNG 下载）与**识别**（图片拖入/文件选择 → 显示内容与码制）。三条运行库全部随项目本地打包，页面运行期零 CDN/外链，输入与识别结果不出浏览器。

## 文件

- `index.html`：页面外壳，复用共享样式 `../../assets/styles.css` 与骨架类 `.tool-page/.crumb/.tool-head/.local-note/.panel/.grid-2/label.field/.btn/.btn-row/.result-box/.log/.error/.hint`；所有界面文案带 `data-i18n` 钩子（中文默认文案）。
- `app.js`：业务逻辑。暴露 `window.__qrTools = { state, DICT, generate, recognize, generateToBlob }` 供 Lead 接线语言切换与验收脚本调用；`DICT = { zh, en }`。
- `vendor/qr-bundle.mjs`：esbuild 单文件 ESM 打包（`qrcode@1.5.4` + `bwip-js@4.11.4/browser` + `@zxing/library@0.23.0`，es2019 target，minify），约 1.4 MB。
- `package.json` / `package-lock.json` / `node_modules/`：本地 npm 依赖（`--registry=https://registry.npmmirror.com` 安装），仅构建期使用，页面只加载 `vendor/`。
- `verify-browser.mjs`：端到端往返验收脚本（自带静态服务器，端口 8211）。
- `verify-result.json`：最后一次验收的机器可读证据。

## 库与分工

| 能力 | 库 | 版本 | 说明 |
|---|---|---|---|
| QR 生成 | `qrcode` | 1.5.4 | `QRCode.toCanvas` 渲染，`QRCode.create` 取模块数 |
| Code128 生成 | `bwip-js/browser` | 4.11.4 | BWIPP `code128` 编码器，`toCanvas` 渲染（含人读文本） |
| 识别 | `@zxing/library` | 0.23.0 | `MultiFormatReader` + `HybridBinarizer` + `RGBLuminanceSource`；至少覆盖 QR Code 与 Code128，另启 EAN/UPC/Code39/Code93/ITF/Codabar/DataMatrix/Aztec/PDF417 |

## 复现验收

```powershell
node tools/qrcode/verify-browser.mjs
```

脚本自带静态服务器（127.0.0.1:8211，根目录 = 项目根）+ 本机 Chrome（`playwright-core` 从项目根 `node_modules` 解析），不 mock 任何管线：

1. 页面填入 `wasm-toolbox-round3` → 点「生成」生成 QR → 取 `state.lastGenBlob`（真实 canvas.toBlob 输出）→ 喂回 `window.__qrTools.recognize`（真实 zxing 管线）→ 断言文本一致且 format 为 QR_CODE。
2. 切 Code128 → 生成 `WB3-CODE128` → 同样喂回识别 → 断言文本一致且 format 为 CODE_128。
3. 断言 pageerror/console error 均为 0，结果写入 `verify-result.json`。

## 复现构建（vendor）

```powershell
cd tools/qrcode
# 临时入口：export { default as QRCode } from 'qrcode'; export { default as bwipjs } from 'bwip-js/browser'; export * from '@zxing/library';
npx esbuild _entry.mjs --bundle --format=esm --outfile=vendor/qr-bundle.mjs --target=es2019 --minify
```

## 集成说明

- i18n：Lead 只需按 `DICT` 键接线；`data-i18n` 覆盖全部界面文案（含按钮/提示/日志初始文案），`gen-input` 另有 `data-i18n-placeholder`。
- 识别接口 `window.__qrTools.recognize(input)` 接受 `Blob / File / ArrayBuffer / Uint8Array / base64 字符串`，返回 `Promise<{text, format, formatName, bytes, fileName} | null>`（失败返回 null 并在 UI 显示错误）。
- 生成接口 `generateToBlob(text, mode?)` / `generate()` 输出真实 PNG Blob；`state.lastGenBlob` 保存最近一次结果。
