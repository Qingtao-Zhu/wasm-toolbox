#!/usr/bin/env node
// 真实浏览器端到端验证 OPFS 持久化：启动 serve-opfs.mjs → Chrome → 建表插入 → reload → SELECT 断言。
// playwright-core 从工作区根 node_modules 解析；Chrome 使用本机安装路径。
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.SQLITE_OPFS_VERIFY_PORT || 8082);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const HEADERS = ['Cross-Origin-Opener-Policy', 'Cross-Origin-Embedder-Policy', 'Content-Type'];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForServer(timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(BASE + '/index.html');
      if (res.ok) return;
    } catch {}
    await sleep(200);
  }
  throw new Error(`serve-opfs.mjs did not start on ${BASE}`);
}

async function readHeaders() {
  const res = await fetch(BASE + '/index.html');
  const picked = {};
  for (const h of HEADERS) picked[h] = res.headers.get(h);
  return picked;
}

/** 从结果表格的 tbody 读第一列全部值，比正则匹配文本更精确。 */
async function firstColumn(page) {
  return page.$$eval('#result-box tbody tr td:first-child', (nodes) => nodes.map((n) => n.textContent.trim()));
}

async function waitReady(page) {
  await page.waitForFunction(() => typeof globalThis.__sqliteStorageMode === 'function'
    && globalThis.__sqliteStorageMode() !== 'initializing'
    && !document.getElementById('run-btn').disabled, null, { timeout: 30000 });
}

async function runSql(page, sql) {
  await page.fill('#sql-editor', sql);
  await page.click('#run-btn');
  await page.waitForFunction(() => !document.getElementById('run-btn').disabled, null, { timeout: 30000 });
  return {
    meta: await page.textContent('#progress-text'),
    firstColumn: await firstColumn(page),
    log: await page.textContent('#log')
  };
}

async function main() {
  const server = spawn(process.execPath, [path.join(HERE, 'serve-opfs.mjs')], {
    cwd: HERE,
    env: { ...process.env, SQLITE_OPFS_PORT: String(PORT) },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let serverLog = '';
  server.stdout.on('data', (b) => { serverLog += b.toString(); });
  server.stderr.on('data', (b) => { serverLog += b.toString(); });

  let browser;
  const consoleErrors = [];
  const pageErrors = [];
  try {
    await waitForServer();
    const headers = await readHeaders();

    browser = await chromium.launch({
      executablePath: CHROME,
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--no-proxy-server']
    });
    const context = await browser.newContext();
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (e) => pageErrors.push(String(e?.stack || e)));

    await page.goto(BASE + '/index.html', { waitUntil: 'load' });
    await waitReady(page);

    const caps = await page.evaluate(() => ({ ...globalThis.__sqliteOpfsCaps }));
    const storageMode = await page.evaluate(() => globalThis.__sqliteStorageMode());
    const storageDetail = await page.evaluate(() => globalThis.__sqliteStorageDetail || '');
    const badgeBefore = await page.textContent('#engine-badge');
    const hintBefore = await page.textContent('#storage-hint');

    // 先清理历史残留，保证断言不依赖上一次运行遗留的 OPFS 数据。
    await runSql(page, 'DROP TABLE IF EXISTS opfs_probe');
    const setup = await runSql(page, `
CREATE TABLE opfs_probe (id INTEGER PRIMARY KEY, note TEXT);
INSERT INTO opfs_probe (note) VALUES ('persisted-row-1'), ('persisted-row-2'), ('persisted-row-3');
SELECT COUNT(*) AS n FROM opfs_probe;
`);
    const countBefore = Number(setup.firstColumn[0] ?? -1);

    await page.reload({ waitUntil: 'load' });
    await waitReady(page);

    const after = await runSql(page, 'SELECT COUNT(*) AS n FROM opfs_probe;');
    const countAfter = Number(after.firstColumn[0] ?? -1);
    const badgeAfter = await page.textContent('#engine-badge');
    const hintAfter = await page.textContent('#storage-hint');
    const logAfter = await page.textContent('#log');

    const persisted = storageMode === 'opfs' && countBefore === 3 && countAfter === 3;
    const report = {
      ok: persisted,
      headers,
      capabilities: caps,
      storageMode,
      storageDetail,
      badgeBefore,
      badgeAfter,
      hintBefore,
      hintAfter,
      rowsBeforeReload: countBefore,
      rowsAfterReload: countAfter,
      persisted,
      setupProgress: setup.meta,
      afterProgress: after.meta,
      logExcerpt: logAfter.slice(-1200),
      consoleErrors,
      pageErrors,
      serverLog: serverLog.slice(-1200)
    };
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = persisted ? 0 : 1;
  } catch (err) {
    console.log(JSON.stringify({
      ok: false,
      error: err?.stack || String(err),
      consoleErrors,
      pageErrors,
      serverLog: serverLog.slice(-1200)
    }, null, 2));
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close().catch(() => {});
    server.kill('SIGTERM');
  }
}

main();
