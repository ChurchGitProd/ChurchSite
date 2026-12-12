import { unstable_cache } from 'next/cache';

/**
 * Caches TinaCloud GraphQL responses for `revalidateSeconds` (default 60s)
 * so `force-dynamic` routes stay fast at runtime without executing GraphQL
 * queries during `next build`.
 */
export function cachedTinaQuery<T>(
  keyParts: string[],
  loader: () => Promise<T>,
  revalidateSeconds = 60
): Promise<T> {
  return unstable_cache(loader, keyParts, { revalidate: revalidateSeconds })();
}
