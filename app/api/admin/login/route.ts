import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { adminCookieOptions, createAdminSession } from '../../../../src/lib/adminSession';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return NextResponse.json({ error: 'Set ADMIN_PASSWORD in the server environment to enable the content admin.' }, { status: 503 });
  }

  let password = '';
  try {
    const body = await request.json() as { password?: unknown };
    if (typeof body.password === 'string') password = body.password;
  } catch {
    return NextResponse.json({ error: 'Enter the admin password.' }, { status: 400 });
  }

  const expectedBytes = Buffer.from(expected);
  const suppliedBytes = Buffer.from(password);
  const valid = expectedBytes.length === suppliedBytes.length && timingSafeEqual(expectedBytes, suppliedBytes);
  if (!valid) return NextResponse.json({ error: 'The password is not correct.' }, { status: 401 });

  const session = await createAdminSession();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(session.name, session.value, adminCookieOptions(session.maxAge));
  return response;
}
