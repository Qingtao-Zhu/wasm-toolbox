// 高级图片工具浏览器验收（R3 magick-wasm 版）：真实启动静态服务器 + 本机 Chrome。
// 覆盖：magick 引擎 90°旋转+10px 边框+WebP（头/尺寸校验）、IM 独有能力（灰度转换）、
// 批量 + 失败路径（负数裁剪）+ 引擎徽标断言、强制回退 Canvas、控制台 pageerror = 0。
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
const PORT = 8213;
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

async function decodeDims(page, buf, mime = 'image/webp') {
  const base64 = buf.toString('base64');
  return page.evaluate(async ({ b64, mime }) => {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blob = new Blob([bytes], { type: mime });
    const bmp = await createImageBitmap(blob);
    const dims = { width: bmp.width, height: bmp.height };
    if (typeof bmp.close === 'function') bmp.close();
    return dims;
  }, { b64: base64, mime });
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
    cropH = '0',
    imExtra = 'none',
    annotateText = null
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
  await page.locator('#imExtra').selectOption(imExtra);
  if (imExtra === 'annotate') {
    await page.locator('#annotateTextWrap').waitFor({ state: 'visible', timeout: 5000 });
    if (annotateText !== null) await page.locator('#annotateText').fill(annotateText);
  }
  await page.locator('#runBtn').click();
  await page.waitForFunction(() => {
    const s = document.body.dataset.imageProStatus || '';
    return s.startsWith('done:') || s === 'error';
  }, null, { timeout: 60000 });
  return page.evaluate(() => document.body.dataset.imageProStatus);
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

// 在页面里对比输出位图与原图是否“明显不同”（灰度断言用：R==G==B 的像素占比显著上升）。
async function grayRatio(page, buf) {
  const base64 = buf.toString('base64');
  return page.evaluate(async (b64) => {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const bmp = await createImageBitmap(new Blob([bytes], { type: 'image/webp' }));
    const c = document.createElement('canvas');
    c.width = bmp.width; c.height = bmp.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let gray = 0, total = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 16) continue; // 忽略边框透明/边缘
      total++;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      if (Math.abs(r - g) <= 2 && Math.abs(g - b) <= 2 && Math.abs(r - b) <= 2) gray++;
    }
    return { gray, total, ratio: total ? gray / total : 0 };
  }, base64);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(PORT, '127.0.0.1', resolve);
  });

  const report = {
    chrome: CHROME,
    port: PORT,
    base: BASE,
    inputDiskBytes: {
      samplePng: fs.statSync(SAMPLE_PNG).size,
      sampleJpg: fs.statSync(SAMPLE_JPG).size
    },
    pageErrors: [],
    consoleErrors: [],
    httpErrors: [],
    engineInit: null,
    singleMagick: null,
    imGray: null,
    batchAndFailure: null,
    forceFallback: null,
    fallbackSingle: null
  };

  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-proxy-server'] });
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
    // magick wasm 初始化（~15.9MB 本地加载，给足时间）
    await page.waitForFunction(() => window.__imagePro.magickReady === true, null, { timeout: 120000 });
    report.engineInit = await page.evaluate(() => ({
      engine: window.__imagePro.engine,
      magickReady: window.__imagePro.magickReady,
      badgeText: document.getElementById('engineText').textContent,
      badgeEngine: document.getElementById('engineBadge').dataset.engine,
      bodyEngine: document.body.dataset.imageProEngine
    }));
    assert(report.engineInit.engine === 'magick', `引擎状态应为 magick，实际 ${report.engineInit.engine}`);
    assert(report.engineInit.magickReady === true, 'magickReady 应为 true');
    assert(report.engineInit.badgeEngine === 'magick', `引擎徽标 data-engine 应为 magick，实际 ${report.engineInit.badgeEngine}`);
    assert(report.engineInit.badgeText.includes('ImageMagick'), `徽标文案应含 ImageMagick，实际「${report.engineInit.badgeText}」`);

    // ---- a) magick 引擎：样例入口 → 旋转90 + 10px 边框 + WebP → 下载 → 头/尺寸校验（380×660）----
    await page.locator('#sampleBtn').click();
    await page.waitForFunction(() => document.body.dataset.imageProStatus === 'sample-loaded', null, { timeout: 15000 });
    const sampleFileBytes = await page.evaluate(() => window.__imagePro.state.files[0]?.size || 0);
    const singleStatus = await configureAndRun(page);
    assert(singleStatus === 'done:1/0', `magick 单张处理状态应为 done:1/0，实际 ${singleStatus}`);

    const singlePath = path.join(OUT_DIR, 'single_magick_out.webp');
    const singleBuf = await downloadResult(page, 0, singlePath);
    const singleHeader = headerCheck(singleBuf);
    const singleDims = await decodeDims(page, singleBuf);
    assert(singleBuf.length > 0, 'magick 单张输出字节数 > 0');
    assert(singleHeader.riff && singleHeader.webp, 'magick 单张输出文件头 RIFF....WEBP');
    assert(singleDims.width === 380 && singleDims.height === 660,
      `magick 单张输出尺寸应为 380x660（380x640 旋转90°→640x380 + 每侧10px边框），实际 ${singleDims.width}x${singleDims.height}`);
    assert(report.httpErrors.length === 0, `不应有 HTTP >=400 请求（wasm 加载失败会体现在这里）`);

    report.singleMagick = {
      status: singleStatus,
      engine: 'magick',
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

    // ---- b) IM 独有能力：sRGB → Gray 灰度转换，断言输出位图 R=G=B 像素占比显著上升 ----
    const baseline = await grayRatio(page, singleBuf); // 彩色基线（旋转+边框+WebP，未灰度化）
    await page.locator('#clearBtn').click();
    await page.locator('#fileInput').setInputFiles([SAMPLE_PNG]);
    await page.waitForFunction(() => window.__imagePro.state.files.length === 1, null, { timeout: 15000 });
    const grayStatus = await configureAndRun(page, { angle: '90', border: '10', format: 'image/webp', imExtra: 'gray' });
    assert(grayStatus === 'done:1/0', `灰度处理状态应为 done:1/0，实际 ${grayStatus}`);
    const grayPath = path.join(OUT_DIR, 'gray_out.webp');
    const grayBuf = await downloadResult(page, 0, grayPath);
    const grayHeader = headerCheck(grayBuf);
    const grayDims = await decodeDims(page, grayBuf);
    const grayStat = await grayRatio(page, grayBuf);
    assert(grayBuf.length > 0, '灰度输出字节数 > 0');
    assert(grayHeader.riff && grayHeader.webp, '灰度输出文件头 RIFF....WEBP');
    assert(grayDims.width === 380 && grayDims.height === 660, `灰度输出尺寸应保持 380x660，实际 ${grayDims.width}x${grayDims.height}`);
    assert(grayStat.ratio > baseline.ratio + 0.5 || grayStat.ratio > 0.95,
      `灰度化后 R=G=B 像素占比应显著上升（基线 ${baseline.ratio.toFixed(3)} → 输出 ${grayStat.ratio.toFixed(3)}）`);
    assert(grayStat.ratio > baseline.ratio, '灰度输出占比必须高于彩色基线');

    report.imGray = {
      status: grayStatus,
      capability: 'grayscale (PixelIntensityMethod.Brightness)',
      baselineGrayRatio: baseline.ratio,
      outputGrayRatio: grayStat.ratio,
      outputPath: grayPath,
      outputBytes: grayHeader.bytes,
      dims: grayDims,
      dimsOk: grayDims.width === 380 && grayDims.height === 660,
      pass: true
    };

    // ---- c) 批量 2 张 + 失败路径（负数裁剪报错）+ 引擎徽标断言 ----
    await page.locator('#clearBtn').click();
    await page.locator('#fileInput').setInputFiles([SAMPLE_PNG, SAMPLE_JPG]);
    await page.waitForFunction(() => window.__imagePro.state.files.length === 2, null, { timeout: 15000 });
    const batchStatus = await configureAndRun(page);
    assert(batchStatus === 'done:2/0', `批量处理状态应为 done:2/0，实际 ${batchStatus}`);

    const batchItems = [];
    for (let i = 0; i < 2; i++) {
      const dest = path.join(OUT_DIR, `batch_${i + 1}_magick_out.webp`);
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

    // 失败路径：负数裁剪 → 状态 error，进度文案含「参数错误」，按钮恢复
    await page.locator('#cropEnabled').check();
    await page.locator('#cropX').fill('-1');
    await page.locator('#runBtn').click();
    await page.waitForFunction(() => document.body.dataset.imageProStatus === 'error', null, { timeout: 15000 });
    const paramError = await page.evaluate(() => ({
      status: document.body.dataset.imageProStatus,
      progressText: document.getElementById('progressText').textContent,
      runBtnDisabled: document.getElementById('runBtn').disabled,
      badgeText: document.getElementById('engineText').textContent,
      badgeEngine: document.getElementById('engineBadge').dataset.engine
    }));
    assert(paramError.progressText.includes('参数错误'), '参数错误时进度文案应含「参数错误」');
    assert(paramError.runBtnDisabled === false, '参数错误后按钮应恢复可用');
    assert(paramError.badgeEngine === 'magick' && paramError.badgeText.includes('ImageMagick'),
      `magick 模式下引擎徽标应保持 IM 文案，实际「${paramError.badgeText}」`);

    report.batchAndFailure = {
      status: batchStatus,
      engine: 'magick',
      inputFiles: [
        { name: path.basename(SAMPLE_PNG), bytes: report.inputDiskBytes.samplePng },
        { name: path.basename(SAMPLE_JPG), bytes: report.inputDiskBytes.sampleJpg }
      ],
      successCount: 2,
      failCount: 0,
      items: batchItems,
      paramError
    };

    // ---- d) 强制回退：setEngine('canvas') → 徽标变 Canvas；再跑一张确认回退路径可用 ----
    const fallbackState = await page.evaluate(() => {
      window.__imagePro.setEngine('canvas');
      return {
        engine: window.__imagePro.engine,
        badgeText: document.getElementById('engineText').textContent,
        badgeEngine: document.getElementById('engineBadge').dataset.engine,
        bodyEngine: document.body.dataset.imageProEngine
      };
    });
    assert(fallbackState.engine === 'canvas', `强制回退后 engine 应为 canvas，实际 ${fallbackState.engine}`);
    assert(fallbackState.badgeEngine === 'canvas', `回退后徽标 data-engine 应为 canvas`);
    assert(fallbackState.badgeText.includes('Canvas'), `回退后徽标文案应含 Canvas，实际「${fallbackState.badgeText}」`);
    report.forceFallback = fallbackState;

    await page.locator('#cropEnabled').uncheck();
    await page.locator('#cropX').fill('0');
    const fbStatus = await configureAndRun(page);
    assert(fbStatus === 'done:2/0', `Canvas 回退批量状态应为 done:2/0，实际 ${fbStatus}`);
    const fbPath = path.join(OUT_DIR, 'fallback_canvas_out.webp');
    const fbBuf = await downloadResult(page, 0, fbPath);
    const fbHeader = headerCheck(fbBuf);
    const fbDims = await decodeDims(page, fbBuf);
    assert(fbHeader.riff && fbHeader.webp, 'Canvas 回退输出文件头 RIFF....WEBP');
    assert(fbDims.width === 380 && fbDims.height === 660, `Canvas 回退输出尺寸应为 380x660，实际 ${fbDims.width}x${fbDims.height}`);
    const logText = await page.evaluate(() => document.getElementById('log').textContent);
    assert(logText.includes('[canvas]'), '处理日志应体现 [canvas] 路径');

    report.fallbackSingle = {
      status: fbStatus,
      engine: 'canvas',
      outputPath: fbPath,
      outputBytes: fbHeader.bytes,
      dims: fbDims,
      dimsOk: fbDims.width === 380 && fbDims.height === 660,
      logHasCanvasTag: logText.includes('[canvas]')
    };

    // ---- 控制台错误 0（magick 自身日志不算错误；pageerror 才算）----
    assert(report.pageErrors.length === 0, `pageerror 数量应为 0，实际 ${report.pageErrors.length}: ${JSON.stringify(report.pageErrors)}`);
    assert(report.consoleErrors.length === 0, `console error 数量应为 0，实际 ${report.consoleErrors.length}: ${JSON.stringify(report.consoleErrors)}`);

    report.ok = true;
  } catch (err) {
    report.ok = false;
    report.failure = err && err.stack ? err.stack : String(err);
  } finally {
    report.pageErrorCount = report.pageErrors.length;
    report.consoleErrorCount = report.consoleErrors.length;
    report.httpErrorCount = report.httpErrors.length;
    fs.writeFileSync(path.join(OUT_DIR, 'verify-result.json'), JSON.stringify(report, null, 2), 'utf8');
    console.log(JSON.stringify(report, null, 2));
    await context.close();
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  if (!report.ok) process.exitCode = 1;
}

await main();
