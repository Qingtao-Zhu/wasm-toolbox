import { instance } from './vendor/viz.js';

const $ = (id) => document.getElementById(id);
const editor = $('dot-editor');
const resultBox = $('result-box');
const resultMeta = $('result-meta');
const errorBox = $('error-box');
const engineBadge = $('engine-badge');
const downloadBtn = $('download-btn');
const logBox = $('log');

const SAMPLE = `digraph demo {
  rankdir=LR;
  node [fontname="Microsoft YaHei", shape=box];
  edge [fontname="Microsoft YaHei"];
  subgraph cluster_0 {
    label="阶段一";
    a [label="开始"];
    b [label="处理"];
    a -> b;
  }
  subgraph cluster_1 {
    label="阶段二";
    c [label="校验"];
    d [label="完成"];
    c -> d;
  }
  b -> c [label="进入下一阶段"];
}`;

const logs = [];
function log(msg) {
  logs.push(msg);
  logBox.textContent = '日志：\n' + logs.join('\n');
}

let viz = null;
let currentSvg = '';
let debounceTimer = null;
let renderSeq = 0;

function setError(lines) {
  if (!lines || lines.length === 0) {
    errorBox.hidden = true;
    errorBox.textContent = '';
    return;
  }
  errorBox.hidden = false;
  errorBox.textContent = lines.join('\n');
}

function render() {
  if (!viz) return;
  const seq = ++renderSeq;
  const src = editor.value;
  setError([]);

  if (!src.trim()) {
    currentSvg = '';
    downloadBtn.disabled = true;
    resultBox.innerHTML = '<div class="result-placeholder">输入 DOT 后自动渲染。</div>';
    resultMeta.textContent = '尚无结果。';
    return;
  }

  let result;
  try {
    result = viz.render(src, { format: 'svg', engine: 'dot' });
  } catch (e) {
    if (seq !== renderSeq) return;
    setError([String(e && e.message ? e.message : e)]);
    log('渲染异常：' + String(e && e.message ? e.message : e));
    return;
  }

  if (seq !== renderSeq) return;

  const errors = (result.errors || []).filter((x) => x.level === 'error');
  const warnings = (result.errors || []).filter((x) => x.level === 'warning');

  if (result.status !== 'success' || errors.length) {
    const lines = [];
    if (errors.length) {
      lines.push(...errors.map((x) => '解析错误：' + x.message));
    } else {
      lines.push('解析错误：Graphviz 返回状态 ' + result.status);
    }
    if (warnings.length) lines.push(...warnings.map((x) => '警告：' + x.message));
    currentSvg = '';
    downloadBtn.disabled = true;
    resultBox.innerHTML = '<div class="result-placeholder">渲染失败，见下方错误信息。</div>';
    resultMeta.textContent = '渲染失败；DOT 输入 ' + new TextEncoder().encode(src).length + ' 字节。';
    setError(lines);
    log('渲染失败：' + lines.join(' | '));
    return;
  }

  currentSvg = result.output;
  downloadBtn.disabled = false;
  resultBox.innerHTML = currentSvg;
  const bytes = new TextEncoder().encode(currentSvg).length;
  resultMeta.textContent = 'SVG 输出 ' + bytes + ' 字节；DOT 输入 ' + new TextEncoder().encode(src).length + ' 字节。';
  if (warnings.length) log('警告：' + warnings.map((x) => x.message).join(' | '));
  log('渲染成功：SVG ' + bytes + ' 字节');
}

function scheduleRender() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(render, 300);
}

editor.addEventListener('input', scheduleRender);
$('sample-btn').addEventListener('click', () => {
  editor.value = SAMPLE;
  log('已填入样例 DOT（' + new TextEncoder().encode(SAMPLE).length + ' 字节）。');
  scheduleRender();
});
$('clear-btn').addEventListener('click', () => {
  editor.value = '';
  scheduleRender();
});
downloadBtn.addEventListener('click', () => {
  if (!currentSvg) return;
  const blob = new Blob([currentSvg], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'graphviz-output.svg';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  log('已触发 SVG 下载。');
});

// 暴露只读状态，便于浏览器端验收取证
window.__graphvizTool = {
  getSvg: () => currentSvg,
  getError: () => errorBox.hidden ? '' : errorBox.textContent,
  getLogs: () => logs.slice(),
  isReady: () => !!viz
};

(async () => {
  try {
    viz = await instance();
    engineBadge.textContent = 'Graphviz ' + viz.graphvizVersion + ' · WASM 本地';
    log('Graphviz WASM 初始化完成，版本 ' + viz.graphvizVersion);
    render();
  } catch (e) {
    const msg = String(e && e.message ? e.message : e);
    engineBadge.textContent = '引擎加载失败';
    setError(['WASM 初始化失败：' + msg]);
    log('WASM 初始化失败：' + msg);
  }
})();
