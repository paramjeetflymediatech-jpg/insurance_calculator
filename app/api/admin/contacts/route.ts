import { NextRequest, NextResponse } from 'next/server';
import { hasAdminSession } from '../../../../src/lib/adminSession';
import { getContactSubmissions, updateContactStatus } from '../../../../src/lib/db';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  if (!await hasAdminSession()) {
    return NextResponse.json({ error: 'Sign in to view contact submissions.' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') || undefined;
  const limit = parseInt(searchParams.get('limit') || '50', 10);
  const offset = parseInt(searchParams.get('offset') || '0', 10);

  try {
    const data = await getContactSubmissions({ status, limit, offset });
    return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Failed to retrieve contact submissions:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve contact submissions from the database.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!await hasAdminSession()) {
    return NextResponse.json({ error: 'Sign in to update contact submissions.' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = Number(body.id);
    const status = body.status as 'new' | 'contacted' | 'resolved' | 'archived';

    if (!id || !['new', 'contacted', 'resolved', 'archived'].includes(status)) {
      return NextResponse.json({ error: 'Valid id and status are required.' }, { status: 400 });
    }

    const updated = await updateContactStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: 'Submission not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to update contact submission:', error);
    return NextResponse.json(
      { error: 'Failed to update contact submission.' },
      { status: 500 }
    );
  }
}
