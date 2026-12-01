# 高级图片工具（image-pro）

纯浏览器本地高级图片处理：裁剪（x/y/w/h）、旋转（任意角度）、加边框（颜色+宽度）、PNG/JPG/WebP 互转，支持多文件逐张处理、进度、预览与下载。图片全程留在浏览器，不开 wasm、不发网络请求、无外部资源引用。

## 文件

- `index.html` — 页面（复用 `../../assets/styles.css` 与 v1 通用类）
- `app.js` — 全部逻辑：解码 / 裁剪 / 旋转 / 边框 / 编码 / 进度 / 预览 / 下载 / 样例载入
- `verify-browser.mjs` — 真实浏览器验收脚本（playwright-core + 本机 Chrome）
- `selfcheck.mjs` — 静态自检（本地引用存在性、无外链、无网络 API、DOM id 交叉检查）
- `magick-install-eval.log` — `@imagemagick/magick-wasm` 集成评估日志（安装成功，但体积过大遂降级，见下）
- `verify-run.log` — 真实浏览器验收控制台日志
- `final-checks.log` — 语法检查 + 静态自检日志
- `_verify_out/` — 真实验收产物（单张/批量 WebP 与 verify-result.json）

页面入口：`tools/image-pro/index.html`。注册表由 Lead 统一添加，本目录不改 `tools/registry.js`。

## 用法

1. 从项目根目录启动本地静态服务器：
   ```bash
   python -m http.server 8080
   ```
   访问 `http://127.0.0.1:8080/tools/image-pro/index.html`。
2. 点击/拖放选择多张图片，或点「填入样例」加载只读样例 `../../samples/sample.png`。
3. 设置参数：
   - 裁剪：勾选「启用裁剪」，x/y 为左上角坐标，w/h 为区域宽高；w/h 填 0 表示延伸到图片右/下边缘。
   - 旋转：角度（度，正值为顺时针）；90°/180°/270° 等直角做无损像素翻转，非直角用 Canvas 高质插值并 `Math.ceil` 扩边。
   - 边框：颜色 + 每侧像素宽度；输出画布尺寸 = 旋转后尺寸 + 2×边框宽度。
   - 格式：PNG / JPG / WebP；质量对 JPG/WebP 生效，PNG 忽略。
4. 点「开始处理」：逐张处理，进度条按张推进；结果表格每行可点预览、可单张下载，「全部下载」按 180ms 间隔触发。
5. 「填入样例」仅读取项目内的 `samples/sample.png`，不修改样例文件。

## 实现与降级说明

任务要求优先尝试 `@imagemagick/magick-wasm`。实际在**系统临时目录**安装评估（未改项目根 `package.json` / `package-lock.json` / `node_modules`）：

```
npm install @imagemagick/magick-wasm --no-audit --no-fund
added 1 package in 3s
EXIT=0
```

安装体积（`magick-install-eval.log` 实测）：

| 文件 | 字节 |
|---|---:|
| `dist\x64\magick.wasm` | 15,867,133 |
| `dist\x86\magick.wasm` | 15,488,888 |
| `dist\index.js` | 420,784 |
| `dist\index.umd.cjs` | 332,717 |
| `NOTICE` | 221,910 |
| `index.d.ts` | 129,426 |

单个 wasm 引擎约 15.9MB（还需 333–421KB JS glue），而本工具用 Canvas `drawImage` + `toBlob` 即可完成同样的裁剪/旋转/边框/格式转换，且 `createImageBitmap` 解码后的 ImageBitmap 可直接绘制。为避免给静态站点新增 16MB 引擎和相应加载时间，本工具按任务允许的降级路径实现为 Canvas 方案。可证实的功能等价性见下方浏览器验收：裁剪/旋转/边框/格式互转/批量/预览/下载全部具备并通过头校验与解码尺寸断言。

## 真实浏览器验收（已跑）

脚本：`tools/image-pro/verify-browser.mjs`

- 启动本地静态服务器 `127.0.0.1:8084`，用 `playwright-core` 打开本机 Chrome：`C:\Program Files\Google\Chrome\Application\chrome.exe`。
- 单张流程：点「填入样例」→ 旋转 90° + 10px 白色边框 + 输出 WebP → 下载 → 字节头/尺寸校验。
- 批量流程：`samples/sample.png` + `samples/sample.jpg` 两文件 → 同参数 → 逐张下载校验。
- 裁剪+非直角旋转：`crop(40,20,300,200)` + 30° + 5px 边框 + WebP → 下载 → 按四角投影公式断言尺寸。
- 并发门禁：运行中再次调用 `window.__imagePro.processAll()` 应返回 `already-running`，结果数保持 2，按钮最终恢复可用。
- 参数错误：非法旋转角度触发失败态文案与进度条，按钮恢复可用。
- 断言：输出字节数 > 0；前 4 字节 `RIFF`；第 8–11 字节 `WEBP`；单张/批量解码尺寸 = 380×660；`pageerror` 与 `console error` 均为 0。

### 实测数字

| 项 | 值 |
|---|---|
| 输入磁盘字节 sample.png | 3,802 B |
| 输入磁盘字节 sample.jpg | 21,003 B |
| 样例按钮生成的 File 字节 | 9,884 B（样例 PNG 经 Canvas 重编码成 PNG） |
| 单张输出字节 | 7,930 B |
| 单张文件头 | `RIFF` + `WEBP` ✅ |
| 单张输出尺寸 | 380×660（期望 360×640 旋转 + 每侧 10px 边框）✅ |
| 批量文件数 | 2（sample.png + sample.jpg） |
| 批量成功 / 失败 | 2 / 0 |
| 批量输出字节 | 第 1 张 7,930 B；第 2 张 9,218 B |
| 批量文件头 | 两张均 `RIFF` + `WEBP` ✅ |
| 批量输出尺寸 | 两张均 380×660 ✅ |
| 裁剪+30°旋转 | `crop(40,20,300,200)` + 30° + 5px 边框 → 4,722 B，`RIFF`/`WEBP`，370×334（符合四角投影公式）✅ |
| 并发门禁 | 第二次调用返回 `already-running`，结果数 2，按钮恢复可用 ✅ |
| 参数错误分支 | 状态 `error`，进度文案含「参数错误」，按钮恢复可用 ✅ |
| `pageerror` 数 | 0 |
| `console error` 数 | 0 |

产物与机器可读报告：

- `_verify_out/single_out.webp`
- `_verify_out/batch_1_out.webp`
- `_verify_out/batch_2_out.webp`
- `_verify_out/verify-result.json`
- `verify-run.log`（真实控制台日志）

复跑命令（项目根目录）：

```bash
node --check tools/image-pro/app.js
node --check tools/image-pro/verify-browser.mjs
node tools/image-pro/verify-browser.mjs
```
