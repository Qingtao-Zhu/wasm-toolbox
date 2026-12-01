# 图片压缩与格式转换工具

纯浏览器本地图片工具：PNG / JPG / WebP 互转，质量压缩，最大宽高缩放，逐张处理并显示进度，结果预览与单张/批量下载。**图片不上传、无网络请求、无外部依赖、无需 wasm**，天然离线可用。

## 文件

- `index.html` — 页面（引用 `../../assets/styles.css` 与本目录 `app.js`）
- `app.js` — 全部逻辑（解码、缩放、编码、进度、预览、下载）
- `README.md` — 本说明
- `selfcheck.mjs` — 静态自检脚本（可选，见文末）

页面入口：`tools/image/index.html`（从项目根目录访问时即 `./index.html`，注册表已指向此路径）。

## 用法

1. 用**本地静态服务器**打开本页（见下方「为什么需要静态服务器」）：
   ```bash
   # 在本项目根目录 D:\wasm-toolbox 下任选其一
   python -m http.server 8080
   # 或
   npx serve .
   ```
   浏览器访问 `http://127.0.0.1:8080/tools/image/index.html`。
2. 点击拖放区选择图片，或把多张图片直接拖进去（支持多选）。
3. 选择目标格式（WebP / JPG / PNG），按需调整：
   - **质量**：0.1–1.0，WebP 与 JPG 有效；PNG 忽略。
   - **最大宽度 / 最大高度**：留空即不限制；两者同时设置时等比缩放，取更严格的一边。
   - **仅缩小不放大**：默认勾选，防止小图被放大。
4. 点「开始处理」：多文件逐张解码→绘制→编码，进度条按张推进，日志区记录每张的原大小→处理后大小与压缩率。
5. 结果区：表格每行可点击预览，行末「下载」单张保存；「全部下载」会按 180ms 间隔逐张触发（浏览器可能拦截多个自动下载，此时逐张点链接即可）。

## 实现原理

- **解码**：`createImageBitmap(file, { imageOrientation: 'from-image' })`，保持 EXIF 方向；老浏览器不支持选项时回退无选项调用，再回退 `<img>` + `ObjectURL`。
- **缩放**：按 `min(maxW/srcW, maxH/srcH, 1 若仅缩小)` 计算比例，`Math.round` 取整数像素，并夹到 canvas 安全上限 16384（`MAX_CANVAS_DIM`）。
- **编码**：离屏 `<canvas>` 绘制后调用 `canvas.toBlob(type, quality)`，得到 Blob 后用 `URL.createObjectURL` 生成预览与下载链接。
- **格式差异**：
  - WebP：`canvas.toBlob('image/webp', quality)`，有损压缩，质量生效。
  - JPG：`canvas.toBlob('image/jpeg', quality)`；绘制前先用白色 `fillRect` 铺底，透明区域不会变黑。
  - PNG：`canvas.toBlob('image/png')`，无损，质量参数忽略。
- **内存**：每张处理完调用 `decoded.close()` 并将 canvas 尺寸清零；下载完成后由 `beforeunload` 统一 `URL.revokeObjectURL`，避免 Blob 泄漏。
- **无网络**：页面只加载本地 CSS 与本地 JS；无 CDN、无字体外链、无 fetch/XHR、无 wasm 文件。

## 为什么需要静态服务器（file:// 限制）

`createImageBitmap` 与 ES module（`<script type="module">`）在 `file://` 下会被部分浏览器因同源策略限制而拒绝。本页按模块脚本编写，直接用 `file://` 双击打开可能停在「解码失败」。用任意本地静态服务器即可绕过该限制；服务器只提供静态文件，不参与图片处理。

## 静态自检

在 `D:\wasm-toolbox` 下执行：

```bash
node tools/image/selfcheck.mjs
node --check tools/image/app.js
```

`selfcheck.mjs` 会检查：`index.html` 引用的本地路径（CSS/JS）是否真实存在、页面是否含任何 `http(s)://` 外部资源引用（仅 `http://127.0.0.1` 静态服务器自身地址不算外部资源）。浏览器端真实编解码需在浏览器里手动验证；本目录未引入 node-canvas，不安装任何全局包。
