'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Globe,
  RotateCcw,
  Sun,
  Moon,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import {
  DEVOTION_TABS,
  DEVOTION_LANGUAGES,
  MONTH_NAMES,
  DAYS_IN_MONTH,
  DevotionTabId,
  DevotionMonthlyPack,
  clampMonthDay,
  stepDevotionDate,
  normalizeLanguageCode,
  languageLabelFromCode,
} from '@/lib/devotions';

interface DevotionsExplorerProps {
  packs: DevotionMonthlyPack[];
  initialMonth?: number;
  initialDay?: number;
  initialLang?: string;
  initialTab?: DevotionTabId;
}

const TAB_ICONS: Record<DevotionTabId, React.ReactNode> = {
  manna: <BookOpen className="w-4 h-4" />,
  songs: <Moon className="w-4 h-4" />,
  morning: <Sun className="w-4 h-4" />,
  promise: <Sparkles className="w-4 h-4" />,
};

export default function DevotionsExplorer({
  packs,
  initialMonth,
  initialDay,
  initialLang = 'en',
  initialTab = 'manna',
}: DevotionsExplorerProps) {
  const today = useMemo(() => {
    const now = new Date();
    return { month: now.getMonth() + 1, day: now.getDate() };
  }, []);

  const startDate = clampMonthDay(
    initialMonth ?? today.month,
    initialDay ?? today.day
  );

  const [month, setMonth] = useState<number>(startDate.month);
  const [day, setDay] = useState<number>(startDate.day);
  const [langCode, setLangCode] = useState<string>(normalizeLanguageCode(initialLang));
  const [activeTab, setActiveTab] = useState<DevotionTabId>(initialTab);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');

  // Sync URL query params (?mn=12&dn=20&lang=en&tab=manna) cleanly
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    params.set('mn', String(month));
    params.set('dn', String(day));
    params.set('lang', langCode);
    params.set('tab', activeTab);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, '', newUrl);
  }, [month, day, langCode, activeTab]);

  const currentTabConfig =
    DEVOTION_TABS.find((t) => t.id === activeTab) || DEVOTION_TABS[0];
  const currentLangLabel = languageLabelFromCode(langCode);

  // Match the selected Devotion Type + Language + Month
  const activePack = useMemo(() => {
    return packs.find(
      (p) =>
        p.devotionType.toLowerCase() === currentTabConfig.cmsType.toLowerCase() &&
        p.language.toLowerCase() === currentLangLabel.toLowerCase() &&
        Number(p.month) === month
    );
  }, [packs, currentTabConfig.cmsType, currentLangLabel, month]);

  const currentEntry = useMemo(() => {
    return activePack?.days?.find((d) => Number(d.day) === day) || null;
  }, [activePack, day]);

  // Days in the selected month that actually have content for quick indicator dots
  const populatedDays = useMemo(() => {
    const set = new Set<number>();
    activePack?.days?.forEach((d) => {
      if (d.content && d.content.trim()) {
        set.add(Number(d.day));
      }
    });
    return set;
  }, [activePack]);

  const daysCount = DAYS_IN_MONTH[month - 1] || 31;

  const handleBack = () => {
    const prev = stepDevotionDate(month, day, -1);
    setMonth(prev.month);
    setDay(prev.day);
  };

  const handleNext = () => {
    const next = stepDevotionDate(month, day, 1);
    setMonth(next.month);
    setDay(next.day);
  };

  const handleToday = () => {
    const clamped = clampMonthDay(today.month, today.day);
    setMonth(clamped.month);
    setDay(clamped.day);
  };

  const textSizeClass =
    fontScale === 'sm'
      ? 'text-sm leading-relaxed'
      : fontScale === 'lg'
        ? 'text-lg leading-loose'
        : 'text-base leading-relaxed';

  return (
    <div className="space-y-6">
      {/* 1. Top Bar: Devotion Tabs + Language Switcher */}
      <section className="bg-card border border-border rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* 4 Devotional Tabs */}
          <div
            role="tablist"
            aria-label="Devotional Books"
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
          >
            {DEVOTION_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'bg-muted/70 text-foreground hover:bg-muted border border-border/60'
                  }`}
                >
                  {TAB_ICONS[tab.id]}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Language Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <Globe className="w-4 h-4 text-tertiary shrink-0" />
            <label htmlFor="devotion-lang" className="text-xs font-bold text-primary uppercase tracking-wider">
              Language:
            </label>
            <select
              id="devotion-lang"
              value={langCode}
              onChange={(e) => setLangCode(e.target.value)}
              className="px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {DEVOTION_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* 2. Main Split Layout: Reading Pane (8 cols) + 365-Day Calendar Sidebar (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Reading Pane */}
        <article className="lg:col-span-8 bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          {/* Date & Navigation Header */}
          <div className="bg-gradient-to-r from-[#163B6C] to-[#1D4E89] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#F3CF7A]">
                {currentTabConfig.label} • {currentLangLabel}
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold mt-1">
                {MONTH_NAMES[month - 1]} {day}
              </h2>
              <p className="text-xs text-white/80 mt-0.5">{currentTabConfig.subtitle}</p>
            </div>

            {/* Back / Today / Next Controls + Text Size */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Back
              </button>
              <button
                type="button"
                onClick={handleToday}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F3CF7A] text-[#0F294D] hover:bg-[#F7DC94] text-xs font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Today
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors cursor-pointer"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              {/* Font size toggle */}
              <div className="flex items-center rounded-lg bg-white/10 p-0.5 ml-1">
                {(['sm', 'md', 'lg'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontScale(sz)}
                    className={`px-2 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer ${
                      fontScale === sz
                        ? 'bg-white text-[#163B6C]'
                        : 'text-white/80 hover:text-white'
                    }`}
                    aria-label={`Text size ${sz}`}
                  >
                    {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Devotional Content Body */}
          <div className="p-6 sm:p-8">
            {currentEntry ? (
              <div className="space-y-6">
                {currentEntry.title && (
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-primary">
                    {currentEntry.title}
                  </h3>
                )}

                {(currentEntry.scripture || currentEntry.verseText) && (
                  <blockquote className="rounded-xl bg-muted/60 border-l-4 border-tertiary p-4 sm:p-5 space-y-2">
                    {currentEntry.verseText && (
                      <p className="font-heading italic text-foreground text-base sm:text-lg leading-relaxed">
                        &ldquo;{currentEntry.verseText}&rdquo;
                      </p>
                    )}
                    {currentEntry.scripture && (
                      <footer className="text-xs font-bold uppercase tracking-wider text-tertiary">
                        — {currentEntry.scripture}
                      </footer>
                    )}
                  </blockquote>
                )}

                <div className={`text-foreground/90 whitespace-pre-line font-sans ${textSizeClass}`}>
                  {currentEntry.content}
                </div>
              </div>
            ) : (
              <div className="py-14 px-4 text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-full bg-muted flex items-center justify-center text-tertiary">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-heading font-bold text-primary">
                  Devotion Not Yet Added for {MONTH_NAMES[month - 1]} {day}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  No entry has been published yet for{' '}
                  <span className="font-semibold text-foreground">{currentTabConfig.label}</span> in{' '}
                  <span className="font-semibold text-foreground">{currentLangLabel}</span> on this date.
                  Add or edit it anytime in TinaCMS under{' '}
                  <span className="font-semibold">Devotions (365 Days)</span>.
                </p>
              </div>
            )}
          </div>
        </article>

        {/* 365-Day Calendar Picker Sidebar */}
        <aside className="lg:col-span-4 bg-card border border-border rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-tertiary" />
              <h3 className="text-sm font-heading font-bold text-primary">
                365-Day Calendar
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-muted-foreground">
              {MONTH_NAMES[month - 1]}
            </span>
          </div>

          {/* Month Selector */}
          <div>
            <label htmlFor="devotion-month" className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5">
              Select Month
            </label>
            <select
              id="devotion-month"
              value={month}
              onChange={(e) => {
                const nextMonth = Number(e.target.value);
                const clamped = clampMonthDay(nextMonth, day);
                setMonth(clamped.month);
                setDay(clamped.day);
              }}
              className="w-full px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {MONTH_NAMES.map((mName, idx) => (
                <option key={mName} value={idx + 1}>
                  {idx + 1}. {mName}
                </option>
              ))}
            </select>
          </div>

          {/* Day Grid (1..31) */}
          <div>
            <span className="block text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Select Day
            </span>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: daysCount }, (_, i) => i + 1).map((d) => {
                const isSelected = d === day;
                const hasContent = populatedDays.has(d);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDay(d)}
                    className={`relative h-9 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-center ${
                      isSelected
                        ? 'bg-primary text-primary-foreground shadow-sm ring-2 ring-tertiary/50'
                        : hasContent
                          ? 'bg-muted/80 text-primary hover:bg-primary/15 border border-primary/25'
                          : 'bg-background text-muted-foreground hover:bg-muted border border-border/60'
                    }`}
                    title={`${MONTH_NAMES[month - 1]} ${d}${hasContent ? ' (Available)' : ''}`}
                  >
                    {d}
                    {hasContent && !isSelected && (
                      <span className="absolute bottom-1 w-1 h-1 rounded-full bg-tertiary" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground pt-2 border-t border-border/60 leading-relaxed">
            Dates with a gold dot have a devotional reading published in{' '}
            <span className="font-semibold text-foreground">{currentLangLabel}</span>.
          </p>
        </aside>
      </div>
    </div>
  );
}
