/**
 * 二维码 / 条码工具端到端往返验收（真实运行，非静态检查）。
 * 运行：node D:\wasm-toolbox\tools\qrcode\verify-browser.mjs
 * 依赖：根目录 node_modules/playwright-core（createRequire 从本文件向上解析），本机 Chrome。
 * 流程：静态服务器(8211) + Chrome → 生成 QR（真实 canvas）→ canvas Blob 喂回真实 zxing 识别管线 → 断言；
 *       同样跑一遍 Code128；console error 必须 0；结果落 verify-result.json。
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');           // D:\wasm-toolbox
const HERE = __dirname;                                  // tools/qrcode
const PORT = 8211;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PAGE = `http://127.0.0.1:${PORT}/tools/qrcode/index.html`;
const QR_TEXT = 'wasm-toolbox-round3';
const CODE128_TEXT = 'WB3-CODE128';

const require = createRequire(path.join(ROOT, 'package.json'));
const { chromium } = require('playwright-core');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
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
  port: PORT,
  qrRoundtrip: null,
  code128Roundtrip: null,
  download: null,
  dragFileRoundtrip: null,
  engineBadge: '',
  vendorBytes: 0,
  pageErrors: [],
  consoleErrors: [],
  httpErrors: [],
  steps: []
};

const record = (name, detail) => {
  result.steps.push({ name, detail });
  console.log(`[OK] ${name}: ${detail}`);
};

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERT FAIL: ${msg}`);
}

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
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();

  page.on('pageerror', (e) => result.pageErrors.push(String(e && e.message ? e.message : e)));
  page.on('console', (m) => { if (m.type() === 'error') result.consoleErrors.push(m.text()); });
  page.on('response', (r) => { if (r.status() >= 400) result.httpErrors.push({ url: r.url(), status: r.status() }); });

  await page.goto(PAGE, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => !!window.__qrTools && window.__qrTools.state.ready === true, null, { timeout: 60000 });
  result.engineBadge = await page.locator('#engine-badge').textContent();
  record('引擎加载', result.engineBadge);

  // ---------- a) QR 往返：页面输入 → 生成 → canvas Blob → 真实识别管线 ----------
  await page.fill('#gen-input', QR_TEXT);
  await page.locator('#tab-qrcode').click();
  await page.locator('#gen-btn').click();
  await page.waitForFunction(() => window.__qrTools.state.lastGenBlob !== null, null, { timeout: 30000 });
  const qrGen = await page.evaluate(async () => ({
    bytes: window.__qrTools.state.lastGenBytes,
    text: window.__qrTools.state.lastGenText,
    mode: window.__qrTools.state.mode
  }));
  assert(qrGen.mode === 'qrcode', `生成模式应为 qrcode，实际 ${qrGen.mode}`);
  assert(qrGen.text === QR_TEXT, `生成输入应为 ${QR_TEXT}，实际 ${qrGen.text}`);
  assert(qrGen.bytes > 0, `QR PNG 字节数应 > 0，实际 ${qrGen.bytes}`);
  record('QR 生成', `${qrGen.bytes} 字节（canvas.toBlob 真实输出）`);

  // 取真实 canvas Blob（base64）→ 喂回真实识别管线
  const qrDecode = await page.evaluate(async () => {
    const canvas = document.getElementById('gen-canvas');
    const blob = await new Promise((res, rej) => canvas.toBlob((b) => b ? res(b) : rej(new Error('toBlob null')), 'image/png'));
    return await window.__qrTools.recognize(blob);
  });
  assert(qrDecode !== null, 'QR 识别不应返回 null');
  assert(qrDecode.text === QR_TEXT, `QR 往返文本应一致：期望 ${QR_TEXT}，实际 ${qrDecode.text}`);
  assert(qrDecode.format === 'QR_CODE', `QR format 应为 QR_CODE，实际 ${qrDecode.format}`);
  result.qrRoundtrip = {
    input: QR_TEXT,
    generatedPngBytes: qrGen.bytes,
    recognized: { text: qrDecode.text, format: qrDecode.format, formatName: qrDecode.formatName },
    textMatch: qrDecode.text === QR_TEXT,
    formatMatch: qrDecode.format === 'QR_CODE'
  };
  record('QR 往返识别', `text=${qrDecode.text} · format=${qrDecode.format}`);

  // PNG 下载链路验证
  const dlDir = path.join(HERE, '_verify_out');
  fs.mkdirSync(dlDir, { recursive: true });
  const dlPath = path.join(dlDir, 'qrcode.png');
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    page.locator('#gen-download-btn').click()
  ]);
  await download.saveAs(dlPath);
  const dlBuf = fs.readFileSync(dlPath);
  const pngMagic = dlBuf.subarray(0, 8).toString('hex');
  assert(dlBuf.length > 0 && pngMagic === '89504e470d0a1a0a', `下载文件应为 PNG（magic 89504e47…），实际 ${pngMagic}，${dlBuf.length} 字节`);
  result.download = { path: dlPath, bytes: dlBuf.length, magic: pngMagic };
  record('PNG 下载', `${dlBuf.length} 字节，magic=${pngMagic}`);

  // ---------- b) Code128 往返 ----------
  await page.locator('#tab-code128').click();
  await page.fill('#gen-input', CODE128_TEXT);
  await page.locator('#gen-btn').click();
  await page.waitForFunction(() => {
    const s = window.__qrTools.state;
    return s.mode === 'code128' && s.lastGenText === 'WB3-CODE128' && s.lastGenBytes > 0;
  }, null, { timeout: 30000 });
  const c128Gen = await page.evaluate(() => ({
    bytes: window.__qrTools.state.lastGenBytes,
    mode: window.__qrTools.state.mode
  }));
  assert(c128Gen.mode === 'code128', `生成模式应为 code128，实际 ${c128Gen.mode}`);
  record('Code128 生成', `${c128Gen.bytes} 字节`);

  const c128Decode = await page.evaluate(async () => {
    const canvas = document.getElementById('gen-canvas');
    const blob = await new Promise((res, rej) => canvas.toBlob((b) => b ? res(b) : rej(new Error('toBlob null')), 'image/png'));
    return await window.__qrTools.recognize(blob);
  });
  assert(c128Decode !== null, 'Code128 识别不应返回 null');
  assert(c128Decode.text === CODE128_TEXT, `Code128 往返文本应一致：期望 ${CODE128_TEXT}，实际 ${c128Decode.text}`);
  assert(c128Decode.format === 'CODE_128', `Code128 format 应为 CODE_128，实际 ${c128Decode.format}`);
  result.code128Roundtrip = {
    input: CODE128_TEXT,
    generatedPngBytes: c128Gen.bytes,
    recognized: { text: c128Decode.text, format: c128Decode.format, formatName: c128Decode.formatName },
    textMatch: c128Decode.text === CODE128_TEXT,
    formatMatch: c128Decode.format === 'CODE_128'
  };
  record('Code128 往返识别', `text=${c128Decode.text} · format=${c128Decode.format}`);

  // ---------- c) UI 文件选择路径：setInputFiles 模拟拖入真实 PNG（QR）再走一遍 ----------
  const qrPngForDrop = path.join(dlDir, 'drop-qr.png');
  fs.copyFileSync(dlPath, qrPngForDrop);
  await page.locator('#file-input').setInputFiles(qrPngForDrop);
  await page.waitForFunction(() => window.__qrTools.state.lastRecognize !== null, null, { timeout: 30000 });
  const dropDecode = await page.evaluate(() => window.__qrTools.state.lastRecognize);
  assert(dropDecode.text === QR_TEXT, `文件选择路径识别文本应一致：期望 ${QR_TEXT}，实际 ${dropDecode.text}`);
  assert(dropDecode.format === 'QR_CODE', `文件选择路径 format 应为 QR_CODE，实际 ${dropDecode.format}`);
  result.dragFileRoundtrip = {
    fileName: path.basename(qrPngForDrop),
    fileBytes: fs.statSync(qrPngForDrop).size,
    recognized: { text: dropDecode.text, format: dropDecode.format, formatName: dropDecode.formatName }
  };
  record('文件选择路径', `[${dropDecode.formatName}] ${dropDecode.text}`);

  // ---------- 数据完整性：vendor 本地文件、无外网请求 ----------
  const vendorPath = path.join(HERE, 'vendor', 'qr-bundle.mjs');
  const vendorBuf = fs.readFileSync(vendorPath);
  result.vendorBytes = vendorBuf.length;
  assert(vendorBuf.length > 100000, `vendor 打包文件应 > 100KB，实际 ${vendorBuf.length}`);
  record('vendor 本地打包', `${vendorBuf.length} 字节`);

  assert(result.httpErrors.length === 0, `HTTP 4xx/5xx 请求数应为 0，实际 ${result.httpErrors.length}: ${JSON.stringify(result.httpErrors)}`);
  assert(result.pageErrors.length === 0, `pageerror 数量应为 0，实际 ${result.pageErrors.length}`);
  assert(result.consoleErrors.length === 0, `console error 数量应为 0，实际 ${result.consoleErrors.length}`);
  result.consoleErrorCount = result.consoleErrors.length;
  result.pageErrorCount = result.pageErrors.length;

  result.ok = true;
  console.log('\nALL ASSERTIONS PASSED');
} catch (err) {
  result.ok = false;
  result.failure = err && err.stack ? err.stack : String(err);
  console.error('FATAL: ' + result.failure);
} finally {
  result.pageErrorCount = result.pageErrors.length;
  result.consoleErrorCount = result.consoleErrors.length;
  fs.writeFileSync(path.join(HERE, 'verify-result.json'), JSON.stringify(result, null, 2) + '\n', 'utf8');
  console.log('RESULT=' + JSON.stringify(result, null, 2));
  if (browser) await browser.close();
  server.close();
}

if (!result.ok) process.exitCode = 1;
