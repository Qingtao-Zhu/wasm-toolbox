// Regex Lab：浏览器本地正则演练场。
// 零依赖零外链：解析器/高亮/分组树/铁路图全部自研，仅使用原生 RegExp 与 DOM API。
// 暴露 window.__regexTool = { state, DICT, evaluate, parseRegex, buildTree, buildRailroad }。
// i18n：界面文案元素带 data-i18n="key"，Lead 统一接线语言切换；DICT={zh:{},en:{}}。

const DICT = {
  zh: {
    'common.back': '首页',
    title: '正则可视化',
    subtitle: '本地正则演练场：实时匹配高亮、捕获组编号、分组树与铁路图可视化，全部在浏览器本地完成。',
    localNote: '本地处理 · 无网络请求',
    patternLabel: '正则表达式（输入后 300ms 自动求值）',
    flagsLabel: 'Flags（g / i / m / s / u 等）',
    textLabel: '测试字符串',
    evalBtn: '求值',
    sampleBtn: '填入样例',
    alternationBtn: '交替样例',
    clearBtn: '清空',
    highlightTitle: '匹配高亮',
    matchesTitle: '匹配明细',
    treeTitle: '分组树',
    railroadTitle: '铁路图',
    logTitle: '运行日志',
    statusIdle: '等待求值…',
    placeholder: '结果会显示在这里。',
    placeholder2: '尚未求值。',
    placeholder3: '解析后显示分组树。',
    placeholder4: '解析后渲染铁路图 SVG。',
    legendMatch: '整体匹配（编号 0）',
    legendGroups: '捕获组 1~8',
    treeHint: '结构反映 (...)、(?:...)、交替 | 与量词嵌套；捕获组显示编号。',
    errorPrefix: '正则错误：',
    matchCount: (n) => `共 ${n} 条匹配`,
    noMatch: '无匹配',
    group: '组',
    match: '匹配',
    treeRoot: '模式',
    treeNonCapture: '非捕获组',
    treeAlternation: '交替',
    treeQuantifier: (q) => `量词 ${q}`,
    treeCharClass: '字符类',
    treeLiteral: (t) => `字面量 ${JSON.stringify(t)}`,
    treeAnyChar: '任意字符（.）',
    treeEscape: (t) => `转义 ${t}`,
    treeAnchor: (t) => `锚点 ${t}`,
    rrTitle: (nodes) => `铁路图已渲染（${nodes} 个节点）`,
    rrFailed: '铁路图渲染失败',
    logReady: 'Regex Lab 初始化完成（零依赖，原生 RegExp 本地求值）。',
    logEvaluated: (n) => `求值完成：${n} 条匹配`,
    logNoMatch: '求值完成：无匹配',
    logParseFail: (msg) => `解析失败：${msg}`,
    logSample: '已填入样例（含 3 个捕获组与多条匹配）。',
    logAlternation: '已填入交替样例 (cat|dog)s?。',
    logCleared: '已清空输入。',
    logEmptyPattern: '正则为空，已清空结果。',
    matchesColMatch: '匹配',
    matchesColIndex: '位置',
    matchesColGroups: '捕获组',
    undefinedGroup: '未参与',
    emptyGroup: '(空)'
  },
  en: {
    'common.back': 'Home',
    title: 'Regex Lab',
    subtitle: 'Local regex playground: live match highlighting, capture-group numbering, group tree and railroad diagram, all processed locally in the browser.',
    localNote: 'Local · No network requests',
    patternLabel: 'Pattern (auto-evaluated 300ms after input)',
    flagsLabel: 'Flags (g / i / m / s / u ...)',
    textLabel: 'Test string',
    evalBtn: 'Evaluate',
    sampleBtn: 'Load sample',
    alternationBtn: 'Alternation sample',
    clearBtn: 'Clear',
    highlightTitle: 'Match highlighting',
    matchesTitle: 'Match details',
    treeTitle: 'Group tree',
    railroadTitle: 'Railroad diagram',
    logTitle: 'Run log',
    statusIdle: 'Waiting for evaluation…',
    placeholder: 'Results appear here.',
    placeholder2: 'Not evaluated yet.',
    placeholder3: 'Group tree appears after parsing.',
    placeholder4: 'Railroad SVG appears after parsing.',
    legendMatch: 'Whole match (index 0)',
    legendGroups: 'Capture groups 1~8',
    treeHint: 'Structure reflects (...), (?:...), alternation | and quantifier nesting; capture groups show their number.',
    errorPrefix: 'Regex error: ',
    matchCount: (n) => `${n} match(es)`,
    noMatch: 'No match',
    group: 'group',
    match: 'match',
    treeRoot: 'Pattern',
    treeNonCapture: 'Non-capturing group',
    treeAlternation: 'Alternation',
    treeQuantifier: (q) => `Quantifier ${q}`,
    treeCharClass: 'Character class',
    treeLiteral: (t) => `Literal ${JSON.stringify(t)}`,
    treeAnyChar: 'Any character (.)',
    treeEscape: (t) => `Escape ${t}`,
    treeAnchor: (t) => `Anchor ${t}`,
    rrTitle: (nodes) => `Railroad rendered (${nodes} nodes)`,
    rrFailed: 'Railroad rendering failed',
    logReady: 'Regex Lab initialized (zero-dependency, native RegExp, fully local).',
    logEvaluated: (n) => `Evaluated: ${n} match(es)`,
    logNoMatch: 'Evaluated: no match',
    logParseFail: (msg) => `Parse failed: ${msg}`,
    logSample: 'Sample loaded (3 capture groups, multiple matches).',
    logAlternation: 'Alternation sample (cat|dog)s? loaded.',
    logCleared: 'Inputs cleared.',
    logEmptyPattern: 'Empty pattern, results cleared.',
    matchesColMatch: 'Match',
    matchesColIndex: 'Index',
    matchesColGroups: 'Capture groups',
    undefinedGroup: 'undefined',
    emptyGroup: '(empty)'
  }
};

