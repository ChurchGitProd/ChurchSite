'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, BookmarkCheck, NotebookPen, Save, Trash2, Loader2, LogIn, Check } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import type { BookmarkItemType, NoteItemType } from '@/lib/memberDb';

interface MemberStudyPanelProps {
  itemType: BookmarkItemType;
  itemSlug: string;
  itemTitle: string;
  language?: string | null;
  href: string;
  allowNotes?: boolean;
}

export default function MemberStudyPanel({
  itemType,
  itemSlug,
  itemTitle,
  language,
  href,
  allowNotes = true,
}: MemberStudyPanelProps) {
  const { data: session, isPending } = authClient.useSession();
  const isSignedIn = Boolean(session?.user);

  const [bookmarked, setBookmarked] = useState(false);
  const [bookmarkBusy, setBookmarkBusy] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [savedNoteText, setSavedNoteText] = useState('');
  const [noteBusy, setNoteBusy] = useState(false);
  const [noteSavedFlash, setNoteSavedFlash] = useState(false);
  const [authPromptVisible, setAuthPromptVisible] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSignedIn) {
      setBookmarked(false);
      setNoteText('');
      setSavedNoteText('');
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const bmRes = await fetch(
          `/api/library/bookmarks?itemType=${encodeURIComponent(itemType)}&itemSlug=${encodeURIComponent(itemSlug)}`
        );
        if (!cancelled && bmRes.ok) {
          const data = await bmRes.json();
          setBookmarked(Boolean(data.bookmarked));
        }

        if (allowNotes && itemType !== 'image') {
          const noteRes = await fetch(
            `/api/library/notes?itemType=${encodeURIComponent(itemType)}&itemSlug=${encodeURIComponent(itemSlug)}`
          );
          if (!cancelled && noteRes.ok) {
            const data = await noteRes.json();
            const existing = data?.note?.noteText || '';
            setNoteText(existing);
            setSavedNoteText(existing);
            if (existing) setNotesOpen(true);
          }
        }
      } catch {
        // Silent fallback if network hiccups
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isSignedIn, itemType, itemSlug, allowNotes]);

  const handleToggleBookmark = async () => {
    setStatusError(null);
    if (!isSignedIn) {
      setAuthPromptVisible(true);
      return;
    }

    setBookmarkBusy(true);
    try {
      if (bookmarked) {
        const res = await fetch('/api/library/bookmarks', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ itemType, itemSlug }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          setStatusError(err.error || 'Could not remove bookmark.');
        } else {
          setBookmarked(false);
        }
      } else {
        const res = await fetch('/api/library/bookmarks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            itemType,
            itemSlug,
            title: itemTitle,
            language: language || null,
            href,
          }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          setStatusError(err.error || 'Could not save bookmark.');
        } else {
          setBookmarked(true);
        }
      }
    } catch {
      setStatusError('Unable to reach server. Please try again.');
    } finally {
      setBookmarkBusy(false);
    }
  };

  const handleOpenNotes = () => {
    setStatusError(null);
    if (!isSignedIn) {
      setAuthPromptVisible(true);
      return;
    }
    setNotesOpen((prev) => !prev);
  };

  const handleSaveNote = async () => {
    if (!isSignedIn || itemType === 'image') return;
    setStatusError(null);
    setNoteBusy(true);
    try {
      const res = await fetch('/api/library/notes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemType: itemType as NoteItemType,
          itemSlug,
          itemTitle,
          href,
          noteText,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setStatusError(err.error || 'Failed to save study note.');
      } else {
        setSavedNoteText(noteText.trim());
        setNoteSavedFlash(true);
        setTimeout(() => setNoteSavedFlash(false), 2500);
      }
    } catch {
      setStatusError('Unable to save study note. Please try again.');
    } finally {
      setNoteBusy(false);
    }
  };

  const handleDeleteNote = async () => {
    if (!isSignedIn || itemType === 'image') return;
    setStatusError(null);
    setNoteBusy(true);
    try {
      const res = await fetch('/api/library/notes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemType, itemSlug }),
      });
      if (res.ok) {
        setNoteText('');
        setSavedNoteText('');
      }
    } catch {
      setStatusError('Unable to delete note.');
    } finally {
      setNoteBusy(false);
    }
  };

  const signInHref = `/sign-in?redirect=${encodeURIComponent(href)}`;

  return (
    <section className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-heading font-bold text-primary">
            Personal Study Companion
          </h3>
          <p className="text-xs text-muted-foreground">
            {isSignedIn
              ? 'Save this study to your library or keep private notes.'
              : 'Sign in to bookmark studies and keep personal notes.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isPending || bookmarkBusy}
            onClick={handleToggleBookmark}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all shadow-sm ${
              bookmarked
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'border border-border bg-background text-primary hover:bg-muted'
            } disabled:opacity-60`}
          >
            {bookmarkBusy ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : bookmarked ? (
              <BookmarkCheck className="w-3.5 h-3.5 text-[#F3CF7A]" />
            ) : (
              <Bookmark className="w-3.5 h-3.5 text-tertiary" />
            )}
            <span>{bookmarked ? 'Saved in Library' : 'Save to Library'}</span>
          </button>

          {allowNotes && itemType !== 'image' && (
            <button
              type="button"
              disabled={isPending}
              onClick={handleOpenNotes}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-background text-primary hover:bg-muted text-xs font-semibold transition-colors disabled:opacity-60"
            >
              <NotebookPen className="w-3.5 h-3.5 text-tertiary" />
              <span>{notesOpen ? 'Hide Study Notes' : savedNoteText ? 'Edit Study Note' : 'Add Study Note'}</span>
            </button>
          )}
        </div>
      </div>

      {authPromptVisible && !isSignedIn && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-xs text-primary font-medium">
            Create a free member account or sign in to save bookmarks and private study notes.
          </p>
          <Link
            href={signInHref}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In / Register</span>
          </Link>
        </div>
      )}

      {statusError && (
        <p className="text-xs text-destructive font-medium">{statusError}</p>
      )}

      {isSignedIn && allowNotes && itemType !== 'image' && notesOpen && (
        <div className="pt-3 border-t border-border space-y-3">
          <label htmlFor={`note-${itemType}-${itemSlug}`} className="block text-xs font-semibold text-primary">
            Private Study Notes (only visible to you)
          </label>
          <textarea
            id={`note-${itemType}-${itemSlug}`}
            rows={4}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write down key verses, takeaways, or reflections..."
            className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={noteBusy || !noteText.trim()}
                onClick={handleSaveNote}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {noteBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Save Note</span>
              </button>
              {savedNoteText && (
                <button
                  type="button"
                  disabled={noteBusy}
                  onClick={handleDeleteNote}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              )}
            </div>
            {noteSavedFlash && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <Check className="w-3.5 h-3.5" />
                Saved
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
