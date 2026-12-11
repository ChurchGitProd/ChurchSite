-- Run after `npx auth@latest migrate` creates the core Better Auth tables (`user`, `session`, `account`, `verification`).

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

CREATE INDEX IF NOT EXISTS idx_member_bookmarks_user_created
  ON member_bookmarks (user_id, created_at DESC);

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

CREATE INDEX IF NOT EXISTS idx_member_study_notes_user_updated
  ON member_study_notes (user_id, updated_at DESC);