const SAMPLE_PATTERN = '(\\d{4})-(0[1-9]|1[0-2])-([0-2]\\d|3[01])';
const SAMPLE_TEXT = '2026-12-02 和 2027-06-07 以及 bad 2026-13-99 还有 2028-01-31';
const SAMPLE_FLAGS = 'g';
const ALT_PATTERN = '(cat|dog)s?';
const ALT_TEXT = 'cats dogs cows catsdog';

// ---------------------------------------------------------------------------
// 解析器：把正则源码解析成 AST，用于分组树与铁路图。
// 支持：字面量、转义、字符类 [..]、任意字符 .、锚点 ^ $ \b \B、
// 捕获组 (..)、命名捕获 (?<name>..)、非捕获 (?:..)、前瞻后顾 (?= (?! (?<= (?<!、
// 交替 |、量词 * + ? {n} {n,} {n,m} 与非贪婪 ? 修饰。
// 解析结果只用于可视化；求值仍用原生 RegExp（其 SyntaxError 消息原样透出）。
// ---------------------------------------------------------------------------
function parseRegex(source) {
  let i = 0;
  let captureCount = 0;

  function peek() { return source[i]; }
  function eat() { return source[i++]; }

  function parseAlternation(depth) {
    const branches = [parseSequence(depth)];
    while (peek() === '|') { eat(); branches.push(parseSequence(depth)); }
    if (branches.length === 1) return branches[0];
    return { kind: 'alternation', branches };
  }

  function parseSequence(depth) {
    const items = [];
    while (i < source.length) {
      const c = peek();
      if (c === '|' || c === ')') break;
      items.push(parseAtomWithQuantifier(depth));
    }
    if (items.length === 1) return items[0];
    return { kind: 'sequence', items };
  }

  function parseAtomWithQuantifier(depth) {
    const atom = parseAtom(depth);
    const q = tryParseQuantifier();
    if (q) {
      // 双重量词如 a** 是语法错误，交给原生 RegExp 报错；这里只挂一层。
      return { kind: 'quantifier', quantifier: q, child: atom };
    }
    return atom;
  }

  function tryParseQuantifier() {
    const c = peek();
    let q = null;
    if (c === '*') { eat(); q = { raw: '*', min: 0, max: Infinity }; }
    else if (c === '+') { eat(); q = { raw: '+', min: 1, max: Infinity }; }
    else if (c === '?') { eat(); q = { raw: '?', min: 0, max: 1 }; }
    else if (c === '{') {
      const save = i;
      eat();
      let body = '';
      while (i < source.length && peek() !== '}') body += eat();
      if (peek() === '}' && /^\{\d+(,\d*)?\}$/.test('{' + body + '}')) {
        eat();
        const m = body.match(/^(\d+)(,(\d*)?)?$/);
        const min = parseInt(m[1], 10);
        const max = m[2] === undefined ? min : (m[3] === undefined ? Infinity : parseInt(m[3], 10));
        q = { raw: '{' + body + '}', min, max };
      } else {
        i = save; // 不是合法量词，当字面量 '{' 处理
      }
    }
    if (q && peek() === '?') { eat(); q.lazy = true; q.raw += '?'; }
    return q;
  }

  function parseAtom(depth) {
    const c = peek();
    if (c === undefined) throw new Error('Unexpected end of pattern');
    if (c === '(') return parseGroup(depth);
    if (c === '[') return parseCharClass();
    if (c === '.') { eat(); return { kind: 'dot' }; }
    if (c === '^' || c === '$') { eat(); return { kind: 'anchor', text: c }; }
    if (c === '\\') { eat(); return parseEscape(); }
    eat();
    return { kind: 'literal', text: c };
  }

  function parseEscape() {
    const e = eat(); // 反斜杠后的字符
    if (e === 'b' || e === 'B') return { kind: 'anchor', text: '\\' + e };
    return { kind: 'escape', text: '\\' + e };
  }

  function parseCharClass() {
    let text = eat(); // '['
    if (peek() === '^') text += eat();
    if (peek() === ']') text += eat(); // 开头的 ] 是字面量
    while (i < source.length && peek() !== ']') text += eat();
    if (peek() === ']') text += eat();
    return { kind: 'charclass', text };
  }

  function parseGroup(depth) {
    eat(); // '('
    if (peek() === '?') {
      eat();
      const c = peek();
      if (c === ':') { eat(); const body = parseAlternation(depth + 1); expectClose(); return { kind: 'group', capturing: false, body }; }
      if (c === '<' && source[i + 1] !== '=' && source[i + 1] !== '!') {
        eat(); let name = ''; while (i < source.length && peek() !== '>') name += eat();
        eat(); captureCount += 1;
        const num = captureCount;
        const body = parseAlternation(depth + 1); expectClose();
        return { kind: 'group', capturing: true, name, number: num, body };
      }
      if (c === '=' || c === '!' || c === '<') {
        let tag = eat();
        if (tag === '<') tag += eat();
        const body = parseAlternation(depth + 1); expectClose();
        return { kind: 'lookaround', tag: '(?' + tag, body };
      }
      // 其它 (? 语法（如 (?i) 内联 flag）：按非捕获组内容原样吞掉，交给原生 RegExp 校验。
      let rest = '';
      while (i < source.length && peek() !== ')') rest += eat();
      expectClose();
      return { kind: 'group', capturing: false, body: { kind: 'literal', text: '(?' + rest + ')' } };
    }
    captureCount += 1;
    const num = captureCount;
    const body = parseAlternation(depth + 1);
    expectClose();
    return { kind: 'group', capturing: true, number: num, body };
  }

  function expectClose() {
    if (peek() !== ')') throw new Error('Missing )');
    eat();
  }

  const ast = parseAlternation(0);
  if (i < source.length) throw new Error('Unexpected "' + source[i] + '" at index ' + i);
  return { ast, captureCount };
}

