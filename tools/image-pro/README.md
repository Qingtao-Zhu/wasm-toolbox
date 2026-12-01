# 高级图片工具（image-pro）

纯浏览器本地高级图片处理：裁剪（x/y/w/h）、旋转（任意角度）、加边框（颜色+宽度）、PNG/JPG/WebP 互转，另含 ImageMagick 独有能力（色彩空间转换 sRGB→Gray、形态学 erode/dilate、文字注释 annotate），支持多文件逐张处理、进度、预览与下载。图片全程留在浏览器，零 CDN、零外链。

## 引擎架构

- **主引擎：`@imagemagick/magick-wasm 0.0.46`**（wasm 真引擎）。glue 经 esbuild 打包为单文件 `vendor/magick-wasm.mjs`（ESM, browser, es2020），wasm 本地落盘 `vendor/magick.wasm`；页面加载时 `Magick.initialize` 等价入口 `initializeImageMagick(new URL('./vendor/magick.wasm', import.meta.url))` 显式指定本地路径，不 fetch 自身 URL、零猜错。
- **架构配对红线（实测踩坑）**：`initializeImageMagick` 必须配 **x86** 的 `magick.wasm`（vendor 内即 x86 版）；若换 x64 wasm 必须改用 `initializeImageMagickx64`，否则报 `LinkError: Import #123 "a" "pb": function import requires a callable`。
- **初始化冒烟测试**：加载成功后再用 1×1 白色图 read+write PNG 验证引擎真实可用，避免「wasm 加载成功但实例化失败」的假就绪。
- **回退引擎：Canvas**（drawImage + toBlob）。magick 初始化/冒烟失败 → 自动回退 Canvas，UI 徽标同步显示；也可手动 `window.__imagePro.setEngine('canvas')` 强制回退、`setEngine('magick')` 切回。
- **引擎徽标**：页面右上角实时显示「ImageMagick (wasm)」/「Canvas 回退」/「引擎加载中…」，data 属性 `body[data-image-pro-engine]`、徽标 `#engineBadge[data-engine]` 供脚本断言。

## vendor 文件（本地托管，总 16,361,623 B ≈ 15.6 MB）

| 文件 | 字节 | 说明 |
|---|---:|---|
| `vendor/magick.wasm` | 15,488,888 | ImageMagick x86 wasm 引擎（配 `initializeImageMagick`） |
| `vendor/magick-wasm.mjs` | 494,490 | esbuild 打包后的 glue（单文件 ESM，含 x86+x64 双工厂，运行时只走 x86） |

构建：`tools/image-pro/` 下 `node build-vendor.mjs`（esbuild bundle `node_modules/@imagemagick/magick-wasm/dist/index.js` → `vendor/magick-wasm.mjs`）。依赖装在 `tools/image-pro/` 本地（`package.json` + `node_modules/`，npm registry=npmmirror），不污染项目根。

## IM 独有能力（UI 可选，Canvas 回退时不生效）

参数区新增「ImageMagick 独有能力」下拉：

- **色彩空间转换：sRGB → Gray**（`img.grayscale(PixelIntensityMethod.Brightness)`）——验收判据：输出位图 R=G=B 像素占比从彩色基线 0.078 升至 1.0。
- **形态学：erode（腐蚀）/ dilate（膨胀）**（`img.morphology(new MorphologySettings(MorphologyMethod.Erode|Dilate, 'Square:3'))`）。
- **文字注释 annotate**（`img.settings.fontPointsize = 28; img.annotate(text, new MagickGeometry(0,0,w,40), Gravity.North)`），选中时显示注释文字输入框（≤60 字符）。

## 文件

