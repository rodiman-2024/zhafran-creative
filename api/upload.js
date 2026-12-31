import crypto from 'node:crypto';
import { ensureTables, getSql } from './_db.js';
import { getSessionFromRequest } from './_auth.js';

const ALLOWED_TYPES = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
  ['image/avif', 'avif'],
]);

const MAX_BYTES = 3 * 1024 * 1024; // 3 MB

export async function POST(request) {
  try {
    const session = getSessionFromRequest(request);
    if (!session) {
      return Response.json({ error: 'Silakan login terlebih dahulu.' }, { status: 401 });
    }

    const contentType = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const ext = ALLOWED_TYPES.get(contentType);
    if (!ext) {
      return Response.json(
        { error: 'Format gambar harus JPG, PNG, WebP, atau AVIF.' },
        { status: 400 }
      );
    }

    const rawName = request.headers.get('x-file-name') || 'image';
    const cleanName =
      rawName
        .replace(/\.[^.]+$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9-_]+/g, '-')
        .slice(0, 40) || 'image';

    const arrayBuffer = await request.arrayBuffer();
    if (arrayBuffer.byteLength === 0) {
      return Response.json({ error: 'File gambar kosong.' }, { status: 400 });
    }
    if (arrayBuffer.byteLength > MAX_BYTES) {
      return Response.json({ error: 'Ukuran gambar maksimal 3 MB.' }, { status: 413 });
    }

    const id = `${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;
    const base64 = Buffer.from(arrayBuffer).toString('base64');

    await ensureTables();
    const sql = getSql();
    await sql`
      INSERT INTO cms_media (id, content_type, file_name, data_base64)
      VALUES (${id}, ${contentType}, ${`${cleanName}.${ext}`}, ${base64})
    `;

    return Response.json(
      { ok: true, id, url: `/api/media?id=${encodeURIComponent(id)}` },
      { status: 200 }
    );
  } catch (err) {
    console.error('[api/upload POST]', err);
    return Response.json({ error: 'Gagal mengunggah gambar.' }, { status: 500 });
  }
}
