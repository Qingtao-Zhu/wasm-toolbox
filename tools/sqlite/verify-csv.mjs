// 本地验证脚本：从 app.js 中提取 parseCSV 函数，做 CSV 解析单元测试。
// 运行：node D:\wasm-toolbox\tools\sqlite\verify-csv.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(join(here, 'app.js'), 'utf8');
const match = source.match(/function parseCSV\(text, delimiter\) \{[\s\S]*?\n\}/);
if (!match) throw new Error('提取 parseCSV 失败');
const parseCSV = new Function(`return (${match[0]})`)();

function assert(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${name} 失败：实际 ${a}，期望 ${e}`);
  console.log(`ok - ${name}`);
}

assert('基础逗号分隔', parseCSV('a,b,c\n1,2,3\n', ','), [['a', 'b', 'c'], ['1', '2', '3']]);
assert('引号内逗号', parseCSV('name,note\n"Alice","a,b"\n', ','), [['name', 'note'], ['Alice', 'a,b']]);
assert('引号内换行', parseCSV('name,note\n"Bob","line1\nline2"\n', ','), [['name', 'note'], ['Bob', 'line1\nline2']]);
assert('双引号转义', parseCSV('a,b\n"say ""hi""",x\n', ','), [['a', 'b'], ['say "hi"', 'x']]);
assert('CRLF', parseCSV('a,b\r\n1,2\r\n', ','), [['a', 'b'], ['1', '2']]);
assert('BOM', parseCSV('\ufeffa,b\n1,2\n', ','), [['a', 'b'], ['1', '2']]);
assert('空字段', parseCSV('a,,c\n,,\n', ','), [['a', '', 'c'], ['', '', '']]);
assert('尾部空行清理', parseCSV('a,b\n1,2\n\n', ','), [['a', 'b'], ['1', '2']]);
assert('自定义分隔符', parseCSV('a;b\n1;2\n', ';'), [['a', 'b'], ['1', '2']]);

let threw = false;
try { parseCSV('a,b\n"unclosed,x\n', ','); } catch { threw = true; }
if (!threw) throw new Error('未闭合引号应抛错');
console.log('ok - 未闭合引号抛错');

console.log('\nCSV parser 全部 10 项验证通过。');
