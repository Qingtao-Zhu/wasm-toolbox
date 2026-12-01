// i18n 共享模块：中英双语，localStorage 持久化，默认中文。
// 用法（工具页）：
//   1) 页面元素写 data-i18n="key"，默认文案即中文；
//   2) 页面模块 export 或暴露 DICT = { zh:{}, en:{} }（页面私有键）；
//   3) lang-switch.js 在 DOM ready 后扫描 data-i18n 并按当前语言套用：
//      键查找顺序：页面 DICT(window.__PAGE_I18N__) → 本共享字典。
//   4) 切换语言：setLang('en'|'zh') → 全站广播事件 wb:langchange → 各页重渲染动态文案。

const LS_KEY = 'wb-lang';

export const SHARED_DICT = {
  en: {
    'site.brand': 'WASM Toolbox',
    'site.title': 'WASM Toolbox — local toolbox, files never leave the browser',
    'nav.tools': 'Tools',
    'nav.about': 'About',
    'hero.title1': 'Classic CLI engines,',
    'hero.title2': 'inside your browser.',
    'hero.desc': 'FFmpeg, image processing, SQLite, jq, Graphviz — pick files, tweak parameters, get results. No install, no account.',
    'hero.privacy': 'Files never leave the browser: everything runs locally',
    'section.tools': 'Tools',
    'footer.about': 'WASM Toolbox v3 · local-first · every wasm engine ships with the project, works offline.',
    'common.back': '← Back to home',
    'common.local': 'Runs 100% locally · files never leave the browser',
    'common.download': 'Download',
    'common.sample': 'Load sample',
    'common.clear': 'Clear',
    'common.run': 'Run',
    'common.downloadAll': 'Download all',
    'common.dropHere': 'Drop files here',
    'common.orClick': 'or click to choose files',
    'common.noFiles': 'No file selected.',
    'common.selected': 'files selected,',
    'common.total': 'total',
    'common.waiting': 'Waiting to start.',
    'common.preview': 'Results preview here after processing.',
    'common.noResult': 'No result yet.',
    'common.filename': 'File',
    'common.type': 'Type',
    'common.size': 'Size',
    'common.output': 'Output',
    'common.engine': 'Engine',
    'common.done': 'Done: success',
    'common.failed': 'failed',
    'common.files': 'file(s)',
    'tool.ffmpeg.name': 'FFmpeg Video Tools',
    'tool.ffmpeg.desc': 'Convert video to GIF, compress video, extract audio in the browser, powered by ffmpeg.wasm.',
    'tool.ffmpeg.tags': 'ffmpeg.wasm,Video,GIF,Audio',
    'tool.image.name': 'Image Compress & Convert',
    'tool.image.desc': 'Compress PNG/JPG/WebP and convert formats locally; images never upload.',
    'tool.image.tags': 'Canvas,PNG,JPG,WebP',
    'tool.sqlite.name': 'SQLite Playground',
    'tool.sqlite.desc': 'Write SQL, create tables, import CSV, export CSV/JSON; optional OPFS persistence.',
    'tool.sqlite.tags': 'sqlite-wasm,SQL,CSV,JSON,OPFS',
    'tool.jq.name': 'jq Playground',
    'tool.jq.desc': 'Run jq expressions in the browser: live evaluation, syntax highlight, error location.',
    'tool.jq.tags': 'jq.wasm,JSON,Live eval',
    'tool.graphviz.name': 'Graphviz Diagrams',
    'tool.graphviz.desc': 'Render DOT to SVG live; Chinese labels supported; syntax errors reported; SVG downloadable.',
    'tool.graphviz.tags': 'viz.js,DOT,SVG',
    'tool.imagepro.name': 'Advanced Image Tool',
    'tool.imagepro.desc': 'ImageMagick wasm engine: crop, rotate, borders, format conversion, batch and color processing.',
    'tool.imagepro.tags': 'ImageMagick,wasm,Crop,Batch',
    'tool.pandoc.name': 'Document Converter',
    'tool.pandoc.desc': 'Markdown ↔ HTML / Docx conversion; headings, tables, code blocks and lists preserved.',
    'tool.pandoc.tags': 'Markdown,HTML,Docx,Convert',
    'tool.qrcode.name': 'QR / Barcode',
    'tool.qrcode.desc': 'Generate QR codes and Code128 barcodes (PNG download); drop an image to recognize content and symbology.',
    'tool.qrcode.tags': 'QR,Code128,zxing,Recognize',
    'tool.regex.name': 'Regex Visualizer',
    'tool.regex.desc': 'Match highlighting + capture groups + group tree + railroad diagram — no more guessing regexes.',
    'tool.regex.tags': 'RegExp,Highlight,Railroad,Group tree',
    'tool.localstart.name': 'Local Start Guide',
    'tool.localstart.desc': 'Why double-clicking fails? One command serves the site locally, works offline.',
    'tool.localstart.tags': 'Start,file://,Static server'
  },
  zh: {}
};

