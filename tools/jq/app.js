import { loadJq } from './vendor/jq-wasm-browser.mjs';

// 页面私有 i18n 字典（en 侧；zh = HTML 里的默认文案）。由 assets/lang-switch.js 的 applyI18n 套用。
const DICT = {
  zh: {},
  en: {
    'common.back': 'Home',
    'common.sample': 'Load sample',
    'common.clear': 'Clear',
    'jq.desc': 'Local jq-1.8.2 (WebAssembly) live evaluation: write JSON, write a filter, see results instantly. Inputs and results stay in your browser.',
    'jq.jsonInput': 'JSON Input',
    'jq.jsonHint': 'Paste or type JSON text (parsed locally; invalid JSON is reported below)',
    'jq.filterHint': 'jq filter (auto-evaluates 300ms after typing; errors show line/column and source position)',
    'jq.sampleHint1': 'Sample filter: ',
    'jq.sampleHint2': '. Regular jq filters, pipes, object construction, arithmetic and builtins are supported.',
    'jq.result': 'Result',
    'jq.download': 'Download result (.json)',
    'jq.downloadHint': 'The download contains the first jq output (or all outputs as a JSON array), UTF-8 encoded.',
    'jq.log': 'Run Log'
  }
};
window.__PAGE_I18N__ = DICT;
window.dispatchEvent(new CustomEvent('wb:page-dict'));

const $ = (id) => document.getElementById(id);
const els = {
  badge: $('engine-badge'),
  jsonInput: $('json-input'),
  filter: $('jq-filter'),
  sampleBtn: $('sample-btn'),
  clearBtn: $('clear-btn'),
  resultBox: $('result-box'),
  resultMeta: $('result-meta'),
  errorBox: $('error-box'),
  errorLoc: $('error-loc'),
  errorMsg: $('error-msg'),
  downloadBtn: $('download-btn'),
  log: $('log')
};

const SAMPLE_JSON = JSON.stringify({
  users: [
    { name: 'Alice', score: 42 },
    { name: 'Bob', score: 19 },
    { name: 'Carol', score: 7 }
  ]
}, null, 2);
const SAMPLE_FILTER = '.users[] | {name, score: .score * 2}';

let jq = null;
let lastOutput = null;      // 最近一次成功求值展示的 JSON 文本
let lastError = null;       // 最近一次错误 {location, message, raw, exitCode}
let debounceTimer = null;
let requestSeq = 0;

function log(message) {
  const line = `[${new Date().toLocaleTimeString()}] ${message}`;
  els.log.textContent += `\n${line}`;
  els.log.scrollTop = els.log.scrollHeight;
}

function setError(location, message, raw) {
  lastError = location || message ? { location, message, raw } : null;
  if (!lastError) {
    els.errorBox.classList.remove('show');
    els.errorLoc.textContent = '';
    els.errorMsg.textContent = '';
    return;
  }
  els.errorBox.classList.add('show');
  els.errorLoc.textContent = location || '表达式错误';
  els.errorMsg.textContent = message || raw || '未知错误';
}

/**
 * 解析 jq wasm stderr 中的行/列/消息。jq 1.8.2 典型格式：
 *   jq: error: syntax error, unexpected '}' at <top-level>, line 1, column 6:
 *       {"a":}
 *            ^
 *   jq: 1 compile error
 * 也兼容 `jq: error (at <file>:N): ...` 等运行时报错。
 */
