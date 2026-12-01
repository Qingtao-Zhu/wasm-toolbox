// 高级图片工具浏览器验收：真实启动静态服务器 + 本机 Chrome，跑单张样例与多文件批量。
// 用法（项目根目录）：node tools/image-pro/verify-browser.mjs
// 依赖：根 node_modules/playwright-core（createRequire 从本文件向上解析），本机 Chrome。
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');             // D:\wasm-toolbox
const OUT_DIR = path.join(HERE, '_verify_out');
const SAMPLE_PNG = path.join(ROOT, 'samples', 'sample.png');
const SAMPLE_JPG = path.join(ROOT, 'samples', 'sample.jpg');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 8084;
const BASE = `http://127.0.0.1:${PORT}`;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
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
  if (pathname === '/') pathname = '/index.html';
  const abs = path.resolve(ROOT, pathname.replace(/^\/+/, ''));
  if (abs !== ROOT && !abs.startsWith(ROOT + path.sep)) {
    res.writeHead(403).end('forbidden');
    return;
  }
  fs.readFile(abs, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(data);
  });
});

function headerCheck(buf) {
  return {
    bytes: buf.length,
    first4: buf.length >= 4 ? buf.subarray(0, 4).toString('latin1') : '',
    bytes8to11: buf.length >= 12 ? buf.subarray(8, 12).toString('latin1') : '',
    riff: buf.length >= 4 && buf.subarray(0, 4).toString('latin1') === 'RIFF',
    webp: buf.length >= 12 && buf.subarray(8, 12).toString('latin1') === 'WEBP'
  };
}

async function decodeDims(page, buf) {
  const base64 = buf.toString('base64');
  return page.evaluate(async (b64) => {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: 'image/webp' });
    const bmp = await createImageBitmap(blob);
    const dims = { width: bmp.width, height: bmp.height };
    if (typeof bmp.close === 'function') bmp.close();
    return dims;
  }, base64);
}

async function downloadResult(page, rowIndex, dest) {
  const links = page.locator('#resultTableBody .result-download');
  const wait = page.waitForEvent('download', { timeout: 15000 });
  await links.nth(rowIndex).click();
  const download = await wait;
  await download.saveAs(dest);
  return fs.readFileSync(dest);
}

async function configureAndRun(page, options = {}) {
  const {
    angle = '90',
    border = '10',
    format = 'image/webp',
    cropEnabled = false,
    cropX = '0',
    cropY = '0',
    cropW = '0',
    cropH = '0'
  } = options;
  await page.locator('#rotate').fill(angle);
  await page.locator('#borderWidth').fill(border);
  await page.locator('#format').selectOption(format);
  if (cropEnabled) await page.locator('#cropEnabled').check();
  else await page.locator('#cropEnabled').uncheck();
  if (cropEnabled) {
    await page.locator('#cropX').fill(cropX);
    await page.locator('#cropY').fill(cropY);
    await page.locator('#cropW').fill(cropW);
    await page.locator('#cropH').fill(cropH);
  }
  await page.locator('#runBtn').click();
  await page.waitForFunction(() => {
    const s = document.body.dataset.imageProStatus || '';
    return s.startsWith('done:') || s === 'error';
  }, null, { timeout: 30000 });
  return page.evaluate(() => document.body.dataset.imageProStatus);
}

async function configureForConcurrency(page) {
  await page.locator('#rotate').fill('0');
  await page.locator('#borderWidth').fill('0');
  await page.locator('#format').selectOption('image/png');
  await page.locator('#cropEnabled').uncheck();
}

