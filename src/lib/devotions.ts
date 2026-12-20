export type DevotionTabId = 'manna' | 'songs' | 'morning' | 'promise';

export interface DevotionTabConfig {
  id: DevotionTabId;
  label: string;
  cmsType: string;
  subtitle: string;
}

export const DEVOTION_TABS: DevotionTabConfig[] = [
  {
    id: 'manna',
    label: 'Daily Heavenly Manna',
    cmsType: 'Daily Heavenly Manna',
    subtitle: 'Daily spiritual nourishment & Scripture meditation',
  },
  {
    id: 'songs',
    label: 'Songs in the Night',
    cmsType: 'Songs in the Night',
    subtitle: 'Evening comfort and reflection in the Word',
  },
  {
    id: 'morning',
    label: 'Morning Devotions',
    cmsType: 'Morning Devotions',
    subtitle: 'Start your morning anchored in biblical truth',
  },
  {
    id: 'promise',
    label: 'Precious Promise',
    cmsType: 'Precious Promise',
    subtitle: 'Claiming God’s faithful promises each day of the year',
  },
];

export interface DevotionLanguageOption {
  code: string;
  label: string;
}

export const DEVOTION_LANGUAGES: DevotionLanguageOption[] = [
  { code: 'en', label: 'English' },
  { code: 'kn', label: 'Kannada' },
  { code: 'ta', label: 'Tamil' },
  { code: 'te', label: 'Telugu' },
  { code: 'hi', label: 'Hindi' },
  { code: 'ne', label: 'Nepali' },
  { code: 'ml', label: 'Malayalam' },
];

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export interface DevotionDayEntry {
  day: number;
  title: string;
  scripture?: string | null;
  verseText?: string | null;
  content: string;
}

export interface DevotionMonthlyPack {
  devotionType: string;
  language: string;
  month: number;
  days: DevotionDayEntry[];
}

export function normalizeLanguageCode(input?: string | null): string {
  if (!input) return 'en';
  const clean = input.trim().toLowerCase();
  const byCode = DEVOTION_LANGUAGES.find((l) => l.code === clean);
  if (byCode) return byCode.code;
  const byLabel = DEVOTION_LANGUAGES.find((l) => l.label.toLowerCase() === clean);
  return byLabel ? byLabel.code : 'en';
}

export function languageLabelFromCode(code: string): string {
  return DEVOTION_LANGUAGES.find((l) => l.code === code)?.label || 'English';
}

export function clampMonthDay(month: number, day: number): { month: number; day: number } {
  const m = Math.min(12, Math.max(1, Math.floor(month) || 1));
  const maxD = DAYS_IN_MONTH[m - 1] || 31;
  const d = Math.min(maxD, Math.max(1, Math.floor(day) || 1));
  return { month: m, day: d };
}

export function stepDevotionDate(
  month: number,
  day: number,
  delta: -1 | 1
): { month: number; day: number } {
  if (delta === 1) {
    const maxD = DAYS_IN_MONTH[month - 1] || 31;
    if (day < maxD) return { month, day: day + 1 };
    const nextMonth = month === 12 ? 1 : month + 1;
    return { month: nextMonth, day: 1 };
  }
  if (day > 1) return { month, day: day - 1 };
  const prevMonth = month === 1 ? 12 : month - 1;
  return { month: prevMonth, day: DAYS_IN_MONTH[prevMonth - 1] || 31 };
}
