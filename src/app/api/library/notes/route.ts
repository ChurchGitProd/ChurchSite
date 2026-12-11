import { NextRequest, NextResponse } from 'next/server';
import { requireAuthenticatedUser } from '@/lib/authApiGuard';
import {
  deleteStudyNote,
  getUserStudyNote,
  isValidNoteType,
  listUserStudyNotes,
  upsertStudyNote,
} from '@/lib/memberDb';

export async function GET(request: NextRequest) {
  const { user, errorResponse } = await requireAuthenticatedUser();
  if (errorResponse) return errorResponse;

  try {
    const itemType = request.nextUrl.searchParams.get('itemType');
    const itemSlug = request.nextUrl.searchParams.get('itemSlug');

    if (itemType && itemSlug) {
      if (!isValidNoteType(itemType)) {
        return NextResponse.json({ error: 'Invalid itemType.' }, { status: 400 });
      }
      const note = await getUserStudyNote(user.id, itemType, itemSlug);
      return NextResponse.json({ note });
    }

    const notes = await listUserStudyNotes(user.id);
    return NextResponse.json({ notes });
  } catch (err) {
    console.error('GET /api/library/notes error:', err);
    return NextResponse.json({ error: 'Failed to load study notes.' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const { user, errorResponse } = await requireAuthenticatedUser();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const { itemType, itemSlug, itemTitle, href, noteText } = body || {};

    if (!isValidNoteType(itemType) || typeof itemSlug !== 'string' || !itemSlug.trim()) {
      return NextResponse.json({ error: 'Valid itemType and itemSlug are required.' }, { status: 400 });
    }
    if (typeof itemTitle !== 'string' || !itemTitle.trim() || typeof href !== 'string' || !href.startsWith('/')) {
      return NextResponse.json({ error: 'Valid itemTitle and relative href are required.' }, { status: 400 });
    }
    if (typeof noteText !== 'string' || !noteText.trim()) {
      return NextResponse.json({ error: 'Study note text cannot be empty.' }, { status: 400 });
    }
    if (noteText.length > 10_000) {
      return NextResponse.json({ error: 'Study note exceeds 10,000 characters.' }, { status: 400 });
    }

    const note = await upsertStudyNote({
      userId: user.id,
      itemType,
      itemSlug: itemSlug.trim(),
      itemTitle: itemTitle.trim(),
      href: href.trim(),
      noteText: noteText.trim(),
    });

    return NextResponse.json({ note });
  } catch (err) {
    console.error('PUT /api/library/notes error:', err);
    return NextResponse.json({ error: 'Failed to save study note.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const { user, errorResponse } = await requireAuthenticatedUser();
  if (errorResponse) return errorResponse;

  try {
    const itemTypeParam = request.nextUrl.searchParams.get('itemType');
    const itemSlugParam = request.nextUrl.searchParams.get('itemSlug');

    let itemType = itemTypeParam;
    let itemSlug = itemSlugParam;

    if (!itemType || !itemSlug) {
      const body = await request.json().catch(() => null);
      itemType = body?.itemType;
      itemSlug = body?.itemSlug;
    }

    if (!isValidNoteType(itemType) || typeof itemSlug !== 'string' || !itemSlug.trim()) {
      return NextResponse.json({ error: 'Valid itemType and itemSlug are required.' }, { status: 400 });
    }

    const deleted = await deleteStudyNote(user.id, itemType, itemSlug.trim());
    return NextResponse.json({ deleted });
  } catch (err) {
    console.error('DELETE /api/library/notes error:', err);
    return NextResponse.json({ error: 'Failed to delete study note.' }, { status: 500 });
  }
}
