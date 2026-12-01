#!/usr/bin/env node
// OPFS 专用本地静态服务器：必须在响应头里带 COOP/COEP，浏览器才会暴露 SharedArrayBuffer。
// 只服务本目录（tools/sqlite），其他路径一律 403/404。
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
// 页面通过 ../../assets/styles.css 引全站样式；在 http://localhost:8082/ 下解析为 /assets/styles.css。
const ASSETS_ROOT = path.resolve(ROOT, '..', '..', 'assets');
const PORT = Number(process.env.SQLITE_OPFS_PORT || 8082);
const HOST = process.env.SQLITE_OPFS_HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

function send(res, code, body, headers = {}) {
  res.writeHead(code, {
    'Content-Type': 'text/plain; charset=utf-8',
    ...headers
  });
  res.end(body);
}

async function main() {
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      let rel = decodeURIComponent(url.pathname);
      if (rel === '/' || rel === '') rel = '/index.html';
      const inAssets = rel.startsWith('/assets/');
      const base = inAssets ? ASSETS_ROOT : ROOT;
      const relToBase = inAssets ? rel.slice('/assets'.length) : rel;
      const abs = path.resolve(base, `.${relToBase}`);
      const allowed = abs === base || abs.startsWith(base + path.sep);
      if (!allowed) {
        return send(res, 403, 'Forbidden');
      }

      const info = await stat(abs).catch(() => null);
      if (!info || !info.isFile()) return send(res, 404, 'Not found');

      const ext = path.extname(abs).toLowerCase();
      const type = MIME[ext] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': type,
        'Content-Length': info.size,
        'Cache-Control': 'no-store',
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp',
        'Cross-Origin-Resource-Policy': 'same-origin'
      });
      if (req.method === 'HEAD') return res.end();
      createReadStream(abs).pipe(res);
    } catch (err) {
      send(res, 500, `Server error: ${err?.message || err}`);
    }
  });

  server.listen(PORT, HOST, () => {
    console.log(`SQLite OPFS server ready: http://${HOST}:${PORT}/`);
    console.log('Headers: COOP=same-origin, COEP=require-corp (SharedArrayBuffer enabled)');
  });
}

main();
