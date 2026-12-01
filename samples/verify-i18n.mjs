// R3 全站 i18n 巡检：逐页切英文断言关键文案变化、切回中文恢复、reload 后保持英文。
// 用法：node samples/verify-i18n.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8206;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css', '.wasm': 'application/wasm', '.png': 'image/png' };

const server = http.createServer((req, res) => {
  const p = path.join(ROOT, req.url === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, d) => {
    if (e) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
    res.end(d);
  });
});
await new Promise((r) => server.listen(PORT, r));

// 每页的关键断言：zh 默认文案片段 → en 切换后应出现的文案片段
const PAGES = [
  { url: '/', name: 'home', zh: '装进你的浏览器。', en: 'inside your browser.', sel: '.hero h1' },
  { url: '/tools/jq/index.html', name: 'jq', zh: 'JSON 输入', en: 'JSON Input', sel: 'h2' },
  { url: '/tools/image/index.html', name: 'image', zh: '选择图片', en: 'Choose images', sel: 'h2' },
  { url: '/tools/sqlite/index.html', name: 'sqlite', zh: 'SQL 编辑器', en: 'SQL Editor', sel: 'h2' },
  { url: '/tools/graphviz/index.html', name: 'graphviz', zh: '渲染结果', en: 'Render Result', sel: 'h2' },
  { url: '/tools/image-pro/index.html', name: 'image-pro', zh: '选择图片', en: 'Select images', sel: 'h2' },
  { url: '/tools/pandoc/index.html', name: 'pandoc', zh: '输入', en: 'Input', sel: 'h2' },
  { url: '/tools/qrcode/index.html', name: 'qrcode', zh: '生成', en: 'Generate', sel: 'h2' },
  { url: '/tools/regex/index.html', name: 'regex', zh: '正则可视化', en: 'Regex Lab', sel: 'h1' },
  { url: '/tools/local-start/index.html', name: 'local-start', zh: '本地一键启动', en: 'Local Start Guide', sel: 'h1' }
];

function pageText(page, sel) {
  return page.evaluate((s) => {
    const els = [...document.querySelectorAll(s)];
    return els.map((e) => e.textContent).join(' | ');
  }, sel);
}

const results = [];
let browser;
try {
  browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-proxy-server'] });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

  for (const p of PAGES) {
    // 全程用同一 page（localStorage wb-lang 随 origin 持久），每页先清语言回默认 zh
    await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => localStorage.setItem('wb-lang', 'zh'));
    await page.goto(`http://127.0.0.1:${PORT}${p.url}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const zhText = await pageText(page, p.sel);
    const zhOk = zhText.includes(p.zh);

    // 切英文
    await page.click('#lang-switch');
    await page.waitForTimeout(250);
    const enText = await pageText(page, p.sel);
    const enOk = enText.includes(p.en);

    // reload 后保持英文
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const enAfterReload = await pageText(page, p.sel);
    const persistOk = enAfterReload.includes(p.en);

    // 切回中文恢复
    await page.click('#lang-switch');
    await page.waitForTimeout(250);
    const zhBack = await pageText(page, p.sel);
    const zhBackOk = zhBack.includes(p.zh);

    results.push({ page: p.name, zhOk, enOk, persistOk, zhBackOk });
    console.log(`${zhOk && enOk && persistOk && zhBackOk ? 'PASS' : 'FAIL'} ${p.name}  zh:${zhOk} en:${enOk} reload-persist:${persistOk} zh-back:${zhBackOk}`);
    if (!(zhOk && enOk && persistOk && zhBackOk)) {
      console.log(`   zh="${zhText.slice(0, 60)}" en="${enText.slice(0, 60)}" reload="${enAfterReload.slice(0, 60)}" back="${zhBack.slice(0, 60)}"`);
    }
  }

  const allOk = results.every((r) => r.zhOk && r.enOk && r.persistOk && r.zhBackOk);
  const summary = {
    pages: results.length,
    allOk,
    consoleErrorCount: errors.length,
    results
  };
  fs.writeFileSync(path.join(ROOT, 'samples', 'verify-i18n-result.json'), JSON.stringify(summary, null, 2));
  console.log('console errors:', errors.length ? errors.join(' ; ') : 'none');
  console.log('SUMMARY', JSON.stringify({ pages: results.length, allOk }));
  if (!allOk || errors.length) process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.close();
}