// ---------------------------------------------------------------------------
// 分组树 DOM
// ---------------------------------------------------------------------------
function nodeLabel(node, t) {
  switch (node.kind) {
    case 'sequence': return t.treeRoot;
    case 'alternation': return t.treeAlternation;
    case 'quantifier': return t.treeQuantifier(node.quantifier.raw);
    case 'group':
      if (node.capturing) return node.name ? `(?<${node.name}>) #${node.number}` : `(...) #${node.number}`;
      return node.body && node.body.kind === 'literal' && node.body.text.startsWith('(??') ? node.body.text : t.treeNonCapture;
    case 'lookaround': return node.tag;
    case 'charclass': return t.treeCharClass;
    case 'dot': return t.treeAnyChar;
    case 'escape': return t.treeEscape(node.text);
    case 'anchor': return t.treeAnchor(node.text);
    case 'literal': return t.treeLiteral(node.text);
    default: return node.kind;
  }
}

function buildTreeDOM(node, t, captureNums) {
  const li = document.createElement('li');
  const chip = document.createElement('span');
  chip.className = 'node-chip';
  if (node.kind === 'group' && node.capturing) {
    chip.classList.add('cap-chip');
    const badge = document.createElement('span');
    badge.className = 'cap-badge';
    badge.textContent = String(node.number);
    chip.appendChild(badge);
    captureNums.push(node.number);
  }
  if (node.kind === 'alternation') chip.classList.add('alt-chip');
  const kind = document.createElement('span');
  kind.className = 'node-kind';
  kind.textContent = nodeLabel(node, t);
  chip.appendChild(kind);
  if (node.kind === 'quantifier' && node.quantifier.lazy) {
    const q = document.createElement('span');
    q.className = 'node-quant';
    q.textContent = 'lazy';
    chip.appendChild(q);
  }
  li.appendChild(chip);

  const children = [];
  if (node.kind === 'sequence') children.push(...node.items);
  else if (node.kind === 'alternation') children.push(...node.branches);
  else if (node.kind === 'quantifier') children.push(node.child);
  else if (node.kind === 'group' || node.kind === 'lookaround') children.push(node.body);
  if (children.length) {
    const ul = document.createElement('ul');
    for (const ch of children) ul.appendChild(buildTreeDOM(ch, t, captureNums));
    li.appendChild(ul);
  }
  return li;
}

