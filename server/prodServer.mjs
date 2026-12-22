import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { autoConfigureLocalPostgres } from './localPostgres.mjs';
import { handleWorldHistoryApi } from './worldHistoryApi.mjs';

autoConfigureLocalPostgres();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 5173);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

const COMPRESSIBLE_RE = /\.(html|css|js|json|svg)$/i;

/**
 * In-memory static asset & pre-compressed (Brotli + Gzip) buffer cache.
 * Eliminates repeated disk reads and synchronous compression on hot chunks.
 */
const assetCache = new Map();

function getCachedAsset(filePath) {
  const stat = fs.statSync(filePath);
  const mtimeMs = stat.mtimeMs;
  const existing = assetCache.get(filePath);
  if (existing && existing.mtimeMs === mtimeMs) {
    return existing;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const raw = fs.readFileSync(filePath);
  const etag = `"${stat.size.toString(16)}-${Math.floor(mtimeMs).toString(16)}"`;
  const compressible = raw.length > 1024 && COMPRESSIBLE_RE.test(ext);

  const entry = {
    mtimeMs,
    contentType,
    etag,
    raw,
    br: compressible
      ? zlib.brotliCompressSync(raw, {
          params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
        })
      : null,
    gzip: compressible ? zlib.gzipSync(raw, { level: 6 }) : null,
  };

  assetCache.set(filePath, entry);
  return entry;
}

function isAdminOnlyApiRequest(req) {
  const url = String(req.url || '');
  const method = String(req.method || 'GET').toUpperCase();
  if (!url.startsWith('/api/db')) return false;
  if (
    url.startsWith('/api/db/reseed') ||
    url.startsWith('/api/db/status') ||
    url.startsWith('/api/db/tables')
  ) {
    return true;
  }
  if (url.startsWith('/api/db/table/') && method !== 'GET') {
    return true;
  }
  return false;
}

const server = http.createServer(async (req, res) => {
  if (isAdminOnlyApiRequest(req)) {
    res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(
      JSON.stringify({
        ok: false,
        error: 'Endpoint quản trị chỉ được phép truy cập từ Web Admin (port 5174).',
      })
    );
    return;
  }
  if (await handleWorldHistoryApi(req, res)) return;

  const parsed = new URL(req.url || '/', `http://localhost:${PORT}`);
  const cleanPath = decodeURIComponent(parsed.pathname);
  let targetFile = path.join(DIST_DIR, cleanPath === '/' ? 'index.html' : cleanPath);

  if (!targetFile.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end();
    return;
  }

  if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
    targetFile = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(targetFile)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Chưa biên dịch dist/. Hãy chạy npm run build trước khi chạy npm start.');
    return;
  }

  const asset = getCachedAsset(targetFile);
  const isHashedAsset = cleanPath.startsWith('/assets/');
  const cacheControl = isHashedAsset
    ? 'public, max-age=31536000, immutable'
    : 'no-cache';

  if (req.headers['if-none-match'] === asset.etag) {
    res.writeHead(304, {
      ETag: asset.etag,
      'Cache-Control': cacheControl,
    });
    res.end();
    return;
  }

  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const baseHeaders = {
    'Content-Type': asset.contentType,
    'Cache-Control': cacheControl,
    ETag: asset.etag,
    Vary: 'Accept-Encoding',
  };

  if (asset.br && acceptEncoding.includes('br')) {
    res.writeHead(200, {
      ...baseHeaders,
      'Content-Encoding': 'br',
      'Content-Length': asset.br.length,
    });
    res.end(asset.br);
    return;
  }

  if (asset.gzip && acceptEncoding.includes('gzip')) {
    res.writeHead(200, {
      ...baseHeaders,
      'Content-Encoding': 'gzip',
      'Content-Length': asset.gzip.length,
    });
    res.end(asset.gzip);
    return;
  }

  res.writeHead(200, {
    ...baseHeaders,
    'Content-Length': asset.raw.length,
  });
  res.end(asset.raw);
});

server.listen(PORT, () => {
  console.log(
    `[Đại Biên Niên Sử Thế Giới] Server + PostgreSQL (world_history) đang chạy tại http://localhost:${PORT}`
  );
});
