import { client } from '../../tina/__generated__/client';
import { GlobalSettings, globalSettings, normalizeGlobalSettings } from './navConfig';
import { cachedTinaQuery } from './cachedTina';

/**
 * Fetches latest global settings from TinaCMS with 60s ISR caching
 * via unstable_cache so RootLayout and Footer never trigger dynamic SSR bailout.
 */
export async function getLiveGlobalSettings(): Promise<GlobalSettings> {
  try {
    const res = await cachedTinaQuery(
      ['global-settings'],
      () => client.queries.global({ relativePath: 'index.json' }),
      60
    );
    if (res?.data?.global) {
      return normalizeGlobalSettings(res.data.global as unknown as Record<string, unknown>);
    }
  } catch {
    // Fallback gracefully to bundled JSON defaults
  }
  return globalSettings;
}
