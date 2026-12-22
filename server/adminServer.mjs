import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { autoConfigureLocalPostgres } from './localPostgres.mjs';
import { handleWorldHistoryApi } from './worldHistoryApi.mjs';

autoConfigureLocalPostgres();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_ADMIN_DIR = path.resolve(__dirname, '..', 'dist-admin');
const HOST = process.env.ADMIN_HOST || '127.0.0.1';
const PORT = Number(process.env.ADMIN_PORT || 5174);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const server = http.createServer(async (req, res) => {
  if (await handleWorldHistoryApi(req, res)) return;

  const parsed = new URL(req.url || '/', `http://${HOST}:${PORT}`);
  const cleanPath = decodeURIComponent(parsed.pathname);
  let targetFile = path.join(
    DIST_ADMIN_DIR,
    cleanPath === '/' ? 'admin.html' : cleanPath
  );

  if (!targetFile.startsWith(DIST_ADMIN_DIR)) {
    res.writeHead(403);
    res.end();
    return;
  }

  if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
    targetFile = path.join(DIST_ADMIN_DIR, 'admin.html');
  }

  if (!fs.existsSync(targetFile)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Chưa biên dịch dist-admin/. Hãy chạy npm run build:admin trước.');
    return;
  }

  const ext = path.extname(targetFile).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const raw = fs.readFileSync(targetFile);
  const acceptEncoding = String(req.headers['accept-encoding'] || '');

  if (raw.length > 1024 && /\.(html|css|js|json|svg)$/i.test(ext) && acceptEncoding.includes('gzip')) {
    const zipped = zlib.gzipSync(raw, { level: 5 });
    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Encoding': 'gzip',
      'Content-Length': zipped.length,
      'X-Robots-Tag': 'noindex, nofollow',
    });
    res.end(zipped);
    return;
  }

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': raw.length,
    'X-Robots-Tag': 'noindex, nofollow',
  });
  res.end(raw);
});

server.listen(PORT, HOST, () => {
  console.log(
    `[ADMIN CONSOLE] Web Quản trị riêng (PostgreSQL world_history) đang chạy tại http://${HOST}:${PORT}`
  );
});
