import { requirePgPool } from './dbPool';

export type BookmarkItemType = 'lesson' | 'video' | 'book' | 'image';
export type NoteItemType = 'lesson' | 'video' | 'book';

export interface MemberBookmark {
  id: number;
  userId: string;
  itemType: BookmarkItemType;
  itemSlug: string;
  title: string;
  language: string | null;
  href: string;
  createdAt: string;
}

export interface MemberStudyNote {
  id: number;
  userId: string;
  itemType: NoteItemType;
  itemSlug: string;
  itemTitle: string;
  href: string;
  noteText: string;
  updatedAt: string;
}

const VALID_BOOKMARK_TYPES = new Set<BookmarkItemType>(['lesson', 'video', 'book', 'image']);
const VALID_NOTE_TYPES = new Set<NoteItemType>(['lesson', 'video', 'book']);

export function isValidBookmarkType(val: unknown): val is BookmarkItemType {
  return typeof val === 'string' && VALID_BOOKMARK_TYPES.has(val as BookmarkItemType);
}

export function isValidNoteType(val: unknown): val is NoteItemType {
  return typeof val === 'string' && VALID_NOTE_TYPES.has(val as NoteItemType);
}

let tablesReadyPromise: Promise<void> | null = null;

/**
 * Idempotently creates member_bookmarks and member_study_notes if missing.
 */
export async function ensureMemberTables(): Promise<void> {
  if (!tablesReadyPromise) {
    const pool = requirePgPool();
    tablesReadyPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS member_bookmarks (
          id SERIAL PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
          item_type TEXT NOT NULL CHECK (item_type IN ('lesson', 'video', 'book', 'image')),
          item_slug TEXT NOT NULL,
          title TEXT NOT NULL,
          language TEXT,
          href TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (user_id, item_type, item_slug)
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_member_bookmarks_user_created
          ON member_bookmarks (user_id, created_at DESC);
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS member_study_notes (
          id SERIAL PRIMARY KEY,
          user_id TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
          item_type TEXT NOT NULL CHECK (item_type IN ('lesson', 'video', 'book')),
          item_slug TEXT NOT NULL,
          item_title TEXT NOT NULL,
          href TEXT NOT NULL,
          note_text TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          UNIQUE (user_id, item_type, item_slug)
        );
      `);
      await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_member_study_notes_user_updated
          ON member_study_notes (user_id, updated_at DESC);
      `);
    })().catch((err) => {
      tablesReadyPromise = null;
      throw err;
    });
  }
  return tablesReadyPromise;
}

function mapBookmarkRow(row: Record<string, unknown>): MemberBookmark {
  return {
    id: Number(row.id),
    userId: String(row.user_id),
    itemType: row.item_type as BookmarkItemType,
    itemSlug: String(row.item_slug),
    title: String(row.title),
    language: row.language ? String(row.language) : null,
    href: String(row.href),
    createdAt: new Date(String(row.created_at)).toISOString(),
  };
}

function mapNoteRow(row: Record<string, unknown>): MemberStudyNote {
  return {
    id: Number(row.id),
    userId: String(row.user_id),
    itemType: row.item_type as NoteItemType,
    itemSlug: String(row.item_slug),
    itemTitle: String(row.item_title),
    href: String(row.href),
    noteText: String(row.note_text),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

export async function listUserBookmarks(userId: string): Promise<MemberBookmark[]> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `SELECT id, user_id, item_type, item_slug, title, language, href, created_at
     FROM member_bookmarks
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId]
  );
  return res.rows.map(mapBookmarkRow);
}

export async function isItemBookmarked(
  userId: string,
  itemType: BookmarkItemType,
  itemSlug: string
): Promise<boolean> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `SELECT 1 FROM member_bookmarks WHERE user_id = $1 AND item_type = $2 AND item_slug = $3 LIMIT 1`,
    [userId, itemType, itemSlug]
  );
  return res.rows.length > 0;
}

export async function addBookmark(input: {
  userId: string;
  itemType: BookmarkItemType;
  itemSlug: string;
  title: string;
  language?: string | null;
  href: string;
}): Promise<MemberBookmark> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `INSERT INTO member_bookmarks (user_id, item_type, item_slug, title, language, href)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (user_id, item_type, item_slug)
     DO UPDATE SET title = EXCLUDED.title, language = EXCLUDED.language, href = EXCLUDED.href
     RETURNING id, user_id, item_type, item_slug, title, language, href, created_at`,
    [
      input.userId,
      input.itemType,
      input.itemSlug,
      input.title,
      input.language || null,
      input.href,
    ]
  );
  return mapBookmarkRow(res.rows[0]);
}

export async function removeBookmark(
  userId: string,
  itemType: BookmarkItemType,
  itemSlug: string
): Promise<boolean> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `DELETE FROM member_bookmarks WHERE user_id = $1 AND item_type = $2 AND item_slug = $3`,
    [userId, itemType, itemSlug]
  );
  return (res.rowCount ?? 0) > 0;
}

export async function listUserStudyNotes(userId: string): Promise<MemberStudyNote[]> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `SELECT id, user_id, item_type, item_slug, item_title, href, note_text, updated_at
     FROM member_study_notes
     WHERE user_id = $1
     ORDER BY updated_at DESC`,
    [userId]
  );
  return res.rows.map(mapNoteRow);
}

export async function getUserStudyNote(
  userId: string,
  itemType: NoteItemType,
  itemSlug: string
): Promise<MemberStudyNote | null> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `SELECT id, user_id, item_type, item_slug, item_title, href, note_text, updated_at
     FROM member_study_notes
     WHERE user_id = $1 AND item_type = $2 AND item_slug = $3
     LIMIT 1`,
    [userId, itemType, itemSlug]
  );
  return res.rows[0] ? mapNoteRow(res.rows[0]) : null;
}

export async function upsertStudyNote(input: {
  userId: string;
  itemType: NoteItemType;
  itemSlug: string;
  itemTitle: string;
  href: string;
  noteText: string;
}): Promise<MemberStudyNote> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `INSERT INTO member_study_notes (user_id, item_type, item_slug, item_title, href, note_text, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, NOW())
     ON CONFLICT (user_id, item_type, item_slug)
     DO UPDATE SET
       item_title = EXCLUDED.item_title,
       href = EXCLUDED.href,
       note_text = EXCLUDED.note_text,
       updated_at = NOW()
     RETURNING id, user_id, item_type, item_slug, item_title, href, note_text, updated_at`,
    [
      input.userId,
      input.itemType,
      input.itemSlug,
      input.itemTitle,
      input.href,
      input.noteText,
    ]
  );
  return mapNoteRow(res.rows[0]);
}

export async function deleteStudyNote(
  userId: string,
  itemType: NoteItemType,
  itemSlug: string
): Promise<boolean> {
  await ensureMemberTables();
  const pool = requirePgPool();
  const res = await pool.query(
    `DELETE FROM member_study_notes WHERE user_id = $1 AND item_type = $2 AND item_slug = $3`,
    [userId, itemType, itemSlug]
  );
  return (res.rowCount ?? 0) > 0;
}
