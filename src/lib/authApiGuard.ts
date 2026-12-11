import { NextResponse } from 'next/server';
import { getServerSession } from './auth';
import { isDatabaseConfigured } from './dbPool';

export async function requireAuthenticatedUser(): Promise<
  | { user: { id: string; name: string; email: string }; errorResponse: null }
  | { user: null; errorResponse: NextResponse }
> {
  if (!isDatabaseConfigured()) {
    return {
      user: null,
      errorResponse: NextResponse.json(
        { error: 'Member database is not configured yet.' },
        { status: 503 }
      ),
    };
  }

  const session = await getServerSession();
  if (!session?.user?.id) {
    return {
      user: null,
      errorResponse: NextResponse.json({ error: 'Please sign in first.' }, { status: 401 }),
    };
  }

  return {
    user: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
    },
    errorResponse: null,
  };
}
