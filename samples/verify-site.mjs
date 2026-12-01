// 全站静态服务器巡检：所有页面/资源 HTTP 200，favicon 无 404。
// R3 口径：10 张工具卡 + 启动说明页已含在卡片内（pandoc/qrcode/regex/image-pro）。
// 用法：node samples/verify-site.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8203;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.wasm': 'application/wasm',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json'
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
  const page = await browser.newPage();
  const failures = [];
  // 先建立 origin，page.evaluate 里的相对 fetch 才有基准 URL。
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'domcontentloaded' });

  const resources = [
    '/', '/index.html', '/assets/styles.css', '/assets/app.js', '/assets/i18n.js', '/assets/lang-switch.js', '/tools/registry.js',
    '/tools/ffmpeg/index.html', '/tools/ffmpeg/app.js', '/tools/ffmpeg/i18n.js',
    '/tools/ffmpeg/vendor/ffmpeg.js', '/tools/ffmpeg/vendor/814.ffmpeg.js',
    '/tools/ffmpeg/vendor/ffmpeg-core.js', '/tools/ffmpeg/vendor/ffmpeg-core.wasm',
    '/tools/image/index.html', '/tools/image/app.js', '/tools/image/i18n.js',
    '/tools/sqlite/index.html', '/tools/sqlite/app.js', '/tools/sqlite/i18n.js',
    '/tools/sqlite/vendor/sqlite3.js', '/tools/sqlite/vendor/sqlite-wasm.wasm',
    '/tools/sqlite/sqlite-worker.mjs', '/tools/sqlite/serve-opfs.mjs',
    '/tools/jq/index.html', '/tools/jq/app.js',
    '/tools/jq/vendor/jq-wasm-browser.mjs', '/tools/jq/vendor/jq.wasm',
    '/tools/graphviz/index.html', '/tools/graphviz/app.js', '/tools/graphviz/i18n.js',
    '/tools/graphviz/vendor/viz.js', '/tools/graphviz/vendor/viz.wasm',
    '/tools/image-pro/index.html', '/tools/image-pro/app.js', '/tools/image-pro/bridge-i18n.mjs',
    '/tools/image-pro/vendor/magick-wasm.mjs', '/tools/image-pro/vendor/magick.wasm',
    '/tools/pandoc/index.html', '/tools/pandoc/app.js', '/tools/pandoc/bridge-i18n.mjs',
    '/tools/pandoc/vendor/vendor.js', '/tools/pandoc/vendor/fflate.js',
    '/tools/qrcode/index.html', '/tools/qrcode/app.js', '/tools/qrcode/bridge-i18n.mjs',
    '/tools/qrcode/vendor/qr-bundle.mjs',
    '/tools/regex/index.html', '/tools/regex/app.js', '/tools/regex/bridge-i18n.mjs',
    '/tools/local-start/index.html', '/tools/local-start/app.js', '/tools/local-start/preview.png'
  ];
  for (const url of resources) {
    const status = await page.evaluate(async (u) => (await fetch(u)).status, url);
    if (status !== 200) failures.push(`${url}: ${status}`);
  }

  // 首页：10 张卡片 + 隐私标语 + 无控制台 404
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle' });
  const cards = await page.locator('#tool-grid .card').count();
  const badge = await page.locator('.privacy-badge').textContent();
  const hrefs = await page.locator('#tool-grid .card').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  const expectedHrefs = [
    './tools/ffmpeg/index.html', './tools/image/index.html', './tools/sqlite/index.html',
    './tools/jq/index.html', './tools/graphviz/index.html', './tools/image-pro/index.html',
    './tools/pandoc/index.html', './tools/qrcode/index.html', './tools/regex/index.html',
    './tools/local-start/index.html'
  ];
  const hrefsOk = expectedHrefs.every((h) => hrefs.includes(h));

  console.log('resource failures:', failures.length ? failures.join(', ') : 'none');
  console.log('home cards:', cards, hrefs.join(' | '));
  console.log('privacy badge:', badge.trim());
  console.log('console errors:', errors.length ? errors.join(' ; ') : 'none');
  const summary = {
    all200: failures.length === 0,
    cards10: cards === 10 && hrefsOk,
    privacy: (badge || '').includes('文件不出浏览器：所有处理都在本地完成'),
    noErrors: errors.length === 0
  };
  console.log('SUMMARY', JSON.stringify(summary));
  if (!Object.values(summary).every(Boolean)) process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.close();
}
