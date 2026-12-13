'use client';

import { useState, useMemo, useEffect } from 'react';
import LessonCard, { LessonCardData } from './LessonCard';
import { Search, Globe, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { mergeAvailableLanguages } from '@/lib/languages';
import { getPaginationItems } from '@/lib/pagination';

interface LessonsExplorerProps {
  lessons: LessonCardData[];
  genres?: string[];
  searchPlaceholder?: string;
}

const ITEMS_PER_PAGE = 6;

export default function LessonsExplorer({
  lessons,
  genres = [],
  searchPlaceholder = 'Search lessons, divisions, languages...',
}: LessonsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('All Divisions');
  const [selectedLanguage, setSelectedLanguage] = useState('All Languages');
  const [selectedGenre, setSelectedGenre] = useState('All Genres');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q) {
      setSearchQuery(q);
      setCurrentPage(1);
    }
  }, []);

  // Lessons scoped by the currently selected language
  const languageScopedLessons = useMemo(
    () =>
      selectedLanguage === 'All Languages'
        ? lessons
        : lessons.filter((l) => l.language === selectedLanguage),
    [lessons, selectedLanguage]
  );

  // Dynamically derive divisions available within the selected language
  const allDivisions = useMemo(() => {
    const set = new Set<string>();
    languageScopedLessons.forEach((l) => {
      if (l.division) set.add(l.division);
    });
    return Array.from(set).sort();
  }, [languageScopedLessons]);

  // Scope genre item counts by selected language and division
  const genreScopeLessons = useMemo(
    () =>
      selectedDivision === 'All Divisions'
        ? languageScopedLessons
        : languageScopedLessons.filter((l) => l.division === selectedDivision),
    [languageScopedLessons, selectedDivision]
  );

  const genreCounts = useMemo(() => {
    const map = new Map<string, number>();
    genreScopeLessons.forEach((l) => {
      if (l.genre) {
        map.set(l.genre, (map.get(l.genre) || 0) + 1);
      }
    });
    return map;
  }, [genreScopeLessons]);

  // Merge TinaCMS Biblical Genres with any genres referenced on lessons
  const allGenres = useMemo(() => {
    const set = new Set<string>(genres);
    lessons.forEach((l) => {
      if (l.genre) set.add(l.genre);
    });
    return Array.from(set).sort();
  }, [genres, lessons]);

  // Dynamically derive available languages from base list + all uploaded/imported lessons
  const availableLanguages = useMemo(
    () => mergeAvailableLanguages(lessons.map((l) => l.language)),
    [lessons]
  );

  // Filter lessons based on language, division, and search query
  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      // 1. Language filter
      if (selectedLanguage !== 'All Languages') {
        if (lesson.language !== selectedLanguage) {
          return false;
        }
      }

      // 2. Division filter
      if (selectedDivision !== 'All Divisions') {
        if (lesson.division !== selectedDivision) {
          return false;
        }
      }

      // 3. Genre filter
      if (selectedGenre !== 'All Genres') {
        if (lesson.genre !== selectedGenre) {
          return false;
        }
      }

      // 4. Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = lesson.title.toLowerCase().includes(q);
        const matchesDesc = lesson.description.toLowerCase().includes(q);
        const matchesRef = lesson.reference.toLowerCase().includes(q);
        const matchesTeacher = lesson.teacher.toLowerCase().includes(q);
        const matchesDiv = lesson.division.toLowerCase().includes(q);
        const matchesGenre = lesson.genre
          ? lesson.genre.toLowerCase().includes(q)
          : false;
        const matchesLanguage = lesson.language
          ? lesson.language.toLowerCase().includes(q)
          : false;

        if (
          !matchesTitle &&
          !matchesDesc &&
          !matchesRef &&
          !matchesTeacher &&
          !matchesDiv &&
          !matchesGenre &&
          !matchesLanguage
        ) {
          return false;
        }
      }

      return true;
    });
  }, [lessons, searchQuery, selectedDivision, selectedLanguage, selectedGenre]);

  const totalPages = Math.max(1, Math.ceil(filteredLessons.length / ITEMS_PER_PAGE));
  const validCurrentPage = Math.min(currentPage, totalPages);

  const paginatedLessons = useMemo(() => {
    const start = (validCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredLessons.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredLessons, validCurrentPage]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handleDivisionChange = (val: string) => {
    setSelectedDivision(val);
    setCurrentPage(1);
  };

  const handleLanguageChange = (val: string) => {
    setSelectedLanguage(val);
    if (val !== 'All Languages' && selectedDivision !== 'All Divisions') {
      const stillValid = lessons.some(
        (l) => l.language === val && l.division === selectedDivision
      );
      if (!stillValid) {
        setSelectedDivision('All Divisions');
      }
    }
    setCurrentPage(1);
  };

  const handleGenreChange = (val: string) => {
    setSelectedGenre(val);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDivision('All Divisions');
    setSelectedLanguage('All Languages');
    setSelectedGenre('All Genres');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedDivision !== 'All Divisions' ||
    selectedLanguage !== 'All Languages' ||
    selectedGenre !== 'All Genres';

  return (
    <div className="space-y-4">
      {/* 1. Categorization by Language Bar (matching Videos section) */}
      <section className="bg-card border border-border rounded-xl p-3.5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-tertiary shrink-0" />
            <span className="text-xs font-bold text-primary uppercase tracking-wider">
              Filter by Language:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleLanguageChange('All Languages')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all ${
                selectedLanguage === 'All Languages'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60'
              }`}
            >
              All Languages ({lessons.length})
            </button>
            {availableLanguages.map((lang) => {
              const count = lessons.filter((l) => l.language === lang).length;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 ${
                    selectedLanguage === lang
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60'
                  }`}
                >
                  <span>{lang}</span>
                  {count > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        selectedLanguage === lang
                          ? 'bg-primary-foreground/20 text-primary-foreground'
                          : 'bg-card text-muted-foreground border border-border/50'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Search & Dual Filter Toolbar (Divisions + Languages) */}
      <section className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:flex-initial">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full sm:w-72 pl-9 pr-4 py-2 text-xs rounded border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
              />
              <Search className="absolute left-3 top-2.5 text-muted-foreground w-4 h-4" />
            </div>

            {/* 1. Division / Series Filter Dropdown */}
            <div className="relative">
              <select
                value={selectedDivision}
                onChange={(e) => handleDivisionChange(e.target.value)}
                aria-label="Filter by Division"
                className="px-3 py-2 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-sm cursor-pointer"
              >
                <option value="All Divisions">All Divisions</option>
                {allDivisions.map((division) => (
                  <option key={division} value={division}>
                    {division}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Language Filter Dropdown */}
            <div className="relative">
              <select
                value={selectedLanguage}
                onChange={(e) => handleLanguageChange(e.target.value)}
                aria-label="Filter by Language"
                className="px-3 py-2 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-sm cursor-pointer"
              >
                <option value="All Languages">All Languages</option>
                {availableLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Genre Filter Dropdown */}
            <div className="relative">
              <select
                value={selectedGenre}
                onChange={(e) => handleGenreChange(e.target.value)}
                aria-label="Filter by Genre"
                className="px-3 py-2 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-sm cursor-pointer"
              >
                <option value="All Genres">All Genres</option>
                {allGenres.map((genre) => {
                  const count = genreCounts.get(genre) || 0;
                  return (
                    <option key={genre} value={genre}>
                      {genre} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-2.5 py-1.5 text-xs text-tertiary hover:text-primary border border-border rounded bg-muted/60 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Dynamic Counter */}
          <div className="text-xs text-muted-foreground self-start md:self-auto">
            Showing{' '}
            <span className="font-bold text-primary">{filteredLessons.length}</span> of{' '}
            <span className="font-bold">{lessons.length}</span> lessons
          </div>
        </div>
      </section>

      {/* 3. Lesson Grid Section */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-border pb-2 flex-wrap gap-2">
          <h3 className="text-xl font-heading font-bold text-primary flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-tertiary" />
            <span>All Bible Lessons &amp; PDFs</span>
          </h3>
          {(selectedLanguage !== 'All Languages' ||
            selectedDivision !== 'All Divisions' ||
            selectedGenre !== 'All Genres') && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
              <span>Filtering by:</span>
              {selectedLanguage !== 'All Languages' && (
                <span className="px-2 py-0.5 bg-primary/10 text-primary font-bold rounded">
                  {selectedLanguage}
                </span>
              )}
              {selectedDivision !== 'All Divisions' && (
                <span className="px-2 py-0.5 bg-tertiary/15 text-tertiary font-bold rounded">
                  {selectedDivision}
                </span>
              )}
              {selectedGenre !== 'All Genres' && (
                <span className="px-2 py-0.5 bg-primary/10 text-primary font-bold rounded">
                  {selectedGenre}
                </span>
              )}
            </div>
          )}
        </div>

        {paginatedLessons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedLessons.map((lesson) => (
              <LessonCard key={lesson.slug} lesson={lesson} />
            ))}
          </div>
        ) : (
          <div className="bg-card border border-border rounded-xl p-10 text-center space-y-3">
            <p className="text-sm font-heading font-bold text-primary">
              No lessons match your current filter criteria
            </p>
            <p className="text-xs text-muted-foreground">
              Try selecting a different language, division, or clearing your search query.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 bg-primary text-primary-foreground text-xs font-bold rounded hover:bg-primary/95 transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 4. Pagination Controls */}
      {filteredLessons.length > 0 && (
        <nav
          aria-label="Lessons pagination"
          className="flex items-center justify-between border-t border-border pt-6"
        >
          {/* Mobile Buttons */}
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              type="button"
              disabled={validCurrentPage <= 1}
              onClick={() => handlePageChange(validCurrentPage - 1)}
              className="px-4 py-2 border border-border text-xs font-semibold rounded bg-card hover:bg-muted text-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={validCurrentPage >= totalPages}
              onClick={() => handlePageChange(validCurrentPage + 1)}
              className="px-4 py-2 border border-border text-xs font-semibold rounded bg-card hover:bg-muted text-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>

          {/* Desktop Pagination */}
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-muted-foreground">
                Showing{' '}
                <span className="font-medium text-primary">
                  {(validCurrentPage - 1) * ITEMS_PER_PAGE + 1}
                </span>{' '}
                to{' '}
                <span className="font-medium text-primary">
                  {Math.min(validCurrentPage * ITEMS_PER_PAGE, filteredLessons.length)}
                </span>{' '}
                of <span className="font-medium">{filteredLessons.length}</span> lessons
              </p>
            </div>
            <div>
              <span className="relative z-0 inline-flex rounded shadow-sm -space-x-px">
                <button
                  type="button"
                  aria-label="Previous Page"
                  disabled={validCurrentPage <= 1}
                  onClick={() => handlePageChange(validCurrentPage - 1)}
                  className="relative inline-flex items-center px-2.5 py-1.5 rounded-l-md border border-border bg-card text-xs font-medium text-muted-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                {getPaginationItems(validCurrentPage, totalPages).map((item, idx) => {
                  if (item === 'ellipsis') {
                    return (
                      <span
                        key={`ellipsis-${idx}`}
                        className="relative inline-flex items-center px-2.5 py-1.5 border border-border bg-card text-xs font-medium text-muted-foreground select-none"
                      >
                        &hellip;
                      </span>
                    );
                  }
                  const isActive = item === validCurrentPage;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handlePageChange(item)}
                      className={`relative inline-flex items-center px-3 py-1.5 border text-xs font-medium transition-colors ${
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground font-bold z-10'
                          : 'border-border bg-card text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-label="Next Page"
                  disabled={validCurrentPage >= totalPages}
                  onClick={() => handlePageChange(validCurrentPage + 1)}
                  className="relative inline-flex items-center px-2.5 py-1.5 rounded-r-md border border-border bg-card text-xs font-medium text-muted-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </span>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
