import sqlite3InitModule from './vendor/sqlite3.js';

const $ = (id) => document.getElementById(id);
const els = {
  badge: $('engine-badge'),
  editor: $('sql-editor'),
  run: $('run-btn'),
  reset: $('reset-btn'),
  dropzone: $('dropzone'),
  file: $('csv-file'),
  fileMeta: $('file-meta'),
  tableName: $('table-name'),
  delimiter: $('delimiter'),
  hasHeader: $('has-header'),
  emptyAsNull: $('empty-as-null'),
  import: $('import-btn'),
  progressBar: $('progress-bar'),
  progressText: $('progress-text'),
  log: $('log'),
  resultBox: $('result-box'),
  resultMeta: $('result-meta'),
  exportCsv: $('export-csv'),
  exportJson: $('export-json')
};

let db = null;
let sqlite3 = null;
let lastResult = { columns: [], rows: [] };
let selectedFile = null;

function setProgress(pct, text) {
  els.progressBar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  els.progressText.textContent = text;
  els.progressText.classList.remove('error');
}

function log(message) {
  const line = `[${new Date().toLocaleTimeString()}] ${message}`;
  els.log.textContent += `\n${line}`;
  els.log.scrollTop = els.log.scrollHeight;
}

function setBusy(busy, text) {
  [els.run, els.reset, els.import, els.exportCsv, els.exportJson].forEach((b) => {
    b.disabled = busy || !db || (b === els.exportCsv || b === els.exportJson ? !lastResult.rows.length : false);
  });
  if (text) setProgress(busy ? 35 : 100, text);
}

function valueText(value) {
  if (value === null) return 'NULL';
  if (value === undefined) return '';
  if (value instanceof Uint8Array) return `[blob ${value.byteLength} bytes]`;
  if (typeof value === 'object') {
    try { return JSON.stringify(value); } catch { return String(value); }
  }
  return String(value);
}

