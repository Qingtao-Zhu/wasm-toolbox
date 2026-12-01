# PROGRESS — 浏览器端 WASM 工具箱 v1（第一轮）

## 0. 现场与开工自检（2026-12-01 21:16 +08:00）

- 工作区：`D:\wasm-toolbox`（本会话 cwd）。
- 已加载并遵循 `dsh-team-supervisor-loop` skill。
- `list_agents`：仅 `lead [running]`，本会话当前无其它团队成员。
- 现场文件：`BRIEF.md`、`run-round1.ps1`、`result-round1.txt`。
- Git：`git status` 报错 `fatal: not a git repository`，当前目录还不是仓库；按简报要求将先 `git init`。
- 工具链：node `v24.18.0`、npm `12.0.2`、python `Python 3.11.9`。
- 当前调用面：本会话提供 `subagent` / `subagent_fork` / `send_message` / `list_agents` / `wait_agent`，**未提供** `spawn_teammate` / `team_task_*` / `interrupt_agent`。

## 1. 多智能体机制可用性记录（如实）

- 已执行 skill 要求的开工自检，发现本机 DSH 当前工具面与 skill 中基于 0.2.1-rc.2 实测的接口不一致：
  - 有：根目录 `subagent`、`subagent_fork`；可用 `send_message` 续聊已创建的子代理；`list_agents`、`wait_agent` 可用。
  - 无：`spawn_teammate`、`team_task_create/list/get/update/claim/complete`、`interrupt_agent`。
- 因此不能原样使用 Team 看板 + CAS 状态机的监督循环；本轮**实际采用 DSH 原生 `subagent` 多智能体**：主智能体负责拆分/派活/整合/终审，四个分智能体并行写各自互斥目录，主智能体通过 `send_message` 做一轮纠偏和补充派活，交叉审阅由分智能体执行。
- 本文件后续按真实发生情况补记；不把 `subagent` 伪装成 Team。

## 2. 分工与产出

| 角色 | 负责范围 | 写入边界 | 产出 |
|---|---|---|---|
| A 站点外壳+注册表 | 首页、全站样式、注册表、README、本地依赖安装骨架 | `index.html`、`assets/**`、`tools/registry.js`、`README.md`、`package.json`、`package-lock.json`、`node_modules/**` | 已交付：`index.html` 去外链并保留隐私标语、`assets/app.js` 修复注册表 import 死链并转义、`assets/styles.css` 补拖拽/禁用/响应式状态、`README.md` 重写打开方式与目录说明 |
| B ffmpeg 工具 | ffmpeg.wasm 页面与本地 wasm 托管 | `tools/ffmpeg/**` | 已交付：`tools/ffmpeg/index.html`、`app.js`、`README.md`、`_selftest.js`、`_browser_test.js`、`vendor/`（4 文件，wasm 30.7 MB）；三功能（转 GIF/压缩/提音频）完成 |
| C 图片工具 | Canvas 图片压缩/格式转换页面 | `tools/image/**` | 已交付：`tools/image/index.html`、`app.js`、`README.md`、`selfcheck.mjs`；支持 PNG/JPG/WebP 互转、质量/缩放/仅缩小不放大、多选拖放、逐张进度、预览与下载 |
| D SQLite playground | sqlite-wasm 页面与本地 wasm 托管 | `tools/sqlite/**` | 已交付：`tools/sqlite/index.html`、`app.js`、`README.md`、`verify-node.mjs`、`verify-csv.mjs`、`verify-import.mjs`、`verify-browser.ps1`、`vendor/`（4 文件）；SQL 编辑/多语句执行/结果表格/CSV 导入/CSV+JSON 导出齐全 |
| Lead 主智能体 | git init、PROGRESS.md、派活、交叉审阅派活、整合终审、样例验收 | `PROGRESS.md`、`ACCEPTANCE.md`、可跨目录终审修改 | 已交付：git init（main）、四个分智能体派活、两轮交叉审阅派活与修复执行、favicon/首页巡检补丁、`samples/make_samples.py` + 3 个浏览器验收脚本 + 1 个站点巡检脚本、`.gitignore`、终审与里程碑提交 |

