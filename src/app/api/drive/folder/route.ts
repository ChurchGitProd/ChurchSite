import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import dns from 'dns';
import { extractGoogleDriveFolderId } from '@/lib/media';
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

interface ExtractedDrivePdf {
  id: string;
  filename: string;
  title: string;
  pdfUrl: string;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function cleanPdfTitle(filename: string): string {
  return decodeHtmlEntities(filename)
    .replace(/\.pdf$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeDriveEscapedJson(raw: string): string {
  return raw
    .replace(/\\x([0-9a-fA-F]{2})/g, (_, hex) =>
      String.fromCharCode(parseInt(hex, 16))
    )
    .replace(/\\\//g, '/');
}

function extractDrivePdfsFromHtml(html: string): ExtractedDrivePdf[] {
  const results: ExtractedDrivePdf[] = [];
  const seenIds = new Set<string>();

  const pushEntry = (id: string, rawName: string) => {
    const cleanId = id.trim();
    const cleanName = decodeHtmlEntities(rawName).trim();
    if (!cleanId || !cleanName || seenIds.has(cleanId)) return;
    if (!cleanName.toLowerCase().endsWith('.pdf')) return;
    seenIds.add(cleanId);
    results.push({
      id: cleanId,
      filename: cleanName,
      title: cleanPdfTitle(cleanName),
      pdfUrl: `https://drive.google.com/file/d/${cleanId}/view`,
    });
  };

  // Strategy 1: Parse embedded _DRIVE_ivd JSON payload
  const ivdMatch = html.match(/window\['_DRIVE_ivd'\]\s*=\s*'([\s\S]*?)';/);
  if (ivdMatch?.[1]) {
    try {
      const decoded = decodeDriveEscapedJson(ivdMatch[1]);
      const parsed = JSON.parse(decoded);
      const entries = Array.isArray(parsed?.[0]) ? parsed[0] : [];
      for (const entry of entries) {
        if (!Array.isArray(entry)) continue;
        const id = typeof entry[0] === 'string' ? entry[0] : '';
        const name = typeof entry[2] === 'string' ? entry[2] : '';
        const mime = typeof entry[3] === 'string' ? entry[3] : '';
        if (id && name && (mime === 'application/pdf' || name.toLowerCase().endsWith('.pdf'))) {
          pushEntry(id, name);
        }
      }
    } catch {
      // Fall back to DOM attribute scanning
    }
  }

  // Strategy 2: Scan Drive HTML DOM nodes with data-id + DNoYtb title
  if (results.length === 0) {
    const cardRegex =
      /data-id="([a-zA-Z0-9_-]{10,})"[^>]*>[\s\S]{0,400}?<strong[^>]*class="DNoYtb"[^>]*>([^<]+)<\/strong>/g;
    let match: RegExpExecArray | null;
    while ((match = cardRegex.exec(html)) !== null) {
      pushEntry(match[1], match[2]);
    }
  }

  return results;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { folderUrl, folderName, language, divisionName, parseOnly } = body;

    if (!folderUrl || typeof folderUrl !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid Google Drive folder URL.' },
        { status: 400 }
      );
    }

    const folderId = extractGoogleDriveFolderId(folderUrl);
    if (!folderId) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Could not extract a valid Google Drive folder ID. Example: https://drive.google.com/drive/folders/...',
        },
        { status: 400 }
      );
    }

