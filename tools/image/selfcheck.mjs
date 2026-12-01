// 静态自检：本地路径存在性 + 无外部 http(s) 资源引用。
// 用法：在项目根目录执行 node tools/image/selfcheck.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(here, 'index.html');
const jsPath = path.join(here, 'app.js');
const cssPath = path.resolve(here, '../../assets/styles.css');

const problems = [];
const notes = [];

const html = fs.readFileSync(htmlPath, 'utf8');
const js = fs.existsSync(jsPath) ? fs.readFileSync(jsPath, 'utf8') : '';

// 1) 本地 href/src 引用存在性
const refs = [...html.matchAll(/(?:href|src)\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
const localRefs = refs.filter((r) => !/^(?:https?:|data:|javascript:|mailto:|#)/i.test(r));
for (const ref of localRefs) {
  const clean = ref.split('#')[0].split('?')[0];
  if (!clean) continue;
  const abs = path.resolve(here, clean);
  if (!fs.existsSync(abs)) problems.push(`本地引用不存在：${ref} -> ${abs}`);
  else notes.push(`本地引用存在：${ref}`);
}

// 2) 共享样式必须在位（工具页依赖主智能体落盘的 assets/styles.css）
if (!fs.existsSync(cssPath)) problems.push(`共享样式缺失：${cssPath}`);
else notes.push(`共享样式存在：${cssPath}`);

// 3) 无外部 http(s) 资源引用（本地静态服务器自身地址白名单）
const urlRe = /https?:\/\/[^\s"'`)]+/gi;
const allowed = /^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\b/i;
for (const [label, text] of [['index.html', html], ['app.js', js]]) {
  for (const m of text.matchAll(urlRe)) {
    const u = m[0];
    if (!allowed.test(u)) problems.push(`${label} 含外部资源引用：${u}`);
  }
}

// 4) 无网络 API（fetch / XMLHttpRequest / WebSocket）
for (const [label, text] of [['index.html', html], ['app.js', js]]) {
  if (/\bfetch\s*\(|XMLHttpRequest|WebSocket\s*\(/i.test(text)) {
    problems.push(`${label} 含网络 API 调用`);
  }
}

// 5) 关键功能锚点
for (const anchor of ['createImageBitmap', 'toBlob', 'image/jpeg', 'image/png', 'image/webp', 'noUpscale']) {
  if (!js.includes(anchor)) problems.push(`app.js 缺少关键锚点：${anchor}`);
}

// 6) app.js 里 $('id') 的每个 id 必须在 index.html 中存在（防拼写漂移）
const htmlIds = new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]));
const jsIds = [...js.matchAll(/\$\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1]);
for (const id of jsIds) {
  if (!htmlIds.has(id)) problems.push(`app.js 引用了 HTML 中不存在的 id：${id}`);
}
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