## 3. 交叉审阅与修复

- 分智能体 A 审阅意见 #3（统一拖放类名）被 Lead 采纳：图片工具 `tools/image/app.js` 原本在 `dragenter/dragover` 加 `.drag`，与 A 在 `assets/styles.css` 提供的统一状态类 `.drag-over` 不一致；Lead 已改为 `.drag-over`（`dragleave/drop` 同步移除），保持全站拖放状态类唯一。
- 分智能体 A 审阅意见 #1（ES module 路径）在首页已修复：`assets/app.js` 的 import 从错误的 `./tools/registry.js` 改为 `../tools/registry.js`，并在卡片渲染时做 HTML 转义。
- 分智能体 C 审阅意见 #1/#2（本地引用、无 CDN、需静态服务器）已由 Lead 纳入全站终审检查表；ffmpeg/sqlite 的 vendor 本地化已完成并通过静态自检。
- 分智能体 B 审阅意见 #1（补 favicon data URI 消除控制台 404）被 Lead 采纳：已在首页、ffmpeg/image/sqlite 四个 HTML 的 head 增加 `<link rel="icon" href="data:,">`。
- 分智能体 D 审阅意见 #1/#2（vendor 本地化与 CDN 残留扫描、拖放区 preventDefault/样式复位/键盘可达）已由 Lead 纳入终审检查表；三工具均通过静态扫描，拖放区均实现 preventDefault 与样式复位，image/sqlite 支持键盘触发（ffmpeg 使用可见 trigger）。
- **交叉审阅 A→D（只读）** 已完成并留痕：A 审阅 D 的 SQLite 页面，4 条打磨建议全部被 Lead 采纳并执行：
  1. `tools/sqlite/app.js` 拖放态 `.drag` → `.drag-over`，并补 `dragenter` + `dragleave` 子元素判定，消除拖放高亮闪烁。
  2. `tools/sqlite/app.js` 结果 table 外层包 `.table-wrap`（`overflow-x:auto`），防止窄屏撑破结果框。
  3. `tools/sqlite/README.md` 打开方式改为 `python -m http.server 8080` 置顶，`npx serve` 标注离线不推荐。
  4. 离线承诺、面包屑链接、按钮 disabled 状态均判定通过，无致命 bug。
- **交叉审阅 D→C（只读）** 已完成并留痕：D 审阅 C 的图片工具，发现 2 个必须修的逻辑 bug + 3 个打磨项，全部已由 Lead 修复：
  1. `tools/image/app.js` `decodeFile()`：原 `createImageBitmap(...).catch(...)` 在老浏览器里 `createImageBitmap` 不存在会同步抛 `ReferenceError`，使 `<img>` 回退失效；已改为 `Promise.resolve().then(...)` 包裹 + 存在性判断。
  2. `tools/image/app.js` `calcSize()`：原 `scale = 1` 导致取消「仅缩小不放大」也永远不能按 maxW/maxH 放大；已改为 `scale = Infinity`，无约束时回落 1。
  3. `tools/image/index.html`：两个结果表容器补 `class="table-wrap"`（窄屏横向滚动）。
  4. `tools/image/app.js` `outputName()`：输出名加序号去重（避免同名不同目录图片批量下载覆盖）。
  5. `tools/image/README.md`：页面入口改为直观的 `tools/image/index.html`。

## 4. 主智能体整合结论

- 四个分智能体全部交付、无写区冲突（A/B/C/D 各自边界互斥，Lead 独占根目录文档与 `samples/**`），未做 git 操作、未全局装软件、未碰 DSH 插件/设置。
- 整合动作：修复首页注册表 import 死链与转义；统一全站拖放状态类为 `.drag-over`；四个 HTML 补 `data:,` favicon 消除 404；把 A→D 与 D→C 两轮交叉审阅意见全部落到代码；新增 `.gitignore` 排除 `node_modules/` 与临时产物。
- 全站巡检（`node samples/verify-site.mjs`）：17 个页面/资源全部 HTTP 200；首页 3 张工具卡片链接正确；隐私标语「文件不出浏览器：所有处理都在本地完成」可见；控制台 0 错误。
- 离线承诺核对：ffmpeg 与 SQLite 的 wasm 引擎全部本地 vendor 托管（ffmpeg 约 30.75 MB、SQLite wasm 879084 B）；ffmpeg vendor 内两处 CDN 回退已 patch；页面运行代码无 CDN 外链；图片工具纯 Canvas 无网络 API。
- 本地 git：`git init -b main` 已建仓；终审通过后做里程碑提交（见文末提交记录）。未添加任何 remote，未推送。

