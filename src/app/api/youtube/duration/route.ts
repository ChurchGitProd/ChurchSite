import { NextRequest, NextResponse } from 'next/server';
import { extractYouTubeId, formatIsoDuration } from '@/lib/youtube';

function formatSecondsDuration(totalSeconds: number): string | null {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return null;
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = Math.floor(totalSeconds % 60);
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

async function fetchDurationFromWatchPage(videoId: string): Promise<string | null> {
  try {
    const watchUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
    const res = await fetch(watchUrl, {
      method: 'GET',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const html = await res.text();
    const lenMatch = html.match(/"lengthSeconds"\s*:\s*"(\d+)"/);
    if (lenMatch && lenMatch[1]) {
      const formatted = formatSecondsDuration(parseInt(lenMatch[1], 10));
      if (formatted) return formatted;
    }
    const metaMatch = html.match(/<meta\s+itemprop="duration"\s+content="(PT[^"]+)"/i);
    if (metaMatch && metaMatch[1]) {
      return formatIsoDuration(metaMatch[1]);
    }
    return null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawUrl = searchParams.get('url');
  const rawId = searchParams.get('id');

  // Allow extracting either from a full YouTube URL or a pre-extracted ID
  let videoId: string | null = null;
  if (rawId && /^[a-zA-Z0-9_-]{11}$/.test(rawId.trim())) {
    videoId = rawId.trim();
  } else if (rawUrl) {
    videoId = extractYouTubeId(rawUrl);
  }

  if (!videoId) {
    return NextResponse.json(
      {
        error: 'Invalid or unsupported YouTube URL. Please provide a standard watch, youtu.be, embed, or shorts link.',
        canManualEdit: true,
      },
      { status: 400 }
    );
  }

  const apiKey = process.env.YOUTUBE_API_KEY?.trim();

  if (apiKey) {
    try {
      const endpoint = `https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=${encodeURIComponent(videoId)}&key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(endpoint, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });

      if (res.ok) {
        const data = await res.json();
        const isoDuration = data?.items?.[0]?.contentDetails?.duration;
        const formatted = formatIsoDuration(isoDuration);
        if (formatted) {
          return NextResponse.json(
            {
              success: true,
              videoId,
              duration: formatted,
              rawDuration: isoDuration,
            },
            {
              headers: {
                'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
              },
            }
          );
        }
      }
    } catch {
      // Fall through to public watch-page duration fallback
    }
  }

  const fallbackDuration = await fetchDurationFromWatchPage(videoId);
  if (fallbackDuration) {
    return NextResponse.json(
      {
        success: true,
        videoId,
        duration: fallbackDuration,
      },
      {
        headers: {
          'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
        },
      }
    );
  }

  return NextResponse.json(
    {
      error: 'Could not auto-detect video duration from YouTube. Please enter the duration manually.',
      canManualEdit: true,
      videoId,
    },
    { status: 200 }
  );
}
