import { NextRequest, NextResponse } from 'next/server';
import dns from 'dns';
import { extractGoogleDriveFileId } from '@/lib/media';
import {
  isR2Configured,
  buildR2ObjectKey,
  uploadBufferToR2,
} from '@/lib/r2';

if (typeof dns.setDefaultResultOrder === 'function') {
  try {
    dns.setDefaultResultOrder('ipv4first');
  } catch {
    // Ignore
  }
}

const MAX_MIRROR_BYTES = 20 * 1024 * 1024; // 20 MB cap for serverless mirroring

async function fetchGoogleDrivePdfBuffer(fileId: string): Promise<Buffer | null> {
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  };

  const candidates = [
    `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`,
    `https://drive.google.com/uc?export=download&id=${fileId}&confirm=t`,
  ];

  for (const url of candidates) {
    const res = await fetch(url, { headers, redirect: 'follow', cache: 'no-store' });
    if (!res.ok) continue;

    const declaredLength = Number(res.headers.get('content-length') || 0);
    if (declaredLength > MAX_MIRROR_BYTES) {
      return null;
    }

    const ct = (res.headers.get('content-type') || '').toLowerCase();
    const arrayBuf = await res.arrayBuffer();
    const buf = Buffer.from(arrayBuf);
    if (buf.length > MAX_MIRROR_BYTES) {
      return null;
    }

    // Check for real PDF header (%PDF-) or explicit PDF content-type
    if (
      ct.includes('application/pdf') ||
      (buf.length >= 5 && buf.subarray(0, 5).toString('ascii') === '%PDF-')
    ) {
      return buf;
    }

    // Handle Google Drive HTML virus-scan warning page by extracting hidden confirm form params
    if (ct.includes('text/html') && buf.length < 512_000) {
      const html = buf.toString('utf8');
      const actionMatch = html.match(/<form[^>]+action="([^"]+)"/i);
      if (actionMatch?.[1]) {
        const confirmUrl = new URL(actionMatch[1].replace(/&amp;/g, '&'));
        const inputRegex = /<input[^>]+name="([^"]+)"[^>]+value="([^"]*)"/gi;
        let m: RegExpExecArray | null;
        while ((m = inputRegex.exec(html)) !== null) {
          confirmUrl.searchParams.set(m[1], m[2]);
        }
        const confirmedRes = await fetch(confirmUrl.toString(), {
          headers,
          redirect: 'follow',
          cache: 'no-store',
        });
        if (confirmedRes.ok) {
          const confirmedBuf = Buffer.from(await confirmedRes.arrayBuffer());
          const confirmedCt = (confirmedRes.headers.get('content-type') || '').toLowerCase();
          if (
            confirmedCt.includes('application/pdf') ||
            (confirmedBuf.length >= 5 &&
              confirmedBuf.subarray(0, 5).toString('ascii') === '%PDF-')
          ) {
            return confirmedBuf;
          }
        }
      }
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { driveFileId, driveFileUrl, folder = 'lessons', filename } = body;

    const fileId =
      (typeof driveFileId === 'string' && /^[a-zA-Z0-9_-]{10,}$/.test(driveFileId.trim())
        ? driveFileId.trim()
        : null) || extractGoogleDriveFileId(driveFileUrl);

    if (!fileId) {
      return NextResponse.json(
        { success: false, error: 'Invalid Google Drive file ID or URL.' },
        { status: 400 }
      );
    }

    const fallbackDriveUrl = `https://drive.google.com/file/d/${fileId}/view`;

    if (!isR2Configured()) {
      return NextResponse.json({
        success: true,
        mirrored: false,
        r2Configured: false,
        pdfUrl: fallbackDriveUrl,
      });
    }

    const pdfBuffer = await fetchGoogleDrivePdfBuffer(fileId);
    if (!pdfBuffer) {
      return NextResponse.json({
        success: true,
        mirrored: false,
        r2Configured: true,
        pdfUrl: fallbackDriveUrl,
        warning: 'Google Drive did not return direct PDF bytes; kept Drive view link.',
      });
    }

    const targetFolder =
      typeof folder === 'string' && folder.trim()
        ? `lessons/${folder.trim()}`
        : 'lessons';
    const targetName =
      typeof filename === 'string' && filename.trim()
        ? filename.trim()
        : `${fileId}.pdf`;

    const key = buildR2ObjectKey(targetFolder, targetName, 'pdf');
    const { publicUrl } = await uploadBufferToR2({
      key,
      body: pdfBuffer,
      contentType: 'application/pdf',
    });

    return NextResponse.json({
      success: true,
      mirrored: true,
      r2Configured: true,
      pdfUrl: publicUrl,
      key,
    });
  } catch (err: any) {
    console.error('R2 mirror-drive error:', err);
    return NextResponse.json(
      {
        success: false,
        error: err?.message || 'Unexpected error mirroring Drive PDF to Cloudflare R2.',
      },
      { status: 500 }
    );
  }
}