## 5. 工具状态与真实样例验证

| 工具 | 状态 | 真实样例 | 结果 |
|---|---|---|---|
| 站点外壳 + 注册表 | **完成** | `samples/verify-site.mjs` 本地服务器 + Chromium 巡检 | 17 资源 200、3 卡片、隐私标语、0 控制台错误 → 通过 |
| ffmpeg（转 GIF / 压缩 / 提音频） | **完成**（三件全做，无卡点） | `tools/ffmpeg/_browser_test.js`：浏览器用 lavfi 生成 2s 带音轨 mp4（51469 B），走页面 UI 依次三功能 | GIF 341 KB（24 帧/12fps/480×360）；压缩 45.1 KB（x264+AAC）；音频 32.8 KB（mp3 44.1kHz mono 128kbps）；三者进度 100%、预览+下载存在，`SUMMARY {"gif":true,"compress":true,"audio":true}` → 通过 |
| 图片（压缩 + PNG/JPG/WebP 互转） | **完成** | `samples/verify-image.mjs`：`sample.png` + `sample.jpg` 多选转 WebP；`sample.png` 转 JPG | 多文件“成功 2 张，失败 0 张”；WebP 5608 B（RIFF/WEBP 头正确）；JPG 13596 B（FF D8 FF 头正确）；0 控制台错误 → 通过 |
| SQLite playground | **完成** | `samples/verify-sqlite-browser.mjs`：示例 SQL + 导入 `samples/students.csv`（含引号/逗号/中文）+ 导出 CSV/JSON；另有 Node 层 3 个 verify 脚本 | 引擎 SQLite 3.54.1；示例 SQL“4 语句 3 行”；导入“表 students 3 行 4 列”，查询首行 `1 Alice 95.5 hello, world`；CSV 带 BOM+表头、JSON 可解析；Node 层 CSV 10/10、端到端导入 `ok:true` → 通过 |

详细结果与复跑命令见 `ACCEPTANCE.md`。样例素材由 `samples/make_samples.py` 生成并保留。

## 6. 已知问题清单

1. **必须用静态服务器**：ES Modules 与 wasm 的 `fetch` 在 `file://` 下会被浏览器跨源策略拦截；打开方式固定为 `python -m http.server 8080` → `http://localhost:8080/`。README 与各工具 README 已写明。
2. **ffmpeg 引擎体积大**：`tools/ffmpeg/vendor/ffmpeg-core.wasm` 约 30.7 MB，首次加载需几秒（本地磁盘，无网络）；属 ffmpeg.wasm 固有限制。
3. **ffmpeg 控制台残余日志**：编码完成时 ffmpeg 会打印 `Aborted()`（wasm 正常回收路径），不影响输出文件；验证脚本里 `PAGE ERRORS` 仅此一类，结果判定通过。
4. **SQLite 为内存库**：`:memory:`，刷新页面数据清空；未启用 OPFS（会要求 COOP/COEP 头，与通用静态服务器不兼容）。符合 playground 定位。
5. **验证脚本依赖本机 Chrome**：`tools/ffmpeg/_browser_test.js`、`samples/verify-*.mjs` 用 `playwright-core` + `C:\Program Files\Google\Chrome\Application\chrome.exe`；换机器需改 `executablePath` 或改用 playwright 自带 chromium。`playwright-core` 是 devDependency，不进入页面运行依赖。
6. **README 顶部 npx 提示**：主 README 推荐 `python -m http.server`，`npx serve` 仅作备选（首次联网拉包）；SQLite README 已同步此口径。
7. **npm 镜像**：本轮 vendor 与 devDependency 安装使用 npmmirror（`--registry=https://registry.npmmirror.com`），`package-lock.json` 已锁定版本。

