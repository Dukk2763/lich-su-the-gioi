export interface PgTableMeta {
  id: string;
  qualifiedName: string;
  label: string;
  group: string;
  count: number;
  listColumns: string[];
  searchColumns: string[];
  filterColumn: string | null;
  filterOptions: string[];
  jsonColumns: string[];
}

export interface PgClusterDatabaseInfo {
  database: string;
  owner: string;
  size: string;
  projectNote: string;
}

export interface PgDatabaseStatus {
  ok?: boolean;
  enabled: boolean;
  connected: boolean;
  host?: string;
  database?: string;
  databaseSize?: string;
  serverVersion?: string;
  schema: string;
  clusterDatabases?: PgClusterDatabaseInfo[];
  redis?: {
    connected: boolean;
    namespace: string;
    activeKeys: number;
  };
  totalTables?: number;
  totalRows?: number;
  tables?: PgTableMeta[];
  counts?: Record<string, number>;
  error?: string;
}

export interface PgPaginatedTableResponse {
  ok: boolean;
  schema: string;
  table: string;
  label: string;
  page: number;
  limit: number;
  total: number;
  columns: string[];
  filterColumn: string | null;
  filterOptions: string[];
  items: Record<string, any>[];
  error?: string;
}

export async function fetchPgStatus(): Promise<PgDatabaseStatus> {
  try {
    const res = await fetch('/api/db/status');
    const json = await res.json();
    return json;
  } catch (err) {
    return {
      enabled: false,
      connected: false,
      database: 'world_history',
      schema: 'public',
      error: err instanceof Error ? err.message : 'Không kết nối được API PostgreSQL',
    };
  }
}

export async function fetchPgTableRows(
  tableId: string,
  params: { page?: number; limit?: number; q?: string; filter?: string } = {}
): Promise<PgPaginatedTableResponse> {
  const qs = new URLSearchParams();
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));
  if (params.q) qs.set('q', params.q);
  if (params.filter && params.filter !== 'ALL') qs.set('filter', params.filter);

  const res = await fetch(
    `/api/db/table/${encodeURIComponent(tableId)}?${qs.toString()}`
  );
  const json = await res.json();
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || 'Lỗi truy vấn bảng PostgreSQL');
  }
  return json;
}

export async function fetchPgRowDetail(
  tableId: string,
  rowId: string
): Promise<Record<string, any>> {
  const res = await fetch(
    `/api/db/table/${encodeURIComponent(tableId)}/${encodeURIComponent(rowId)}`
  );
  const json = await res.json();
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || 'Không tìm thấy bản ghi');
  }
  return json.item;
}

export async function upsertPgTableRow(
  tableId: string,
  record: Record<string, any>
): Promise<Record<string, any>> {
  const res = await fetch(`/api/db/table/${encodeURIComponent(tableId)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ record }),
  });
  const json = await res.json();
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || 'Lỗi lưu bản ghi PostgreSQL');
  }
  return json.item;
}

export async function deletePgTableRow(
  tableId: string,
  rowId: string
): Promise<boolean> {
  const res = await fetch(
    `/api/db/table/${encodeURIComponent(tableId)}/${encodeURIComponent(rowId)}`,
    { method: 'DELETE' }
  );
  const json = await res.json();
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || 'Lỗi xóa bản ghi PostgreSQL');
  }
  return Boolean(json.deleted);
}

export async function triggerPgReseed(): Promise<{
  ok: boolean;
  status: PgDatabaseStatus;
}> {
  const res = await fetch('/api/db/reseed', { method: 'POST' });
  const json = await res.json();
  if (!res.ok || json.ok === false) {
    throw new Error(json.error || 'Lỗi đồng bộ dữ liệu vào PostgreSQL');
  }
  return json;
}
