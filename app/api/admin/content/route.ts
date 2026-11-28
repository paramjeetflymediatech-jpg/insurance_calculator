import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { hasAdminSession } from '../../../../src/lib/adminSession';
import { getSiteContent, isSiteContent, saveSiteContent } from '../../../../src/lib/siteContent';

export const runtime = 'nodejs';

export async function GET() {
  if (!await hasAdminSession()) return NextResponse.json({ error: 'Sign in to manage site content.' }, { status: 401 });
  return NextResponse.json(await getSiteContent(), { headers: { 'Cache-Control': 'no-store' } });
}

export async function PUT(request: Request) {
  if (!await hasAdminSession()) return NextResponse.json({ error: 'Sign in to manage site content.' }, { status: 401 });
  let content: unknown;
  try {
    content = await request.json();
  } catch {
    return NextResponse.json({ error: 'The content could not be read.' }, { status: 400 });
  }
  if (!isSiteContent(content)) return NextResponse.json({ error: 'Some fields are missing or invalid. Check article slugs and required fields.' }, { status: 400 });

  try {
    await saveSiteContent(content);
  } catch {
    return NextResponse.json({ error: 'The content file could not be updated. Check that the app folder is writable on the server.' }, { status: 500 });
  }

  revalidatePath('/');
  revalidatePath('/contact');
  revalidatePath('/insurance/[slug]', 'page');
  revalidatePath('/blogs');
  revalidatePath('/blogs/[slug]', 'page');
  return NextResponse.json({ ok: true });
}
