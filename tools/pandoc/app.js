// 文档转换页逻辑：MD→HTML / MD→Docx / HTML→MD，引擎 = vendor/vendor.js（本地打包的 marked + docx + turndown + gfm）
// 纯前端本地处理，零 CDN / 零外链。i18n：data-i18n 属性 + 本文件导出的 DICT（Lead 统一接线）。

const SAMPLE_MD = `# 项目周报（样例）

本样例覆盖 **粗体**、*斜体*、\`行内代码\` 与 [链接](https://example.com)。

## 本周完成

1. 完成登录模块重构
2. 修复表格分页越界

## 数据一览

| 指标 | 上周 | 本周 | 变化 |
|---|---|---|---|
| 访问量 | 1200 | 1560 | +30% |
| 转化率 | 3.2% | 4.1% | +0.9pt |

## 关键代码

\`\`\`js
function greet(name) {
  return \`hello, \${name}\`;
}
\`\`\`

## 待办

- [ ] 补齐单元测试
- 补充接口文档
- 评审性能方案
`;

const SAMPLE_HTML = `<!doctype html>
<html>
<body>
<h1>样例 HTML 文档</h1>
<p>包含 <strong>加粗</strong>、<em>斜体</em> 与 <code>inline code</code>。</p>
<table>
  <thead><tr><th>姓名</th><th>分数</th></tr></thead>
  <tbody><tr><td>小明</td><td>95</td></tr><tr><td>小红</td><td>92</td></tr></tbody>
</table>
<pre><code>const answer = 42;
console.log(answer);</code></pre>
<ul><li>第一项</li><li>第二项</li></ul>
</body>
</html>
`;

const state = {
  path: 'md2html',
  input: '',
  result: null,      // { kind: 'html'|'text'|'bytes', data, filename, mime, inBytes, outBytes }
  converting: false
};

const DICT = {
  zh: {
    'pandoc.title': '文档转换',
    'pandoc.subtitle': 'Markdown ↔ HTML ↔ Docx 本地互转：三条路径 MD→HTML、MD→Docx、HTML→MD。输入与输出都留在本机浏览器，不经过任何服务器。',
    'pandoc.engineBadge': '本地引擎已就绪',
    'pandoc.engineLoading': '引擎加载中…',
    'pandoc.input.title': '输入',
    'pandoc.input.path': '转换路径',
    'pandoc.input.text': '粘贴内容（MD 或 HTML，按所选路径解析）',
    'pandoc.path.md2html': 'Markdown → HTML',
    'pandoc.path.md2docx': 'Markdown → Docx',
    'pandoc.path.html2md': 'HTML → Markdown',
    'pandoc.drop.title': '拖放或点击选择文件',
    'pandoc.drop.hint': '支持 .md / .markdown / .html / .htm，读取后填入上方文本框',
    'pandoc.btn.convert': '开始转换',
    'pandoc.btn.sample': '填入样例',
    'pandoc.btn.clear': '清空',
    'pandoc.btn.download': '下载结果',
    'pandoc.btn.copy': '复制到剪贴板',
    'pandoc.output.title': '结果',
    'pandoc.output.waiting': '等待转换…',
    'pandoc.output.placeholder': '结果会显示在这里。',
    'pandoc.hint.input': '提示：MD→HTML 支持标题 / 表格 / 代码块 / 列表；MD→Docx 生成可编辑的 Word 文档；HTML→MD 保留表格与代码块结构。',
    'pandoc.hint.download': 'Docx 路径下载 .docx 文件；其余路径按对应扩展名下载。',
    'pandoc.log.title': '运行日志',
    'pandoc.log.initial': '日志：等待本地引擎初始化…'
  },
  en: {
    'pandoc.title': 'Document Converter',
    'pandoc.subtitle': 'Local Markdown ↔ HTML ↔ Docx conversion: MD→HTML, MD→Docx and HTML→MD. Everything stays in your browser.',
    'pandoc.engineBadge': 'Local engine ready',
    'pandoc.engineLoading': 'Loading engine…',
    'pandoc.input.title': 'Input',
    'pandoc.input.path': 'Conversion path',
    'pandoc.input.text': 'Paste content (MD or HTML, parsed per selected path)',
    'pandoc.path.md2html': 'Markdown → HTML',
    'pandoc.path.md2docx': 'Markdown → Docx',
    'pandoc.path.html2md': 'HTML → Markdown',
    'pandoc.drop.title': 'Drop or click to pick a file',
    'pandoc.drop.hint': 'Supports .md / .markdown / .html / .htm; loaded into the textarea above',
    'pandoc.btn.convert': 'Convert',
    'pandoc.btn.sample': 'Load sample',
    'pandoc.btn.clear': 'Clear',
    'pandoc.btn.download': 'Download result',
    'pandoc.btn.copy': 'Copy to clipboard',
    'pandoc.output.title': 'Result',
    'pandoc.output.waiting': 'Waiting for conversion…',
    'pandoc.output.placeholder': 'Result will appear here.',
    'pandoc.hint.input': 'MD→HTML covers headings/tables/code/lists; MD→Docx produces an editable Word file; HTML→MD keeps tables and code fences.',
    'pandoc.hint.download': 'The Docx path downloads a .docx file; other paths use the matching extension.',
    'pandoc.log.title': 'Log',
    'pandoc.log.initial': 'Log: waiting for local engine…'
  }
};

