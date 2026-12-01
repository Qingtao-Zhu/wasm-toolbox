// 本地验证脚本：在 Node 环境加载 @sqlite.org/sqlite-wasm，跑通建表/插入/查询。
// 运行：node D:\wasm-toolbox\tools\sqlite\verify-node.mjs
import sqlite3InitModule from '../../node_modules/@sqlite.org/sqlite-wasm/dist/node.mjs';

const sqlite3 = await sqlite3InitModule();
const db = new sqlite3.oo1.DB(':memory:');

db.exec('DROP TABLE IF EXISTS people;');
db.exec('CREATE TABLE people (id INTEGER PRIMARY KEY, name TEXT, score INTEGER);');
db.exec("INSERT INTO people (name, score) VALUES ('Alice', 92), ('Bob', 78), ('Carol', 88);");

const columns = [];
const rows = [];
db.exec({
  sql: 'SELECT id, name, score FROM people ORDER BY score DESC;',
  rowMode: 'array',
  columnNames: columns,
  resultRows: rows,
  returnValue: 'this'
});

const expected = '1,Alice,92';
const actual = rows.map((r) => r.join(',')).join(';');
if (columns.join(',') !== 'id,name,score' || actual !== '1,Alice,92;3,Carol,88;2,Bob,78') {
  throw new Error(`验证失败：columns=${columns.join(',')} rows=${actual}`);
}

// 参数化写入与读取（CSV 导入走同一套 prepare/stepReset/bind 机制）
db.exec('CREATE TABLE imported_csv (name TEXT, note TEXT);');
const stmt = db.prepare('INSERT INTO imported_csv (name, note) VALUES (?, ?)');
stmt.bind(['张三', '含,逗号\n与换行']);
stmt.stepReset();
stmt.finalize();
const check = db.selectValue("SELECT note FROM imported_csv WHERE name = '张三'");
if (check !== '含,逗号\n与换行') throw new Error(`参数化写入验证失败：${check}`);

console.log(JSON.stringify({
  ok: true,
  sqliteVersion: sqlite3.version.libVersion,
  columns,
  rows,
  preparedBindCheck: check
}, null, 2));
db.close();