## 7. 中断与收尾记录

- 本轮未发生模型额度耗尽、报错中断或用户叫停；四个分智能体与两轮交叉审阅均正常完成。
- 验证脚本调试中出现过 3 次可恢复的小问题（验收脚本 DOM id 猜错、`.wasm` 用 `goto` 触发下载、`about:blank` 上相对 fetch 无基准 URL），均由 Lead 就地修正脚本后复跑通过，不影响交付物。
- 里程碑提交：本地 main 分支 `11906bb feat: WASM Toolbox v1 - local ffmpeg/image/sqlite tools with registry shell`（45 文件，39105 行），无 remote、未推送。LF→CRLF 警告是 Windows git 的换行归一化提示，不影响内容。
- 后续补记：v1 文档校验提交 `31d2630 docs: record milestone commit hash in PROGRESS`。

---

# R2 — WASM 工具箱第 2 轮

## R2.0 开工自检与模型/额度（2026-12-02T00:52:21+08:00 起）

- 工作区：`D:\wasm-toolbox`，只动本目录；第 1 轮全部约定继续有效（纯前端本地处理、文件不出浏览器、引擎本地托管不靠 CDN、加工具=注册表加一条+加页面）。
- 已加载 skill `dsh-team-supervisor-loop`；实测 `list_agents` 仅 `lead [running]`，本会话工具面仍无 `spawn_teammate` / `team_task_*` / `interrupt_agent`（与 v1 一致）。按 BRIEF-R2 要求用 DSH 原生 `subagent`，**不把 subagent 伪装成 Team**。
- Git 开工状态：分支 main，HEAD `31d2630`；工作区有未跟踪的 `BRIEF-R2.md`、`BRIEF-RECOVERY.md`、`run-round2.ps1`、`result-round2.txt`、`push-v1.err` 及已修改的 `result-round1.txt`（均非本轮交付物，保留不动）。
- 免费优先：本轮按 BRIEF-R2 先用 x0.00 免费模型 `hy4flash-free`。后台计划任务 `muse-wasm-toolbox-r2`（run-round2.ps1 → run-ask.ps1，provider=workbuddy，model=hy4flash-free）于 00:52 启动，输出 `result-round2.txt`；当前读到 `ACCEPTED {"accepted":true}`，尚未见额度/限流信号。稍后若捕获到平台额度耗尽信号，将在此节补记：时间点、信号原文、切换后的付费模型名（DeepSeek Flash），并继续干完不停。
- npmmirror 连通性实测：`jq-wasm` / `@viz-js/viz` / `@imagemagick/magick-wasm` 三个 registry 元数据请求均 HTTP 200，可本地取包。

## R2.1 分工与写入边界

| 角色 | 负责范围 | 唯一写入边界 | 状态 |
|---|---|---|---|
| E `agent-e-jq` | jq 演练场（jq.wasm / 本地降级 + 浏览器验收） | `tools/jq/**` | 并行进行中 |
| F `agent-f-graphviz` | Graphviz DOT→SVG（viz.js wasm + 浏览器验收） | `tools/graphviz/**` | 并行进行中 |
| G `agent-g-imagemagick` | 高级图片工具（magick.wasm 或 Canvas 降级 + 批量验收） | `tools/image-pro/**` | 并行进行中 |
| H `agent-h-debt` | SQLite OPFS 持久化 + 本地启动说明页 | `tools/sqlite/**`、`tools/local-start/**` | 并行进行中 |
| Lead `lead` | 注册表/首页/README 整合、交叉审阅派活、全站巡检、PROGRESS/ACCEPTANCE、本地 git 提交 | 根目录文档、`tools/registry.js`、`index.html`、`assets/**`、`samples/**` | 进行中 |

