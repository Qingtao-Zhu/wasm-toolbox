// pandoc-wasm feasibility eval harness (one-off; kept as evidence, not part of the page)
// Goal: bundle pandoc-wasm browser entry via esbuild, load it in local Chrome,
// measure: bundle/wasm size, page load time, convert time, MD->HTML success.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = 8210;
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm'
};

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, BASE).pathname);
  } catch {
    res.writeHead(400).end('bad request');
    return;
  }
  const abs = path.resolve(HERE, pathname.replace(/^\/+/, ''));
  if (abs !== HERE && !abs.startsWith(HERE + path.sep)) {
    res.writeHead(403).end('forbidden');
    return;
  }
  fs.readFile(abs, (err, data) => {
    if (err) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(data);
  });
});

async function main() {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', resolve);
  });

  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const consoleErrors = [];
  const http404s = [];
  page.on('response', (r) => {
    if (r.status() >= 400) http404s.push(`${r.status()} ${r.url()}`);
  });
  page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + (e && e.message ? e.message : String(e))));
  page.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push('console: ' + m.text());
  });

  const t0 = Date.now();
  await page.goto(`${BASE}/_eval_harness.html`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.__evalDone, null, { timeout: 240000 }).catch(() => {});
  const t1 = Date.now();

  const state = await page.evaluate(() => window.__evalDone || null);
  const bundleBytes = fs.statSync(path.join(HERE, 'pandoc-bundle.mjs')).size;
  const wasmBytes = fs.statSync(path.join(HERE, 'pandoc.wasm')).size;
  const report = {
    engine: 'pandoc-wasm@1.1.0 (pandoc 3.1.11.1)',
    bundleBytes,
    wasmBytes,
    totalBytes: bundleBytes + wasmBytes,
    totalMB: Math.round((bundleBytes + wasmBytes) / 1048576 * 10) / 10,
    pageLoadMs: t1 - t0,
    convert: state,
    http404s,
    consoleErrors
  };
  fs.writeFileSync(path.join(HERE, 'pandoc-eval.json'), JSON.stringify(report, null, 2), 'utf8');
  console.log(JSON.stringify(report, null, 2));

  await context.close();
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

await main();