function parseJqStderr(stderr) {
  const raw = String(stderr || '').trim();
  if (!raw) return { location: '', message: 'jq 返回非零退出码，但未输出错误信息。', raw };

  const lines = raw.split('\n');
  const locRe = /(?:,?\s*)line\s+(\d+),\s*column\s+(\d+)/i;
  let line = null;
  let column = null;
  let headerIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(locRe);
    if (m) {
      line = Number(m[1]);
      column = Number(m[2]);
      headerIndex = i;
      break;
    }
  }
  if (headerIndex >= 0) {
    const header = lines[headerIndex].trim();
    // 去掉 jq: error: 前缀与行/列尾巴，保留具体语法消息
    let message = header
      .replace(/^jq:\s*error:\s*/i, '')
      .replace(locRe, '')
      .replace(/\s*:\s*$/, '')
      .trim();
    for (let i = headerIndex + 1; i < Math.min(headerIndex + 4, lines.length); i++) {
      if (/^\s*\^\s*$/.test(lines[i])) {
        const source = lines[i - 1] ?? '';
        const caret = lines[i];
        const pointer = source ? `\n${source}\n${caret.replace(/\S/g, ' ')}^` : '';
        message += pointer;
        break;
      }
    }
    return { location: `第 ${line} 行，第 ${column} 列`, message, raw };
  }

  // 运行时错误常见形式：jq: error (at <stdin>:3): Cannot index string with ...
  const runtime = raw.match(/^jq:\s*error\s+\(at\s+[^:]+:(\d+)\):\s*([\s\S]*)$/i);
  if (runtime) {
    return {
      location: `第 ${runtime[1]} 行`,
      message: runtime[2].trim(),
      raw
    };
  }

  // 无行号时至少把首条错误行报出来
  const firstErrorLine = lines.find((l) => /jq:\s*error/i.test(l)) || lines[0];
  return { location: '位置未给出', message: firstErrorLine.trim(), raw };
}

/** 轻量 JSON 语法高亮：只处理字符串/数字/布尔/null/标点，不引外部库。 */
function highlightJson(text) {
  const frag = document.createDocumentFragment();
  const re = /("(?:\\.|[^"\\])*"(?:\s*:)?)|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false)\b|\b(null)\b|([{}[\],:])/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) frag.append(document.createTextNode(text.slice(last, m.index)));
    let cls = 'tok-punc';
    if (m[1]) {
      cls = /:\s*$/.test(m[1]) ? 'tok-key' : 'tok-str';
    } else if (m[2]) cls = 'tok-num';
    else if (m[3]) cls = 'tok-bool';
    else if (m[4]) cls = 'tok-null';
    const span = document.createElement('span');
    span.className = cls;
    span.textContent = m[0];
    frag.appendChild(span);
    last = m.index + m[0].length;
  }
  if (last < text.length) frag.append(document.createTextNode(text.slice(last)));
  return frag;
}

function renderOutput(text) {
  const code = document.createElement('code');
  code.appendChild(highlightJson(text));
  els.resultBox.replaceChildren(code);
}

function renderPlaceholder(text) {
  const code = document.createElement('code');
  code.className = 'result-placeholder';
  code.textContent = text;
  els.resultBox.replaceChildren(code);
}

