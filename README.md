# WASM Toolbox

浏览器端本地工具箱：把经典命令行引擎用 WebAssembly 搬进浏览器。文件全程留在本机浏览器处理，不上传服务器。

> 当前进度：v1 / R2 已完成；R3（Pandoc 文档转换 / ImageMagick 真 wasm 升级 / 二维码条码 / 正则可视化 / 全站中英 i18n / 统一测试套件）已完成，见 `PROGRESS.md` 与 `ACCEPTANCE.md` 的 R3 章节。当前首页 **10 张工具卡**（9 个工具 + 1 个启动说明页）。
>
> 一键复跑全部验收：`node tests/run-all.mjs`（逐工具 verify + 全站巡检 + i18n 验收，汇总报告落 `tests/`）。

## 打开方式（推荐）

项目用了 ES Modules 与本地 wasm，必须通过 HTTP 静态服务器打开（`file://` 会被浏览器的模块 / CORS 策略拦住）：

```bash
cd D:\wasm-toolbox
python -m http.server 8080
```

浏览器访问 `http://localhost:8080/`，按 `Ctrl+C` 停服务器。

备选：`npx serve .`（首次会联网下载 serve 包，离线场景不推荐）。

## 目录结构

```
D:\wasm-toolbox\
├─ index.html              首页：隐私标语 + 工具卡片（app.js 读注册表渲染）
├─ README.md
├─ assets\
│  ├─ styles.css           全站样式 + 工具页通用类
│  ├─ i18n.js              i18n 共享模块（SHARED_DICT + t/setLang/applyI18n，localStorage 键 wb-lang）
│  ├─ lang-switch.js       语言切换控件（注入每页顶栏，中英切换）
│  └─ app.js               读 tools/registry.js 渲染首页卡片
├─ tests\
│  ├─ run-all.mjs          一键复跑全部验收（R3 测试套件入口）
│  └─ reports\             汇总报告（JSON + 人类可读摘要各一份）
└─ tools\
   ├─ registry.js          工具注册表：TOOLS 数组，一个工具一条（10 条）
   ├─ ffmpeg\index.html    FFmpeg 视频工具（ffmpeg.wasm）
   ├─ image\index.html     图片压缩与格式转换（Canvas）
   ├─ sqlite\index.html    SQLite Playground（sqlite-wasm，OPFS 持久化可选）
   ├─ jq\index.html        jq 演练场（jq.wasm，实时求值）
   ├─ graphviz\index.html  Graphviz 画图（viz.js wasm，DOT → SVG）
   ├─ image-pro\index.html 高级图片工具（ImageMagick wasm 主引擎 + Canvas 回退）
   ├─ pandoc\index.html    文档转换（MD ↔ HTML / Docx，marked+docx+turndown）
   ├─ qrcode\index.html    二维码 / 条码（qrcode + bwip-js 生成，zxing 识别）
   ├─ regex\index.html     正则可视化（匹配高亮 + 分组树 + 铁路图）
   └─ local-start\index.html 本地一键启动说明页
```

每个工具页固定引用 `../../assets/styles.css`（从 `tools/<id>/index.html` 回退两级到项目根）。

## 本地依赖与离线承诺

- 运行期零网络依赖：wasm 引擎、JS、CSS 全部随项目放在本地，不引用任何 CDN。
- 页面加载后即可离线使用；已打开的工具页断网后继续工作。
- 唯一的外部前提是启动静态服务器：`python -m http.server` 用 Python 自带模块，不联网、不装包。
- 新增引擎必须下载到对应 `tools/<id>/vendor/` 本地托管，不允许运行时从公网拉取。

## 加新工具

1. 在 `tools/registry.js` 的 `TOOLS` 数组加一条：`id` / `name` / `description` / `href: './tools/<id>/index.html'` / `icon` / `tags`。
2. 新建 `tools/<id>/index.html`，引用 `../../assets/styles.css`，复用通用类：`.tool-page` / `.crumb` / `.tool-head` / `.local-note` / `.panel` / `.grid-2` / `.dropzone` / `.file-meta` / `label.field` / `.btn` / `.btn-row` / `.progress-*` / `.result-box` / `.log` / `.error` / `.hint` / `table`。
3. 引擎与依赖放 `tools/<id>/vendor/`，全部本地化。

## 禁止事项

- 禁止 CDN：HTML/JS/CSS 不得引用 unpkg、jsdelivr、cdnjs 等任何外部资源。
- 禁止把用户文件发往任何服务器：处理只走浏览器本地 API / wasm。
- 无 CDN 即无版本漂移——锁定的是项目内实际落盘的引擎文件。
