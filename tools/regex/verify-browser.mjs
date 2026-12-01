// Regex Lab 浏览器端验收脚本：自带静态服务器（端口 8212）+ 本机 Chrome 真跑。
// 运行（项目根目录）：node tools/regex/verify-browser.mjs
// playwright-core 由 ESM 解析规则从 tools/regex 向上找到根目录 node_modules。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');          // D:\wasm-toolbox
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 8212;
const BASE = `http://127.0.0.1:${PORT}/tools/regex/index.html`;
const RESULT_JSON = path.join(HERE, 'verify-result.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    if (!rel) rel = 'index.html';
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    const buf = fs.readFileSync(file);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(buf);
  } catch {
    res.writeHead(404).end('not found');
  }
});

function fail(msg) { throw new Error('验收失败：' + msg); }
function ok(cond, msg) { if (!cond) fail(msg); }

async function main() {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', () => resolve());
  });

  const browser = await chromium.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--disable-gpu', '--no-first-run', '--no-default-browser-check', '--no-proxy-server']
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  const pageErrors = [];
  const consoleErrors = [];
  const externalRequests = [];
  page.on('pageerror', (e) => pageErrors.push(String(e && e.message ? e.message : e)));
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('request', (r) => {
    const u = r.url();
    if (!u.startsWith(`http://127.0.0.1:${PORT}/`) && !u.startsWith('data:') && !u.startsWith('blob:')) {
      externalRequests.push(u);
    }
  });

  const report = {
    ranAt: new Date().toISOString(),
    chrome: CHROME,
    url: BASE,
    port: PORT,
    pageErrors,
    consoleErrors,
    externalRequests,
    checks: {},
    ok: false
  };

  try {
    const resp = await page.goto(BASE, { waitUntil: 'load', timeout: 30000 });
    ok(resp && resp.ok(), '页面 HTTP 状态异常');
    await page.waitForFunction(() => !!window.__regexTool, null, { timeout: 15000 });
    report.checks.toolReady = true;

    // ---------- 1) 默认样例：(\d{4})-(\d{2})-(\d{2}) g ----------
    await page.click('#regex-sample-btn');
    await page.waitForFunction(() => {
      const st = window.__regexTool.state;
      return st && st.matches && st.matches.length > 0;
    }, null, { timeout: 15000 });

    const eval1 = await page.evaluate(() => {
      const st = window.__regexTool.state;
      return {
        pattern: st.pattern,
        flags: st.flags,
        text: st.text,
        matchCount: st.matches.length,
        matches: st.matches.map((m) => ({
          text: m[0],
          index: m.index,
          g1: m[1], g2: m[2], g3: m[3]
        }))
      };
    });
    report.checks.datePattern = {
      pattern: eval1.pattern,
      flags: eval1.flags,
      matchCount: eval1.matchCount,
      matches: eval1.matches
    };
    ok(eval1.pattern === '(\\d{4})-(0[1-9]|1[0-2])-([0-2]\\d|3[01])', '样例模式应为 (\\d{4})-(0[1-9]|1[0-2])-([0-2]\\d|3[01])（严格月份/日期校验）');
    ok(eval1.matchCount === 3, `样例匹配数应为 3（2026-12-02 / 2027-06-07 / 2028-01-31），实际 ${eval1.matchCount}`);
    ok(eval1.matches[0].g1 === '2026' && eval1.matches[0].g2 === '12' && eval1.matches[0].g3 === '02',
      `第 1 条匹配组值应为 2026/12/02，实际 ${eval1.matches[0].g1}/${eval1.matches[0].g2}/${eval1.matches[0].g3}`);
    ok(eval1.matches[1].g1 === '2027' && eval1.matches[1].g2 === '06' && eval1.matches[1].g3 === '07',
      `第 2 条匹配组值应为 2027/06/07，实际 ${eval1.matches[1].g1}/${eval1.matches[1].g2}/${eval1.matches[1].g3}`);
    ok(eval1.matches[2].g1 === '2028' && eval1.matches[2].g2 === '01' && eval1.matches[2].g3 === '31',
      `第 3 条匹配组值应为 2028/01/31，实际 ${eval1.matches[2].g1}/${eval1.matches[2].g2}/${eval1.matches[2].g3}`);

    // 高亮 DOM：整体匹配 span + 嵌套组 span，且文本覆盖正确
    // 注：组徽标嵌套在匹配 span 内，DOM textContent 会混入徽标数字；
    // 因此文本覆盖断言用 data-start/data-end 对源字符串切片核对。
    const hl = await page.evaluate(() => {
      const root = document.getElementById('regex-highlight');
      const st = window.__regexTool.state;
      const matchSpans = [...root.querySelectorAll('.hl-match')];
      const groupSpans = [...root.querySelectorAll('.hl-group')];
      return {
        matchCount: matchSpans.length,
        groupCount: groupSpans.length,
        matchTexts: matchSpans.map((s) => ({
          badge: s.querySelector(':scope > .hl-badge') ? s.querySelector(':scope > .hl-badge').textContent : null,
          start: Number(s.dataset.start),
          end: Number(s.dataset.end),
          text: st.text.slice(Number(s.dataset.start), Number(s.dataset.end))
        })),
        groupTexts: groupSpans.map((s) => ({
          badge: s.querySelector(':scope > .hl-badge') ? s.querySelector(':scope > .hl-badge').textContent : null,
          text: st.text.slice(Number(s.dataset.start), Number(s.dataset.end)),
          matchIndex: s.dataset.matchIndex
        })),
        highlightedFull: root.textContent
      };
    });
    report.checks.highlight = {
      matchCount: hl.matchCount,
      groupCount: hl.groupCount,
      matchTexts: hl.matchTexts,
      groupTexts: hl.groupTexts
    };
    ok(hl.matchCount === 3, `高亮 DOM 应有 3 个整体匹配 span，实际 ${hl.matchCount}`);
    ok(hl.groupCount === 9, `高亮 DOM 应有 9 个捕获组 span（3 匹配 × 3 组），实际 ${hl.groupCount}`);
    ok(hl.matchTexts.every((m) => m.badge === '0' && /^\d{4}-\d{2}-\d{2}$/.test(m.text)),
      '整体匹配 span 应带编号 0 且覆盖匹配文本：' + JSON.stringify(hl.matchTexts));
    const g1Texts = hl.groupTexts.filter((g) => g.badge === '1').map((g) => g.text);
    const g2Texts = hl.groupTexts.filter((g) => g.badge === '2').map((g) => g.text);
    const g3Texts = hl.groupTexts.filter((g) => g.badge === '3').map((g) => g.text);
    const g1Sorted = [...g1Texts].sort();
    ok(JSON.stringify(g1Sorted) === JSON.stringify(['2026', '2027', '2028']),
      '编号 1 的组高亮应为 2026/2027/2028，实际 ' + JSON.stringify(g1Texts));
    ok(JSON.stringify(g2Texts) === JSON.stringify(['12', '06', '01']),
      '编号 2 的组高亮应为 12/06/01，实际 ' + JSON.stringify(g2Texts));
    ok(JSON.stringify(g3Texts) === JSON.stringify(['02', '07', '31']),
      '编号 3 的组高亮应为 02/07/31，实际 ' + JSON.stringify(g3Texts));
    // 高亮层覆盖测试串全文：去掉徽标数字（badge 都是 0-3 单字符）后应还原原文。
    // 用 DOM 层校验：root 里所有 .hl-badge 移除后的 textContent 应等于测试串。
    const fullCoverage = await page.evaluate(() => {
      const root = document.getElementById('regex-highlight');
      const clone = root.cloneNode(true);
      clone.querySelectorAll('.hl-badge').forEach((b) => b.remove());
      return clone.textContent === window.__regexTool.state.text;
    });
    ok(fullCoverage, '高亮层（移除编号徽标后）应完整呈现测试字符串');

    // 分组树：捕获组节点带编号
    const tree = await page.evaluate(() => {
      const box = document.getElementById('regex-tree');
      const chips = [...box.querySelectorAll('.node-chip')];
      return {
        nodeCount: chips.length,
        capBadges: [...box.querySelectorAll('.cap-badge')].map((b) => b.textContent),
        capChipTexts: [...box.querySelectorAll('.cap-chip .node-kind')].map((k) => k.textContent),
        altChips: box.querySelectorAll('.alt-chip').length
      };
    });
    report.checks.groupTree = tree;
    ok(tree.capBadges.length === 3 && JSON.stringify(tree.capBadges) === JSON.stringify(['1', '2', '3']),
      '分组树应渲染 3 个捕获组节点（编号 1/2/3），实际 ' + JSON.stringify(tree.capBadges));

    // 铁路图：SVG 存在且有 rect/path 子元素
    const rr = await page.evaluate(() => {
      const box = document.getElementById('regex-railroad');
      const svg = box.querySelector('svg');
      return {
        hasSvg: !!svg,
        rectCount: svg ? svg.querySelectorAll('rect').length : 0,
        pathCount: svg ? svg.querySelectorAll('path').length : 0,
        textCount: svg ? svg.querySelectorAll('text').length : 0,
        status: document.getElementById('regex-railroad-status').textContent
      };
    });
    report.checks.railroad = rr;
    ok(rr.hasSvg, '铁路图 SVG 未渲染');
    ok(rr.rectCount >= 3, `铁路图 SVG 应含 >=3 个 rect（盒子/外框），实际 ${rr.rectCount}`);
    ok(rr.pathCount >= 1, `铁路图 SVG 应含 >=1 个 path（连线），实际 ${rr.pathCount}`);
    ok(rr.textCount >= 4, `铁路图 SVG 应含 >=4 个 text（标签/编号），实际 ${rr.textCount}`);

    // ---------- 2) 非法正则：原生 SyntaxError 消息 ----------
    await page.fill('#regex-pattern', '(unclosed');
    await page.click('#regex-eval-btn');
    await page.waitForFunction(() => {
      const box = document.getElementById('regex-error-box');
      return box && box.classList.contains('show');
    }, null, { timeout: 15000 });
    const errText = await page.evaluate(() => document.getElementById('regex-error-msg').textContent);
    report.checks.invalidPattern = { errorText: errText };
    ok(/Invalid regular expression/i.test(errText), '非法正则应显示原生 SyntaxError 消息，实际：' + errText);

    // ---------- 3) 交替正则：(cat|dog)s? ----------
    await page.click('#regex-alternation-btn');
    await page.waitForFunction(() => {
      const st = window.__regexTool.state;
      return st && st.pattern === '(cat|dog)s?' && st.matches.length > 0;
    }, null, { timeout: 15000 });
    const eval2 = await page.evaluate(() => {
      const st = window.__regexTool.state;
      return {
        matchCount: st.matches.length,
        matches: st.matches.map((m) => ({ text: m[0], g1: m[1] })),
        treeAltChips: document.querySelectorAll('#regex-tree .alt-chip').length,
        treeCapBadges: [...document.querySelectorAll('#regex-tree .cap-badge')].map((b) => b.textContent),
        rrRects: document.querySelectorAll('#regex-railroad svg rect').length,
        rrPaths: document.querySelectorAll('#regex-railroad svg path').length,
        errHidden: !document.getElementById('regex-error-box').classList.contains('show')
      };
    });
    report.checks.alternation = eval2;
    ok(eval2.matchCount === 4, `交替样例应匹配 4 条（cats/dogs/cats/dog），实际 ${eval2.matchCount}`);
    ok(JSON.stringify(eval2.matches.map((m) => m.text)) === JSON.stringify(['cats', 'dogs', 'cats', 'dog']),
      '交替样例匹配文本应为 cats/dogs/cats/dog，实际 ' + JSON.stringify(eval2.matches.map((m) => m.text)));
    ok(JSON.stringify(eval2.matches.map((m) => m.g1)) === JSON.stringify(['cat', 'dog', 'cat', 'dog']),
      '交替样例组 1 应为 cat/dog/cat/dog，实际 ' + JSON.stringify(eval2.matches.map((m) => m.g1)));
    ok(eval2.treeAltChips >= 1, '交替样例分组树应有交替节点');
    ok(eval2.treeCapBadges.length === 1 && eval2.treeCapBadges[0] === '1', '交替样例分组树应有编号 1 的捕获组节点');
    ok(eval2.rrRects >= 2 && eval2.rrPaths >= 1, '交替样例铁路图应重新渲染（rect/path 存在）');
    ok(eval2.errHidden, '合法正则求值后错误框应隐藏');

    // ---------- 4) i18n 钩子 ----------
    const i18n = await page.evaluate(() => {
      const T = window.__regexTool;
      T.applyI18n('en');
      const enTitle = document.querySelector('[data-i18n="title"]').textContent;
      const enEval = document.getElementById('regex-eval-btn').textContent;
      T.applyI18n('zh');
      const zhTitle = document.querySelector('[data-i18n="title"]').textContent;
      return { enTitle, enEval, zhTitle, dictKeys: Object.keys(T.DICT) };
    });
    report.checks.i18n = i18n;
    ok(i18n.enTitle === 'Regex Lab' && /Evaluate/.test(i18n.enEval), 'applyI18n("en") 应切换英文文案');
    ok(i18n.zhTitle === '正则可视化', 'applyI18n("zh") 应恢复中文文案');
    ok(i18n.dictKeys.includes('zh') && i18n.dictKeys.includes('en'), 'DICT 应包含 zh/en 两个语言包');

    // ---------- 收尾断言 ----------
    ok(pageErrors.length === 0, `pageerror 数量应为 0，实际 ${pageErrors.length}`);
    ok(consoleErrors.length === 0, `console error 数量应为 0，实际 ${consoleErrors.length}`);
    ok(externalRequests.length === 0, `外部请求数量应为 0，实际 ${externalRequests.length}`);

    report.summary = {
      dateMatchCount: report.checks.datePattern.matchCount,
      highlightMatches: report.checks.highlight.matchCount,
      highlightGroups: report.checks.highlight.groupCount,
      groupTreeCaptureBadges: report.checks.groupTree.capBadges,
      railroadSvg: { rect: report.checks.railroad.rectCount, path: report.checks.railroad.pathCount, text: report.checks.railroad.textCount },
      invalidPatternError: report.checks.invalidPattern.errorText,
      alternationMatchCount: report.checks.alternation.matchCount,
      alternationTexts: report.checks.alternation.matches.map((m) => m.text),
      pageErrorCount: pageErrors.length,
      consoleErrorCount: consoleErrors.length,
      externalRequestCount: externalRequests.length
    };
    report.ok = true;
    fs.writeFileSync(RESULT_JSON, JSON.stringify(report, null, 2), 'utf8');
    console.log('=== VERIFY OK ===');
    console.log(JSON.stringify(report.summary, null, 2));
    console.log('完整证据：' + RESULT_JSON);
  } catch (e) {
    report.failure = String(e && e.stack ? e.stack : e);
    fs.writeFileSync(RESULT_JSON, JSON.stringify(report, null, 2), 'utf8');
    console.error(report.failure);
    process.exitCode = 1;
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((e) => { console.error(e); process.exitCode = 1; });