function evaluate() {
  if (!jq) return;
  const seq = ++requestSeq;
  const jsonText = els.jsonInput.value;
  const filter = els.filter.value;
  setError('', '', '');

  if (!jsonText.trim()) {
    renderPlaceholder('请输入 JSON 文本。');
    els.resultMeta.textContent = '等待输入…';
    els.downloadBtn.disabled = true;
    lastOutput = null;
    return;
  }
  if (!filter.trim()) {
    renderPlaceholder('请输入 jq 表达式。');
    els.resultMeta.textContent = '等待表达式…';
    els.downloadBtn.disabled = true;
    lastOutput = null;
    return;
  }

  // 先做 JSON 语法校验，给出比 wasm stderr 更直接的定位
  try {
    JSON.parse(jsonText);
  } catch (err) {
    const m = String(err.message).match(/position\s+(\d+)/i);
    let location = 'JSON 输入格式错误';
    if (m) {
      const pos = Number(m[1]);
      const before = jsonText.slice(0, pos);
      const line = before.split('\n').length;
      const column = pos - before.lastIndexOf('\n');
      location = `JSON 第 ${line} 行，第 ${column} 列`;
    }
    setError(location, String(err.message), String(err.message));
    renderPlaceholder('JSON 解析失败，未执行表达式。');
    els.resultMeta.textContent = 'JSON 输入错误';
    els.downloadBtn.disabled = true;
    lastOutput = null;
    log(`JSON parse error: ${err.message}`);
    return;
  }

  try {
    // -c：每个 jq 输出压缩成单行，便于可靠拆分多输出并下载为合法 JSON
    const result = jq.raw(jsonText, filter, ['-c']);
    if (seq !== requestSeq) return;
    if (result.exitCode !== 0) {
      const info = parseJqStderr(result.stderr);
      setError(info.location, info.message, info.raw);
      renderPlaceholder('表达式执行失败，详见错误定位。');
      els.resultMeta.textContent = `jq 执行失败（exitCode=${result.exitCode}）`;
      els.downloadBtn.disabled = true;
      lastOutput = null;
      log(`jq error exitCode=${result.exitCode}: ${result.stderr.replace(/\n/g, ' | ')}`);
      return;
    }

    const outputs = result.stdout.split('\n').filter((line) => line.length > 0);
    const text = outputs.length === 1
      ? prettyJson(outputs[0])
      : outputs.length > 1
        ? `[\n${outputs.map((o) => '  ' + prettyJson(o).split('\n').join('\n  ')).join(',\n')}\n]`
        : '';
    lastOutput = outputs.length === 1 ? outputs[0] : JSON.stringify(outputs.map((o) => JSON.parse(o)));
    renderOutput(text || '（无输出）');
    els.resultMeta.textContent = `求值成功：${outputs.length} 个输出 · ${new Blob([lastOutput]).size} 字节`;
    els.downloadBtn.disabled = outputs.length === 0;
    log(`求值成功：${outputs.length} 个输出，stdout ${result.stdout.length} 字符。`);
  } catch (err) {
    if (seq !== requestSeq) return;
    const info = parseJqStderr(err?.stderr || err?.message || String(err));
    setError(info.location, info.message, info.raw);
    renderPlaceholder('表达式执行失败（引擎异常）。');
    els.resultMeta.textContent = '引擎异常';
    els.downloadBtn.disabled = true;
    lastOutput = null;
    log(`ENGINE ERROR: ${err?.stack || err}`);
  }
}

function prettyJson(line) {
  try { return JSON.stringify(JSON.parse(line), null, 2); } catch { return line; }
}

function scheduleEvaluate() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(evaluate, 300);
}

function fillSample() {
  els.jsonInput.value = SAMPLE_JSON;
  els.filter.value = SAMPLE_FILTER;
  log('已填入样例：3 个用户 + 管道表达式。');
  evaluate();
}

function downloadResult() {
  if (lastOutput == null) return;
  const blob = new Blob([lastOutput], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'jq-result.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  log(`已下载 jq-result.json（${new Blob([lastOutput]).size} 字节）。`);
}

els.jsonInput.addEventListener('input', scheduleEvaluate);
els.filter.addEventListener('input', scheduleEvaluate);
els.sampleBtn.addEventListener('click', fillSample);
els.clearBtn.addEventListener('click', () => {
  els.jsonInput.value = '';
  els.filter.value = '.';
  clearTimeout(debounceTimer);
  setError('', '', '');
  renderPlaceholder('请输入 JSON 与表达式。');
  els.resultMeta.textContent = '等待输入…';
  els.downloadBtn.disabled = true;
  lastOutput = null;
});
els.downloadBtn.addEventListener('click', downloadResult);

async function init() {
  try {
    log('加载 ./vendor/jq-wasm-browser.mjs + ./vendor/jq.wasm（本地，无 CDN）');
    jq = await loadJq({ wasmURL: './vendor/jq.wasm' });
    els.badge.textContent = `本地引擎 jq ${jq.version}`;
    log(`引擎就绪：${jq.version}`);
    fillSample();
  } catch (err) {
    console.error(err);
    els.badge.textContent = '引擎加载失败';
    els.badge.classList.add('error');
    setError('引擎加载失败', String(err?.message || err), String(err?.stack || err));
    log(`ENGINE LOAD ERROR: ${err?.stack || err}`);
  }
}

init();
