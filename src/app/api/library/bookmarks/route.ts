import { NextRequest, NextResponse } from 'next/server';
import { requireAuthenticatedUser } from '@/lib/authApiGuard';
import {
  addBookmark,
  isItemBookmarked,
  isValidBookmarkType,
  listUserBookmarks,
  removeBookmark,
} from '@/lib/memberDb';

export async function GET(request: NextRequest) {
  const { user, errorResponse } = await requireAuthenticatedUser();
  if (errorResponse) return errorResponse;

  try {
    const itemType = request.nextUrl.searchParams.get('itemType');
    const itemSlug = request.nextUrl.searchParams.get('itemSlug');

    if (itemType && itemSlug) {
      if (!isValidBookmarkType(itemType)) {
        return NextResponse.json({ error: 'Invalid itemType.' }, { status: 400 });
      }
      const bookmarked = await isItemBookmarked(user.id, itemType, itemSlug);
      return NextResponse.json({ bookmarked });
    }

    const bookmarks = await listUserBookmarks(user.id);
    return NextResponse.json({ bookmarks });
  } catch (err) {
    console.error('GET /api/library/bookmarks error:', err);
    return NextResponse.json({ error: 'Failed to load bookmarks.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const { user, errorResponse } = await requireAuthenticatedUser();
  if (errorResponse) return errorResponse;

  try {
    const body = await request.json();
    const { itemType, itemSlug, title, language, href } = body || {};

    if (!isValidBookmarkType(itemType) || typeof itemSlug !== 'string' || !itemSlug.trim()) {
      return NextResponse.json({ error: 'Valid itemType and itemSlug are required.' }, { status: 400 });
    }
    if (typeof title !== 'string' || !title.trim() || typeof href !== 'string' || !href.startsWith('/')) {
      return NextResponse.json({ error: 'Valid title and relative href are required.' }, { status: 400 });
    }

    const bookmark = await addBookmark({
      userId: user.id,
      itemType,
      itemSlug: itemSlug.trim(),
      title: title.trim(),
      language: typeof language === 'string' && language.trim() ? language.trim() : null,
      href: href.trim(),
    });

    return NextResponse.json({ bookmarked: true, bookmark });
  } catch (err) {
    console.error('POST /api/library/bookmarks error:', err);
    return NextResponse.json({ error: 'Failed to save bookmark.' }, { status: 500 });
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

    if (!isValidBookmarkType(itemType) || typeof itemSlug !== 'string' || !itemSlug.trim()) {
      return NextResponse.json({ error: 'Valid itemType and itemSlug are required.' }, { status: 400 });
    }

    const removed = await removeBookmark(user.id, itemType, itemSlug.trim());
    return NextResponse.json({ bookmarked: false, removed });
  } catch (err) {
    console.error('DELETE /api/library/bookmarks error:', err);
    return NextResponse.json({ error: 'Failed to remove bookmark.' }, { status: 500 });
  }
}
