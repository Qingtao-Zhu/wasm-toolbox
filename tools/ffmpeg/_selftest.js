const fs = require('fs');
const path = require('path');
const root = 'tools/ffmpeg';
const html = fs.readFileSync(root + '/index.html', 'utf8');
const app = fs.readFileSync(root + '/app.js', 'utf8');
const readme = fs.readFileSync(root + '/README.md', 'utf8');
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
console.log('HTML refs:', refs.join(', '));
for (const r of refs) {
  if (/^(https?:|\/\/)/.test(r)) throw new Error('CDN in HTML: ' + r);
  const rel = r.startsWith('./') ? (root + '/' + r.slice(2)) : (root + '/' + r);
  const p = path.resolve(process.cwd(), rel);
  if (!fs.existsSync(p)) throw new Error('missing ref: ' + r + ' -> ' + p);
}
const files = ['vendor/ffmpeg.js', 'vendor/814.ffmpeg.js', 'vendor/ffmpeg-core.js', 'vendor/ffmpeg-core.wasm'];
for (const f of files) {
  const p = path.join(root, f);
  const sz = fs.statSync(p).size;
  console.log(f, sz + ' bytes');
  if (sz < 1000) throw new Error('too small: ' + f);
}
// Runtime-critical text files must contain no CDN host references.
const runtimeTexts = [html, app, readme,
  fs.readFileSync(path.join(root, 'vendor/ffmpeg.js'), 'utf8'),
  fs.readFileSync(path.join(root, 'vendor/814.ffmpeg.js'), 'utf8')];
const cdn = runtimeTexts.join('\n').match(/https?:\/\/[^\s"'`)]+/g) || [];
const bad = cdn.filter(u => /unpkg|jsdelivr|cdnjs|cdn\./i.test(u));
console.log('URL-like strings in runtime text:', cdn.slice(0, 10));
if (bad.length) throw new Error('CDN refs found: ' + bad.join(', '));
// vendor wasm magic
const wasm = fs.readFileSync(path.join(root, 'vendor/ffmpeg-core.wasm'));
if (wasm.readUInt32LE(0) !== 0x6d736100) throw new Error('wasm magic mismatch');
console.log('wasm magic OK');
console.log('STATIC_CHECK_OK');
