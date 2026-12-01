// R3 测试套件：一键复跑全部工具验收 + 全站巡检 + i18n 验收。
// 用法：node tests/run-all.mjs            （全部串行跑）
//       node tests/run-all.mjs --only=X   （只跑 id 含 X 的项）
// 汇总报告：tests/reports/run-all-<时间戳>.json（机器可读）+ tests/reports/latest.txt（人类可读摘要，覆盖写）。
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPORTS = path.join(ROOT, 'tests', 'reports');
fs.mkdirSync(REPORTS, { recursive: true });

// 全部已知验收入口（v1 / R2 / R3 全量）。每个浏览器类脚本自带静态服务器，互不冲突（端口不同）。
const SUITE = [
  { id: 'site',        label: '全站巡检（资源200/10卡/隐私/0错误）', cmd: 'node samples/verify-site.mjs', timeoutMs: 240_000 },
  { id: 'i18n',        label: '全站 i18n 验收（11页切换/reload/恢复）', cmd: 'node samples/verify-i18n.mjs', timeoutMs: 600_000 },
  { id: 'ffmpeg',      label: 'ffmpeg 三功能（lavfi 自生成样例）', cmd: 'node tools/ffmpeg/_browser_test.js', timeoutMs: 420_000 },
  { id: 'image',       label: '图片压缩/互转（Canvas）', cmd: 'node samples/verify-image.mjs', timeoutMs: 180_000 },
  { id: 'sqlite-node', label: 'SQLite Node 层', cmd: 'node tools/sqlite/verify-node.mjs && node tools/sqlite/verify-csv.mjs && node tools/sqlite/verify-import.mjs', timeoutMs: 120_000 },
  { id: 'sqlite-ui',   label: 'SQLite 浏览器 UI（SQL/CSV 导入导出）', cmd: 'node samples/verify-sqlite-browser.mjs', timeoutMs: 240_000 },
  { id: 'sqlite-opfs', label: 'SQLite OPFS 持久化（reload 保留）', cmd: 'node tools/sqlite/verify-opfs-browser.mjs', timeoutMs: 300_000 },
  { id: 'jq',          label: 'jq 演练场（jq.wasm）', cmd: 'node tools/jq/verify-browser.mjs', timeoutMs: 240_000 },
  { id: 'graphviz',    label: 'Graphviz（viz.js wasm）', cmd: 'node tools/graphviz/verify-browser.mjs', timeoutMs: 240_000 },
  { id: 'image-pro',   label: '高级图片（ImageMagick wasm + Canvas 回退）', cmd: 'node tools/image-pro/verify-browser.mjs', timeoutMs: 420_000 },
  { id: 'pandoc',      label: '文档转换（MD↔HTML/Docx 三路径）', cmd: 'node tools/pandoc/verify-browser.mjs', timeoutMs: 300_000 },
  { id: 'qrcode',      label: '二维码/条码（QR+Code128 往返）', cmd: 'node tools/qrcode/verify-browser.mjs', timeoutMs: 300_000 },
  { id: 'regex',       label: '正则可视化（匹配/分组树/铁路图）', cmd: 'node tools/regex/verify-browser.mjs', timeoutMs: 300_000 },
  { id: 'local-start', label: '本地启动说明页', cmd: 'node tools/local-start/verify-page.mjs', timeoutMs: 180_000 },
];

const only = process.argv.find((a) => a.startsWith('--only='));
const filter = only ? only.slice('--only='.length) : null;
const items = filter ? SUITE.filter((s) => s.id.includes(filter)) : SUITE;

function runOne(item) {
  return new Promise((resolve) => {
    const started = Date.now();
    const cs = spawn(item.cmd, { shell: true, cwd: ROOT, windowsHide: true, env: { ...process.env, HTTP_PROXY: '', HTTPS_PROXY: '', NO_PROXY: '127.0.0.1,localhost' } });
    let out = '', errOut = '';
    const timer = setTimeout(() => { try { cs.kill('SIGKILL'); } catch {} }, item.timeoutMs);
    cs.stdout.on('data', (d) => { out += d; });
    cs.stderr.on('data', (d) => { errOut += d; });
    cs.on('close', (code, signal) => {
      clearTimeout(timer);
      resolve({
        ...item,
        exitCode: code,
        signal: signal || null,
        timedOut: signal === 'SIGKILL',
        durationMs: Date.now() - started,
        tail: (out + (errOut ? `\n[stderr]\n${errOut}` : '')).split('\n').slice(-12).join('\n'),
        startedAt: new Date(started).toISOString(),
      });
    });
  });
}

const results = [];
for (const item of items) {
  process.stdout.write(`[run-all] ${item.id} ... `);
  const r = await runOne(item);
  results.push(r);
  console.log(`${r.timedOut ? 'TIMEOUT' : (r.exitCode === 0 ? 'PASS' : `FAIL(${r.exitCode})`)} ${(r.durationMs / 1000).toFixed(1)}s`);
}

const pass = results.filter((r) => !r.timedOut && r.exitCode === 0);
const fail = results.filter((r) => !( !r.timedOut && r.exitCode === 0 ));
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const jsonPath = path.join(REPORTS, `run-all-${stamp}.json`);
const report = {
  ranAt: new Date().toISOString(),
  node: process.version,
  root: ROOT,
  total: results.length,
  passCount: pass.length,
  failCount: fail.length,
  allGreen: fail.length === 0,
  results: results.map(({ id, label, cmd, exitCode, timedOut, durationMs, tail, startedAt }) => ({ id, label, cmd, exitCode, timedOut, durationMs, tail, startedAt })),
};
fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf8');
fs.writeFileSync(path.join(REPORTS, 'latest.txt'),
  [
    `WASM Toolbox 全量验收汇总  ${report.ranAt}`,
    `结果：${report.passCount}/${report.total} 通过${report.allGreen ? '（全绿）' : `，失败 ${report.failCount} 项`}`,
    '',
    ...results.map((r) => `${r.timedOut ? '⏱TIMEOUT' : r.exitCode === 0 ? '✅ PASS' : '❌ FAIL'}  ${r.id.padEnd(12)} ${(r.durationMs / 1000).toFixed(1).padStart(6)}s  ${r.label}${r.exitCode === 0 || r.timedOut ? '' : `  (exit ${r.exitCode})`}`),
    '',
    '--- 失败项输出尾部 ---',
    ...fail.map((r) => `## ${r.id}\n${r.tail}`),
    '',
    `机器可读报告：tests/reports/run-all-${stamp}.json`,
  ].join('\n'), 'utf8');

console.log(`\n[run-all] ${report.passCount}/${report.total} PASS，报告：tests/reports/latest.txt`);
process.exitCode = report.allGreen ? 0 : 1;
