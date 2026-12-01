/* Real-browser smoke test for the ffmpeg tool page (Playwright + local Chrome). */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');

const ROOT = path.resolve(__dirname, '../..');
const PORT = 8137;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.wasm': 'application/wasm', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const full = path.join(ROOT, p);
  if (!full.startsWith(ROOT) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream' });
  fs.createReadStream(full).pipe(res);
});

(async () => {
  await new Promise(r => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--no-proxy-server']
  });
  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') pageErrors.push('console: ' + m.text()); });
  try {
    await page.goto(`http://127.0.0.1:${PORT}/tools/ffmpeg/index.html`, { waitUntil: 'load' });

    // Generate a valid 2s video with audio using a temporary ffmpeg.wasm instance (lavfi sources).
    const bytes = await page.evaluate(async () => {
      const FFmpeg = window.FFmpegWASM.FFmpeg;
      const f = new FFmpeg();
      const blobURL = async (url, mime) => {
        const r = await fetch(url);
        return URL.createObjectURL(new Blob([await r.blob()], { type: mime }));
      };
      const coreURL = await blobURL('./vendor/ffmpeg-core.js', 'text/javascript');
      const wasmURL = await blobURL('./vendor/ffmpeg-core.wasm', 'application/wasm');
      const classWorkerURL = await blobURL('./vendor/814.ffmpeg.js', 'text/javascript');
      await f.load({ coreURL, wasmURL, classWorkerURL });
      await f.exec(['-f', 'lavfi', '-i', 'testsrc=duration=2:size=320x240:rate=12',
        '-f', 'lavfi', '-i', 'sine=frequency=440:duration=2',
        '-c:v', 'mpeg4', '-q:v', '5', '-c:a', 'aac', '-b:a', '96k', '-shortest', 'sample.mp4']);
      const data = await f.readFile('sample.mp4');
      f.terminate();
      return Array.from(data);
    });
    const samplePath = path.join(ROOT, 'tools/ffmpeg/_sample.mp4');
    fs.writeFileSync(samplePath, Buffer.from(bytes));
    console.log('SAMPLE video:', bytes.length, 'bytes ->', samplePath);

    await page.setInputFiles('#fileInput', samplePath);
    await page.waitForFunction(() => !document.getElementById('btnGif').disabled, null, { timeout: 10000 });
    console.log('file selected:', await page.textContent('#fileMeta'));

    async function run(btn, label, expectTag) {
      await page.click(btn);
      await page.waitForFunction(() => {
        const t = document.getElementById('progressText').textContent;
        const log = document.getElementById('logBox').textContent;
        const dl = document.querySelector('#downloadRow a');
        return dl || t.indexOf('失败') >= 0 || log.indexOf('ERROR:') >= 0;
      }, null, { timeout: 180000 });
      const status = await page.textContent('#progressText');
      const log = await page.textContent('#logBox');
      const hasResult = await page.locator(`#resultBox ${expectTag}`).count();
      const dl = await page.locator('#downloadRow a').getAttribute('href').catch(() => null);
      const dlName = await page.locator('#downloadRow a').getAttribute('download').catch(() => null);
      console.log(`\n=== ${label} ===`);
      console.log('progress:', status);
      console.log('result element:', expectTag, hasResult, 'download:', dlName, dl && dl.slice(0, 12));
      console.log('log tail:\n' + log.split('\n').slice(-12).join('\n'));
      return { status, hasResult, dl, dlName, ok: status.indexOf('完成') >= 0 && hasResult > 0 && !!dl };
    }

    const gif = await run('#btnGif', '视频转 GIF', 'img');
    const compress = await run('#btnCompress', '视频压缩', 'video');
    const audio = await run('#btnAudio', '提取音频', 'audio');
    console.log('\nPAGE ERRORS:', pageErrors.length ? pageErrors.join('\n') : 'none');
    console.log('SUMMARY:', JSON.stringify({ gif: gif.ok, compress: compress.ok, audio: audio.ok }));
    if (!(gif.ok && compress.ok && audio.ok)) process.exitCode = 2;
  } catch (e) {
    console.error('TEST FAILED:', e && e.stack || e);
    console.error('PAGE ERRORS:', pageErrors.join('\n'));
    process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
})();