- 写区互斥：E/F/G/H 各自目录互不重叠；Lead 只动根目录外壳与文档，待子代理交付后只读审阅、必要时经 `send_message` 让其自行修正，避免覆盖。
- Lead 已完成的外壳改动：`tools/registry.js` 由 3 张卡扩展到 8 张（新增 jq / graphviz / image-pro / local-start，SQLite 描述补 OPFS）；`index.html` meta/英雄区文案补 jq 与 Graphviz；`README.md` 目录结构与 R2 进度提示更新。

## R2.2 交叉审阅与修复

**审阅安排**：主会话（`session-9a943dc8`）派三轮只读交叉审阅 E→F（jq 审 graphviz）、F→G（graphviz 审 image-pro）、G→E（image-pro 审 jq），外加 Lead 终审；写区互斥不变，审阅者只读、被审者改自己目录。

**如实说明**：主会话在把审阅原话落盘前以 `REASON error` 结束，`result-round2.txt` 只剩摘要（"G 已交付并通过浏览器验收""G 返工完成并通过更严格的验收""E/F/G 三个代理均已交付并核验通过"）。因此下表条目**按工作区可核实证据重建**（文件时间线、脚本体积差、脚本内断言项、结果 JSON 字段），每条都标了证据；没有证据的推测一律不写。

| # | 发现 / 问题 | 修复与现状 | 证据 |
|---|---|---|---|
| 1 | **G 返工**：image-pro 首版验收只覆盖「单张 + 批量 90° 旋转」，边界与失败路径没被验证 | 验收脚本重写扩面，`app.js` 同步调整；重跑 `VERIFY_EXIT=0`、`ok:true` | `verify-browser.mjs` 9,371 B → **15,006 B**（1:02:15 落盘）；`_verify_out/verify-result.json` 1,755 B → **2,665 B**；`app.js` 1:01:10 最后落盘；`README.md` 1:02:24 补降级说明与实测数字 |
| 2 | G 返工新增①**非直角旋转**必须按四角投影算尺寸，不能只对 90° 特判 | `crop(40,20,300,200)` + 30° + 5px 边框 → 断言输出 **370×334**（`dimsOk:true`） | `_verify_out/verify-result.json` → `cropRotate.outputDims = {370,334}`，`expectedDims` 一致；产物 `crop_rotate_out.webp` 4,722 B |
| 3 | G 返工新增②**并发门禁**：处理中重复点击会重入、结果错乱 | 运行中再调 `window.__imagePro.processAll()` 返回 `already-running`，结果数保持 2，按钮最终恢复可用 | 同上 → `concurrency: {second:"already-running", results:2, runBtnDisabled:false}` |
| 4 | G 返工新增③**参数校验失败路径**：负数裁剪曾静默产出空图 | 负数裁剪 → 失败态文案「参数错误：裁剪参数不能为负数（0%）」，进度条归 0，按钮恢复 | 同上 → `paramError.progressText` / `progressWidth:"0%"` |
| 5 | E→F（graphviz）：**错误态必须清干净**，语法错时不能留着上一次的 SVG 和可用下载按钮 | 语法错清空旧 SVG、禁用下载；错误区显示 viz 原文 | `tools/graphviz/verify-result.json` → `errorText:"解析错误：syntax error in line 1 near '}'"` |
| 6 | E→F（graphviz）：**中文标签要逐字校验**，不能只看"有 svg 就算过" | 断言 DOM 文本含 `阶段一/阶段二/开始/处理/校验/完成/进入下一阶段` | 同上 → `chineseLabelsPassed:true`、`svgOutputBytes:3149` |
| 7 | F→G / G→E：**离线承诺要可量化**，不能靠"我检查过了" | graphviz 验收统计非本机请求数；image-pro 验收统计 `httpErrors` | graphviz → `externalRequestCount:0`；image-pro → `httpErrors:[]` |
| 8 | G→E（jq）：**错误定位断言太松**（错误区可见即通过，没要求列号） | 断言收紧为 `/列/.test(errorLocation)`，实测「第 1 行，第 35 列」 | `tools/jq/verify-browser.mjs` L176 断言；`verify-result.json` → `errorLocation:"第 1 行，第 35 列"` |
| 9 | H 的 OPFS 实现坑（审阅确认）：sqlite-wasm 的 `opfs` VFS 依赖 `Atomics.wait()`，**主线程初始化报 `Missing required OPFS APIs.`** | 引擎与 OPFS 全放进 Worker（`tools/sqlite/sqlite-worker.mjs`），主线程只走 Promise RPC；无 COOP/COEP 时明确降级 `:memory:` 并在页面提示 | `tools/sqlite/README.md` L39「实现要点」；本轮 OPFS 验证 `storageMode:"opfs"`、`rowsAfterReload:3` |
| 10 | image-pro 引擎选型：`@imagemagick/magick-wasm` 实测体积过大 | 按 BRIEF 允许的降级条款改用 Canvas（`drawImage`/`toBlob`/`createImageBitmap`）实现同等功能，**不假装用了 magick** | `tools/image-pro/magick-install-eval.log`：`magick.wasm` **15,867,133 B**（x64）/ **15,488,888 B**（x86）+ glue 333–421 KB；README「实现与降级说明」列全表 |

