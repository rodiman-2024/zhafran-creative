import fs from 'node:fs/promises';
import path from 'node:path';
import { ensureTables, getSql } from './_db.js';
import { getSessionFromRequest } from './_auth.js';

const CONTENT_KEY = 'site';

async function loadDefaultContent() {
  const defaultPath = path.join(process.cwd(), 'data', 'default-content.json');
  const raw = await fs.readFile(defaultPath, 'utf8');
  return JSON.parse(raw);
}

export async function GET() {
  try {
    if (process.env.DATABASE_URL || process.env.POSTGRES_URL) {
      await ensureTables();
      const sql = getSql();
      const rows = await sql`
        SELECT data, updated_at, updated_by
        FROM cms_content
        WHERE key = ${CONTENT_KEY}
        LIMIT 1
      `;
      if (rows.length > 0 && rows[0].data) {
        return Response.json(rows[0].data, {
          status: 200,
          headers: {
            'Cache-Control': 'no-store, max-age=0',
            'X-CMS-Source': 'neon-postgres',
          },
        });
      }
    }

    const fallback = await loadDefaultContent();
    return Response.json(fallback, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'X-CMS-Source': 'default-json',
      },
    });
  } catch (err) {
    console.error('[api/content GET]', err);
    try {
      const fallback = await loadDefaultContent();
      return Response.json(fallback, {
        status: 200,
        headers: { 'Cache-Control': 'no-store', 'X-CMS-Source': 'error-fallback' },
      });
    } catch {
      return Response.json({ error: 'Failed to load CMS content' }, { status: 500 });
    }
  }
}

export async function PUT(request) {
  try {
    const session = getSessionFromRequest(request);
    if (!session) {
      return Response.json({ error: 'Sesi habis. Silakan login kembali.' }, { status: 401 });
    }

    const payload = await request.json().catch(() => null);
    if (!payload || typeof payload !== 'object' || !payload.general || !payload.hero) {
      return Response.json({ error: 'Format data CMS tidak valid.' }, { status: 400 });
    }

    payload.updatedAt = new Date().toISOString();
    payload.updatedBy = session.email;

    await ensureTables();
    const sql = getSql();
    await sql`
      INSERT INTO cms_content (key, data, updated_at, updated_by)
      VALUES (${CONTENT_KEY}, ${JSON.stringify(payload)}::jsonb, NOW(), ${session.email})
      ON CONFLICT (key) DO UPDATE SET
        data = EXCLUDED.data,
        updated_at = NOW(),
        updated_by = EXCLUDED.updated_by
    `;

    return Response.json(
      {
        ok: true,
        updatedAt: payload.updatedAt,
      },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('[api/content PUT]', err);
    return Response.json({ error: 'Gagal menyimpan konten ke database.' }, { status: 500 });
  }
}
