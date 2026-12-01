// 文档转换页浏览器验收：真实启动静态服务器（8210）+ 本机 Chrome。
// 验收三条路径：MD→HTML（DOM 断言）、MD→Docx（PK 头 + fflate 解 zip 验证 word/document.xml）、HTML→MD（关键内容存活）。
// 用法：node tools/pandoc/verify-browser.mjs
// 依赖：根 node_modules/playwright-core（createRequire 解析），本机 Chrome，tools/pandoc/vendor/fflate.js。
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const OUT_DIR = path.join(HERE, '_verify_out');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 8210;
const BASE = `http://127.0.0.1:${PORT}`;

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
  if (pathname === '/') pathname = '/index.html';
  const abs = path.resolve(ROOT, pathname.replace(/^\/+/, ''));
  if (abs !== ROOT && !abs.startsWith(ROOT + path.sep)) {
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

// 样例 MD（内嵌，含标题/表格/代码块/列表/粗体/链接）
const SAMPLE_MD = [
  '# 项目周报（验收样例）',
  '',
  '本样例覆盖 **验收粗体文本**、*斜体*、`行内代码` 与 [示例链接](https://example.com/docs)。',
  '',
  '## 数据一览',
  '',
  '| 指标 | 上周 | 本周 | 变化 |',
  '|---|---|---|---|',
  '| 访问量 | 1200 | 1560 | +30% |',
  '| 转化率 | 3.2% | 4.1% | +0.9pt |',
  '',
  '## 关键代码',
  '',
  '```js',
  'function greet(name) {',
  '  return "hello, " + name;',
  '}',
  '```',
  '',
  '## 待办',
  '',
  '- 修复验收表格分页越界',
  '- 补充接口文档',
  '- 评审性能方案'
].join('\n');

// 样例 HTML（含 h1/table/code）
const SAMPLE_HTML = [
  '<!doctype html>',
  '<html><body>',
  '<h1>HTML 导入样例标题</h1>',
  '<p>段落含 <strong>HTML 粗体</strong> 与 <code>inline code</code>。</p>',
  '<table><thead><tr><th>姓名</th><th>分数</th></tr></thead>',
  '<tbody><tr><td>小明</td><td>95</td></tr><tr><td>小红</td><td>92</td></tr></tbody></table>',
  '<pre><code>const answer = 42;</code></pre>',
  '<ul><li>导入第一项</li><li>导入第二项</li></ul>',
  '</body></html>'
].join('\n');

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
    engine: 'marked+docx+turndown (vendor/vendor.js)',
    sampleMdBytes: new TextEncoder().encode(SAMPLE_MD).length,
    sampleHtmlBytes: new TextEncoder().encode(SAMPLE_HTML).length,
    md2html: null,
    md2docx: null,
    html2md: null,
    pageErrors: [],
    consoleErrors: [],
    httpErrors: []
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
    await page.goto(`${BASE}/tools/pandoc/index.html`, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__pandoc && document.body.dataset.pandocEngine === 'ready', null, { timeout: 15000 });
    await page.evaluate(() => { window.__pandocLib || (window.__pandocLib = null); });
    // vendor 由 index.html 的 app.js 之前加载（我们让 app.js 自己检查）；确认 __pandocLib 已在
    const hasLib = await page.evaluate(() => !!window.__pandocLib);
    assert(hasLib, 'window.__pandocLib 应已由 vendor/vendor.js 提供');

    // 注入样例常量到页面（供填入样例按钮之外的确定性输入）
    await page.evaluate(({ md, html }) => {
      window.__verifySamples = { md, html };
    }, { md: SAMPLE_MD, html: SAMPLE_HTML });

    // ---- 路径一：MD → HTML ----
    await page.selectOption('#pd-path', 'md2html');
    await page.fill('#pd-input', SAMPLE_MD);
    await page.click('#pd-convert');
    await page.waitForFunction(() => (document.body.dataset.pandocStatus || '').startsWith('done:'), null, { timeout: 15000 });
    const h = await page.evaluate(() => ({
      status: document.body.dataset.pandocStatus,
      html: window.__pandoc.state.result.data,
      inBytes: window.__pandoc.state.result.inBytes,
      outBytes: window.__pandoc.state.result.outBytes
    }));
    const html = h.html;
    assert(html.includes('<h1'), 'MD→HTML 输出应含 <h1>');
    assert(html.includes('<h2'), 'MD→HTML 输出应含 <h2>');
    assert(html.includes('<table>'), 'MD→HTML 输出应含 <table>');
    assert(html.includes('<pre>') || html.includes('<pre '), 'MD→HTML 输出应含 <pre>');
    assert(/<code[^>]*>/.test(html), 'MD→HTML 输出应含 <code>');
    assert(html.includes('<li>'), 'MD→HTML 输出应含 <li>');
    assert(html.includes('<strong>验收粗体文本</strong>'), 'MD→HTML 应保留粗体文本');
    assert(html.includes('访问量') && html.includes('转化率'), 'MD→HTML 应保留表格关键文本');
    assert(html.includes('https://example.com/docs'), 'MD→HTML 应保留链接 href');
    assert(h.inBytes === report.sampleMdBytes, 'MD→HTML 输入字节数应等于样例大小');
    report.md2html = {
      status: h.status,
      inputBytes: h.inBytes,
      outputBytes: h.outBytes,
      assertions: { h1: true, h2: true, table: true, pre: true, code: true, li: true, bold: true, keyText: true, link: true },
      ok: true
    };

    // ---- 路径二：MD → Docx（下载 → PK 头 → fflate 解 zip → document.xml 关键文本）----
    await page.selectOption('#pd-path', 'md2docx');
    await page.fill('#pd-input', SAMPLE_MD);
    await page.click('#pd-convert');
    await page.waitForFunction(() => document.body.dataset.pandocStatus === 'done:md2docx', null, { timeout: 15000 });
    const docxMeta = await page.evaluate(() => ({
      status: document.body.dataset.pandocStatus,
      inBytes: window.__pandoc.state.result.inBytes,
      outBytes: window.__pandoc.state.result.outBytes
    }));
    const docxPath = path.join(OUT_DIR, 'converted.docx');
    const waitDownload = page.waitForEvent('download', { timeout: 15000 });
    await page.click('#pd-download');
    const download = await waitDownload;
    await download.saveAs(docxPath);
    const docxBuf = fs.readFileSync(docxPath);
    const pkOk = docxBuf.length >= 4 && docxBuf[0] === 0x50 && docxBuf[1] === 0x4b && docxBuf[2] === 0x03 && docxBuf[3] === 0x04;
    assert(pkOk, `Docx 文件头应为 PK\\x03\\x04，实际前 4 字节 ${docxBuf.subarray(0, 4).toString('hex')}`);
    assert(docxBuf.length > 500, `Docx 文件应 >500B，实际 ${docxBuf.length}B`);

    // 浏览器端 fflate 解 zip，验证 word/document.xml 关键文本
    const fflateSrc = fs.readFileSync(path.join(HERE, 'vendor', 'fflate.js'), 'utf8');
    const docXml = await page.evaluate(async ({ b64, fflateCode }) => {
      /* eslint-disable no-eval */
      (0, eval)(fflateCode);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const files = window.__fflate.unzipSync(bytes);
      if (!files['word/document.xml']) return null;
      return new TextDecoder().decode(files['word/document.xml']);
    }, { b64: docxBuf.toString('base64'), fflateCode: fflateSrc });
    assert(docXml !== null, 'Docx zip 内应存在 word/document.xml');
    assert(docXml.includes('验收粗体文本'), 'word/document.xml 应含样例标题关键文本');
    assert(docXml.includes('数据一览'), 'word/document.xml 应含 H2 标题文本');
    assert(docXml.includes('访问量'), 'word/document.xml 应含表格关键文本');
    assert(docXml.includes('转化率'), 'word/document.xml 应含表格第二行关键文本');
    assert(docXml.includes('评审性能方案'), 'word/document.xml 应含列表项关键文本');
    assert(docXml.includes('function greet'), 'word/document.xml 应含代码块关键文本');
    report.md2docx = {
      status: docxMeta.status,
      inputBytes: docxMeta.inBytes,
      outputBytes: docxMeta.outBytes,
      fileBytes: docxBuf.length,
      pkHeaderOk: pkOk,
      sizeOver500: docxBuf.length > 500,
      zipHasDocumentXml: true,
      documentXmlKeyText: { title: true, h2: true, table1: true, table2: true, listItem: true, code: true },
      outputPath: docxPath,
      ok: true
    };

    // ---- 路径三：HTML → MD ----
    await page.selectOption('#pd-path', 'html2md');
    await page.fill('#pd-input', SAMPLE_HTML);
    await page.click('#pd-convert');
    await page.waitForFunction(() => document.body.dataset.pandocStatus === 'done:html2md', null, { timeout: 15000 });
    const md = await page.evaluate(() => ({
      status: document.body.dataset.pandocStatus,
      md: window.__pandoc.state.result.data,
      inBytes: window.__pandoc.state.result.inBytes,
      outBytes: window.__pandoc.state.result.outBytes
    }));
    const out = md.md;
    assert(out.includes('# HTML 导入样例标题'), 'HTML→MD 输出应含 `# ` 标题');
    assert(out.includes('**HTML 粗体**'), 'HTML→MD 应保留粗体');
    assert(out.includes('|'), 'HTML→MD 应保留表格分隔符 |');
    assert(out.includes('小明') && out.includes('95'), 'HTML→MD 表格数据应存活');
    assert(out.includes('```'), 'HTML→MD 代码块应为反引号栅栏');
    assert(out.includes('const answer = 42;'), 'HTML→MD 代码块内容应存活');
    assert(/^-\s+导入第一项\s*$/m.test(out), 'HTML→MD 列表应存活');
    assert(!out.includes('<h1>'), 'HTML→MD 输出不应残留 h1 标签');
    report.html2md = {
      status: md.status,
      inputBytes: md.inBytes,
      outputBytes: md.outBytes,
      assertions: { heading: true, bold: true, tablePipe: true, tableData: true, fence: true, codeContent: true, listItem: true, noResidualTags: true },
      ok: true
    };

    // ---- 文件拖放读取通路（用 setInputFiles 模拟文件选择）----
    const mdPath = path.join(OUT_DIR, 'input_sample.md');
    fs.writeFileSync(mdPath, SAMPLE_MD, 'utf8');
    await page.setInputFiles('#pd-file', mdPath);
    await page.waitForFunction(() => document.getElementById('pd-input').value.includes('验收样例'), null, { timeout: 10000 });
    const fileMeta = await page.evaluate(() => document.getElementById('pd-file-meta').textContent);
    assert(fileMeta.includes('input_sample.md'), '文件选择后应显示文件名');

    assert(report.pageErrors.length === 0, `pageerror 数量应为 0，实际 ${report.pageErrors.length}`);
    assert(report.consoleErrors.length === 0, `console error 数量应为 0，实际 ${report.consoleErrors.length}`);
    assert(report.httpErrors.length === 0, `HTTP >=400 请求数应为 0，实际 ${report.httpErrors.length}`);

    report.ok = true;
  } catch (err) {
    report.ok = false;
    report.failure = err && err.stack ? err.stack : String(err);
  } finally {
    report.pageErrorCount = report.pageErrors.length;
    report.consoleErrorCount = report.consoleErrors.length;
    report.httpErrorCount = report.httpErrors.length;
    fs.writeFileSync(path.join(HERE, 'verify-result.json'), JSON.stringify(report, null, 2), 'utf8');
    console.log(JSON.stringify(report, null, 2));
    await context.close();
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }

  if (!report.ok) process.exitCode = 1;
}

await main();