## R2.3 各工具状态与真实样例

全部数字为 **2026-12-02 01:23（+08:00）本轮收尾会话 fresh 复跑**的一手输出，非沿用主会话记录。四个新工具 + 两个 v1 欠账项全部通过。

| 工具 | 状态 | 验证脚本 | 输入 | 输出与校验 | 控制台错误 | 结果 |
|---|---|---|---|---|---|---|
| jq 演练场 | **完成**（无降级，真 jq.wasm） | `node tools/jq/verify-browser.mjs` | 样例嵌套 JSON **178 B**；表达式 `.users[] \| {name, score: .score * 2}` | 输出 **83 B**，`JSON.parse` 通过，`[{Alice,84},{Bob,38},{Carol,14}]`；下载 `jq-result.json` 83 B 同值；错误定位「第 1 行，第 35 列」+ stderr `syntax error, unexpected end of file, expecting '}'`；引擎徽标 `本地引擎 jq jq-1.8.2`；`jq.wasm` **928,824 B**，magic `00 61 73 6d 01 00 00 00` | console **0** / pageerror **0** | ✅ 通过 |
| Graphviz | **完成**（viz.js 16.1.0，wasm 本地） | `node tools/graphviz/verify-browser.mjs` | DOT **374 B**（中文 + 2 个 subgraph cluster） | SVG **3,149 B**，下载文件 3,149 B 且含 `<?xml ...?>` + `<svg`；中文标签逐字命中；语法错 `digraph { a -> }` → 「解析错误：syntax error in line 1 near '}'」；外部请求 **0**；`viz.wasm` **1,004,108 B**，magic `0061736d01000000` | console **0** / pageerror **0** | ✅ 通过 |
| 高级图片工具 | **完成**（Canvas 降级，理由见 R2.2 #10） | `node tools/image-pro/verify-browser.mjs` | `samples/sample.png` 3,802 B + `samples/sample.jpg` 21,003 B；参数：90° + 10px 边框 + WebP；另跑 crop(40,20,300,200)+30°+5px | 单张 `single_out.webp` **7,930 B**；批量 `batch_1_out.webp` **7,930 B** / `batch_2_out.webp` **9,218 B**，成功 2 失败 0；裁剪旋转 `crop_rotate_out.webp` **4,722 B**；全部头校验 `RIFF`+`WEBP` 通过，解码尺寸 380×660 / 370×334 与期望一致；并发门禁 `already-running`；负数裁剪报「参数错误：裁剪参数不能为负数」 | console **0** / pageerror **0** | ✅ 通过 |
| SQLite OPFS 持久化（v1 欠账） | **完成**（真持久化，非假装） | `node tools/sqlite/verify-opfs-browser.mjs`（自带 `serve-opfs.mjs`，端口 8082） | `CREATE TABLE opfs_probe` + 插入 3 行 → `SELECT COUNT(*)` | **刷新前 3 行 → reload 后 3 行**，`persisted:true`；`storageMode:"opfs"`，`storageDetail:"/wasm-toolbox.sqlite3（VFS opfs，Worker 线程）"`；响应头 `COOP: same-origin` / `COEP: require-corp`；能力检测 `crossOriginIsolated:true, sharedArrayBuffer:true, opfs:true, opfsVfs:true`；徽标「SQLite 3.54.1 · OPFS 持久库」刷新前后一致 | console **0** / pageerror **0** | ✅ 通过（**刷新后数据保留**） |
| 本地一键启动说明页（v1 欠账） | **完成** | `node tools/local-start/verify-page.mjs` | 页面 DOM 断言 + 全页截图 | `ok:true`：`title=本地一键启动 · WASM Toolbox`；favicon data URI；`.tool-page/.crumb/.tool-head/.local-note/.panel` 齐全；三块命令原文（file:// CORS 报错、`python -m http.server 8080`、`node tools/sqlite/serve-opfs.mjs`）全部命中；外链 **0**；截图 `tools/local-start/preview.png` **172,547 B** | console **0** | ✅ 通过 |
| 站点外壳 / 注册表 | **完成**（7 张卡） | `node samples/verify-site.mjs` | 本地静态服务器 8203 + 首页 | **31 个资源全部 HTTP 200**；首页卡片 **7** 张，href 指向 ffmpeg / image / sqlite / jq / graphviz / image-pro / local-start；隐私标语「文件不出浏览器：所有处理都在本地完成」可见 | console **0** | ✅ 通过 |

