// 静态自检：本地路径存在性 + 无外部 http(s) 资源引用 + 无 fetch/XHR/WebSocket。
// 用法（项目根目录）：node tools/image-pro/selfcheck.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(here, 'index.html');
const jsPath = path.join(here, 'app.js');
const cssPath = path.resolve(here, '../../assets/styles.css');
const samplePath = path.resolve(here, '../../samples/sample.png');

const problems = [];
const notes = [];
const html = fs.readFileSync(htmlPath, 'utf8');
const js = fs.readFileSync(jsPath, 'utf8');

const refs = [...html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
const localRefs = refs.filter((r) => !/^(?:https?:|data:|javascript:|mailto:|#)/i.test(r));
for (const ref of localRefs) {
  const clean = ref.split('#')[0].split('?')[0];
  if (!clean) continue;
  const abs = path.resolve(here, clean);
  if (!fs.existsSync(abs)) problems.push(`本地引用不存在：${ref} -> ${abs}`);
  else notes.push(`本地引用存在：${ref}`);
}

if (!fs.existsSync(cssPath)) problems.push(`共享样式缺失：${cssPath}`);
else notes.push(`共享样式存在：${cssPath}`);
if (!fs.existsSync(samplePath)) problems.push(`只读样例缺失：${samplePath}`);
else notes.push(`只读样例存在：${samplePath}`);

const urlRe = /https?:\/\/[^\s"'`)]+/gi;
const allowed = /^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\b/i;
for (const [label, text] of [['index.html', html], ['app.js', js]]) {
  for (const m of text.matchAll(urlRe)) {
    if (!allowed.test(m[0])) problems.push(`${label} 含外部资源引用：${m[0]}`);
  }
}
for (const [label, text] of [['index.html', html], ['app.js', js]]) {
  if (/\bfetch\s*\(|XMLHttpRequest|WebSocket\s*\(/i.test(text)) problems.push(`${label} 含网络 API 调用`);
}

for (const anchor of ['createImageBitmap', 'drawImage', 'toBlob', 'image/jpeg', 'image/png', 'image/webp', 'cropEnabled', 'rotate', 'borderWidth', 'loadSamplePng']) {
  if (!js.includes(anchor)) problems.push(`app.js 缺少关键锚点：${anchor}`);
}
const htmlIds = new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]));
const jsIds = [...js.matchAll(/\$\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1]);
for (const id of jsIds) if (!htmlIds.has(id)) problems.push(`app.js 引用了 HTML 中不存在的 id：${id}`);
notes.push(`DOM id 交叉检查：${jsIds.length} 个引用全部命中 HTML 中 ${htmlIds.size} 个 id`);

if (problems.length) {
  console.error('SELFCHECK FAIL');
  for (const p of problems) console.error(' - ' + p);
  for (const n of notes) console.log('   ' + n);
  process.exit(1);
}
console.log('SELFCHECK OK');
for (const n of notes) console.log('   ' + n);
console.log('   无外部 http(s) 资源引用，无网络 API，关键功能锚点齐全。');
