// 图片工具真实浏览器样例验收：WebP 转换（多文件）+ JPG 转换（白底）。
// 用法：node samples/verify-image.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8199;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.wasm': 'application/wasm'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});
await new Promise((r) => server.listen(PORT, r));

let browser;
try {
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-proxy-server'] });
  const page = await browser.newPage({ acceptDownloads: true });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/tools/image/index.html`, { waitUntil: 'load' });

  // 样例 1：PNG + JPG 两张 → WebP，验证多文件与进度。
  await page.setInputFiles('#fileInput', [
    path.join(ROOT, 'samples/sample.png'),
    path.join(ROOT, 'samples/sample.jpg')
  ]);
  await page.selectOption('#format', 'image/webp');
  await page.click('#runBtn');
  await page.waitForFunction(() => document.querySelectorAll('#resultTableBody tr').length === 2, { timeout: 30000 });
  const rows = await page.locator('#resultTableBody tr').count();
  const progressText = await page.locator('#progressText').textContent();
  const logText = await page.locator('#log').textContent();

  const [dlWebp] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#resultTableBody tr a').first().click()
  ]);
  const webpPath = path.join(ROOT, 'samples/_image_out.webp');
  await dlWebp.saveAs(webpPath);
  const webpBuf = fs.readFileSync(webpPath);
  const isWebp = webpBuf.toString('ascii', 0, 4) === 'RIFF' && webpBuf.toString('ascii', 8, 12) === 'WEBP';

  // 样例 2：PNG → JPG，验证 JPEG 编码（透明区域白底）。
  await page.click('#clearBtn');
  await page.setInputFiles('#fileInput', path.join(ROOT, 'samples/sample.png'));
  await page.selectOption('#format', 'image/jpeg');
  await page.click('#runBtn');
  await page.waitForFunction(() => document.querySelectorAll('#resultTableBody tr').length === 1, { timeout: 30000 });
  const [dlJpg] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#resultTableBody tr a').first().click()
  ]);
  const jpgPath = path.join(ROOT, 'samples/_image_out.jpg');
  await dlJpg.saveAs(jpgPath);
  const jpgBuf = fs.readFileSync(jpgPath);
  const isJpg = jpgBuf[0] === 0xFF && jpgBuf[1] === 0xD8 && jpgBuf[2] === 0xFF;

  fs.rmSync(webpPath, { force: true });
  fs.rmSync(jpgPath, { force: true });

  console.log('rows:', rows);
  console.log('progress:', progressText);
  console.log('log tail:', logText.split('\n').filter(Boolean).slice(-2).join(' | '));
  console.log('webp bytes:', webpBuf.length, 'isWebP:', isWebp);
  console.log('jpg bytes:', jpgBuf.length, 'isJPEG:', isJpg);
  console.log('page errors:', errors.length ? errors.join(' ; ') : 'none');
  const summary = { multiFile: rows === 2, webp: isWebp, jpg: isJpg, noErrors: errors.length === 0 };
  console.log('SUMMARY', JSON.stringify(summary));
  if (!Object.values(summary).every(Boolean)) process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.close();
}