// 按渲染管线独立算期望尺寸：裁剪 → 旋转投影 → 每侧边框。
function expectedDimsFor(cropBox, angle, border) {
  const { cw, ch } = cropBox;
  const quarter = Math.round(angle / 90) % 4;
  let rotW, rotH;
  if (Math.abs(angle - quarter * 90) < 1e-6) {
    rotW = (quarter === 1 || quarter === 3) ? ch : cw;
    rotH = (quarter === 1 || quarter === 3) ? cw : ch;
  } else {
    const rad = angle * Math.PI / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const xs = [-cw / 2, cw / 2].flatMap((x) => [-ch / 2, ch / 2].map((y) => x * cos - y * sin));
    const ys = [-cw / 2, cw / 2].flatMap((x) => [-ch / 2, ch / 2].map((y) => x * sin + y * cos));
    rotW = Math.ceil(Math.max(...xs) - Math.min(...xs));
    rotH = Math.ceil(Math.max(...ys) - Math.min(...ys));
  }
  return { width: rotW + 2 * border, height: rotH + 2 * border };
}

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERT FAIL: ${msg}`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', resolve);
  });

  const report = {
    chrome: CHROME,
    base: BASE,
    inputDiskBytes: {
      samplePng: fs.statSync(SAMPLE_PNG).size,
      sampleJpg: fs.statSync(SAMPLE_JPG).size
    },
    pageErrors: [],
    consoleErrors: [],
    httpErrors: [],
    single: null,
    batch: null,
    cropRotate: null,
    concurrency: null,
    paramError: null
  };

  const browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  page.on('pageerror', (e) => report.pageErrors.push(String(e && e.message ? e.message : e)));
  page.on('console', (m) => {
    if (m.type() === 'error') report.consoleErrors.push(m.text());
  });
  page.on('response', (r) => {
    if (r.status() >= 400) report.httpErrors.push({ url: r.url(), status: r.status() });
  });

  try {
    await page.goto(`${BASE}/tools/image-pro/index.html`, { waitUntil: 'load' });
    await page.waitForFunction(() => !!window.__imagePro, null, { timeout: 15000 });

    // ---- 单张：样例入口 → 旋转90 + 10px边框 + WebP → 下载 → 头/尺寸校验 ----
    await page.locator('#sampleBtn').click();
    await page.waitForFunction(() => document.body.dataset.imageProStatus === 'sample-loaded', null, { timeout: 15000 });
    const sampleFileBytes = await page.evaluate(() => window.__imagePro.state.files[0]?.size || 0);
    const singleStatus = await configureAndRun(page);
    assert(singleStatus === 'done:1/0', `单张处理状态应为 done:1/0，实际 ${singleStatus}`);

    const singlePath = path.join(OUT_DIR, 'single_out.webp');
    const singleBuf = await downloadResult(page, 0, singlePath);
    const singleHeader = headerCheck(singleBuf);
    const singleDims = await decodeDims(page, singleBuf);
    assert(singleBuf.length > 0, '单张输出字节数 > 0');
    assert(singleHeader.riff && singleHeader.webp, '单张输出文件头 RIFF....WEBP');
    assert(singleDims.width === 380 && singleDims.height === 660,
      `单张输出尺寸应为 380x660（640x360 旋转90°→360x640 + 每侧10px边框），实际 ${singleDims.width}x${singleDims.height}`);

    report.single = {
      status: singleStatus,
      inputDiskBytes: report.inputDiskBytes.samplePng,
      inputSampleFileBytes: sampleFileBytes,
      outputPath: singlePath,
      outputBytes: singleHeader.bytes,
      header: {
        first4: singleHeader.first4,
        bytes8to11: singleHeader.bytes8to11,
        riffOk: singleHeader.riff,
        webpOk: singleHeader.webp
      },
      outputDims: singleDims,
      expectedDims: { width: 380, height: 660 },
      dimsOk: singleDims.width === 380 && singleDims.height === 660
    };

    // ---- 批量：sample.png + sample.jpg 两文件 → 同样参数 → 逐张下载校验 ----
    await page.locator('#clearBtn').click();
    await page.locator('#fileInput').setInputFiles([SAMPLE_PNG, SAMPLE_JPG]);
    await page.waitForFunction(() => window.__imagePro.state.files.length === 2, null, { timeout: 15000 });
    const batchStatus = await configureAndRun(page);
    assert(batchStatus === 'done:2/0', `批量处理状态应为 done:2/0，实际 ${batchStatus}`);

    const batchItems = [];
    for (let i = 0; i < 2; i++) {
      const dest = path.join(OUT_DIR, `batch_${i + 1}_out.webp`);
      const buf = await downloadResult(page, i, dest);
      const head = headerCheck(buf);
      const dims = await decodeDims(page, buf);
      assert(buf.length > 0, `批量第 ${i + 1} 张输出字节数 > 0`);
      assert(head.riff && head.webp, `批量第 ${i + 1} 张文件头 RIFF....WEBP`);
      assert(dims.width === 380 && dims.height === 660,
        `批量第 ${i + 1} 张尺寸应为 380x660，实际 ${dims.width}x${dims.height}`);
      batchItems.push({
        outputPath: dest,
        outputBytes: head.bytes,
        first4: head.first4,
        bytes8to11: head.bytes8to11,
        riffOk: head.riff,
        webpOk: head.webp,
        dims,
        dimsOk: dims.width === 380 && dims.height === 660
      });
    }

    report.batch = {
      status: batchStatus,
      inputFiles: [
        { name: path.basename(SAMPLE_PNG), bytes: report.inputDiskBytes.samplePng },
        { name: path.basename(SAMPLE_JPG), bytes: report.inputDiskBytes.sampleJpg }
      ],
      successCount: 2,
      failCount: 0,
      items: batchItems
    };

    // ---- 裁剪 + 非直角旋转：crop(40,20,300,200) + 30° + 5px 边框 ----
    await page.locator('#clearBtn').click();
    await page.locator('#fileInput').setInputFiles([SAMPLE_PNG]);
    await page.waitForFunction(() => window.__imagePro.state.files.length === 1, null, { timeout: 15000 });
    const cropStatus = await configureAndRun(page, {
      angle: '30',
      border: '5',
      format: 'image/webp',
      cropEnabled: true,
      cropX: '40',
      cropY: '20',
      cropW: '300',
      cropH: '200'
    });
    assert(cropStatus === 'done:1/0', `裁剪+30°旋转状态应为 done:1/0，实际 ${cropStatus}`);
    const cropPath = path.join(OUT_DIR, 'crop_rotate_out.webp');
    const cropBuf = await downloadResult(page, 0, cropPath);
    const cropHeader = headerCheck(cropBuf);
    const cropDims = await decodeDims(page, cropBuf);
    const cropExpected = expectedDimsFor({ cw: 300, ch: 200 }, 30, 5);
    assert(cropBuf.length > 0, '裁剪+旋转输出字节数 > 0');
    assert(cropHeader.riff && cropHeader.webp, '裁剪+旋转输出文件头 RIFF....WEBP');
    assert(cropDims.width === cropExpected.width && cropDims.height === cropExpected.height,
      `裁剪+30°输出尺寸应为 ${cropExpected.width}x${cropExpected.height}，实际 ${cropDims.width}x${cropDims.height}`);
    report.cropRotate = {
      status: cropStatus,
      params: { cropX: 40, cropY: 20, cropW: 300, cropH: 200, angle: 30, border: 5, format: 'image/webp' },
      outputPath: cropPath,
      outputBytes: cropHeader.bytes,
      header: { first4: cropHeader.first4, bytes8to11: cropHeader.bytes8to11, riffOk: cropHeader.riff, webpOk: cropHeader.webp },
      outputDims: cropDims,
      expectedDims: cropExpected,
      dimsOk: cropDims.width === cropExpected.width && cropDims.height === cropExpected.height
    };

    // ---- 并发门禁：运行中由 window.__imagePro.processAll 再触发一次应被拒绝 ----
    await page.locator('#clearBtn').click();
    await page.locator('#fileInput').setInputFiles([SAMPLE_PNG, SAMPLE_JPG]);
    await page.waitForFunction(() => window.__imagePro.state.files.length === 2, null, { timeout: 15000 });
    await configureForConcurrency(page);
    const race = await page.evaluate(async () => {
      const first = window.__imagePro.processAll();
      const second = await window.__imagePro.processAll();
      await first;
      return {
        second,
        results: window.__imagePro.state.results.length,
        runBtnDisabled: document.getElementById('runBtn').disabled,
        status: document.body.dataset.imageProStatus
      };
    });
    assert(race.second === 'already-running', `并发第二次触发应被门禁拒绝，实际 ${race.second}`);
    assert(race.results === 2, `并发后结果数应为 2，实际 ${race.results}`);
    assert(race.runBtnDisabled === false, '并发结束后按钮应恢复可用');
    report.concurrency = race;

    // ---- 参数错误分支：进度条与文案应为失败态 ----
    // number 输入框拒绝非数字字符串；用负数裁剪坐标触发 getParams 的「裁剪参数不能为负数」。
    await page.locator('#cropEnabled').check();
    await page.locator('#cropX').fill('-1');
    await page.locator('#runBtn').click();
    await page.waitForFunction(() => document.body.dataset.imageProStatus === 'error', null, { timeout: 15000 });
    const paramError = await page.evaluate(() => ({
      status: document.body.dataset.imageProStatus,
      progressText: document.getElementById('progressText').textContent,
      progressWidth: document.getElementById('progressBar').style.width,
      runBtnDisabled: document.getElementById('runBtn').disabled
    }));
    assert(paramError.progressText.includes('参数错误'), '参数错误时进度文案应含「参数错误」');
    assert(paramError.runBtnDisabled === false, '参数错误后按钮应恢复可用');
    report.paramError = paramError;

    assert(report.pageErrors.length === 0, `pageerror 数量应为 0，实际 ${report.pageErrors.length}`);
    assert(report.consoleErrors.length === 0, `console error 数量应为 0，实际 ${report.consoleErrors.length}`);

    report.ok = true;
  } catch (err) {
    report.ok = false;
    report.failure = err && err.stack ? err.stack : String(err);
  } finally {
    report.pageErrorCount = report.pageErrors.length;
    report.consoleErrorCount = report.consoleErrors.length;
    fs.writeFileSync(path.join(OUT_DIR, 'verify-result.json'), JSON.stringify(report, null, 2), 'utf8');
    console.log(JSON.stringify(report, null, 2));
    await context.close();
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  if (!report.ok) process.exitCode = 1;
}

await main();