const $ = (id) => document.getElementById(id);
const el = {
  path: $('pd-path'), input: $('pd-input'), dropzone: $('pd-dropzone'), file: $('pd-file'),
  fileMeta: $('pd-file-meta'), convert: $('pd-convert'), sample: $('pd-sample'), clear: $('pd-clear'),
  progress: $('pd-progress'), progressBar: $('pd-progress-bar'), progressText: $('pd-progress-text'),
  resultMeta: $('pd-result-meta'), result: $('pd-result'), htmlPreview: $('pd-html-preview'),
  error: $('pd-error'), download: $('pd-download'), copy: $('pd-copy'),
  log: $('pd-log'), badge: $('engine-badge')
};

function log(msg) {
  const stamp = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  el.log.textContent += `\n[${stamp}] ${msg}`;
  el.log.scrollTop = el.log.scrollHeight;
}

function setProgress(pct, text) {
  if (pct === null) { el.progress.hidden = true; return; }
  el.progress.hidden = false;
  el.progressBar.style.width = `${pct}%`;
  el.progressText.textContent = text;
}

function showError(msg) {
  if (!msg) { el.error.hidden = true; el.error.textContent = ''; return; }
  el.error.hidden = false;
  el.error.textContent = msg;
}

function readLib() {
  const lib = window.__pandocLib;
  if (!lib) throw new Error('vendor/vendor.js 未加载（window.__pandocLib 缺失）');
  return lib;
}

// ---- 路径一：MD → HTML ----
function md2html(md) {
  const { marked } = readLib();
  const html = marked.parse(md, { gfm: true, breaks: false });
  return { kind: 'html', data: html, filename: 'converted.html', mime: 'text/html;charset=utf-8', outBytes: new TextEncoder().encode(html).length };
}

