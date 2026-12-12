import { client } from '../../tina/__generated__/client';
import { GlobalSettings, globalSettings, normalizeGlobalSettings } from './navConfig';

/**
 * Fetches latest global settings from TinaCMS with short ISR revalidation,
 * falling back cleanly to bundled content/global/index.json defaults.
 */
export async function getLiveGlobalSettings(): Promise<GlobalSettings> {
  try {
    const res = await client.queries.global(
      { relativePath: 'index.json' },
      { fetchOptions: { next: { revalidate: 60 } } }
    );
    if (res?.data?.global) {
      return normalizeGlobalSettings(res.data.global as unknown as Record<string, unknown>);
    }
  } catch {
    // Fallback gracefully to bundled JSON defaults
  }
  return globalSettings;
}