// ---------------------------------------------------------------------------
// 铁路图（自研 SVG 渲染器）
// 结构化 SVG：term 用 rect+text，sequence 横排，alternation 上下分支，
// quantifier 给子图加外框与循环标注，group 加虚线外框 + 编号。
// ---------------------------------------------------------------------------
const RR = {
  CH: 22,          // 行高
  PAD: 10,         // 图形内边距
  GAP: 14,         // 序列间距
  VPAR: 12,        // 竖排间距
  BOX_MIN_W: 26
};

function rrTextWidth(s) {
  // 近似测宽：ASCII 约 7.2px，CJK 约 14px（12px 字号下的经验值）。
  let w = 0;
  for (const ch of s) w += ch.charCodeAt(0) > 0x2e80 ? 14 : 7.2;
  return Math.max(w, 4);
}

function rrEsc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 每个图元返回 { w, h, svg(x, y) -> string, label }
function rrRender(node) {
  switch (node.kind) {
    case 'literal':
    case 'escape':
    case 'anchor': {
      const label = node.text;
      return rrBox(label, 'rr-term');
    }
    case 'dot': {
      return rrBox('.', 'rr-term');
    }
    case 'charclass': {
      return rrBox(node.text, 'rr-term');
    }
    case 'sequence': {
      const parts = node.items.map(rrRender);
      return rrCompose('h', parts, null);
    }
    case 'alternation': {
      const parts = node.branches.map(rrRender);
      return rrCompose('v', parts, 'alt');
    }
    case 'group': {
      const inner = rrRender(node.body);
      if (!node.capturing) return inner;
      const title = node.name ? `(?<${node.name}>)` : `#${node.number}`;
      return rrWrap(inner, title, 'rr-group');
    }
    case 'lookaround': {
      return rrWrap(rrRender(node.body), node.tag, 'rr-group');
    }
    case 'quantifier': {
      const inner = rrRender(node.child);
      return rrWrap(inner, node.quantifier.raw, 'rr-quant');
    }
    default:
      return rrBox('?', 'rr-term');
  }
}