export function getLang() {
  try {
    const v = localStorage.getItem(LS_KEY);
    if (v === 'en' || v === 'zh') return v;
  } catch (e) { /* localStorage 不可用时用默认 */ }
  return 'zh';
}

export function setLang(lang) {
  const v = lang === 'en' ? 'en' : 'zh';
  try { localStorage.setItem(LS_KEY, v); } catch (e) { /* ignore */ }
  document.documentElement.lang = v === 'en' ? 'en' : 'zh-CN';
  window.dispatchEvent(new CustomEvent('wb:langchange', { detail: { lang: v } }));
}

// 在给定根（默认 document）内套用翻译。pageDict 优先于共享字典；中文 = data-i18n 原文案，无需 zh 字典。
// 注意：带 data-i18n 的元素若内嵌 <code>/<b> 等子标签，en 词条用 | 包裹的 HTML 形式（|code|...）
// 会被安全展开；纯文本词条一律走 textContent，不解析 HTML。
export function applyI18n(pageDict, root) {
  const lang = getLang();
  const scope = root || document;
  scope.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!el.dataset.i18nOriginal) el.dataset.i18nOriginal = el.innerHTML;
    const key = el.getAttribute('data-i18n');
    let html;
    if (lang === 'zh') {
      html = (pageDict && pageDict.zh && pageDict.zh[key]) || el.dataset.i18nOriginal;
    } else {
      html = (pageDict && pageDict.en && pageDict.en[key])
        || SHARED_DICT.en[key]
        || el.dataset.i18nOriginal;
    }
    if (typeof html === 'string') {
      // ① 词条形如 "|text|<code>x</code>|"：取首尾 | 之间内容按 HTML 注入（仅 i18n 字典受控来源）。
      // ② html === dataset.i18nOriginal（原始 HTML 原样恢复，含内嵌 <code>）：用 innerHTML 写回。
      // ③ 其余纯文本词条一律 textContent，不解析 HTML。
      const m = /^\|([\s\S]+)\|$/.exec(html);
      if (m && /<[a-z][\s\S]*>/i.test(m[1])) {
        el.innerHTML = m[1];
      } else if (html === el.dataset.i18nOriginal && /<[a-z][\s\S]*>/i.test(html)) {
        el.innerHTML = html;
      } else {
        el.textContent = html;
      }
    }
  });
  // 占位符类属性（placeholder / title）也可用 data-i18n-placeholder / data-i18n-title
  scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (!el.dataset.i18nPhOriginal) el.dataset.i18nPhOriginal = el.getAttribute('placeholder') || '';
    const d = lang === 'en'
      ? ((pageDict && pageDict.en && pageDict.en[key]) || null)
      : ((pageDict && pageDict.zh && pageDict.zh[key]) || null);
    el.setAttribute('placeholder', d || el.dataset.i18nPhOriginal);
  });
}

// 动态生成文案时用：t(key, pageDict) 返回当前语言文本；key 缺失回落共享 en 字典，再回落 key 本身。
export function t(key, pageDict) {
  const lang = getLang();
  if (lang === 'zh') return (pageDict && pageDict.zh && pageDict.zh[key]) || SHARED_DICT.zh[key] || key;
  return (pageDict && pageDict.en && pageDict.en[key]) || SHARED_DICT.en[key] || key;
}
