import { ensureTables, getSql } from './_db.js';

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const id = (url.searchParams.get('id') || '').trim();
    if (!id || !/^[a-z0-9-]+$/i.test(id)) {
      return new Response('Not found', { status: 404 });
    }

    await ensureTables();
    const sql = getSql();
    const rows = await sql`
      SELECT content_type, data_base64
      FROM cms_media
      WHERE id = ${id}
      LIMIT 1
    `;

    if (rows.length === 0) {
      return new Response('Not found', { status: 404 });
    }

    const buffer = Buffer.from(rows[0].data_base64, 'base64');
    return new Response(buffer, {
      status: 200,
      headers: {
        'Content-Type': rows[0].content_type || 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    console.error('[api/media GET]', err);
    return new Response('Internal server error', { status: 500 });
  }
}
