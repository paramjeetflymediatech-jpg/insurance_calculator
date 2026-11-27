import { NextResponse } from 'next/server';
import { adminCookieOptions } from '../../../../src/lib/adminSession';

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set('insure_horizons_admin', '', adminCookieOptions(0));
  return response;
}
