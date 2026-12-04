/**
 * Shared language constants and auto-detection helpers used across
 * Videos, Bible Lessons, Sacred Images, and automated importers.
 */

export const BASE_MINISTRY_LANGUAGES = [
  'Nepali',
  'Kannada',
  'English',
  'Tamil',
  'Telugu',
  'Hindi',
  'Malayalam',
] as const;

/**
 * Auto-detects a language from a title/folder/description string
 * in English or native script.
 */
export function detectLanguageFromText(text?: string | null): string | null {
  if (!text || typeof text !== 'string') return null;
  const lower = text.toLowerCase();
  if (lower.includes('nepali') || text.includes('नेपाली')) return 'Nepali';
  if (lower.includes('kannada') || text.includes('ಕನ್ನಡ')) return 'Kannada';
  if (lower.includes('tamil') || text.includes('தமிழ்')) return 'Tamil';
  if (lower.includes('telugu') || text.includes('తెలుగు')) return 'Telugu';
  if (lower.includes('hindi') || text.includes('हिंदी') || text.includes('हिन्दी')) return 'Hindi';
  if (lower.includes('malayalam') || text.includes('മലയാളം')) return 'Malayalam';
  if (lower.includes('english')) return 'English';
  return null;
}

/**
 * Merges the base ministry languages with any custom languages
 * present in CMS items so every added language appears dynamically.
 */
export function mergeAvailableLanguages(
  itemLanguages: (string | null | undefined)[]
): string[] {
  const fromItems = itemLanguages
    .map((lang) => (typeof lang === 'string' ? lang.trim() : ''))
    .filter(Boolean);
  return Array.from(new Set([...BASE_MINISTRY_LANGUAGES, ...fromItems])).filter(Boolean);
}
