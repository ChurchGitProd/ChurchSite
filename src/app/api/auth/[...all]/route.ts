import { NextRequest, NextResponse } from 'next/server';
import { toNextJsHandler } from 'better-auth/next-js';
import { auth } from '@/lib/auth';
import { isDatabaseConfigured } from '@/lib/dbPool';

const handler = toNextJsHandler(auth);

function unconfiguredResponse() {
  return NextResponse.json(
    { error: 'Authentication database is not configured yet. Set DATABASE_URL in Vercel / .env.local.' },
    { status: 503 }
  );
}

export async function GET(request: NextRequest) {
  if (!isDatabaseConfigured()) {
    return unconfiguredResponse();
  }
  return handler.GET(request);
}

export async function POST(request: NextRequest) {
  if (!isDatabaseConfigured()) {
    return unconfiguredResponse();
  }
  return handler.POST(request);
}
