import cp from 'node:child_process';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import {
  deleteTableRow,
  getDatabaseStatus,
  getTableRowById,
  getTablesOverview,
  isConfigured,
  listTableRows,
  listUserBookmarks,
  rememberCache,
  SCHEMA_NAME,
  syncUserBookmarksBatch,
  upsertTableRow,
} from './worldHistoryDb.mjs';
import {
  getOrHarvestWorkChapter,
  readExternalMultiSourceBook,
  searchMultiSourceLiterature,
  synthesizeLiteratureSpeechMp3,
} from './literatureHarvester.mjs?v=2';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');

function sendJson(res, statusCode, payload, req) {
  const raw = Buffer.from(JSON.stringify(payload));
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  const acceptEncoding = String(req?.headers?.['accept-encoding'] || '');
  if (raw.length > 1024 && acceptEncoding.includes('gzip')) {
    const zipped = zlib.gzipSync(raw, { level: 4 });
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Vary', 'Accept-Encoding');
    res.setHeader('Content-Length', zipped.length);
    res.end(zipped);
    return;
  }
  res.setHeader('Content-Length', raw.length);
  res.end(raw);
}

async function readJsonBody(req, maxBytes = 4 * 1024 * 1024) {
  let raw = '';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    raw += chunk;
    if (Buffer.byteLength(raw) > maxBytes) {
      throw new Error('Dữ liệu gửi lên vượt quá giới hạn 4MB');
    }
  }
  return raw ? JSON.parse(raw) : {};
}

function runSeedSubprocess() {
  return new Promise((resolve, reject) => {
    const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
    const child = cp.spawn(
      npxCmd,
      ['tsx', 'scripts/seedWorldHistoryDb.ts'],
      {
        cwd: PROJECT_ROOT,
        windowsHide: true,
        shell: process.platform === 'win32',
      }
    );
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (d) => {
      stdout += d.toString();
    });
    child.stderr.on('data', (d) => {
      stderr += d.toString();
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) {
        try {
          resolve(JSON.parse(stdout.trim()));
        } catch {
          resolve({ ok: true, raw: stdout.trim() });
        }
      } else {
        reject(new Error(stderr || `Seed exited with code ${code}`));
      }
    });
  });
}

/**
 * Handles all `/api/db/*` endpoints for PostgreSQL schema `world_history`.
 * Returns true if the request was handled, false otherwise.
 */
