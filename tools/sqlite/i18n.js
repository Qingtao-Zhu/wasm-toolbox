// SQLite Playground 页 i18n 字典。
const DICT = {
  zh: {},
  en: {
    'common.back': 'Home',
    'sq.title': 'SQLite Playground',
    'sq.desc': 'SQLite in the browser: OPFS mode survives reloads; normal mode is in-memory. Write SQL, create tables, import CSV, export CSV / JSON — all local.',
    'sq.editor': 'SQL Editor',
    'sq.editorHint': 'Type SQL (multiple statements separated by semicolons are supported; the result shows the first query that returns rows)',
    'sq.run': 'Run SQL',
    'sq.reset': 'Reset database',
    'sq.importTitle': 'Import CSV',
    'sq.dropStrong': 'Click to choose a CSV file, or drop it here',
    'sq.dropSub': 'Quoted fields, commas and newlines supported; files are parsed locally only',
    'sq.tableName': 'Import table name',
    'sq.delimiter': 'CSV delimiter',
    'sq.dComma': 'Comma ,',
    'sq.dSemi': 'Semicolon ;',
    'sq.dTab': 'Tab',
    'sq.dPipe': 'Pipe |',
    'sq.header': 'First row as column names',
    'sq.emptyNull': 'Import empty cells as NULL',
    'sq.importBtn': 'Import CSV',
    'sq.importHint': 'Import drops the same-name table first, then CREATE TABLE; duplicate column names get _2 / _3 suffixes automatically. Query it in the editor afterwards.',
    'sq.status': 'Execution Status',
    'sq.resultTitle': 'Result Preview & Download',
    'sq.placeholder': 'Run SQL or import CSV; results appear here.',
    'sq.exportCsv': 'Download CSV',
    'sq.exportJson': 'Download JSON',
    'sq.previewHint': 'Preview shows at most the first 1000 rows; downloads contain the full result.'
  }
};
window.__PAGE_I18N__ = DICT;
window.dispatchEvent(new CustomEvent('wb:page-dict'));