// ---- 路径二：MD → Docx ----
// 轻量块级解析：标题/段落/表格/GFM 代码块/列表/引用，够覆盖常规 MD 文档。
function md2docx(md) {
  const { docx: D } = readLib();
  const lines = md.replace(/\r\n?/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  const inlineRuns = (text, base = {}) => {
    const runs = [];
    // 粗体/斜体/行内代码/链接文本的最小拆分
    const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
    let last = 0, m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) runs.push(new D.TextRun({ text: text.slice(last, m.index), ...base }));
      const tk = m[0];
      if (tk.startsWith('**')) runs.push(new D.TextRun({ text: tk.slice(2, -2), bold: true, ...base }));
      else if (tk.startsWith('*')) runs.push(new D.TextRun({ text: tk.slice(1, -1), italics: true, ...base }));
      else if (tk.startsWith('`')) runs.push(new D.TextRun({ text: tk.slice(1, -1), font: 'Consolas', shading: { fill: 'EEEEEE' }, ...base }));
      else {
        const lm = tk.match(/\[([^\]]+)\]\(([^)]+)\)/);
        runs.push(new D.ExternalHyperlink({ children: [new D.TextRun({ text: lm[1], style: 'Hyperlink', ...base })], link: lm[2] }));
      }
      last = m.index + tk.length;
    }
    if (last < text.length) runs.push(new D.TextRun({ text: text.slice(last), ...base }));
    if (runs.length === 0) runs.push(new D.TextRun({ text: '', ...base }));
    return runs;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*$/.test(line)) { i++; continue; }
    // fenced code block
    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      const codeLines = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) { codeLines.push(lines[i]); i++; }
      i++; // skip closing fence
      for (const cl of codeLines) {
        blocks.push(new D.Paragraph({
          children: [new D.TextRun({ text: cl || ' ', font: 'Consolas', size: 18, shading: { fill: 'F3F4F6' } })],
          spacing: { after: 0, line: 240 },
          shading: { fill: 'F3F4F6' }
        }));
      }
      blocks.push(new D.Paragraph({ children: [new D.TextRun({ text: '' })], spacing: { after: 120 } }));
      continue;
    }
    // heading
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const map = { 1: D.HeadingLevel.HEADING_1, 2: D.HeadingLevel.HEADING_2, 3: D.HeadingLevel.HEADING_3, 4: D.HeadingLevel.HEADING_4, 5: D.HeadingLevel.HEADING_5, 6: D.HeadingLevel.HEADING_6 };
      blocks.push(new D.Paragraph({ heading: map[level], children: inlineRuns(h[2]) }));
      i++;
      continue;
    }
    // table
    if (/\|/.test(line) && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i + 1])) {
      const header = line.split('|').map((c) => c.trim()).filter((c, idx, arr) => !(c === '' && (idx === 0 || idx === arr.length - 1)));
      i += 2;
      const rows = [header];
      while (i < lines.length && /\|/.test(lines[i]) && !/^\s*$/.test(lines[i])) {
        rows.push(lines[i].split('|').map((c) => c.trim()).filter((c, idx, arr) => !(c === '' && (idx === 0 || idx === arr.length - 1))));
        i++;
      }
      const colCount = header.length;
      const mkRow = (cells, isHeader) => new D.TableRow({
        children: Array.from({ length: colCount }, (_, c) => new D.TableCell({
          children: [new D.Paragraph({ children: inlineRuns(cells[c] ?? '') })],
          shading: isHeader ? { fill: 'E5E7EB' } : undefined
        })),
        tableHeader: isHeader
      });
      blocks.push(new D.Table({
        rows: rows.map((r, idx) => mkRow(r, idx === 0)),
        width: { size: 100, type: D.WidthType.PERCENTAGE }
      }));
      blocks.push(new D.Paragraph({ children: [new D.TextRun({ text: '' })], spacing: { after: 120 } }));
      continue;
    }
    // blockquote
    const bq = line.match(/^>\s?(.*)$/);
    if (bq) {
      blocks.push(new D.Paragraph({
        children: inlineRuns(bq[1]),
        indent: { left: 480 },
        border: { left: { style: D.BorderStyle.SINGLE, size: 12, color: '94A3B8' } }
      }));
      i++;
      continue;
    }
    // ordered list
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (ol) {
      blocks.push(new D.Paragraph({ children: inlineRuns(ol[1]), numbering: { reference: 'pd-ol', level: 0 } }));
      i++;
      continue;
    }
    // unordered list（含 GFM 任务项）
    const ul = line.match(/^\s*[-*+]\s+(.*)$/);
    if (ul) {
      let text = ul[1];
      const task = text.match(/^\[([ xX])\]\s*(.*)$/);
      const prefix = task ? (task[1] === ' ' ? '[ ] ' : '[x] ') : '';
      if (task) text = task[2];
      blocks.push(new D.Paragraph({ children: inlineRuns(prefix + text), bullet: { level: 0 } }));
      i++;
      continue;
    }
    // paragraph（合并连续行）
    const paraLines = [line];
    i++;
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^#{1,6}\s/.test(lines[i]) && !/^```/.test(lines[i]) && !/^\s*[-*+]\s/.test(lines[i]) && !/^\s*\d+[.)]\s/.test(lines[i]) && !/^>/.test(lines[i])) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push(new D.Paragraph({ children: inlineRuns(paraLines.join(' ')), spacing: { after: 120 } }));
  }

  const doc = new D.Document({
    numbering: {
      config: [{
        reference: 'pd-ol',
        levels: [{
          level: 0,
          text: '%1.', alignment: 'start', style: { paragraph: { indent: { left: 480, hanging: 260 } } }
        }]
      }]
    },
    sections: [{
      properties: {},
      children: blocks.length ? blocks : [new D.Paragraph({ children: [new D.TextRun({ text: '' })] })]
    }]
  });
  return D.Packer.toBlob(doc).then((blob) => ({
    kind: 'bytes', data: blob, filename: 'converted.docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', outBytes: blob.size
  }));
}