export async function handleWorldHistoryApi(req, res) {
  const rawUrl = req.url || '/';
  if (!rawUrl.startsWith('/api/db')) {
    return false;
  }

  const parsed = new URL(rawUrl, 'http://localhost');
  const pathname = decodeURIComponent(parsed.pathname).replace(/\/+$/, '');
  const sp = parsed.searchParams;
  const method = (req.method || 'GET').toUpperCase();

  if (!isConfigured()) {
    sendJson(res, 503, {
      ok: false,
      schema: SCHEMA_NAME,
      error: 'Cụm PostgreSQL cục bộ chưa được cấu hình hoặc chưa khởi động.',
    });
    return true;
  }

  try {
    // 1. Live Database + Schema + Redis Status
    if (method === 'GET' && pathname === '/api/db/status') {
      const status = await getDatabaseStatus();
      sendJson(res, 200, { ok: true, ...status });
      return true;
    }

    // 2. All 29 Tables Overview
    if (method === 'GET' && pathname === '/api/db/tables') {
      const tables = await getTablesOverview();
      sendJson(res, 200, {
        ok: true,
        schema: SCHEMA_NAME,
        totalTables: tables.length,
        totalRows: tables.reduce((s, t) => s + t.count, 0),
        tables,
      });
      return true;
    }

    // 3. Bookmarks & Research Notes PostgreSQL Sync
    if (pathname === '/api/db/bookmarks') {
      if (method === 'GET') {
        const items = await listUserBookmarks();
        sendJson(res, 200, { ok: true, schema: SCHEMA_NAME, items });
        return true;
      }
      if (method === 'POST') {
        const body = await readJsonBody(req);
        const items = await syncUserBookmarksBatch(body?.items || []);
        sendJson(res, 200, { ok: true, schema: SCHEMA_NAME, items });
        return true;
      }
    }

    // 4. Re-seed all PostgreSQL tables from TypeScript sources
    if (method === 'POST' && pathname === '/api/db/reseed') {
      const result = await runSeedSubprocess();
      const status = await getDatabaseStatus();
      sendJson(res, 200, { ok: true, seedResult: result, status });
      return true;
    }

    // 4b. Multi-Source World Literature Full-Text Reader & Live Search API
    if (method === 'GET' && pathname === '/api/db/literature/chapter') {
      const workId = sp.get('workId') || '';
      const chapterNo = Number(sp.get('chapterNo') || '1') || 1;
      if (!workId) {
        sendJson(res, 400, { ok: false, error: 'Thiếu tham số workId' });
        return true;
      }
      const data = await getOrHarvestWorkChapter({ workId, chapterNo });
      sendJson(res, 200, { ok: true, ...data });
      return true;
    }

    if (method === 'GET' && pathname === '/api/db/literature/search') {
      const q = sp.get('q') || '';
      const data = await searchMultiSourceLiterature(q);
      sendJson(res, 200, { ok: true, ...data });
      return true;
    }

    if (method === 'GET' && pathname === '/api/db/literature/external-read') {
      const source = sp.get('source') || '';
      const externalId = sp.get('externalId') || '';
      const chapterNo = Number(sp.get('chapterNo') || '1') || 1;
      if (!source || !externalId) {
        sendJson(res, 400, {
          ok: false,
          error: 'Thiếu tham số source hoặc externalId',
        });
        return true;
      }
      const data = await readExternalMultiSourceBook({
        source,
        externalId,
        chapterNo,
      });
      sendJson(res, 200, { ok: true, ...data });
      return true;
    }

    if (method === 'GET' && pathname === '/api/db/literature/tts') {
      const lang = sp.get('lang') || 'vi';
      const text = sp.get('text') || '';
      if (!text.trim()) {
        sendJson(res, 400, { ok: false, error: 'Thiếu nội dung text cần đọc' });
        return true;
      }
      const mp3Buf = await synthesizeLiteratureSpeechMp3({ lang, text });
      res.statusCode = 200;
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Length', mp3Buf.length);
      res.end(mp3Buf);
      return true;
    }

    // 5. Generic Table Paginated List, Row Detail, Upsert & Delete:
    //    GET    /api/db/table/:tableId
    //    POST   /api/db/table/:tableId
    //    GET    /api/db/table/:tableId/:rowId
    //    DELETE /api/db/table/:tableId/:rowId
    if (pathname.startsWith('/api/db/table/')) {
      const rest = pathname.slice('/api/db/table/'.length);
      const slashIdx = rest.indexOf('/');
      const tableId =
        slashIdx === -1 ? rest : rest.slice(0, slashIdx);
      const rowId =
        slashIdx === -1 ? '' : rest.slice(slashIdx + 1);

      if (!rowId && method === 'GET') {
        const page = sp.get('page') || '1';
        const limit = sp.get('limit') || '25';
        const q = sp.get('q') || '';
        const filter = sp.get('filter') || '';
        const cacheKey = `tbl:${tableId}:${page}:${limit}:${filter}:${q}`;
        const data = await rememberCache(cacheKey, 60, () =>
          listTableRows(tableId, { page, limit, q, filter })
        );
        sendJson(res, 200, { ok: true, ...data });
        return true;
      }

      if (!rowId && method === 'POST') {
        const body = await readJsonBody(req);
        const saved = await upsertTableRow(tableId, body?.record || body);
        sendJson(res, 200, { ok: true, item: saved });
        return true;
      }

      if (rowId && method === 'GET') {
        const item = await getTableRowById(tableId, rowId);
        if (!item) {
          sendJson(res, 404, {
            ok: false,
            error: `Không tìm thấy bản ghi "${rowId}" trong bảng ${SCHEMA_NAME}.${tableId}`,
          });
          return true;
        }
        sendJson(res, 200, { ok: true, schema: SCHEMA_NAME, table: tableId, item });
        return true;
      }

      if (rowId && method === 'DELETE') {
        const deleted = await deleteTableRow(tableId, rowId);
        sendJson(res, 200, { ok: true, deleted });
        return true;
      }
    }

    // 5b. Fast Multi-Table Full-Text Search (PostgreSQL + Redis cache)
    //     GET /api/db/search?q=...&limit=8
    if (method === 'GET' && pathname === '/api/db/search') {
      const q = (sp.get('q') || '').trim();
      const limit = Math.min(20, Math.max(2, Number(sp.get('limit') || 6)));
      if (!q) {
        sendJson(res, 200, { ok: true, q: '', results: [] }, req);
        return true;
      }
      const cacheKey = `omnisearch:${limit}:${q.toLowerCase()}`;
      const results = await rememberCache(cacheKey, 60, async () => {
        const specs = [
          { table: 'countries', kind: 'country', pathPrefix: '/quoc-gia/' },
          { table: 'wars', kind: 'war', pathPrefix: '/chien-tranh/' },
          { table: 'commanders', kind: 'commander', pathPrefix: '/danh-tuong/' },
          { table: 'literature_works', kind: 'literature', pathPrefix: '/van-hoc-kinh-dien/' },
          { table: 'genealogy_trees', kind: 'genealogy', pathPrefix: '/pha-he-ke-vi/' },
          { table: 'world_wonders', kind: 'wonder', pathPrefix: '/ky-quan/' },
        ];
        const settled = await Promise.all(
          specs.map(async (s) => {
            try {
              const resTbl = await listTableRows(s.table, { page: 1, limit, q });
              return (resTbl.items || []).map((row) => ({
                kind: s.kind,
                id: String(row.id),
                title: String(row.name || row.title || row.dynasty_name || row.id),
                subtitle: String(
                  row.period_display ||
                    row.date_display ||
                    row.lifespan ||
                    row.author ||
                    row.subregion ||
                    row.region ||
                    ''
                ),
                path: `${s.pathPrefix}${row.id}`,
              }));
            } catch {
              return [];
            }
          })
        );
        return settled.flat();
      });
      sendJson(res, 200, { ok: true, q, results }, req);
      return true;
    }

    // 6. Convenient domain aliases (matching FootballHeritage style `/api/db/wars`, `/api/db/countries`, `/api/db/commanders`, `/api/db/genealogies`)
    const ALIAS_MAP = {
      '/api/db/wars': 'wars',
      '/api/db/battles': 'war_battles',
      '/api/db/countries': 'countries',
      '/api/db/rulers': 'country_rulers',
      '/api/db/commanders': 'commanders',
      '/api/db/genealogies': 'genealogy_trees',
      '/api/db/capitals': 'historical_capitals',
      '/api/db/scenarios': 'tactical_scenarios',
    };
    if (method === 'GET' && ALIAS_MAP[pathname]) {
      const tableId = ALIAS_MAP[pathname];
      const data = await listTableRows(tableId, {
        page: sp.get('page') || 1,
        limit: sp.get('limit') || 50,
        q: sp.get('q') || '',
        filter: sp.get('filter') || '',
      });
      sendJson(res, 200, { ok: true, ...data });
      return true;
    }

    sendJson(res, 404, { ok: false, error: 'Endpoint PostgreSQL không tồn tại' });
    return true;
  } catch (err) {
    sendJson(res, 500, {
      ok: false,
      schema: SCHEMA_NAME,
      error: err instanceof Error ? err.message : String(err),
    });
    return true;
  }
}