function rrBox(label, cls) {
  const w = Math.max(rrTextWidth(label) + 2 * RR.PAD, RR.BOX_MIN_W);
  const h = RR.CH + 2 * 6;
  return {
    w, h,
    label,
    svg(x, y) {
      return `<g class="${cls}" transform="translate(${x},${y})">`
        + `<rect x="0" y="0" width="${w}" height="${h}" rx="5"/>`
        + `<text x="${w / 2}" y="${h / 2}" dominant-baseline="central" text-anchor="middle">${rrEsc(label)}</text>`
        + `</g>`;
    }
  };
}

// 横排：parts 等高垂直居中；竖排：分支共用左右出入口。
function rrCompose(dir, parts, tag) {
  if (dir === 'h') {
    const h = Math.max(...parts.map((p) => p.h));
    const gap = RR.GAP;
    const w = parts.reduce((a, p) => a + p.w, 0) + gap * (parts.length - 1) + 2 * 8;
    return {
      w, h: h + 4,
      label: parts.map((p) => p.label).join(' '),
      svg(x, y) {
        let s = `<g class="rr-seq" transform="translate(${x},${y})">`;
        let cx = 8;
        for (const p of parts) {
          s += p.svg(cx, (h - p.h) / 2);
          cx += p.w + gap;
        }
        s += '</g>';
        return s;
      }
    };
  }
  // vertical alternation / branches
  const gap = RR.VPAR;
  const w = Math.max(...parts.map((p) => p.w)) + 40;
  const h = parts.reduce((a, p) => a + p.h, 0) + gap * (parts.length - 1) + 8;
  const midX = w / 2;
  return {
    w, h,
    label: parts.map((p) => p.label).join('|'),
    svg(x, y) {
      let s = `<g class="rr-alt" transform="translate(${x},${y})">`;
      let cy = 4;
      const anchors = [];
      for (const p of parts) {
        const px = midX - p.w / 2;
        s += p.svg(px, cy);
        anchors.push({ top: cy, bottom: cy + p.h, midY: cy + p.h / 2, px, pw: p.w });
        cy += p.h + gap;
      }
      // 主干竖线与分支横线
      s += `<path class="rr-wire" d="M ${midX} 4 V ${h - 4}"/>`;
      for (const a of anchors) {
        s += `<path class="rr-wire" d="M ${midX} ${a.midY} H ${a.px}"/>`;
        s += `<path class="rr-wire" d="M ${a.px + a.pw} ${a.midY} H ${midX}"/>`;
      }
      if (tag === 'alt') s += `<circle class="rr-joint" cx="${midX}" cy="4" r="2.5"/><circle class="rr-joint" cx="${midX}" cy="${h - 4}" r="2.5"/>`;
      s += '</g>';
      return s;
    }
  };
}

function rrWrap(inner, title, cls) {
  const pad = 14;
  const w = inner.w + 2 * pad;
  const h = inner.h + 2 * pad + 14;
  return {
    w, h,
    label: title + '(' + inner.label + ')',
    svg(x, y) {
      let s = `<g class="${cls}" transform="translate(${x},${y})">`;
      s += `<rect x="0" y="0" width="${w}" height="${h}" rx="8" class="rr-frame"/>`;
      s += `<text x="${w / 2}" y="${h - 6}" dominant-baseline="central" text-anchor="middle" class="rr-caption">${rrEsc(title)}</text>`;
      s += inner.svg(pad, pad);
      s += '</g>';
      return s;
    }
  };
}

function buildRailroadSVG(ast) {
  const diagram = rrRender(ast);
  const w = diagram.w + 8;
  const h = diagram.h + 8;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" class="railroad-svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" role="img">'
    + '<style>'
    + '.rr-term rect{fill:#162033;stroke:#60a5fa;stroke-width:1.2;}'
    + '.rr-term text{fill:#e5e7eb;font:12px ui-monospace,Consolas,monospace;}'
    + '.rr-seq rect.rr-frame,.rr-frame{fill:none;stroke:#24304a;stroke-width:1;stroke-dasharray:4 3;}'
    + '.rr-quant .rr-frame{stroke:#fbbf24;}'
    + '.rr-group .rr-frame{stroke:#34d399;}'
    + '.rr-caption{fill:#94a3b8;font:10px ui-sans-serif,system-ui,sans-serif;}'
    + '.rr-wire{fill:none;stroke:#475569;stroke-width:1.4;}'
    + '.rr-joint{fill:#475569;}'
    + '</style>'
    + diagram.svg(4, 4)
    + '</svg>';
  return { svg, nodes: countNodes(ast), w, h };
}

