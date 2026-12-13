'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Search, ChevronLeft, ChevronRight, Globe, ListVideo } from 'lucide-react';
import VideoCard, { VideoCardData } from './VideoCard';
import { mergeAvailableLanguages } from '@/lib/languages';
import { getPaginationItems } from '@/lib/pagination';

interface VideosExplorerProps {
  videos: VideoCardData[];
  genres?: string[];
  searchPlaceholder?: string | null;
  lecturesTitle?: string | null;
}

const ITEMS_PER_PAGE = 6;

export default function VideosExplorer({
  videos,
  genres = [],
  searchPlaceholder,
  lecturesTitle,
}: VideosExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlaylist, setSelectedPlaylist] = useState('All Playlists');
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

  const displayLecturesTitle = lecturesTitle || 'All Lectures & Seminars';

  // Videos scoped by the selected language
  const languageScopedVideos = useMemo(
    () =>
      selectedLanguage === 'All Languages'
        ? videos
        : videos.filter((v) => v.language === selectedLanguage),
    [videos, selectedLanguage]
  );

  // Playlist options dynamically scoped to the selected language
  const playlistOptions = useMemo(
    () => [
      'All Playlists',
      ...Array.from(
        new Set(languageScopedVideos.map((v) => v.series).filter(Boolean))
      ).sort(),
    ],
    [languageScopedVideos]
  );

  // Genre item counts scoped to selected language & playlist
  const genreScopeVideos = useMemo(
    () =>
      selectedPlaylist === 'All Playlists'
        ? languageScopedVideos
        : languageScopedVideos.filter((v) => v.series === selectedPlaylist),
    [languageScopedVideos, selectedPlaylist]
  );

  const genreCounts = useMemo(() => {
    const map = new Map<string, number>();
    genreScopeVideos.forEach((v) => {
      if (v.genre) {
        map.set(v.genre, (map.get(v.genre) || 0) + 1);
      }
    });
    return map;
  }, [genreScopeVideos]);

  // Merge TinaCMS Biblical Genres with any genres referenced on videos
  const genreOptions = useMemo(() => {
    const set = new Set<string>(genres);
    videos.forEach((v) => {
      if (v.genre) set.add(v.genre);
    });
    return Array.from(set).sort();
  }, [genres, videos]);

  // Available languages dynamically derived from base list + whatever languages exist in videos
  const availableLanguages = useMemo(
    () => mergeAvailableLanguages(videos.map((v) => v.language)),
    [videos]
  );

  // Filter videos based on search, playlist, and language
  const filteredVideos = useMemo(() => {
    return videos.filter((item) => {
      // 1. Language Filter
      if (selectedLanguage !== 'All Languages') {
        if (item.language !== selectedLanguage) {
          return false;
        }
      }

      // 2. Playlist Filter
      if (selectedPlaylist !== 'All Playlists') {
        if (item.series !== selectedPlaylist) {
          return false;
        }
      }

      // 3. Genre Filter
      if (selectedGenre !== 'All Genres') {
        if (item.genre !== selectedGenre) {
          return false;
        }
      }

      // 4. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesScripture = item.scripture.toLowerCase().includes(q);
        const matchesPlaylist = item.series.toLowerCase().includes(q);
        const matchesGenre = item.genre ? item.genre.toLowerCase().includes(q) : false;
        const matchesDescription = item.description.toLowerCase().includes(q);
        const matchesLanguage = item.language ? item.language.toLowerCase().includes(q) : false;

        if (
          !matchesTitle &&
          !matchesScripture &&
          !matchesPlaylist &&
          !matchesGenre &&
          !matchesDescription &&
          !matchesLanguage
        ) {
          return false;
        }
      }

      return true;
    });
  }, [videos, searchQuery, selectedPlaylist, selectedLanguage, selectedGenre]);

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedVideos = filteredVideos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );
  const displayedCount = filteredVideos.length;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handlePlaylistChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPlaylist(e.target.value);
    setCurrentPage(1);
  };

  const applyLanguageSelection = (lang: string) => {
    setSelectedLanguage(lang);
    if (lang !== 'All Languages' && selectedPlaylist !== 'All Playlists') {
      const stillValid = videos.some(
        (v) => v.language === lang && v.series === selectedPlaylist
      );
      if (!stillValid) {
        setSelectedPlaylist('All Playlists');
      }
    }
    setCurrentPage(1);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    applyLanguageSelection(e.target.value);
  };

  const handleGenreChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedGenre(e.target.value);
    setCurrentPage(1);
  };

  const handleLanguageSelect = (lang: string) => {
    applyLanguageSelection(lang);
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedPlaylist('All Playlists');
    setSelectedLanguage('All Languages');
    setSelectedGenre('All Genres');
    setCurrentPage(1);
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedPlaylist !== 'All Playlists' ||
    selectedLanguage !== 'All Languages' ||
    selectedGenre !== 'All Genres';

  return (
    <div className="space-y-4">
      {/* 1. Categorization by 6 Languages Bar */}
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
              onClick={() => handleLanguageSelect('All Languages')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all ${
                selectedLanguage === 'All Languages'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60'
              }`}
            >
              All Languages ({videos.length})
            </button>
            {availableLanguages.map((lang) => {
              const count = videos.filter((v) => v.language === lang).length;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageSelect(lang)}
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

      {/* 2. Search & Playlist / Speaker Filter Toolbar */}
      <section className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:flex-initial">
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={searchPlaceholder || 'Search videos, playlists, languages...'}
                className="w-full sm:w-72 pl-9 pr-4 py-2 text-xs rounded border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
              />
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-muted-foreground" />
            </div>

            {/* 1. Playlist Filter Dropdown */}
            <div className="relative">
              <select
                value={selectedPlaylist}
                onChange={handlePlaylistChange}
                aria-label="Filter by Playlist"
                className="px-3 py-2 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-sm cursor-pointer"
              >
                {playlistOptions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Language Filter Dropdown */}
            <div className="relative">
              <select
                value={selectedLanguage}
                onChange={handleLanguageChange}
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
                onChange={handleGenreChange}
                aria-label="Filter by Genre"
                className="px-3 py-2 text-xs rounded border border-border bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-sm cursor-pointer"
              >
                <option value="All Genres">All Genres</option>
                {genreOptions.map((g) => {
                  const count = genreCounts.get(g) || 0;
                  return (
                    <option key={g} value={g}>
                      {g} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-2.5 py-1.5 text-xs text-tertiary hover:text-primary border border-border rounded bg-muted/60 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Results Counter */}
          <div className="text-xs text-muted-foreground self-start md:self-auto">
            Showing{' '}
            <span className="font-bold text-primary">{displayedCount}</span> of{' '}
            <span className="font-bold">{videos.length}</span> videos
          </div>
        </div>
      </section>

      {/* Video Grid Section */}
      <section className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h3 className="text-xl font-heading font-bold text-primary flex items-center gap-2">
            <ListVideo className="w-5 h-5 text-tertiary" />
            <span>{displayLecturesTitle}</span>
          </h3>
          {(selectedLanguage !== 'All Languages' ||
            selectedPlaylist !== 'All Playlists' ||
            selectedGenre !== 'All Genres') && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
              <span>Filtering by:</span>
              {selectedLanguage !== 'All Languages' && (
                <span className="px-2 py-0.5 bg-primary/10 text-primary font-bold rounded">
                  {selectedLanguage}
                </span>
              )}
              {selectedPlaylist !== 'All Playlists' && (
                <span className="px-2 py-0.5 bg-tertiary/15 text-tertiary font-bold rounded">
                  {selectedPlaylist}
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {paginatedVideos.length > 0 ? (
            paginatedVideos.map((video) => (
              <VideoCard key={video.slug} video={video} />
            ))
          ) : (
            <div className="col-span-full bg-card border border-border rounded-xl p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-primary">
                No lecture videos match your criteria.
              </p>
              <p className="text-xs text-muted-foreground">
                Try selecting a different language, playlist, or clearing the search terms.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-block px-4 py-2 text-xs font-bold text-primary-foreground bg-primary rounded hover:bg-primary/90 transition-all shadow-sm"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Pagination Controls */}
      {filteredVideos.length > 0 && (
        <nav
          aria-label="Pagination"
          className="flex items-center justify-between border-t border-border pt-6"
        >
          {/* Mobile View */}
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              type="button"
              disabled={safeCurrentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-4 py-2 border border-border text-xs font-semibold rounded bg-card hover:bg-muted text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safeCurrentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-4 py-2 border border-border text-xs font-semibold rounded bg-card hover:bg-muted text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>

          {/* Desktop View */}
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-muted-foreground">
                Showing{' '}
                <span className="font-medium text-primary">
                  {filteredVideos.length === 0 ? 0 : startIndex + 1}
                </span>{' '}
                to{' '}
                <span className="font-medium text-primary">
                  {Math.min(startIndex + ITEMS_PER_PAGE, filteredVideos.length)}
                </span>{' '}
                of{' '}
                <span className="font-medium">{filteredVideos.length}</span> videos
              </p>
            </div>

            <div>
              <span className="relative z-0 inline-flex rounded shadow-sm -space-x-px">
                {/* Previous Button */}
                <button
                  type="button"
                  aria-label="Previous Page"
                  disabled={safeCurrentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="relative inline-flex items-center px-2.5 py-1.5 rounded-l-md border border-border bg-card text-xs font-medium text-muted-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                {/* Page Number Buttons (windowed with ellipsis) */}
                {getPaginationItems(safeCurrentPage, totalPages).map((item, idx) => {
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
                  const isActive = item === safeCurrentPage;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCurrentPage(item)}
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

                {/* Next Button */}
                <button
                  type="button"
                  aria-label="Next Page"
                  disabled={safeCurrentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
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
