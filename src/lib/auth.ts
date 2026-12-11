import { betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
import { headers } from 'next/headers';
import { getPgPool, isDatabaseConfigured } from './dbPool';

export function isGoogleAuthEnabled(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

const trustedOrigins = [
  'https://jesuslovesministries.co.in',
  'https://www.jesuslovesministries.co.in',
  'http://localhost:3000',
  'https://*.vercel.app',
  process.env.NEXT_PUBLIC_SITE_URL?.trim(),
  process.env.BETTER_AUTH_URL?.trim(),
].filter((origin): origin is string => Boolean(origin));

export const auth = betterAuth({
  database: getPgPool(),
  secret:
    process.env.BETTER_AUTH_SECRET?.trim() ||
    'dev-placeholder-secret-replace-in-production-env-var-32chars',
  baseURL: process.env.BETTER_AUTH_URL?.trim() || undefined,
  trustedOrigins,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  ...(isGoogleAuthEnabled()
    ? {
        socialProviders: {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID!.trim(),
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
          },
        },
      }
    : {}),
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 300,
    },
  },
  plugins: [nextCookies()],
});

export async function getServerSession() {
  if (!isDatabaseConfigured()) {
    return null;
  }
  try {
    return await auth.api.getSession({
      headers: headers(),
    });
  } catch {
    return null;
  }
}
