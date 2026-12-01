// 端到端验证：提取 app.js 的 CSV 解析逻辑，走 sqlite-wasm 参数化导入 → 查询全流程。
// 运行：node D:\wasm-toolbox\tools\sqlite\verify-import.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sqlite3InitModule from '../../node_modules/@sqlite.org/sqlite-wasm/dist/node.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, 'app.js'), 'utf8');
const grab = (name) => {
  const needle = `function ${name}(`;
  const start = source.indexOf(needle);
  if (start < 0) throw new Error(`提取 ${name} 失败`);
  let depth = 0;
  let inString = null;
  let inLineComment = false;
  let inBlockComment = false;
  for (let i = start; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];
    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') { inBlockComment = false; i++; }
      continue;
    }
    if (inString) {
      if (ch === '\\') { i++; continue; }
      if (ch === inString) inString = null;
      continue;
    }
    if (ch === '/' && next === '/') { inLineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { inBlockComment = true; i++; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { inString = ch; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return new Function(`return (${source.slice(start, i + 1)})`)();
    }
  }
  throw new Error(`提取 ${name} 失败：未闭合`);
};
const parseCSV = grab('parseCSV');
const makeColumns = grab('makeColumns');
const quoteIdent = grab('quoteIdent');
const inferColumnTypes = grab('inferColumnTypes');

const csv = 'name,note,score\n"Alice","say ""hi"", ok",92\n"Bob","line1\nline2",78\n张三,"含,逗号",88\n';
const parsed = parseCSV(csv, ',');
const columns = makeColumns(parsed[0], parsed[0].length);
const body = parsed.slice(1);
const nullEmpty = true;
const types = inferColumnTypes(columns, body, nullEmpty);

const sqlite3 = await sqlite3InitModule();
const db = new sqlite3.oo1.DB(':memory:');
const table = quoteIdent('imported_csv');
const colSQL = columns.map((name, i) => `${quoteIdent(name)} ${types[i]}`).join(', ');
const placeholders = columns.map(() => '?').join(', ');
db.exec(`CREATE TABLE ${table} (${colSQL})`);
console.log('类型推断：', types);
const insertCols = columns.map(quoteIdent).join(', ');
const stmt = db.prepare(`INSERT INTO ${table} (${insertCols}) VALUES (${placeholders})`);
for (const row of body) {
  stmt.bind(columns.map((_, c) => {
    const v = row[c] ?? '';
    return nullEmpty && v === '' ? null : v;
  }));
  stmt.stepReset();
}
stmt.finalize();

const outCols = [];
const outRows = [];
db.exec({ sql: `SELECT * FROM ${table} ORDER BY score DESC`, rowMode: 'array', columnNames: outCols, resultRows: outRows, returnValue: 'this' });

const expected = [
  ['Alice', 'say "hi", ok', 92],
  ['张三', '含,逗号', 88],
  ['Bob', 'line1\nline2', 78]
];
if (JSON.stringify(outCols) !== JSON.stringify(columns)) throw new Error(`列名不符：${outCols}`);
if (JSON.stringify(outRows) !== JSON.stringify(expected)) throw new Error(`数据不符：${JSON.stringify(outRows)}`);

console.log(JSON.stringify({ ok: true, columns: outCols, importedRows: body.length, rows: outRows }, null, 2));
db.close();