    // 1. Fetch public Google Drive folder page
    const driveUrl = `https://drive.google.com/drive/folders/${folderId}`;
    const driveRes = await fetch(driveUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      cache: 'no-store',
    });

    if (!driveRes.ok) {
      return NextResponse.json(
        {
          success: false,
          error: `Failed to access Google Drive folder (HTTP ${driveRes.status}). Make sure sharing is set to "Anyone with the link".`,
        },
        { status: 400 }
      );
    }

    const html = await driveRes.text();

    // 2. Resolve Folder Name
    let resolvedFolderTitle = (folderName || '').trim();
    if (!resolvedFolderTitle) {
      const titleMatch = html.match(/<title>([^<]+)<\/title>/);
      if (titleMatch?.[1]) {
        resolvedFolderTitle = decodeHtmlEntities(titleMatch[1])
          .replace(/\s*[–-]\s*Google Drive\s*$/i, '')
          .trim();
      }
    }
    if (!resolvedFolderTitle) {
      resolvedFolderTitle = 'PDF Bible Lessons';
    }

    // 3. Extract PDFs from HTML or Drive API v3 fallback
    let extractedPdfs = extractDrivePdfsFromHtml(html);

    if (extractedPdfs.length === 0 && process.env.GOOGLE_DRIVE_API_KEY) {
      try {
        const apiKey = process.env.GOOGLE_DRIVE_API_KEY;
        const q = encodeURIComponent(
          `'${folderId}' in parents and mimeType='application/pdf' and trashed=false`
        );
        const apiUrl = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name)&pageSize=100&key=${apiKey}`;
        const apiRes = await fetch(apiUrl);
        if (apiRes.ok) {
          const apiData = await apiRes.json();
          for (const file of apiData.files || []) {
            if (file.id && file.name) {
              extractedPdfs.push({
                id: file.id,
                filename: file.name,
                title: cleanPdfTitle(file.name),
                pdfUrl: `https://drive.google.com/file/d/${file.id}/view`,
              });
            }
          }
        }
      } catch (apiErr) {
        console.error('Google Drive API fallback failed:', apiErr);
      }
    }

    if (extractedPdfs.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error:
            'No public PDF files were found in this Google Drive folder. Ensure the folder contains .pdf files and sharing is set to "Anyone with the link".',
        },
        { status: 400 }
      );
    }

    // Sort naturally so Lesson # 1, Lesson # 2, ..., Lesson # 10 stay in order
    extractedPdfs.sort((a, b) =>
      a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' })
    );

    // 4. Resolve Language (manual input/selection takes priority, then auto-detect)
    let resolvedLang = (language || '').trim();
    if (!resolvedLang) {
      resolvedLang =
        detectLanguageFromText(resolvedFolderTitle) ||
        detectLanguageFromText(extractedPdfs[0]?.title) ||
        '';
    }

    // 5. Prepare Biblical Division / Series metadata
    const resolvedDivisionTitle = (divisionName || '').trim() || resolvedFolderTitle;
    const divisionSlug = slugify(resolvedDivisionTitle) || `lessons-${folderId.slice(0, 8)}`;
    const divisionRelPath = `content/bible-divisions/${divisionSlug}.md`;
    const lessonFolder = slugify(resolvedFolderTitle) || `drive-${folderId.slice(0, 8)}`;
    const publishedDate = new Date().toISOString();
    const usedSlugs = new Set<string>();

    const preparedLessons = extractedPdfs.map((item) => {
      const itemLang = resolvedLang || detectLanguageFromText(item.title) || '';
      let baseSlug = slugify(item.title);
      if (!baseSlug || baseSlug.length < 3) {
        baseSlug = `lesson-${item.id.slice(0, 8)}`;
      }
      let lessonSlug = baseSlug;
      let counter = 2;
      while (usedSlugs.has(lessonSlug)) {
        lessonSlug = `${baseSlug}-${counter}`;
        counter++;
      }
      usedSlugs.add(lessonSlug);

      return {
        id: item.id,
        slug: `${lessonFolder}/${lessonSlug}`,
        filename: `${lessonSlug}.mdx`,
        relativePath: `${lessonFolder}/${lessonSlug}.mdx`,
        title: item.title,
        language: itemLang || null,
        division: divisionRelPath,
        teacher: 'Jesus Loves Ministry',
        description: `${item.title} — Bible study PDF lesson${itemLang ? ` in ${itemLang}` : ''}.`,
        publishedDate,
        pdfUrl: item.pdfUrl,
        folder: lessonFolder,
      };
    });

    // Fast path for Tina Admin UI: return parsed records so TinaCMS client saves directly via TinaCloud GraphQL
    if (parseOnly) {
      return NextResponse.json({
        success: true,
        parseOnly: true,
        importedCount: preparedLessons.length,
        folderName: resolvedFolderTitle,
        folder: lessonFolder,
        divisionSlug,
        divisionTitle: resolvedDivisionTitle,
        divisionRelPath,
        language: resolvedLang || null,
        lessons: preparedLessons,
      });
    }

    // Direct API fallback: write locally (dev) and/or commit via GITHUB_TOKEN
    let persistedCount = 0;
    const divisionContent = `---
title: "${cleanYamlString(resolvedDivisionTitle)}"
description: "Bible lesson PDFs from ${cleanYamlString(resolvedFolderTitle)}."
---
`;

    const divisionDiskPath = path.join(
      process.cwd(),
      'content',
      'bible-divisions',
      `${divisionSlug}.md`
    );
    try {
      const divDir = path.dirname(divisionDiskPath);
      if (!fs.existsSync(divDir)) {
        fs.mkdirSync(divDir, { recursive: true });
      }
      if (!fs.existsSync(divisionDiskPath)) {
        fs.writeFileSync(divisionDiskPath, divisionContent, 'utf8');
      }
    } catch {
      // Non-blocking on read-only serverless environments
    }

    await commitToGitHubIfConfigured(
      divisionRelPath,
      divisionContent,
      `Add lesson division: ${resolvedDivisionTitle}`
    );

    const lessonDir = path.join(process.cwd(), 'content', 'lessons', lessonFolder);
    try {
      if (!fs.existsSync(lessonDir)) {
        fs.mkdirSync(lessonDir, { recursive: true });
      }
    } catch {
      // Non-blocking
    }

    for (const item of preparedLessons) {
      const diskPath = path.join(lessonDir, item.filename);
      const repoRelPath = `content/lessons/${item.relativePath}`;

      const lessonMdx = `---
title: "${cleanYamlString(item.title)}"${item.language ? `\nlanguage: "${cleanYamlString(item.language)}"` : ''}
division: ${divisionRelPath}
teacher: "Jesus Loves Ministry"
description: "${cleanYamlString(item.description)}"
publishedDate: ${publishedDate}
pdfUrl: "${item.pdfUrl}"
---

# ${item.title}

Study notes PDF from **${resolvedFolderTitle}**${item.language ? ` (${item.language})` : ''}. Use the **Read Lesson** or **Download PDF** button to open the full document.
`;

      let wroteLocal = false;
      try {
        fs.writeFileSync(diskPath, lessonMdx, 'utf8');
        wroteLocal = true;
      } catch {
        // Read-only serverless filesystem
      }

      const committedGitHub = await commitToGitHubIfConfigured(
        repoRelPath,
        lessonMdx,
        `Import lesson PDF: ${item.title} via Tina Admin`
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
      folderName: resolvedFolderTitle,
      folder: lessonFolder,
      divisionSlug,
      divisionTitle: resolvedDivisionTitle,
      divisionRelPath,
      language: resolvedLang || null,
      lessons: preparedLessons,
    });
  } catch (error: any) {
    console.error('Drive folder import route error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'An unexpected error occurred while importing the Google Drive folder.',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: '/api/drive/folder',
    method: 'POST',
    description: 'Imports PDF files from a public Google Drive folder into TinaCMS lesson documents.',
    bodyParams: {
      folderUrl: 'string (required) - e.g. https://drive.google.com/drive/folders/...',
      folderName: 'string (optional) - defaults to Google Drive folder title',
      language: 'string (optional) - any language (auto-detects if omitted)',
      divisionName: 'string (optional) - biblical division or series name',
    },
  });
}
