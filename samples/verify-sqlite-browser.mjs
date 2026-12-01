// SQLite playground 真实浏览器样例验收：示例 SQL + 导入 Lead 的 students.csv + 导出。
// 用法：node samples/verify-sqlite-browser.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 8201;
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css', '.wasm': 'application/wasm', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json'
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
  page.setDefaultTimeout(60000); // sqlite3.js 冷启动可超 30s；同时修复 waitForFunction(fn,{timeout}) 把 options 误当 arg 的旧写法（该对象从未生效，一直在用默认 30s）
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto(`http://127.0.0.1:${PORT}/tools/sqlite/index.html`, { waitUntil: 'load' });
  await page.waitForFunction(() => {
    const b = document.querySelector('#run-btn');
    return b && !b.disabled;
  }, { timeout: 60000 }); // sqlite3.js 冷启动加载可超 30s（套件串行高负载下更慢）

  // 样例 1：默认示例 SQL（建表 + 插入 + 查询）。
  await page.click('#run-btn');
  await page.waitForFunction(() => {
    const t = document.querySelector('#result-meta');
    return t && /\d+\s*行/.test(t.textContent || '');
  }, { timeout: 30000 });
  const sqlStatus = await page.locator('#progress-text').textContent();
  const sqlResultMeta = await page.locator('#result-meta').textContent();
  const sqlResultRows = await page.locator('#result-box table tbody tr').count();

  // 样例 2：导入 Lead 的 students.csv（含引号、逗号、中文），再查询。
  await page.setInputFiles('#csv-file', path.join(ROOT, 'samples/students.csv'));
  await page.fill('#table-name', 'students');
  await page.click('#import-btn');
  await page.waitForFunction(() => {
    const l = document.querySelector('#log');
    return l && /导入|完成/.test(l.textContent || '');
  }, { timeout: 30000 });
  const importLog = await page.locator('#log').textContent();
  await page.fill('#sql-editor', 'SELECT id, name, score, note FROM students ORDER BY id');
  await page.click('#run-btn');
  await page.waitForFunction(() => {
    const rows = document.querySelectorAll('#result-box table tbody tr');
    return rows.length === 3;
  }, { timeout: 30000 });
  const importedRows = await page.locator('#result-box table tbody tr').count();
  const firstRow = (await page.locator('#result-box table tbody tr').first().textContent()) || '';

  // 样例 3：导出查询结果 CSV / JSON。
  const [csvDl] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#export-csv')
  ]);
  const csvPath = path.join(ROOT, 'samples/_sqlite_out.csv');
  await csvDl.saveAs(csvPath);
  const csvText = fs.readFileSync(csvPath, 'utf8');
  const [jsonDl] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#export-json')
  ]);
  const jsonPath = path.join(ROOT, 'samples/_sqlite_out.json');
  await jsonDl.saveAs(jsonPath);
  const jsonText = fs.readFileSync(jsonPath, 'utf8');
  fs.rmSync(csvPath, { force: true });
  fs.rmSync(jsonPath, { force: true });

  console.log('engine badge:', await page.locator('#engine-badge').textContent());
  console.log('sql status:', sqlStatus);
  console.log('sql result meta:', sqlResultMeta, 'rows:', sqlResultRows);
  console.log('import log tail:', importLog.split('\n').filter(Boolean).slice(-2).join(' | '));
  console.log('imported rows:', importedRows, 'first row:', firstRow);
  console.log('csv has BOM+header:', csvText.charCodeAt(0) === 0xFEFF && csvText.includes('id,name,score,note'));
  console.log('json parse ok:', (() => { try { JSON.parse(jsonText); return true; } catch { return false; } })());
  console.log('page errors:', errors.length ? errors.join(' ; ') : 'none');
  const summary = {
    sqlRan: sqlResultRows > 0,
    csvImported: importedRows === 3 && firstRow.includes('Alice'),
    csvExport: csvText.includes('id,name,score,note'),
    jsonExport: (() => { try { return Array.isArray(JSON.parse(jsonText)); } catch { return false; } })(),
    noErrors: errors.length === 0
  };
  console.log('SUMMARY', JSON.stringify(summary));
  if (!Object.values(summary).every(Boolean)) process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  server.close();
}
