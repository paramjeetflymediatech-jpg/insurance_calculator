import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const cookieName = 'insure_horizons_admin';
const sessionLengthSeconds = 60 * 60 * 8;

function sessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || '';
}

function sign(payload: string) {
  return createHmac('sha256', sessionSecret()).update(payload).digest('hex');
}

export async function createAdminSession() {
  const expires = Math.floor(Date.now() / 1000) + sessionLengthSeconds;
  const payload = String(expires);
  return {
    name: cookieName,
    value: `${payload}.${sign(payload)}`,
    maxAge: sessionLengthSeconds
  };
}

export async function hasAdminSession() {
  if (!sessionSecret()) return false;
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  const [expires, signature] = token.split('.');
  if (!expires || !signature || Number(expires) <= Math.floor(Date.now() / 1000)) return false;
  const expected = Buffer.from(sign(expires));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function adminCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    path: '/',
    maxAge
  };
}