function countNodes(node) {
  let n = 1;
  if (node.kind === 'sequence') n += node.items.reduce((a, x) => a + countNodes(x), 0);
  else if (node.kind === 'alternation') n += node.branches.reduce((a, x) => a + countNodes(x), 0);
  else if (node.kind === 'quantifier') n += countNodes(node.child);
  else if (node.kind === 'group' || node.kind === 'lookaround') n += countNodes(node.body);
  return n;
}

// ---------------------------------------------------------------------------
// 高亮 + 明细
// ---------------------------------------------------------------------------
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function groupClass(n) { return 'hl-g' + ((n - 1) % 8 + 1); }
function matchClass(i) { return 'hl-m' + (i % 6); }

function renderMatches(matches, text, t) {
  // 分段 span：整体匹配 = 底色 + 编号 0；捕获组作为嵌套子 span（各自组色 + 编号 1~8）。
  // 嵌套保证 group 0/1/2… 同时可见且可区分；同层组段重叠时先到先得。
  const root = document.getElementById('regex-highlight');
  root.textContent = '';
  let pos = 0;
  for (const m of matches) {
    const mStart = m.index;
    const mEnd = m.index + m[0].length;
    if (mStart > pos) root.appendChild(el('span', 'hl-text', text.slice(pos, mStart)));
    const mSpan = el('span', 'hl-match ' + matchClass(m._midx));
    mSpan.dataset.group = '0';
    mSpan.dataset.matchIndex = String(m._midx);
    mSpan.dataset.start = String(mStart);
    mSpan.dataset.end = String(mEnd);
    mSpan.appendChild(el('span', 'hl-badge', '0'));
    const gsegs = [];
    for (let g = 1; g < m.length; g++) {
      if (m[g] === undefined) continue;
      // m.indices 来自 d 标志，索引是相对整串的绝对位置，不要再加 m.index。
      const s = m.indices[g][0];
      const e = m.indices[g][1];
      if (e > s) gsegs.push({ start: s, end: e, gnum: g });
    }
    gsegs.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
    const gAccepted = [];
    for (const s of gsegs) {
      if (!gAccepted.some((a) => s.start < a.end && a.start < s.end)) gAccepted.push(s);
    }
    let gpos = mStart;
    for (const s of gAccepted) {
      if (s.start > gpos) mSpan.appendChild(el('span', 'hl-text', text.slice(gpos, s.start)));
      const gSpan = el('span', 'hl-group ' + groupClass(s.gnum));
      gSpan.dataset.group = String(s.gnum);
      gSpan.dataset.matchIndex = String(m._midx);
      gSpan.dataset.start = String(s.start);
      gSpan.dataset.end = String(s.end);
      gSpan.appendChild(el('span', 'hl-badge', String(s.gnum)));
      gSpan.appendChild(el('span', 'hl-text', text.slice(s.start, s.end)));
      mSpan.appendChild(gSpan);
      gpos = s.end;
    }
    if (gpos < mEnd) mSpan.appendChild(el('span', 'hl-text', text.slice(gpos, mEnd)));
    root.appendChild(mSpan);
    pos = mEnd;
  }
  if (pos < text.length) root.appendChild(el('span', 'hl-text', text.slice(pos)));

  // 明细表
  const box = document.getElementById('regex-matches');
  box.textContent = '';
  const table = el('table');
  const thead = el('thead');
  const hr = el('tr');
  for (const h of [t.matchesColMatch, t.matchesColIndex, t.matchesColGroups]) hr.appendChild(el('th', null, h));
  thead.appendChild(hr);
  table.appendChild(thead);
  const tbody = el('tbody');
  matches.forEach((m, mi) => {
    const tr = el('tr');
    const td0 = el('td');
    const chip = el('span', 'hl-match ' + matchClass(mi));
    chip.appendChild(el('span', 'hl-badge', String(mi)));
    chip.appendChild(el('span', 'hl-text', m[0]));
    td0.appendChild(chip);
    tr.appendChild(td0);
    tr.appendChild(el('td', null, `@${m.index}`));
    const td2 = el('td');
    for (let g = 1; g < m.length; g++) {
      const v = m[g] === undefined ? t.undefinedGroup : (m[g] === '' ? t.emptyGroup : JSON.stringify(m[g]));
      td2.appendChild(el('span', 'hl-group ' + groupClass(g), `$${g}=${v}`));
      td2.appendChild(document.createTextNode(' '));
    }
    tr.appendChild(td2);
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  box.appendChild(table);
  if (!matches.length) box.appendChild(el('span', 'result-placeholder', t.noMatch));
}

// ---------------------------------------------------------------------------
// 求值主流程
// ---------------------------------------------------------------------------
const state = {
  pattern: SAMPLE_PATTERN,
  flags: SAMPLE_FLAGS,
  text: SAMPLE_TEXT,
  ast: null,
  captureCount: 0,
  matches: [],
  error: null,
  log: []
};

function log(msg) {
  state.log.push(msg);
  const box = document.getElementById('regex-log');
  if (box) box.textContent = state.log.slice(-40).join('\n');
}

function showPatternError(message) {
  state.error = message;
  const box = document.getElementById('regex-error-box');
  const msg = document.getElementById('regex-error-msg');
  msg.textContent = DICT.zh.errorPrefix + message;
  box.classList.add('show');
  // 错误态：保留旧的可视化上下文清空，避免误导。
  document.getElementById('regex-highlight').textContent = '';
  document.getElementById('regex-matches').textContent = '';
  document.getElementById('regex-tree').textContent = '';
  document.getElementById('regex-railroad').textContent = '';
  document.getElementById('regex-status').textContent = DICT.zh.errorPrefix + message;
}

function clearPatternError() {
  state.error = null;
  document.getElementById('regex-error-box').classList.remove('show');
}

function evaluate() {
  const t = DICT.zh;
  const patternInput = document.getElementById('regex-pattern');
  const flagsInput = document.getElementById('regex-flags');
  const textInput = document.getElementById('regex-text');
  const pattern = patternInput.value;
  const flags = flagsInput.value;
  const text = textInput.value;
  state.pattern = pattern;
  state.flags = flags;
  state.text = text;

  clearPatternError();
  if (!pattern) {
    for (const id of ['regex-highlight', 'regex-matches', 'regex-tree', 'regex-railroad']) {
      document.getElementById(id).textContent = '';
    }
    document.getElementById('regex-status').textContent = t.logEmptyPattern;
    state.matches = [];
    state.ast = null;
    return { matches: [], error: null };
  }

  let re;
  try {
    re = new RegExp(pattern, flags);
  } catch (err) {
    // 原生 SyntaxError 消息原样透出
    showPatternError(String(err && err.message ? err.message : err));
    log(t.logParseFail(String(err && err.message ? err.message : err)));
    state.matches = [];
    state.ast = null;
    return { matches: [], error: state.error };
  }

  // 1) 解析 AST（分组树 + 铁路图共用）
  let parsed = null;
  try {
    parsed = parseRegex(pattern);
    state.ast = parsed.ast;
    state.captureCount = parsed.captureCount;
  } catch (err) {
    // 自研解析器兜底失败：清空可视化但继续做匹配高亮（原生 RegExp 已通过）。
    state.ast = null;
    log('AST parse fallback: ' + String(err && err.message ? err.message : err));
  }

  // 2) 匹配（需要 d 标志拿 group indices；内部副本不影响用户 flags）
  const matches = [];
  const reExec = new RegExp(pattern, flags.includes('d') ? flags : flags + 'd');
  if (reExec.global) {
    let m;
    let guard = 0;
    while ((m = reExec.exec(text)) !== null) {
      m._midx = matches.length;
      matches.push(m);
      if (m[0].length === 0) reExec.lastIndex++;
      if (++guard > 10000) break;
    }
  } else {
    const m = reExec.exec(text);
    if (m) { m._midx = 0; matches.push(m); }
  }
  state.matches = matches;

  renderMatches(matches, text, t);

  // 3) 分组树
  const treeBox = document.getElementById('regex-tree');
  treeBox.textContent = '';
  if (state.ast) {
    const captureNums = [];
    const rootLi = buildTreeDOM(state.ast, t, captureNums);
    const ul = document.createElement('ul');
    ul.appendChild(rootLi);
    treeBox.appendChild(ul);
    treeBox.dataset.captureCount = String(state.captureCount);
    treeBox.dataset.captureNums = captureNums.join(',');
  }

  // 4) 铁路图
  const rrBox = document.getElementById('regex-railroad');
  const rrStatus = document.getElementById('regex-railroad-status');
  rrBox.textContent = '';
  if (state.ast) {
    try {
      const rr = buildRailroadSVG(state.ast);
      const holder = document.createElement('div');
      holder.innerHTML = rr.svg;
      rrBox.appendChild(holder.firstElementChild);
      rrStatus.textContent = t.rrTitle(rr.nodes);
      rrBox.dataset.rendered = 'true';
    } catch (err) {
      rrStatus.textContent = t.rrFailed + ': ' + String(err && err.message ? err.message : err);
      rrBox.dataset.rendered = 'false';
    }
  }

  const status = document.getElementById('regex-status');
  status.textContent = matches.length ? t.matchCount(matches.length) : t.noMatch;
  log(matches.length ? t.logEvaluated(matches.length) : t.logNoMatch);
  return { matches, error: null };
}

// ---------------------------------------------------------------------------
// 样例 / 清空 / 输入接线
// ---------------------------------------------------------------------------
function applyI18n(lang) {
  const t = DICT[lang] || DICT.zh;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    const v = t[key];
    if (typeof v === 'string') node.textContent = v;
  });
}

