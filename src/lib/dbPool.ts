import { Pool } from 'pg';

const globalForPg = globalThis as unknown as {
  __churchSitePgPool?: Pool;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

/**
 * Returns a shared Postgres Pool instance. During build-time evaluation without
 * DATABASE_URL, a non-connecting fallback URI prevents module-init crashes.
 */
export function getPgPool(): Pool {
  if (!globalForPg.__churchSitePgPool) {
    const connectionString =
      process.env.DATABASE_URL?.trim() ||
      'postgresql://placeholder:placeholder@127.0.0.1:5432/placeholder';
    globalForPg.__churchSitePgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
    });
  }
  return globalForPg.__churchSitePgPool;
}

export function requirePgPool(): Pool {
  if (!isDatabaseConfigured()) {
    throw new Error('DATABASE_URL is not configured. Connect Neon Postgres to use authentication and saved library features.');
  }
  return getPgPool();
}