- `index.html` — 页面（复用 `../../assets/styles.css`；全部界面文案带 `data-i18n="key"` 钩子，Lead 统一接线语言切换）
- `app.js` — 全部逻辑：magick 主引擎 / Canvas 回退 / 引擎徽标 / IM 独有能力 / 进度 / 预览 / 下载 / 样例载入 / i18n DICT
- `vendor/` — magick.wasm + magick-wasm.mjs（本地托管，见上表）
- `build-vendor.mjs` — esbuild 打包 glue 的构建脚本
- `package.json` / `node_modules/` — 目录本地依赖（@imagemagick/magick-wasm 0.0.46、esbuild 0.28.2）
- `verify-browser.mjs` — 真实浏览器验收脚本（playwright-core + 本机 Chrome，端口 8213）
- `verify-result.json` — 验收结果（目录根与 `_verify_out/` 下同内容）
- `_verify_out/` — 验收产物（magick/canvas 输出 WebP 与 verify-result.json）

页面入口：`tools/image-pro/index.html`。注册表由 Lead 统一添加，本目录不改 `tools/registry.js`。

## 用法

1. 从项目根目录启动本地静态服务器（如 `python -m http.server 8080`），访问 `tools/image-pro/index.html`。
2. 点击/拖放选择多张图片，或点「填入样例」加载只读样例 `../../samples/sample.png`。
3. 设置参数（裁剪/旋转/边框/格式/质量），按需选择 IM 独有能力（含 annotate 文字）。
4. 点「开始处理」：magick 引擎逐张处理（日志带 `[magick]` 标记），失败自动回退 Canvas（`[canvas]`）。
5. 引擎徽标实时反映当前引擎；初始化失败（catch）时自动落回「Canvas 回退」。

## 真实浏览器验收（已跑，verify-result.json ok=true）

脚本：`tools/image-pro/verify-browser.mjs`（`node tools/image-pro/verify-browser.mjs`，项目根目录执行）

- 启动本地静态服务器 `127.0.0.1:8213`，playwright-core + 本机 Chrome headless。
- **a) magick 主链路**：样例 → 90° 旋转 + 10px 边框 + WebP → 下载 → 头校验 `RIFF`/`WEBP` + 解码尺寸 380×660（640×360 转 + 每侧 10px）✅
- **b) IM 独有能力**：sRGB→Gray，输出 R=G=B 占比 0.0780 → 1.0000 ✅（尺寸保持 380×660）
- **c) 批量 + 失败路径 + 徽标**：sample.png + sample.jpg 批量 2/0 成功（头/尺寸全过）；负数裁剪触发「参数错误」失败态、按钮恢复、徽标保持 IM ✅
- **d) 强制回退**：`setEngine('canvas')` → 徽标变「Canvas 回退」，Canvas 路径再跑一张 done:2/0，日志含 `[canvas]` ✅
- **e) 错误口径**：pageerror 0、console error 0（magick 自身 stderr 不算）、HTTP ≥400 0 ✅

### 实测数字

| 项 | 值 |
|---|---|
| magick 单张输出 | 7,438 B（RIFF/WEBP，380×660）✅ |
| 灰度输出 | 4,224 B，灰度占比 1.0000（基线 0.0780）✅ |
| 批量输出 | 7,438 B / 8,750 B，均 RIFF/WEBP 380×660 ✅ |
| Canvas 回退输出 | 7,930 B（RIFF/WEBP，380×660）✅ |
| pageerror / console error / http error | 0 / 0 / 0 |

## 已知边界 / 遗留

1. `ColorSpace.Gray` 色彩空间 setter 路径未走（用 `grayscale()` 等价实现，验收判据等效）；如需真 ICC 色彩空间转换可后续接 `transformColorSpace`。
2. x64 wasm（15,867,133 B）未入 vendor（x86 15,488,888 B 已够用且必配 `initializeImageMagick`）；换 x64 需同步换 `initializeImageMagickx64`。
3. `img.settings.fontPointsize` 是 settings 属性赋值（不是方法）；annotate 依赖内置字体配置，当前默认字体下可用，自定义字体需 `Magick.addFont`。
4. wasm 首次加载约 15.5 MB，弱网首屏会慢；徽标「引擎加载中…」期间按钮可点但会走当前引擎状态。
