import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import dns from 'dns';
import { extractYouTubePlaylistId } from '@/lib/youtube';
import { detectLanguageFromText } from '@/lib/languages';
import {
  commitToGitHubIfConfigured,
  slugifyContentName as slugify,
  cleanYamlString,
} from '@/lib/githubCommit';

// Prioritize IPv4 to avoid Undici IPv6 connect timeouts on Windows networks
if (typeof dns.setDefaultResultOrder === 'function') {
  try {
    dns.setDefaultResultOrder('ipv4first');
  } catch {
    // Ignore
  }
}

interface ExtractedVideo {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { playlistUrl, playlistName, language, genre, parseOnly } = body;

    if (!playlistUrl || typeof playlistUrl !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid YouTube playlist URL.' },
        { status: 400 }
      );
    }

    const playlistId = extractYouTubePlaylistId(playlistUrl);
    if (!playlistId) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Could not extract a valid YouTube playlist ID. Example: https://www.youtube.com/playlist?list=PL...',
        },
        { status: 400 }
      );
    }

    // 1. Fetch playlist page from YouTube
    const ytUrl = `https://www.youtube.com/playlist?list=${playlistId}`;
    const ytRes = await fetch(ytUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      cache: 'no-store',
    });

    if (!ytRes.ok) {
      return NextResponse.json(
        {
          success: false,
          error: `Failed to fetch YouTube playlist (HTTP ${ytRes.status}). Please check that the playlist is public or unlisted.`,
        },
        { status: 400 }
      );
    }

    const html = await ytRes.text();

    // 2. Extract Playlist Title
    let resolvedTitle = (playlistName || '').trim();
    if (!resolvedTitle) {
      const ogTitleMatch = html.match(/<meta property="og:title" content="([^"]+)">/);
      if (ogTitleMatch && ogTitleMatch[1]) {
        resolvedTitle = ogTitleMatch[1].trim();
      } else {
        const titleTagMatch = html.match(/<title>([^<]+)<\/title>/);
        if (titleTagMatch && titleTagMatch[1]) {
          resolvedTitle = titleTagMatch[1].replace(/ - YouTube$/, '').trim();
        }
      }
    }
    if (!resolvedTitle) {
      resolvedTitle = 'YouTube Video Series';
    }

    // 3. Extract Videos from ytInitialData
    const extractedVideos: ExtractedVideo[] = [];
    const ytDataMatch = html.match(/var ytInitialData = ({.*?});<\/script>/);

    if (ytDataMatch && ytDataMatch[1]) {
      try {
        const ytData = JSON.parse(ytDataMatch[1]);
        const secContents =
          ytData.contents?.twoColumnBrowseResultsRenderer?.tabs?.[0]?.tabRenderer?.content
            ?.sectionListRenderer?.contents || [];

        const rawItems: any[] = [];
        for (const section of secContents) {
          const inner = section?.itemSectionRenderer?.contents || [];
          for (const entry of inner) {
            if (Array.isArray(entry?.playlistVideoListRenderer?.contents)) {
              rawItems.push(...entry.playlistVideoListRenderer.contents);
            } else {
              rawItems.push(entry);
            }
          }
          if (Array.isArray(section?.playlistVideoListRenderer?.contents)) {
            rawItems.push(...section.playlistVideoListRenderer.contents);
          }
        }

        const seenIds = new Set<string>();

        for (const item of rawItems) {
          if (item.lockupViewModel) {
            const lm = item.lockupViewModel;
            const id = lm.contentId;
            const title = lm.metadata?.lockupMetadataViewModel?.title?.content;
            const badge =
              lm.contentImage?.thumbnailViewModel?.overlays?.[0]
                ?.thumbnailBottomOverlayViewModel?.badges?.[0]?.thumbnailBadgeViewModel;
            const duration = badge?.text || '0:00';

            if (id && title && !seenIds.has(id)) {
              seenIds.add(id);
              extractedVideos.push({
                id,
                title: title.trim(),
                duration,
                thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
                videoUrl: `https://www.youtube.com/watch?v=${id}`,
              });
            }
          } else if (item.playlistVideoRenderer) {
            const pvr = item.playlistVideoRenderer;
            const id = pvr.videoId;
            const title = pvr.title?.runs?.[0]?.text || pvr.title?.simpleText;
            const duration = pvr.lengthText?.simpleText || '0:00';

            if (id && title && !seenIds.has(id)) {
              seenIds.add(id);
              extractedVideos.push({
                id,
                title: title.trim(),
                duration,
                thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
                videoUrl: `https://www.youtube.com/watch?v=${id}`,
              });
            }
          }
        }
      } catch (err) {
        console.error('Error parsing ytInitialData:', err);
      }
    }

    // Fallback: If 0 videos extracted, check if YOUTUBE_API_KEY is available (with pagination)
    if (extractedVideos.length === 0 && process.env.YOUTUBE_API_KEY) {
      try {
        const apiKey = process.env.YOUTUBE_API_KEY.trim();
        let nextPageToken: string | undefined = undefined;
        let pagesFetched = 0;

        while (pagesFetched < 10) {
          const pageParam: string = nextPageToken ? `&pageToken=${encodeURIComponent(nextPageToken)}` : '';
          const apiUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${playlistId}&key=${encodeURIComponent(apiKey)}${pageParam}`;
          const apiRes = await fetch(apiUrl);
          if (!apiRes.ok) break;
          const apiData: {
            nextPageToken?: string;
            items?: Array<{ contentDetails?: { videoId?: string }; snippet?: { title?: string } }>;
          } = await apiRes.json();
          for (const item of apiData.items || []) {
            const id = item.contentDetails?.videoId;
            const title = item.snippet?.title;
            if (id && title && title !== 'Private video' && title !== 'Deleted video') {
              extractedVideos.push({
                id,
                title: title.trim(),
                duration: '0:00',
                thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
                videoUrl: `https://www.youtube.com/watch?v=${id}`,
              });
            }
          }
          pagesFetched++;
          nextPageToken = apiData.nextPageToken;
          if (!nextPageToken) break;
        }
      } catch (apiErr) {
        console.error('YouTube API fallback failed:', apiErr);
      }
    }

    if (extractedVideos.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Could not find any public videos in this playlist. Please ensure the playlist is public and contains videos.',
        },
        { status: 400 }
      );
    }

    // 4. Prepare Series, Genre & Speaker metadata and normalized video payloads
    const seriesSlug = slugify(resolvedTitle) || `playlist-${playlistId}`;
    const seriesRelPath = `content/video-series/${seriesSlug}.md`;
    const speakerRelPath = 'content/speakers/jesus-loves-ministry.md';
    const resolvedGenreName = typeof genre === 'string' ? genre.trim() : '';
    const genreSlug = resolvedGenreName ? slugify(resolvedGenreName) : '';
    const genreRelPath = genreSlug ? `content/bible-genres/${genreSlug}.md` : null;
    const playlistFolder = seriesSlug;
    const recordedDate = new Date().toISOString();

    let defaultLang = (language || '').trim();
    if (!defaultLang) {
      defaultLang =
        detectLanguageFromText(resolvedTitle) ||
        detectLanguageFromText(extractedVideos[0]?.title || '') ||
        '';
    }

    const usedSlugs = new Set<string>();
    const preparedVideos = extractedVideos.map((v) => {
      const videoLang = defaultLang || detectLanguageFromText(v.title) || '';
      let baseSlug = slugify(v.title);
      if (!baseSlug || baseSlug.length < 3) {
        baseSlug = `video-${v.id}`;
      }
      let videoSlug = baseSlug;
      let counter = 2;
      while (usedSlugs.has(videoSlug)) {
        videoSlug = `${baseSlug}-${counter}`;
        counter++;
      }
      usedSlugs.add(videoSlug);

      return {
        id: v.id,
        slug: `${playlistFolder}/${videoSlug}`,
        filename: `${videoSlug}.mdx`,
        relativePath: `${playlistFolder}/${videoSlug}.mdx`,
        title: v.title,
        series: seriesRelPath,
        genre: genreRelPath,
        speaker: speakerRelPath,
        scripture: 'Scripture Study',
        duration: v.duration,
        recordedDate,
        description: v.title,
        thumbnail: v.thumbnail,
        videoUrl: v.videoUrl,
        language: videoLang || null,
        folder: playlistFolder,
      };
    });

    if (parseOnly) {
      return NextResponse.json({
        success: true,
        parseOnly: true,
        importedCount: preparedVideos.length,
        playlistName: resolvedTitle,
        folder: playlistFolder,
        seriesSlug,
        seriesRelPath,
        genreSlug: genreSlug || null,
        genreRelPath,
        genreName: resolvedGenreName || null,
        speakerRelPath,
        language: defaultLang || null,
        videos: preparedVideos,
      });
    }

    // Direct API fallback: write locally (dev) and/or commit via GITHUB_TOKEN
    let persistedCount = 0;
    const seriesContent = `---
title: "${cleanYamlString(resolvedTitle)}"
description: "Lectures and videos from the ${cleanYamlString(resolvedTitle)} playlist."
---
`;

    const seriesDiskPath = path.join(process.cwd(), 'content', 'video-series', `${seriesSlug}.md`);
    try {
      const seriesDir = path.dirname(seriesDiskPath);
      if (!fs.existsSync(seriesDir)) {
        fs.mkdirSync(seriesDir, { recursive: true });
      }
      if (!fs.existsSync(seriesDiskPath)) {
        fs.writeFileSync(seriesDiskPath, seriesContent, 'utf8');
      }
    } catch {
      // Non-blocking for environments where local disk might be read-only
    }
    await commitToGitHubIfConfigured(
      seriesRelPath,
      seriesContent,
      `Add video series: ${resolvedTitle}`
    );

    const speakerDiskPath = path.join(process.cwd(), 'content', 'speakers', 'jesus-loves-ministry.md');
    const speakerContent = `---
title: Jesus Loves Ministry
role: Biblical Teaching Ministry
bio: Proclaiming the Gospel and biblical truth through scripture lessons, teachings, and video lectures.
---
`;
    try {
      if (!fs.existsSync(speakerDiskPath)) {
        fs.writeFileSync(speakerDiskPath, speakerContent, 'utf8');
      }
    } catch {
      // Non-blocking
    }
    await commitToGitHubIfConfigured(
      speakerRelPath,
      speakerContent,
      'Add Jesus Loves Ministry speaker profile'
    );

    if (genreRelPath && resolvedGenreName) {
      const genreContent = `---
title: "${cleanYamlString(resolvedGenreName)}"
description: "Biblical resources and video lectures tagged under ${cleanYamlString(resolvedGenreName)}."
---
`;
      const genreDiskPath = path.join(process.cwd(), 'content', 'bible-genres', `${genreSlug}.md`);
      try {
        const genreDir = path.dirname(genreDiskPath);
        if (!fs.existsSync(genreDir)) {
          fs.mkdirSync(genreDir, { recursive: true });
        }
        if (!fs.existsSync(genreDiskPath)) {
          fs.writeFileSync(genreDiskPath, genreContent, 'utf8');
        }
      } catch {
        // Non-blocking on read-only serverless disk
      }
      await commitToGitHubIfConfigured(
        genreRelPath,
        genreContent,
        `Add biblical genre: ${resolvedGenreName}`
      );
    }

    const playlistDir = path.join(process.cwd(), 'content', 'videos', playlistFolder);
    try {
      if (!fs.existsSync(playlistDir)) {
        fs.mkdirSync(playlistDir, { recursive: true });
      }
    } catch {
      // Non-blocking
    }

    for (const v of preparedVideos) {
      const diskPath = path.join(playlistDir, v.filename);
      const repoRelPath = `content/videos/${v.relativePath}`;

      const videoMdx = `---
title: "${cleanYamlString(v.title)}"
series: ${seriesRelPath}${v.genre ? `\ngenre: ${v.genre}` : ''}
speaker: ${speakerRelPath}
scripture: Scripture Study
duration: '${v.duration}'
recordedDate: ${recordedDate}
description: "${cleanYamlString(v.description)}"
thumbnail: '${v.thumbnail}'
videoUrl: '${v.videoUrl}'${v.language ? `\nlanguage: ${v.language}` : ''}
---

## ${v.title}

Video presentation from the **${cleanYamlString(resolvedTitle)}** playlist.
`;

      let wroteLocal = false;
      try {
        fs.writeFileSync(diskPath, videoMdx, 'utf8');
        wroteLocal = true;
      } catch {
        // Read-only serverless filesystem
      }

      const committedGitHub = await commitToGitHubIfConfigured(
        repoRelPath,
        videoMdx,
        `Import video: ${v.title} via Tina Admin`
      );

      if (wroteLocal || committedGitHub) {
        persistedCount++;
      }
    }

    if (persistedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Could not save files on read-only server (no GITHUB_TOKEN configured). Please run this import while signed into Tina Admin.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      importedCount: persistedCount,
      playlistName: resolvedTitle,
      folder: playlistFolder,
      seriesSlug,
      seriesRelPath,
      genreRelPath,
      genreName: resolvedGenreName || null,
      speakerRelPath,
      language: defaultLang || null,
      videos: preparedVideos,
    });
  } catch (error: any) {
    console.error('Playlist import route error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'An unexpected error occurred while importing the playlist.',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/youtube/playlist',
    method: 'POST',
    description: 'Imports a YouTube playlist into TinaCMS video documents and series.',
    bodyParams: {
      playlistUrl: 'string (required) - e.g. https://www.youtube.com/playlist?list=PL...',
      playlistName: 'string (optional) - defaults to YouTube playlist title',
      language: 'string (optional) - Kannada, English, Tamil, Telugu, Hindi, Malayalam',
      genre: 'string (optional) - e.g. Gospels, Prophecy, Devotional',
    },
  });
}
