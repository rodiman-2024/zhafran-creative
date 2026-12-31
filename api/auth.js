import {
  buildClearSessionCookie,
  buildSessionCookie,
  createSessionToken,
  getAdminCredentials,
  getSessionFromRequest,
  safeEqual,
} from './_auth.js';

export async function GET(request) {
  try {
    const session = getSessionFromRequest(request);
    if (!session) {
      return Response.json(
        { authenticated: false },
        { status: 200, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    return Response.json(
      { authenticated: true, email: session.email },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('[api/auth GET]', err);
    return Response.json({ error: 'Authentication check failed' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || !body.email || !body.password) {
      return Response.json({ error: 'Email dan password wajib diisi.' }, { status: 400 });
    }

    const creds = getAdminCredentials();
    const emailOk = safeEqual(String(body.email).trim().toLowerCase(), creds.email);
    const passOk = safeEqual(String(body.password).trim(), creds.password);

    if (!emailOk || !passOk) {
      return Response.json({ error: 'Email atau password salah.' }, { status: 401 });
    }

    const token = createSessionToken(creds.email);
    return Response.json(
      { authenticated: true, email: creds.email },
      {
        status: 200,
        headers: {
          'Set-Cookie': buildSessionCookie(token),
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    console.error('[api/auth POST]', err);
    return Response.json({ error: 'Login failed' }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    return Response.json(
      { authenticated: false },
      {
        status: 200,
        headers: {
          'Set-Cookie': buildClearSessionCookie(),
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch (err) {
    console.error('[api/auth DELETE]', err);
    return Response.json({ error: 'Logout failed' }, { status: 500 });
  }
}
