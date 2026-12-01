# FFmpeg 视频工具页（ffmpeg.wasm）

浏览器内的视频转 GIF、压缩视频、提取音频工具。所有文件处理都在浏览器内存（FFmpeg 虚拟文件系统）中完成，**不上传服务器**。

## 用法

1. 在项目根目录启动任意静态服务器，例如（Python 自带，无需额外安装）：
   ```bash
   python -m http.server 8080
   ```
   然后访问 `http://127.0.0.1:8080/tools/ffmpeg/index.html`。
   本页使用 `fetch()` 加载 wasm 引擎，直接以 `file://` 打开会被浏览器的跨源策略拦截，必须通过静态服务器访问。
2. 点击或拖放一个视频文件到选择区。
3. 按需调整参数，点击「生成 GIF」「压缩视频」或「提取音频」之一。
4. 首次执行会从本地 `vendor/` 加载约 31 MB 的 wasm 引擎；进度条跟随 ffmpeg 的 `progress` 事件。
5. 处理完成后在结果框预览，点下载按钮保存文件。

## 参数说明

- **GIF**：fps（1–60，默认 12）、宽度（默认 480，高度等比）、起止时间（0 表示从头/到末尾）。视频先抽帧缩放，再用 palettegen/paletteuse 生成高质量调色板 GIF；若该滤镜链失败会自动回退到简化参数。
- **压缩**：preset（ultrafast…veryslow）、CRF（0–51，默认 23）、可切换为目标视频码率（kbit/s）。视频编码 H.264（libx264）、音频 AAC，输出 mp4。
- **提取音频**：格式 mp3（libmp3lame）/ wav（pcm_s16le）/ m4a（AAC），码率 64–320 kbit/s（wav 无损，忽略码率）。

## vendor 文件来源

本地依赖通过项目根 `package.json` 安装：

- `@ffmpeg/ffmpeg` **0.12.15**（npm 包）→ `vendor/ffmpeg.js`（UMD 入口）、`vendor/814.ffmpeg.js`（webpack classWorker chunk）。
- `@ffmpeg/core` **0.12.10**（npm 包）→ `vendor/ffmpeg-core.js`、`vendor/ffmpeg-core.wasm`（dist/umd）。

来源目录：`node_modules/@ffmpeg/ffmpeg/dist/umd/`、`node_modules/@ffmpeg/core/dist/umd/`。

复制后对 vendor 文件做了两处**本地化修改**（仅去掉 CDN 回退、让 worker 在本页按 classic worker 正确加载）：

1. `vendor/ffmpeg.js`：`load({classWorkerURL})` 分支的 worker 类型从 `{type:"module"}` 改为 `{type:void 0}`，与 UMD chunk（使用 `importScripts`）匹配。
2. `vendor/814.ffmpeg.js`：默认 core URL 原为某公共 CDN 上的 `@ffmpeg/core@0.12.9` 地址，已改为本地 `./ffmpeg-core.js`（仅作兜底，正常路径由页面传入 blob URL）。

页面运行时 `fetch` 这三个本地文件，用 `toBlobURL` 转成 blob URL 后传给 `FFmpeg.load({coreURL, wasmURL, classWorkerURL})`。所有资源同域，离线可用。