function renderResult(columns, rows, meta) {
  lastResult = { columns: columns.slice(), rows: rows.slice() };
  els.resultBox.replaceChildren();
  if (!columns.length) {
    const p = document.createElement('div');
    p.className = 'result-placeholder';
    p.textContent = '执行完成：该语句没有返回结果集。';
    els.resultBox.appendChild(p);
    els.resultMeta.textContent = meta || '无结果集。';
  } else {
    const table = document.createElement('table');
    const thead = document.createElement('thead');
    const htr = document.createElement('tr');
    columns.forEach((name) => {
      const th = document.createElement('th');
      th.textContent = name;
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    rows.slice(0, 1000).forEach((row) => {
      const tr = document.createElement('tr');
      columns.forEach((_, i) => {
        const td = document.createElement('td');
        td.textContent = valueText(row[i]);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    wrap.appendChild(table);
    els.resultBox.appendChild(wrap);
    els.resultMeta.textContent = meta || `${rows.length} 行 × ${columns.length} 列`;
  }
  const hasRows = rows.length > 0;
  els.exportCsv.disabled = !hasRows;
  els.exportJson.disabled = !hasRows;
}

function quoteIdent(name) {
  return `"${String(name).replace(/"/g, '""')}"`;
}

function csvEscape(value) {
  const s = valueText(value);
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function download(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * 稳健 CSV 解析：支持 RFC4180 双引号转义（""）、引号内逗号/换行/CRLF、BOM、尾部空行。
 * 返回二维数组；不丢弃空字段。
 */
function parseCSV(text, delimiter) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  let i = 0;
  const len = text.length;
  if (text.charCodeAt(0) === 0xfeff) i = 1;

  while (i < len) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        quoted = false;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }
    if (ch === '"' && field === '') {
      quoted = true;
      i += 1;
      continue;
    }
    if (ch === delimiter) {
      row.push(field);
      field = '';
      i += 1;
      continue;
    }
    if (ch === '\r' || ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      if (ch === '\r' && text[i + 1] === '\n') i += 2;
      else i += 1;
      continue;
    }
    field += ch;
    i += 1;
  }
  if (quoted) throw new Error('CSV 解析失败：存在未闭合的双引号。');
  if (field !== '' || row.length) {
    row.push(field);
    rows.push(row);
  }
  while (rows.length && rows[rows.length - 1].length === 1 && rows[rows.length - 1][0] === '') rows.pop();
  return rows;
}

function makeColumns(headerRow, count) {
  const seen = new Map();
  const raw = [];
  for (let i = 0; i < count; i++) {
    let name = (headerRow[i] ?? '').trim() || `col${i + 1}`;
    name = name.replace(/[^\x20-\x7e\u4e00-\u9fff_]/g, '_');
    if (seen.has(name)) {
      const n = seen.get(name) + 1;
      seen.set(name, n);
      raw.push(`${name}_${n}`);
    } else {
      seen.set(name, 1);
      raw.push(name);
    }
  }
  return raw;
}

/**
 * 依据整列数据推断 SQLite 列类型：全整数 → INTEGER，整数/小数混合 → REAL，否则 TEXT。
 * 带前导零的数字按 TEXT 处理，避免丢失编码（如 0012）。
 */
function inferColumnTypes(columns, rows, nullEmpty) {
  return columns.map((_, c) => {
    let seen = 0;
    let ints = 0;
    let reals = 0;
    for (const row of rows) {
      const value = row[c] ?? '';
      if (nullEmpty && value === '') continue;
      if (!nullEmpty && value === '') return 'TEXT';
      seen++;
      const unsigned = value.replace(/^[+-]/, '');
      if (/^0\d/.test(unsigned)) return 'TEXT';
      if (/^[+-]?\d+$/.test(value)) { ints++; continue; }
      if (/^[+-]?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?$/.test(value)) { reals++; continue; }
      return 'TEXT';
    }
    if (seen === 0) return 'TEXT';
    if (ints === seen) return 'INTEGER';
    if (ints + reals === seen) return 'REAL';
    return 'TEXT';
  });
}

async function yieldUI() {
  await new Promise((resolve) => setTimeout(resolve, 0));
}

async function init() {
  try {
    setProgress(8, '加载本地 SQLite WASM 引擎…');
    log('加载 ./vendor/sqlite3.js 与 ./vendor/sqlite-wasm.wasm');
    sqlite3 = await sqlite3InitModule({
      locateFile: () => './vendor/sqlite-wasm.wasm'
    });
    setProgress(55, `SQLite ${sqlite3.version.libVersion} 已加载，创建内存数据库…`);
    db = new sqlite3.oo1.DB(':memory:');
    log(`SQLite ${sqlite3.version.libVersion} 初始化完成；数据库 = :memory:`);
    els.badge.textContent = `本地引擎 SQLite ${sqlite3.version.libVersion}`;
    setProgress(100, '就绪：可运行 SQL 或导入 CSV');
    setBusy(false, '就绪：可运行 SQL 或导入 CSV');
    els.run.disabled = false;
    els.reset.disabled = false;
    els.import.disabled = !selectedFile;
    els.exportCsv.disabled = true;
    els.exportJson.disabled = true;
  } catch (err) {
    console.error(err);
    els.badge.textContent = '引擎加载失败';
    els.badge.classList.add('error');
    setProgress(100, `初始化失败：${err?.message || err}`);
    log(`ERROR: ${err?.stack || err}`);
  }
}

function runSQL() {
  if (!db) return;
  const sql = els.editor.value.trim();
  if (!sql) {
    setProgress(100, 'SQL 编辑器为空。');
    return;
  }
  setBusy(true, '执行 SQL…');
  try {
    const columns = [];
    const rows = [];
    const saved = [];
    db.exec({
      sql,
      rowMode: 'array',
      resultRows: rows,
      columnNames: columns,
      saveSql: saved,
      returnValue: 'this'
    });
    renderResult(columns, rows, `${saved.length} 条语句已执行；${rows.length} 行 × ${columns.length} 列（取第一个结果集）`);
    log(`SQL 执行成功：${saved.length} 条语句，返回 ${rows.length} 行。`);
    setProgress(100, `SQL 执行完成：${saved.length} 条语句，${rows.length} 行结果`);
  } catch (err) {
    log(`SQL ERROR: ${err?.message || err}`);
    setProgress(100, `SQL 执行失败：${err?.message || err}`);
    els.progressText.classList.add('error');
  } finally {
    setBusy(false);
  }
}

function resetDatabase() {
  if (!db) return;
  try {
    db.close();
    db = new sqlite3.oo1.DB(':memory:');
    lastResult = { columns: [], rows: [] };
    renderResult([], [], '数据库已重置为空的内存库。');
    log('数据库已重置。');
    setProgress(100, '数据库已重置为空的内存库');
  } catch (err) {
    log(`RESET ERROR: ${err?.message || err}`);
  } finally {
    setBusy(false);
  }
}

function selectFile(file) {
  if (!file) return;
  selectedFile = file;
  els.fileMeta.textContent = `已选择：${file.name}（${(file.size / 1024).toFixed(1)} KiB）`;
  if (db) els.import.disabled = false;
  log(`已选择 CSV 文件：${file.name}`);
}

async function importCSV() {
  if (!db || !selectedFile) return;
  setBusy(true, '读取 CSV 文件…');
  try {
    const delimiter = els.delimiter.value;
    const rawTable = els.tableName.value.trim() || 'imported_csv';
    const table = quoteIdent(rawTable.replace(/"/g, ''));
    const hasHeader = els.hasHeader.checked;
    const nullEmpty = els.emptyAsNull.checked;

    setProgress(15, '读取文件…');
    const text = await selectedFile.text();
    await yieldUI();

    setProgress(30, '解析 CSV…');
    const parsed = parseCSV(text, delimiter);
    if (!parsed.length) throw new Error('CSV 文件为空。');
    log(`CSV 解析完成：${parsed.length} 行（含表头 ${hasHeader ? 1 : 0} 行）。`);
    await yieldUI();

    const bodyRows = hasHeader ? parsed.slice(1) : parsed;
    const colCount = hasHeader ? parsed[0].length : Math.max(...parsed.map((r) => r.length), 1);
    const columns = makeColumns(hasHeader ? parsed[0] : Array.from({ length: colCount }, () => ''), colCount);
    const types = inferColumnTypes(columns, bodyRows, nullEmpty);
    const colSQL = columns.map((name, i) => `${quoteIdent(name)} ${types[i]}`).join(', ');
    const insertCols = columns.map(quoteIdent).join(', ');
    const placeholders = columns.map(() => '?').join(', ');

    setProgress(45, `创建表 ${rawTable}…`);
    db.exec('BEGIN');
    try {
      db.exec(`DROP TABLE IF EXISTS ${table}`);
      db.exec(`CREATE TABLE ${table} (${colSQL})`);
      const stmt = db.prepare(`INSERT INTO ${table} (${insertCols}) VALUES (${placeholders})`);
      try {
        let skipped = 0;
        for (let i = 0; i < bodyRows.length; i++) {
          const source = bodyRows[i];
          if (source.length === 1 && source[0] === '') {
            skipped++;
            continue;
          }
          const values = columns.map((_, c) => {
            const v = source[c] ?? '';
            return nullEmpty && v === '' ? null : v;
          });
          stmt.bind(values);
          stmt.stepReset();
          if (i % 500 === 0) {
            setProgress(45 + Math.round((i / bodyRows.length) * 45), `导入中：${i}/${bodyRows.length} 行`);
            await yieldUI();
          }
        }
        if (skipped) log(`跳过 ${skipped} 个空行。`);
      } finally {
        stmt.finalize();
      }
      db.exec('COMMIT');
    } catch (err) {
      try { db.exec('ROLLBACK'); } catch {}
      throw err;
    }

    const query = `SELECT * FROM ${table} LIMIT 100;`;
    els.editor.value = query;
    const previewColumns = [];
    const previewRows = [];
    db.exec({
      sql: `SELECT * FROM ${table}`,
      rowMode: 'array',
      columnNames: previewColumns,
      resultRows: previewRows,
      returnValue: 'this'
    });
    log(`导入成功：表 ${rawTable}，${bodyRows.length} 行，${colCount} 列。`);
    setProgress(100, `导入完成：${rawTable}（${bodyRows.length} 行 × ${colCount} 列）`);
    renderResult(previewColumns, previewRows, `导入完成：${rawTable}（${bodyRows.length} 行 × ${colCount} 列），编辑器已填入查询：${query}`);
  } catch (err) {
    log(`IMPORT ERROR: ${err?.message || err}`);
    setProgress(100, `导入失败：${err?.message || err}`);
    els.progressText.classList.add('error');
  } finally {
    setBusy(false);
  }
}

els.run.addEventListener('click', runSQL);
els.reset.addEventListener('click', resetDatabase);

els.dropzone.addEventListener('click', () => els.file.click());
els.dropzone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    els.file.click();
  }
});
els.dropzone.addEventListener('dragenter', (e) => {
  e.preventDefault();
  els.dropzone.classList.add('drag-over');
});
els.dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  els.dropzone.classList.add('drag-over');
});
els.dropzone.addEventListener('dragleave', (e) => {
  e.preventDefault();
  if (!els.dropzone.contains(e.relatedTarget)) els.dropzone.classList.remove('drag-over');
});
els.dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  els.dropzone.classList.remove('drag-over');
  selectFile(e.dataTransfer.files[0]);
});
els.file.addEventListener('change', () => selectFile(els.file.files[0]));
els.import.addEventListener('click', importCSV);

els.exportCsv.addEventListener('click', () => {
  const { columns, rows } = lastResult;
  if (!rows.length) return;
  const lines = [columns.map(csvEscape).join(',')];
  rows.forEach((row) => lines.push(row.map(csvEscape).join(',')));
  download('sqlite-result.csv', `\ufeff${lines.join('\r\n')}`, 'text/csv;charset=utf-8');
  log(`导出 CSV：${rows.length} 行。`);
});

els.exportJson.addEventListener('click', () => {
  const { columns, rows } = lastResult;
  if (!rows.length) return;
  const data = rows.map((row) => {
    const obj = {};
    columns.forEach((name, i) => { obj[name] = row[i] ?? null; });
    return obj;
  });
  download('sqlite-result.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
  log(`导出 JSON：${rows.length} 行。`);
});

init();
