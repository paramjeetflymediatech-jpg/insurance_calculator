import { NextRequest, NextResponse } from 'next/server';
import { saveContactSubmission } from '../../../src/lib/db';

export const runtime = 'nodejs';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON payload in request body.' },
        { status: 400 }
      );
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : null;
    const interest = typeof body.interest === 'string' ? body.interest.trim() : null;
    const message = typeof body.message === 'string' ? body.message.trim() : null;
    const source = typeof body.source === 'string' ? body.source.trim() : 'contact_page';

    // Validation
    if (!name) {
      return NextResponse.json(
        { error: 'Please provide your name.' },
        { status: 400 }
      );
    }

    if (name.length > 255) {
      return NextResponse.json(
        { error: 'Name must be 255 characters or fewer.' },
        { status: 400 }
      );
    }

    if (!email) {
      return NextResponse.json(
        { error: 'Please provide your email address.' },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 255) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (phone && phone.length > 50) {
      return NextResponse.json(
        { error: 'Phone number is too long.' },
        { status: 400 }
      );
    }

    if (interest && interest.length > 150) {
      return NextResponse.json(
        { error: 'Interest field is too long.' },
        { status: 400 }
      );
    }

    if (message && message.length > 5000) {
      return NextResponse.json(
        { error: 'Message must be 5000 characters or fewer.' },
        { status: 400 }
      );
    }

    // IP & User-Agent capture
    const forwarded = request.headers.get('x-forwarded-for');
    const ipAddress = forwarded ? forwarded.split(',')[0].trim() : request.headers.get('x-real-ip') || null;
    const userAgent = request.headers.get('user-agent') || null;

    // Save to MySQL
    const result = await saveContactSubmission({
      name,
      email,
      phone,
      interest,
      message,
      source,
      ip_address: ipAddress,
      user_agent: userAgent,
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your inquiry has been received. Our team will contact you shortly.',
        id: result.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Failed to save contact form submission:', error);
    return NextResponse.json(
      {
        error: 'Unable to submit your request at this time. Please try again or reach out to us by phone or email.',
      },
      { status: 500 }
    );
  }
}
