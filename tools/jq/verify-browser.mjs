/**
 * jq Playground 端到端浏览器验收（真实运行，非静态检查）。
 * 运行：node D:\wasm-toolbox\tools\jq\verify-browser.mjs
 * 依赖：根目录 node_modules/playwright-core（从本文件位置向上解析）。
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');           // D:\wasm-toolbox
const HERE = __dirname;                                  // tools/jq
const PORT = 8081;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PAGE = `http://127.0.0.1:${PORT}/tools/jq/index.html`;

// 从 workbox 根目录解析 playwright-core，不改根 package.json
const require = createRequire(path.join(ROOT, 'package.json'));
const { chromium } = require('playwright-core');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm'
};

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400).end('bad url'); return; }
  const rel = urlPath === '/' ? 'index.html' : urlPath.slice(1);
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403).end('forbidden'); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(data);
  });
});

const result = {
  ok: false,
  page: PAGE,
  chrome: CHROME,
  inputBytes: 0,
  outputBytes: 0,
  outputPreview: '',
  jsonParse: false,
  fields: null,
  errorLocation: '',
  errorVisible: false,
  downloadBytes: 0,
  downloadJsonParse: false,
  downloadFields: null,
  consoleErrors: 0,
  pageErrors: 0,
  wasmBytes: 0,
  wasmMagic: '',
  engineBadge: '',
  rawStderrSample: '',
  steps: []
};

const record = (name, detail) => {
  result.steps.push({ name, detail });
  console.log(`[OK] ${name}: ${detail}`);
};

let browser;
try {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', resolve);
  });
  record('静态服务器', `127.0.0.1:${PORT} 已启动，根目录 ${ROOT}`);

  browser = await chromium.launch({
    executablePath: CHROME,
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--no-proxy-server']
  });
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();

  page.on('pageerror', (e) => {
    result.pageErrors++;
    console.log('[pageerror] ' + e.message);
  });
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      result.consoleErrors++;
      console.log('[console.error] ' + msg.text());
    }
  });

  await page.goto(PAGE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForFunction(
    () => document.getElementById('engine-badge')?.textContent?.includes('jq-'),
    null,
    { timeout: 60000 }
  );
  result.engineBadge = await page.locator('#engine-badge').textContent();
  record('引擎加载', result.engineBadge);

  // 页面 init() 已自动填入样例；显式再点一次填样按钮，覆盖按钮功能
  await page.click('#sample-btn');
  await page.waitForFunction(() => {
    const el = document.getElementById('result-meta');
    return el && el.textContent.includes('求值成功');
  }, null, { timeout: 30000 });

  const inputText = await page.locator('#json-input').inputValue();
  const filterText = await page.locator('#jq-filter').inputValue();
  result.inputBytes = Buffer.byteLength(inputText, 'utf8');
  const resultText = await page.locator('#result-box').innerText();
  result.outputPreview = resultText.slice(0, 400);
  const parsed = JSON.parse(resultText);
  result.jsonParse = Array.isArray(parsed) && parsed.length === 3;
  result.fields = parsed.map((o) => ({ name: o.name, score: o.score }));
  const expected = [
    { name: 'Alice', score: 84 },
    { name: 'Bob', score: 38 },
    { name: 'Carol', score: 14 }
  ];
  if (JSON.stringify(result.fields) !== JSON.stringify(expected)) {
    throw new Error('样例求值结果不符：' + JSON.stringify(result.fields));
  }
  if (filterText !== '.users[] | {name, score: .score * 2}') {
    throw new Error('样例表达式不符：' + filterText);
  }
  record('样例求值', `表达式=${filterText}；输出=${JSON.stringify(result.fields)}`);

  // 防抖 300ms 验证：改表达式后立刻读取应仍为旧结果，350ms 后更新
  await page.fill('#jq-filter', '.users | map(.score) | add');
  const immediate = await page.locator('#result-meta').textContent();
  if (!immediate.includes('求值成功')) throw new Error('防抖前结果状态异常：' + immediate);
  await page.waitForFunction(() => document.getElementById('result-box').innerText.includes('68'), null, { timeout: 5000 });
  record('实时防抖', '改表达式后自动求值，map/add 结果 68（42+19+7）');

  // 恢复样例，做下载验证
  await page.click('#sample-btn');
  await page.waitForFunction(() => document.getElementById('result-box').innerText.includes('Alice'), null, { timeout: 10000 });
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    page.click('#download-btn')
  ]);
  const dlPath = path.join(HERE, '_verify_download.json');
  await download.saveAs(dlPath);
  const dlBuf = fs.readFileSync(dlPath);
  result.downloadBytes = dlBuf.length;
  const dlText = dlBuf.toString('utf8');
  const dlJson = JSON.parse(dlText);
  result.downloadJsonParse = Array.isArray(dlJson) && dlJson.length === 3;
  result.downloadFields = dlJson.map((o) => ({ name: o.name, score: o.score }));
  fs.unlinkSync(dlPath);
  record('下载', `jq-result.json ${result.downloadBytes} 字节，JSON.parse 通过，字段=${JSON.stringify(result.downloadFields)}`);

  // 故意写错表达式（缺右花括号），断言错误区含行/列定位
  await page.fill('#jq-filter', '.users[] | {name, score: .score * 2');
  await page.waitForFunction(() => {
    const box = document.getElementById('error-box');
    return box && box.classList.contains('show') && /第\s*\d+\s*行/.test(document.getElementById('error-loc').textContent);
  }, null, { timeout: 10000 });
  result.errorVisible = true;
  result.errorLocation = await page.locator('#error-loc').textContent();
  const errorMsg = await page.locator('#error-msg').textContent();
  result.rawStderrSample = errorMsg.slice(0, 400);
  if (!/列/.test(result.errorLocation)) throw new Error('错误定位缺少列信息：' + result.errorLocation);
  record('错误定位', `${result.errorLocation}；${errorMsg.split('\n')[0]}`);

  // 恢复成功状态，拿输出字节数（下载字节即真实输出）
  await page.click('#sample-btn');
  await page.waitForFunction(() => document.getElementById('result-box').innerText.includes('Alice'), null, { timeout: 10000 });
  result.outputBytes = result.downloadBytes;

  const wasmPath = path.join(HERE, 'vendor', 'jq.wasm');
  const wasmBuf = fs.readFileSync(wasmPath);
  result.wasmBytes = wasmBuf.length;
  result.wasmMagic = Array.from(wasmBuf.subarray(0, 8)).map((b) => b.toString(16).padStart(2, '0')).join(' ');
  if (result.wasmMagic !== '00 61 73 6d 01 00 00 00') throw new Error('wasm magic 头错误：' + result.wasmMagic);
  record('wasm 本地文件', `${result.wasmBytes} 字节，magic=${result.wasmMagic}`);

  result.ok = result.consoleErrors === 0 && result.pageErrors === 0;
  console.log(`\nCONSOLE_ERRORS=${result.consoleErrors} PAGE_ERRORS=${result.pageErrors}`);
  console.log('RESULT=' + JSON.stringify(result, null, 2));
} catch (err) {
  result.error = String(err?.stack || err);
  console.error('FATAL: ' + result.error);
  console.log('RESULT=' + JSON.stringify(result, null, 2));
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.close();
  fs.writeFileSync(path.join(HERE, 'verify-result.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
}
