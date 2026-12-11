'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BookMarked,
  NotebookPen,
  ExternalLink,
  Trash2,
  LogOut,
  Save,
  Loader2,
  Globe,
} from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import type { BookmarkItemType, MemberBookmark, MemberStudyNote } from '@/lib/memberDb';

interface AccountDashboardClientProps {
  user: {
    id: string;
    name: string;
    email: string;
  };
  initialBookmarks: MemberBookmark[];
  initialNotes: MemberStudyNote[];
  dbWarning?: boolean;
}

const TYPE_LABELS: Record<BookmarkItemType, string> = {
  lesson: 'Lesson',
  video: 'Video',
  book: 'Book',
  image: 'Image',
};

export default function AccountDashboardClient({
  user,
  initialBookmarks,
  initialNotes,
  dbWarning = false,
}: AccountDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'bookmarks' | 'notes'>('bookmarks');
  const [typeFilter, setTypeFilter] = useState<'all' | BookmarkItemType>('all');
  const [bookmarks, setBookmarks] = useState<MemberBookmark[]>(initialBookmarks);
  const [notes, setNotes] = useState<MemberStudyNote[]>(initialNotes);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filteredBookmarks =
    typeFilter === 'all' ? bookmarks : bookmarks.filter((b) => b.itemType === typeFilter);

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push('/');
    router.refresh();
  };

  const handleRemoveBookmark = async (bm: MemberBookmark) => {
    const key = `bm-${bm.itemType}-${bm.itemSlug}`;
    setBusyId(key);
    try {
      const res = await fetch('/api/library/bookmarks', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemType: bm.itemType, itemSlug: bm.itemSlug }),
      });
      if (res.ok) {
        setBookmarks((prev) => prev.filter((item) => item.id !== bm.id));
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveNoteEdit = async (note: MemberStudyNote) => {
    const key = `note-save-${note.id}`;
    setBusyId(key);
    try {
      const res = await fetch('/api/library/notes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemType: note.itemType,
          itemSlug: note.itemSlug,
          itemTitle: note.itemTitle,
          href: note.href,
          noteText: editingText,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setNotes((prev) => prev.map((n) => (n.id === note.id ? data.note : n)));
        setEditingNoteId(null);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteNote = async (note: MemberStudyNote) => {
    const key = `note-del-${note.id}`;
    setBusyId(key);
    try {
      const res = await fetch('/api/library/notes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemType: note.itemType, itemSlug: note.itemSlug }),
      });
      if (res.ok) {
        setNotes((prev) => prev.filter((item) => item.id !== note.id));
      }
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Member Header Card */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading text-2xl font-bold uppercase shadow-sm">
            {(user.name || user.email || 'M').charAt(0)}
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
              Member Library
            </p>
            <h1 className="font-heading text-2xl font-bold text-primary">{user.name}</h1>
            <p className="text-xs text-muted-foreground">{user.email}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-xs font-semibold text-primary hover:text-destructive hover:bg-muted transition-colors self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {dbWarning && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
          Neon Postgres tables are initializing or `DATABASE_URL` is not configured yet.
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('bookmarks')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'bookmarks'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-card border border-border text-primary hover:bg-muted'
          }`}
        >
          <BookMarked className="w-4 h-4" />
          <span>Saved Library ({bookmarks.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('notes')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
            activeTab === 'notes'
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-card border border-border text-primary hover:bg-muted'
          }`}
        >
          <NotebookPen className="w-4 h-4" />
          <span>My Study Notes ({notes.length})</span>
        </button>
      </div>

      {activeTab === 'bookmarks' && (
        <div className="space-y-5">
          {/* Type filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'lesson', 'video', 'book', 'image'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  typeFilter === type
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-muted-foreground hover:text-primary'
                }`}
              >
                {type === 'all' ? 'All Items' : `${TYPE_LABELS[type]}s`}
              </button>
            ))}
          </div>

          {filteredBookmarks.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-10 text-center space-y-3">
              <p className="text-sm font-medium text-primary">No saved items yet.</p>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Open any lesson, video, book, or image and click <strong>Save to Library</strong> to keep it here for quick study.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2">
                <Link href="/lessons" className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold">
                  Browse Lessons
                </Link>
                <Link href="/videos" className="px-4 py-2 rounded-lg border border-border bg-background text-primary text-xs font-semibold">
                  Browse Videos
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBookmarks.map((bm) => {
                const key = `bm-${bm.itemType}-${bm.itemSlug}`;
                return (
                  <div
                    key={bm.id}
                    className="bg-card border border-border rounded-xl p-5 flex flex-col justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tertiary/10 text-tertiary">
                          {TYPE_LABELS[bm.itemType]}
                        </span>
                        {bm.language && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary px-2 py-0.5 bg-muted rounded">
                            <Globe className="w-3 h-3" />
                            {bm.language}
                          </span>
                        )}
                      </div>
                      <h2 className="font-heading text-base font-bold text-primary line-clamp-2">
                        {bm.title}
                      </h2>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border/70">
                      <Link
                        href={bm.href}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-tertiary"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        disabled={busyId === key}
                        onClick={() => handleRemoveBookmark(bm)}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
                      >
                        {busyId === key ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="space-y-4">
          {notes.length === 0 ? (
            <div className="bg-card border border-border rounded-xl p-10 text-center space-y-2">
              <p className="text-sm font-medium text-primary">No study notes written yet.</p>
              <p className="text-xs text-muted-foreground">
                Use the <strong>Personal Study Companion</strong> box inside any lesson, video, or book page to save private notes.
              </p>
            </div>
          ) : (
            notes.map((note) => {
              const isEditing = editingNoteId === note.id;
              return (
                <div
                  key={note.id}
                  className="bg-card border border-border rounded-xl p-5 shadow-sm space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tertiary/10 text-tertiary">
                        {TYPE_LABELS[note.itemType]}
                      </span>
                      <Link
                        href={note.href}
                        className="font-heading text-base font-bold text-primary hover:underline"
                      >
                        {note.itemTitle}
                      </Link>
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      Updated {new Date(note.updatedAt).toLocaleDateString()}
                    </span>
                  </div>

                  {isEditing ? (
                    <div className="space-y-2">
                      <textarea
                        rows={4}
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={busyId === `note-save-${note.id}` || !editingText.trim()}
                          onClick={() => handleSaveNoteEdit(note)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingNoteId(null)}
                          className="px-3 py-1.5 rounded-lg border border-border text-xs font-medium text-muted-foreground"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed bg-muted/40 rounded-lg p-3.5 border border-border/60">
                        {note.noteText}
                      </p>
                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNoteId(note.id);
                            setEditingText(note.noteText);
                          }}
                          className="text-xs font-semibold text-primary hover:text-tertiary"
                        >
                          Edit Note
                        </button>
                        <button
                          type="button"
                          disabled={busyId === `note-del-${note.id}`}
                          onClick={() => handleDeleteNote(note)}
                          className="text-xs font-medium text-muted-foreground hover:text-destructive"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