## R2.4 全站巡检与已知问题

**巡检复跑**：`node samples/verify-site.mjs` → `SUMMARY {"all200":true,"cards7":true,"privacy":true,"noErrors":true}`，`resource failures: none`，`console errors: none`。脚本本轮已从 v1 的 3 卡/17 资源升级到 **7 卡 / 31 资源**，新增 jq、graphviz、image-pro、local-start 四组页面与 vendor 资源以及 sqlite 的 `serve-opfs.mjs`、`sqlite-worker.mjs`。

**已知问题**（R2 新增 5–9，v1 的 1–4 仍然有效）：

1. **必须用静态服务器**：ES Modules 与 wasm 的 `fetch` 在 `file://` 下被跨源策略拦截。普通启动 `python -m http.server 8080`；已新增「本地一键启动说明」页（卡片注册在首页第 7 位），把 file:// 报错原文与两条启动命令写在页面上。
2. **OPFS 需要专用服务器**：普通 `python -m http.server` 没有 COOP/COEP → 页面明确降级为 `:memory:` 并在 `storage-hint` 提示「数据仅存内存」，功能不残。要持久化必须 `node tools/sqlite/serve-opfs.mjs`（8082）。这是浏览器 `SharedArrayBuffer` 的硬要求，不是实现偷懒。
3. **ffmpeg 引擎体积**：`ffmpeg-core.wasm` 32,232,419 B，首次加载数秒（本地磁盘，无网络）。
4. **ffmpeg 控制台残余日志**：编码完成时的 `Aborted()` 是 wasm 正常回收路径，不影响输出。
5. **Graphviz 字体警告**：样例的 `fontname="Microsoft YaHei"` 会触发字体度量 warning，只进日志不进错误区，中文标签渲染与下载均正常；换系统已有中文字体名可消除。
6. **image-pro 是 Canvas 而不是 ImageMagick**：magick.wasm 单个 15.9 MB，按 BRIEF 降级条款走 Canvas；功能等价性由头校验 + 解码尺寸断言 + 批量/并发/失败路径覆盖，但**不是** ImageMagick 的完整滤镜集（例如没有色彩空间转换、没有 IM 的 morph 类操作）。
7. **jq 下载语义**：单输出下载该值本身，多输出下载数组；与终端 `jq` 的 NDJSON 流不同，页面上以 JSON 数组呈现。
8. **验证脚本依赖本机 Chrome**：`playwright-core` + `C:\Program Files\Google\Chrome\Application\chrome.exe`（可用 `CHROME_PATH` 覆盖，仅 OPFS 脚本读了该环境变量）。`playwright-core` 是 devDependency，不进页面运行依赖。
9. **验收产物入库**：`tools/*/verify-result.json`、`tools/image-pro/_verify_out/*.webp`、`tools/local-start/preview.png` 作为证据随仓库提交（体积小）；`*.log` 默认忽略，但 `tools/image-pro/*.log`（magick 体积评估、verify 跑批、final-checks）已用 .gitignore 例外保留，因为降级理由依赖它们。