// ---- 路径三：HTML → MD ----
function html2md(html) {
  const { TurndownService, gfm } = readLib();
  const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
  td.use(gfm);
  const md = td.turndown(html);
  return { kind: 'text', data: md, filename: 'converted.md', mime: 'text/markdown;charset=utf-8', outBytes: new TextEncoder().encode(md).length };
}

async function convert(inputText, pathName) {
  const src = String(inputText ?? '');
  const inBytes = new TextEncoder().encode(src).length;
  if (!src.trim()) throw new Error('输入为空，请先粘贴内容或选择文件');
  let out;
  if (pathName === 'md2html') out = md2html(src);
  else if (pathName === 'md2docx') out = await md2docx(src);
  else if (pathName === 'html2md') out = html2md(src);
  else throw new Error(`未知转换路径：${pathName}`);
  out.inBytes = inBytes;
  return out;
}

function renderResult(res) {
  el.htmlPreview.hidden = true;
  el.result.hidden = false;
  if (res.kind === 'html') {
    el.result.textContent = res.data;
    el.htmlPreview.innerHTML = res.data;
    el.htmlPreview.hidden = false;
    el.resultMeta.textContent = `MD→HTML 完成，输入 ${res.inBytes} B → 输出 ${res.outBytes} B`;
  } else if (res.kind === 'bytes') {
    el.result.textContent = `(二进制输出 ${res.outBytes} 字节，点击下方按钮下载 .docx)`;
    el.resultMeta.textContent = `MD→Docx 完成，输入 ${res.inBytes} B → 输出 ${res.outBytes} B`;
  } else {
    el.result.textContent = res.data;
    el.resultMeta.textContent = `HTML→MD 完成，输入 ${res.inBytes} B → 输出 ${res.outBytes} B`;
  }
  el.download.disabled = false;
  el.copy.disabled = res.kind === 'bytes';
}

