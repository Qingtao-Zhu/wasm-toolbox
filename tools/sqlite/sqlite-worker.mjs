// SQLite WASM Worker：引擎与 OPFS VFS 必须在 Worker 线程初始化（经典 opfs VFS 要求 Atomics.wait）。
// 主线程通过基于 message id 的 Promise RPC 调用这里的能力。
import sqlite3InitModule from './vendor/sqlite3.js';

const OPFS_DB_PATH = '/wasm-toolbox.sqlite3';

let sqlite3 = null;
let db = null;
let storageMode = 'initializing';
let storageDetail = '';

async function init() {
  sqlite3 = await sqlite3InitModule({ locateFile: () => './vendor/sqlite-wasm.wasm' });
  const vfsList = sqlite3.capi.sqlite3_js_vfs_list();
  try {
    const OpfsDb = sqlite3.oo1?.OpfsDb;
    if (typeof OpfsDb !== 'function') throw new Error('sqlite3.oo1.OpfsDb 未注册（OPFS VFS 初始化失败）');
    db = new OpfsDb(OPFS_DB_PATH);
    storageMode = 'opfs';
    storageDetail = `${OPFS_DB_PATH}（VFS opfs，Worker 线程）`;
  } catch (err) {
    db = new sqlite3.oo1.DB(':memory:');
    storageMode = 'memory';
    storageDetail = err?.message || String(err);
  }
  return {
    version: sqlite3.version.libVersion,
    storageMode,
    storageDetail,
    vfsList,
    crossOriginIsolated: !!globalThis.crossOriginIsolated,
    sharedArrayBuffer: typeof globalThis.SharedArrayBuffer === 'function'
  };
}

function exec(sql) {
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
  return { columns, rows, savedCount: saved.length };
}

function execParamBatch(sql, paramsList, progressEvery) {
  db.exec('BEGIN');
  try {
    const stmt = db.prepare(sql);
    try {
      for (let i = 0; i < paramsList.length; i++) {
        stmt.bind(paramsList[i]);
        stmt.stepReset();
        if (progressEvery && (i + 1) % progressEvery === 0) {
          self.postMessage({ type: 'progress', done: i + 1, total: paramsList.length });
        }
      }
    } finally {
      stmt.finalize();
    }
    db.exec('COMMIT');
  } catch (err) {
    try { db.exec('ROLLBACK'); } catch {}
    throw err;
  }
  return { count: paramsList.length };
}

function reset() {
  if (storageMode === 'opfs') {
    db.exec('DROP TABLE IF EXISTS people; DROP TABLE IF EXISTS imported_csv; DROP TABLE IF EXISTS opfs_probe;');
    return { mode: 'opfs' };
  }
  try { db.close(); } catch {}
  db = new sqlite3.oo1.DB(':memory:');
  return { mode: 'memory' };
}

self.onmessage = async (e) => {
  const { id, type, args = {} } = e.data || {};
  try {
    let result;
    switch (type) {
      case 'init': result = await init(); break;
      case 'exec': result = exec(args.sql); break;
      case 'execParamBatch': result = execParamBatch(args.sql, args.paramsList, args.progressEvery); break;
      case 'reset': result = reset(); break;
      default: throw new Error(`unknown RPC type: ${type}`);
    }
    self.postMessage({ id, ok: true, result });
  } catch (err) {
    self.postMessage({ id, ok: false, error: err?.message || String(err), stack: err?.stack || '' });
  }
};
