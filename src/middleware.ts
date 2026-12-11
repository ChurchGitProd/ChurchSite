import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

export function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  if (!sessionCookie) {
    const signInUrl = new URL('/sign-in', request.url);
    const redirectTarget = `${request.nextUrl.pathname}${request.nextUrl.search}`;
    if (redirectTarget && redirectTarget !== '/') {
      signInUrl.searchParams.set('redirect', redirectTarget);
    }
    return NextResponse.redirect(signInUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/account/:path*'],
};