function loadSample() {
  document.getElementById('regex-pattern').value = SAMPLE_PATTERN;
  document.getElementById('regex-flags').value = SAMPLE_FLAGS;
  document.getElementById('regex-text').value = SAMPLE_TEXT;
  evaluate();
  log(DICT.zh.logSample);
}

function loadAlternation() {
  document.getElementById('regex-pattern').value = ALT_PATTERN;
  document.getElementById('regex-flags').value = SAMPLE_FLAGS;
  document.getElementById('regex-text').value = ALT_TEXT;
  evaluate();
  log(DICT.zh.logAlternation);
}

function clearAll() {
  document.getElementById('regex-pattern').value = '';
  document.getElementById('regex-flags').value = '';
  document.getElementById('regex-text').value = '';
  evaluate();
  log(DICT.zh.logCleared);
}

let evalTimer = null;
function scheduleEvaluate() {
  clearTimeout(evalTimer);
  evalTimer = setTimeout(evaluate, 300);
}

function init() {
  document.getElementById('regex-pattern').value = state.pattern;
  document.getElementById('regex-flags').value = state.flags;
  document.getElementById('regex-text').value = state.text;
  applyI18n('zh');
  document.getElementById('regex-eval-btn').addEventListener('click', evaluate);
  document.getElementById('regex-sample-btn').addEventListener('click', loadSample);
  document.getElementById('regex-alternation-btn').addEventListener('click', loadAlternation);
  document.getElementById('regex-clear-btn').addEventListener('click', clearAll);
  document.getElementById('regex-pattern').addEventListener('input', scheduleEvaluate);
  document.getElementById('regex-flags').addEventListener('input', scheduleEvaluate);
  document.getElementById('regex-text').addEventListener('input', scheduleEvaluate);
  log(DICT.zh.logReady);
  evaluate();
}

init();

// 供 verify 脚本与 Lead 的 i18n 接线使用
window.__regexTool = {
  state,
  DICT,
  evaluate,
  parseRegex,
  buildTree: buildTreeDOM,
  buildRailroad: buildRailroadSVG,
  applyI18n,
  loadSample,
  loadAlternation,
  clearAll
};
