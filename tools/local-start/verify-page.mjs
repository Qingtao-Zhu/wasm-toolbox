#!/usr/bin/env node
// 说明页 DOM 断言 + 截图证据。自启普通静态服务器（python -m http.server 8080）后用 Chrome 打开页面。
import { spawn, execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const PORT = Number(process.env.LOCAL_START_VERIFY_PORT || 8080);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SHOT = path.join(HERE, 'preview.png');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForServer(timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(BASE + '/tools/local-start/index.html');
      if (res.ok) return;
    } catch {}
    await sleep(200);
  }
  throw new Error(`python http.server did not start on ${BASE}`);
}

async function findPython() {
  for (const cmd of ['python', 'py']) {
    try {
      execFileSync(cmd, ['--version'], { stdio: 'ignore' });
      return cmd;
    } catch {}
  }
  return process.execPath; // 兜底：Node 实现的静态服务器语义与 python -m http.server 一致
}

async function main() {
  const python = await findPython();
  const server = python === process.execPath
    ? spawn(process.execPath, ['-e', `
const http=require('http'),fs=require('fs'),path=require('path');
const root=${JSON.stringify(ROOT)};
http.createServer((req,res)=>{
  const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://x').pathname));
  if(!p.startsWith(root)){res.writeHead(403);return res.end()}
  fs.stat(p,(e,s)=>{
    if(e||!s.isFile()){res.writeHead(404);return res.end()}
    const ext=path.extname(p);
    const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.wasm':'application/wasm'}[ext]||'application/octet-stream';
    res.writeHead(200,{'Content-Type':mime});
    fs.createReadStream(p).pipe(res);
  });
}).listen(${PORT},'127.0.0.1');
`], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] })
    : spawn(python, ['-m', 'http.server', String(PORT), '--directory', ROOT], {
      cwd: ROOT,
      stdio: ['ignore', 'pipe', 'pipe']
    });
  let browser;
  try {
    await waitForServer();
    browser = await chromium.launch({
      executablePath: CHROME,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--no-proxy-server']
    });
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const consoleErrors = [];
    page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
    page.on('pageerror', (e) => consoleErrors.push(String(e)));
    await page.goto(BASE + '/tools/local-start/index.html', { waitUntil: 'load' });
    await page.screenshot({ path: SHOT, fullPage: true });

    const checks = await page.evaluate(() => {
      const text = document.body.innerText;
      const codeBlocks = [...document.querySelectorAll('pre code')].map((n) => n.textContent.trim());
      const cssHref = document.querySelector('link[rel="stylesheet"]')?.getAttribute('href');
      return {
        title: document.title,
        hasFaviconData: !!document.querySelector('link[rel="icon"][href="data:,"]'),
        cssHref,
        hasToolPage: !!document.querySelector('.tool-page'),
        hasCrumb: !!document.querySelector('.crumb'),
        hasToolHead: !!document.querySelector('.tool-head'),
        hasLocalNote: !!document.querySelector('.local-note'),
        hasPanel: document.querySelectorAll('.panel').length >= 4,
        mentionsFileReason: text.includes('file://') && text.includes('CORS policy'),
        mentionsPython: codeBlocks.some((c) => c.includes('python -m http.server 8080')),
        mentionsLocalhost8080: text.includes('http://localhost:8080/'),
        mentionsOpfs: codeBlocks.some((c) => c.includes('node tools/sqlite/serve-opfs.mjs')) && text.includes('http://localhost:8082/'),
        mentionsPrivacy: text.includes('文件不上传') && text.includes('无 CDN'),
        externalRefs: [...document.querySelectorAll('[src],[href]')]
          .map((n) => n.getAttribute('src') || n.getAttribute('href'))
          .filter((v) => /^(https?:)?\/\//.test(v || '')),
        codeBlocks
      };
    });
    checks.consoleErrors = consoleErrors;
    checks.screenshot = path.relative(ROOT, SHOT).replaceAll('\\', '/');
    checks.ok = checks.title.includes('本地一键启动')
      && checks.hasFaviconData
      && checks.cssHref === '../../assets/styles.css'
      && checks.hasToolPage && checks.hasCrumb && checks.hasToolHead && checks.hasLocalNote && checks.hasPanel
      && checks.mentionsFileReason && checks.mentionsPython && checks.mentionsLocalhost8080
      && checks.mentionsOpfs && checks.mentionsPrivacy
      && checks.externalRefs.length === 0
      && consoleErrors.length === 0;
    console.log(JSON.stringify(checks, null, 2));
    process.exitCode = checks.ok ? 0 : 1;
  } catch (err) {
    console.log(JSON.stringify({ ok: false, error: err?.stack || String(err) }, null, 2));
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close().catch(() => {});
    server.kill('SIGTERM');
  }
}

main();
