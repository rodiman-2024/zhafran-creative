import { neon } from '@neondatabase/serverless';

let _sql = null;
let _tablesReady = false;

export function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not configured');
  }
  if (!_sql) {
    _sql = neon(url);
  }
  return _sql;
}

export async function ensureTables() {
  if (_tablesReady) return;
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS cms_content (
      key TEXT PRIMARY KEY,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_by TEXT
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS cms_media (
      id TEXT PRIMARY KEY,
      content_type TEXT NOT NULL,
      file_name TEXT NOT NULL,
      data_base64 TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  _tablesReady = true;
}
