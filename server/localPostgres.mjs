import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import net from 'node:net';
import cp from 'node:child_process';
import pg from 'pg';

const FH_BASE = path.join(os.homedir(), '.footballheritage');
const RUNTIME_DIR = path.join(FH_BASE, 'runtime');
const PG_DATA_DIR = path.join(RUNTIME_DIR, 'pgdata');
const PRIVATE_CFG_PATH = path.join(RUNTIME_DIR, 'private.json');
const PG_BIN_DIR = path.join(
  RUNTIME_DIR,
  'node_modules',
  '@embedded-postgres',
  'windows-x64',
  'native',
  'bin'
);
const REDIS_EXE = path.join(
  RUNTIME_DIR,
  'redis',
  'Redis-8.12.2-Windows-x64-msys2',
  'redis-server.exe'
);

export const CHRONOS_PG_DATABASE =
  process.env.CHRONOS_PG_DATABASE || 'world_history';

export const CHRONOS_PG_SCHEMA =
  process.env.CHRONOS_PG_SCHEMA || 'public';

function isPostgresPidAlive() {
  const pidFile = path.join(PG_DATA_DIR, 'postmaster.pid');
  if (!fs.existsSync(pidFile)) return false;
  try {
    const pid = Number(fs.readFileSync(pidFile, 'utf8').split('\n')[0]);
    if (!pid) return false;
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function ensureLocalRuntimeStarted() {
  if (process.platform !== 'win32') return;
  if (!fs.existsSync(PG_DATA_DIR)) return;

  if (!isPostgresPidAlive()) {
    const pgCtl = path.join(PG_BIN_DIR, 'pg_ctl.exe');
    if (fs.existsSync(pgCtl)) {
      try {
        cp.execFileSync(
          pgCtl,
          [
            'start',
            '-D',
            PG_DATA_DIR,
            '-l',
            path.join(RUNTIME_DIR, 'postgres.log'),
            '-w',
          ],
          { cwd: RUNTIME_DIR, windowsHide: true, stdio: 'ignore' }
        );
      } catch {
        // already starting or running
      }
    }
  }

  if (fs.existsSync(REDIS_EXE)) {
    const sock = net.connect(56379, '127.0.0.1', () => sock.end());
    sock.on('error', () => {
      try {
        const child = cp.spawn(REDIS_EXE, ['cache.conf'], {
          cwd: RUNTIME_DIR,
          windowsHide: true,
          detached: true,
          stdio: 'ignore',
        });
        child.on('error', () => {});
        child.unref();
      } catch {
        // ignore optional redis launch error
      }
    });
  }
}

let dbProvisioned = false;

/**
 * Ensures the dedicated `world_history` PostgreSQL database exists on the
 * local PostgreSQL cluster (`127.0.0.1:55432`) and is owned by `fh_app`.
 * Never logs or exposes credentials.
 */
export async function ensureWorldHistoryDatabaseExists() {
  if (dbProvisioned) return;
  if (!fs.existsSync(PRIVATE_CFG_PATH)) return;
  try {
    const cfg = JSON.parse(fs.readFileSync(PRIVATE_CFG_PATH, 'utf8'));
    if (!cfg?.root) return;

    const adminClient = new pg.Client({
      connectionString: `postgres://fh_owner:${cfg.root}@127.0.0.1:55432/postgres`,
      connectionTimeoutMillis: 4000,
    });
    await adminClient.connect();
    try {
      const check = await adminClient.query(
        'SELECT 1 FROM pg_database WHERE datname = $1',
        [CHRONOS_PG_DATABASE]
      );
      if (check.rowCount === 0) {
        const safeDb = CHRONOS_PG_DATABASE.replace(/[^a-zA-Z0-9_]/g, '');
        await adminClient.query(
          `CREATE DATABASE ${safeDb} OWNER fh_app ENCODING 'UTF8'`
        );
        const whOwner = new pg.Client({
          connectionString: `postgres://fh_owner:${cfg.root}@127.0.0.1:55432/${safeDb}`,
          connectionTimeoutMillis: 4000,
        });
        await whOwner.connect();
        try {
          await whOwner.query(
            `GRANT ALL PRIVILEGES ON DATABASE ${safeDb} TO fh_app;`
          );
          await whOwner.query('ALTER SCHEMA public OWNER TO fh_app;');
          await whOwner.query('GRANT ALL ON SCHEMA public TO fh_app;');
        } finally {
          await whOwner.end();
        }
      }
      dbProvisioned = true;
    } finally {
      await adminClient.end();
    }
  } catch {
    // non-fatal if custom external DATABASE_URL is supplied
  }
}

/**
 * Resolves PostgreSQL & Redis connection URLs using the shared local PostgreSQL
 * cluster (`127.0.0.1:55432`) with a dedicated database `world_history`
 * (completely separate from database `footballheritage` of project "Lịch sử áo bóng đá").
 * Never prints or exposes passwords.
 */
export function autoConfigureLocalPostgres() {
  if (
    process.env.CHRONOS_DATABASE_URL &&
    process.env.CHRONOS_DATABASE_URL.includes('127.0.0.1:55432/footballheritage')
  ) {
    process.env.CHRONOS_DATABASE_URL = process.env.CHRONOS_DATABASE_URL.replace(
      '127.0.0.1:55432/footballheritage',
      `127.0.0.1:55432/${CHRONOS_PG_DATABASE}`
    );
  }

  if (!process.env.CHRONOS_DATABASE_URL && process.env.DATABASE_URL) {
    process.env.CHRONOS_DATABASE_URL = process.env.DATABASE_URL;
  }

  if (!process.env.CHRONOS_DATABASE_URL && fs.existsSync(PRIVATE_CFG_PATH)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(PRIVATE_CFG_PATH, 'utf8'));
      if (cfg?.app) {
        process.env.CHRONOS_DATABASE_URL = `postgres://fh_app:${cfg.app}@127.0.0.1:55432/${CHRONOS_PG_DATABASE}`;
      }
      if (cfg?.cache && !process.env.CHRONOS_REDIS_URL) {
        process.env.CHRONOS_REDIS_URL = `redis://:${cfg.cache}@127.0.0.1:56379/0`;
      }
      ensureLocalRuntimeStarted();
    } catch {
      // ignore malformed config
    }
  }

  return {
    configured: Boolean(process.env.CHRONOS_DATABASE_URL),
    databaseDisplay: CHRONOS_PG_DATABASE,
    schema: CHRONOS_PG_SCHEMA,
    hostDisplay: '127.0.0.1:55432',
    redisConfigured: Boolean(process.env.CHRONOS_REDIS_URL),
  };
}