## R2.5 免费额度与模型切换（实测信号）

| 时间（+08:00） | 事件 | 信号原文 / 证据 |
|---|---|---|
| 00:52 起 | 主会话 `session-9a943dc8` 用免费模型 `workbuddy/hy4flash-free` 开跑 | `result-round2.txt` → `MODEL {"provider":"workbuddy","model":"hy4flash-free"}`、`ACCEPTED {"accepted":true}` |
| 主会话期间 | **账号「#」被限流，插件池自动切到池内另一个账号「燕子」继续回答**（性质：单账号限流 + 池内自动切换，不是整体额度耗尽） | 该会话文本首行原文：`[dsh-connect-workbuddy] 「#」被限流，已改用池中另一个账号回答` |
| 01:04:44 | 两账号余额快照（只读接口，未签到、未点测试、未改设置） | `balances-before.txt`：`# 1018.51` / `燕子 1012.00` |
| 01:05 左右 | 主会话在写完最终文档前以 `REASON error` 结束（**已跑 727,464 ms**，构建全部完成） | `result-round2.txt` → `TURN_MS 727464`、`REASON error`，`TEXT` 末尾为「我派的第三轮审阅 G→E（jq）还没回…」 |
| 01:09 左右 | 收尾重试 1：仍用 `hy4flash-free` | `result-round2b.txt` → `TURN_MS 915`、`REASON error`、`TEXT>>> (empty)`（915 ms 内空返回，免费池本轮整体推不动） |
| 01:22 起 | 收尾重试 2：改用 **`deepseek-account/deepseek-flash`（付费）**，即本轮收尾会话 `session-d5ea6cd4` | `result-round2b2.txt` → `MODEL {"provider":"deepseek-account","model":"deepseek-flash"}`、`ACCEPTED {"accepted":true}`；本轮全部验证与文档由该会话产出 |

**结论**：免费额度侧不是"用完了"，是**免费池连不上/空返回**（915 ms 空 TEXT），属于无法继续推进的信号；本轮**已动用付费模型 `deepseek-flash`** 完成收尾，没有触发 `QUOTA_BLOCKED`。免费额度是否还有剩余本次未再探测（不额外烧额度）。

## R2.6 提交记录

- 本地 main 分支提交：**`36f1a4d feat: WASM Toolbox R2 - jq/graphviz/image-pro/local-start + sqlite OPFS`**（48 文件，+6911 / −109）。
- 含：`tools/jq/**`、`tools/graphviz/**`、`tools/image-pro/**`、`tools/local-start/**`、`tools/sqlite/**`（OPFS：`sqlite-worker.mjs` + `serve-opfs.mjs` + `verify-opfs-browser.mjs`）、`tools/registry.js`（3→7 卡）、`index.html`、`README.md`、`samples/verify-site.mjs`（17→31 资源）、`PROGRESS.md`、`ACCEPTANCE.md`、`.gitignore`、`BRIEF-R2.md`、`BRIEF-R2B.md`。
- **无 remote、未 push**；`result-round1.txt` 是 v1 已跟踪文件，本轮未纳入本次提交（工作区仍保留其本地改动）。
- 运维产物（`result-round2*.txt`、`result-bal.txt`、`balances-before.txt`、`run-round2*.ps1`、`run-bal.ps1`、`BRIEF-RECOVERY.md`、`BRIEF-BAL.md`、`push-v1.*`）已加入 `.gitignore`，不入库；`tools/image-pro/*.log` 用例外保留为降级证据。
- 换行 LF→CRLF 警告是 Windows git 的归一化提示，不影响内容。

