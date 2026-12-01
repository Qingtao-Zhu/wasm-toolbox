// Graphviz 工具浏览器端验收脚本（本机真实运行，非 mock）
// 运行：node tools/graphviz/verify-browser.mjs
// playwright-core 由 ESM 解析规则从 tools/graphviz 向上找到根目录 node_modules。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');          // D:\wasm-toolbox
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 8083;
const BASE = `http://127.0.0.1:${PORT}/tools/graphviz/index.html`;
const RESULT_JSON = path.join(HERE, 'verify-result.json');
const DOWNLOAD_TMP = path.join(HERE, '.verify-download.svg');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.wasm': 'application/wasm',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8'
};

function fail(msg) { throw new Error('验收失败：' + msg); }
function ok(cond, msg) { if (!cond) fail(msg); }

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    if (!rel) rel = 'index.html';
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    const buf = fs.readFileSync(file);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(buf);
  } catch {
    res.writeHead(404).end('not found');
  }
});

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
  const context = await browser.newContext({ acceptDownloads: true });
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

  const evidence = {
    ranAt: new Date().toISOString(),
    chrome: CHROME,
    url: BASE,
    pageErrors,
    consoleErrors,
    externalRequests,
    checks: {}
  };

  try {
    const resp = await page.goto(BASE, { waitUntil: 'domcontentloaded', timeout: 30000 });
    ok(resp && resp.ok(), '页面 HTTP 状态异常');

    await page.waitForFunction(() => window.__graphvizTool && window.__graphvizTool.isReady(), null, { timeout: 60000 });
    evidence.checks.engineReady = true;

    // 1) 填入中文 + subgraph cluster 样例
    await page.click('#sample-btn');
    await page.waitForFunction(() => {
      const box = document.querySelector('#result-box');
      const svg = window.__graphvizTool.getSvg();
      return box && box.querySelector('svg') && svg && svg.includes('<svg') && svg.includes('阶段一');
    }, null, { timeout: 30000 });

    const domSvg = await page.locator('#result-box svg').count();
    ok(domSvg >= 1, '结果区未出现 <svg> 元素');
    evidence.checks.resultBoxHasSvg = true;
    evidence.checks.svgElementCount = domSvg;

    const svgText = await page.locator('#result-box svg').first().textContent();
    // 用渲染器原始 SVG 字符串校验中文标签（DOM textContent 对 SVG 跨浏览器行为不一致）
    const svgSource = await page.evaluate(() => window.__graphvizTool.getSvg());
    evidence.checks.svgDomTextSample = svgText.slice(0, 200);
    const labels = ['阶段一', '阶段二', '开始', '处理', '校验', '完成', '进入下一阶段'];
    const labelCheck = {};
    for (const l of labels) labelCheck[l] = svgSource.includes(l);
    evidence.checks.chineseLabels = labelCheck;
    ok(Object.values(labelCheck).every(Boolean), '中文标签校验失败：' + JSON.stringify(labelCheck));

    evidence.checks.dotInputBytes = await page.evaluate(() => new TextEncoder().encode(document.getElementById('dot-editor').value).length);
    evidence.checks.svgOutputBytes = await page.evaluate(() => new TextEncoder().encode(window.__graphvizTool.getSvg()).length);
    evidence.checks.svgHead = await page.evaluate(() => window.__graphvizTool.getSvg().slice(0, 80));
    evidence.checks.engineBadge = await page.locator('#engine-badge').innerText();

    // 2) 下载 SVG 并核验字节数与头
    ok(await page.locator('#download-btn').isEnabled(), '下载按钮处于禁用状态');
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 30000 }),
      page.click('#download-btn')
    ]);
    await download.saveAs(DOWNLOAD_TMP);
    const fileBuf = fs.readFileSync(DOWNLOAD_TMP);
    ok(fileBuf.includes(Buffer.from('<svg')), '下载文件缺少 <svg 标记');
    ok(fileBuf.length === evidence.checks.svgOutputBytes, '下载文件字节数与页面 SVG 不一致');
    evidence.checks.download = {
      suggestedFilename: download.suggestedFilename(),
      bytes: fileBuf.length,
      hasSvgTag: true,
      head: fileBuf.subarray(0, 80).toString('utf8')
    };
    fs.unlinkSync(DOWNLOAD_TMP);

    // 3) 语法错误 DOT → 错误区解析信息
    await page.fill('#dot-editor', 'digraph { a -> }');
    await page.waitForFunction(() => {
      const e = document.getElementById('error-box');
      return e && !e.hidden && e.textContent.includes('解析错误');
    }, null, { timeout: 30000 });
    evidence.checks.errorText = await page.locator('#error-box').innerText();
    ok(evidence.checks.errorText.includes('解析错误'), '错误区缺少解析错误标识');
    evidence.checks.errorStateSvgEmpty = await page.evaluate(() => window.__graphvizTool.getSvg() === '');
    ok(evidence.checks.errorStateSvgEmpty, '语法错误时仍保留了旧 SVG');

    // 4) wasm 文件字节数与 magic 头
    const wasmPath = path.join(HERE, 'vendor', 'viz.wasm');
    const wasmBuf = fs.readFileSync(wasmPath);
    evidence.checks.wasm = {
      bytes: wasmBuf.length,
      magicHex: wasmBuf.subarray(0, 8).toString('hex'),
      magicAscii: wasmBuf.subarray(0, 4).toString('ascii')
    };
    ok(evidence.checks.wasm.magicHex === '0061736d01000000', 'wasm magic 头不正确');

    // 5) 运行日志
    evidence.checks.logs = await page.evaluate(() => window.__graphvizTool.getLogs());

    evidence.summary = {
      dotInputBytes: evidence.checks.dotInputBytes,
      svgOutputBytes: evidence.checks.svgOutputBytes,
      chineseLabelsPassed: Object.values(labelCheck).every(Boolean),
      downloadBytes: evidence.checks.download.bytes,
      errorText: evidence.checks.errorText,
      pageErrorCount: pageErrors.length,
      consoleErrorCount: consoleErrors.length,
      externalRequestCount: externalRequests.length,
      wasmBytes: evidence.checks.wasm.bytes,
      wasmMagic: evidence.checks.wasm.magicHex
    };

    fs.writeFileSync(RESULT_JSON, JSON.stringify(evidence, null, 2), 'utf8');
    console.log('=== VERIFY OK ===');
    console.log(JSON.stringify(evidence.summary, null, 2));
    console.log('完整证据：' + RESULT_JSON);
  } catch (e) {
    evidence.failure = String(e && e.stack ? e.stack : e);
    fs.writeFileSync(RESULT_JSON, JSON.stringify(evidence, null, 2), 'utf8');
    console.error(evidence.failure);
    process.exitCode = 1;
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((e) => { console.error(e); server.close(); process.exitCode = 1; });
