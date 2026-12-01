// Graphviz 页 i18n 字典。
const DICT = {
  zh: {},
  en: {
    'common.back': 'Home',
    'common.sample': 'Load sample',
    'common.clear': 'Clear',
    'gv.title': 'Graphviz DOT → SVG',
    'gv.desc': 'Type DOT, render SVG live; parse errors come with line numbers. The Graphviz engine is WASM hosted locally — input never leaves the browser.',
    'gv.editor': 'DOT Editor',
    'gv.editorHint': 'Type DOT (auto-renders 300ms after typing)',
    'gv.sampleHint': 'The sample includes a subgraph cluster and Chinese labels; render and download work out of the box.',
    'gv.result': 'Render Result',
    'gv.waiting': 'Waiting to render…',
    'gv.download': 'Download SVG',
    'gv.log': 'Run Log'
  }
};
window.__PAGE_I18N__ = DICT;
window.dispatchEvent(new CustomEvent('wb:page-dict'));