function downloadResult() {
  const res = state.result;
  if (!res) return;
  const blob = res.kind === 'bytes' ? res.data : new Blob([res.data], { type: res.mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = res.filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

// ---- 事件接线 ----
el.path.addEventListener('change', () => {
  state.path = el.path.value;
  // 切路径时若输入框为空，自动填对应样例，降低试用门槛
  if (!el.input.value.trim()) el.sample.click();
});

el.input.addEventListener('input', () => { state.input = el.input.value; });

el.sample.addEventListener('click', () => {
  el.input.value = state.path === 'html2md' ? SAMPLE_HTML : SAMPLE_MD;
  state.input = el.input.value;
  el.fileMeta.textContent = '';
  log(state.path === 'html2md' ? '填入 HTML 样例' : '填入 Markdown 样例');
});

el.clear.addEventListener('click', () => {
  el.input.value = '';
  state.input = '';
  state.result = null;
  el.fileMeta.textContent = '';
  el.result.textContent = '';
  el.result.className = 'result-placeholder';
  el.result.textContent = DICT.zh['pandoc.output.placeholder'];
  el.htmlPreview.innerHTML = '';
  el.htmlPreview.hidden = true;
  el.resultMeta.textContent = DICT.zh['pandoc.output.waiting'];
  el.download.disabled = true;
  el.copy.disabled = true;
  showError(null);
  setProgress(null);
  log('已清空');
});

el.convert.addEventListener('click', async () => {
  if (state.converting) { log('已有转换在运行，忽略重复触发'); return; }
  state.converting = true;
  el.convert.disabled = true;
  showError(null);
  setProgress(10, '解析输入…');
  const src = el.input.value;
  try {
    setProgress(45, '本地转换中…');
    const res = await convert(src, el.path.value);
    state.result = res;
    setProgress(100, '完成');
    renderResult(res);
    log(`${el.path.value}: ${res.inBytes} B → ${res.outBytes} B`);
    document.body.dataset.pandocStatus = `done:${el.path.value}`;
  } catch (e) {
    showError(String(e && e.message ? e.message : e));
    setProgress(100, '失败');
    document.body.dataset.pandocStatus = 'error';
    log('转换失败: ' + String(e && e.message ? e.message : e));
  } finally {
    state.converting = false;
    el.convert.disabled = false;
    setTimeout(() => setProgress(null), 800);
  }
});

el.download.addEventListener('click', downloadResult);

el.copy.addEventListener('click', async () => {
  const res = state.result;
  if (!res || res.kind === 'bytes') return;
  try {
    await navigator.clipboard.writeText(res.data);
    el.resultMeta.textContent += '（已复制到剪贴板）';
  } catch (e) {
    log('复制失败: ' + String(e && e.message ? e.message : e));
  }
});

// 文件选择 / 拖放
async function loadFile(file) {
  if (!file) return;
  const name = file.name.toLowerCase();
  if (!/\.(md|markdown|html|htm)$/.test(name)) {
    showError('仅支持 .md / .markdown / .html / .htm 文件');
    return;
  }
  const text = await file.text();
  el.input.value = text;
  state.input = text;
  el.fileMeta.textContent = `${file.name} · ${file.size} 字节`;
  // 自动建议路径
  if (/\.md$|\.markdown$/.test(name) && el.path.value === 'html2md') el.path.value = 'md2html';
  if (/\.html?$/.test(name) && el.path.value !== 'html2md') el.path.value = 'html2md';
  state.path = el.path.value;
  log(`读取文件 ${file.name}（${file.size} 字节）`);
}

el.dropzone.addEventListener('click', () => el.file.click());
el.dropzone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') el.file.click(); });
el.file.addEventListener('change', () => loadFile(el.file.files[0]));
['dragenter', 'dragover'].forEach((ev) => el.dropzone.addEventListener(ev, (e) => {
  e.preventDefault();
  el.dropzone.classList.add('drag-over');
}));
['dragleave', 'drop'].forEach((ev) => el.dropzone.addEventListener(ev, (e) => {
  e.preventDefault();
  el.dropzone.classList.remove('drag-over');
}));
el.dropzone.addEventListener('drop', (e) => {
  const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  loadFile(f);
});

// ---- 初始化 ----
async function init() {
  if (window.__pandocLib) {
    el.badge.textContent = DICT.zh['pandoc.engineBadge'];
    log('本地引擎就绪：marked + docx + turndown + gfm（vendor/vendor.js，零外链）');
    document.body.dataset.pandocEngine = 'ready';
  } else {
    el.badge.textContent = DICT.zh['pandoc.engineLoading'];
    log('等待 vendor/vendor.js…');
  }
  document.body.dataset.pandocReady = '1';
}

init();

// i18n / 联调钩子：Lead 的接线脚本可读 window.__pandoc.DICT 做切换
window.__pandoc = { state, DICT, convert, SAMPLE_MD, SAMPLE_HTML };

export { DICT, state, convert, md2html, md2docx, html2md, SAMPLE_MD, SAMPLE_HTML };
