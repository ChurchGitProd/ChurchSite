import { unstable_cache } from 'next/cache';

/**
 * Caches TinaCloud GraphQL responses for `revalidateSeconds` (default 3600s / 1 hour)
 * so routes stay fast at runtime without hammering origin or TinaCloud.
 */
export function cachedTinaQuery<T>(
  keyParts: string[],
  loader: () => Promise<T>,
  revalidateSeconds = 3600
): Promise<T> {
  return unstable_cache(loader, keyParts, { revalidate: revalidateSeconds })();
}
