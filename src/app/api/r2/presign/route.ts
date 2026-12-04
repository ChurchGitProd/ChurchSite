import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import {
  isR2Configured,
  buildR2ObjectKey,
  createPresignedR2UploadUrl,
} from '@/lib/r2';

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp']);

export async function GET() {
  return NextResponse.json({
    configured: isR2Configured(),
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!isR2Configured()) {
      return NextResponse.json(
        {
          success: false,
          configured: false,
          error:
            'Cloudflare R2 credentials are not configured on the server yet. Add R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL in Vercel Environment Variables.',
        },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { filename, contentType, folder = 'lessons' } = body;

    if (!filename || typeof filename !== 'string') {
      return NextResponse.json(
        { success: false, error: 'A valid filename is required.' },
        { status: 400 }
      );
    }

    const ext = path.extname(filename).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        {
          success: false,
          error: `File type "${ext || 'unknown'}" is not allowed. Permitted: .pdf, .png, .jpg, .jpeg, .webp.`,
        },
        { status: 400 }
      );
    }

    const resolvedContentType =
      typeof contentType === 'string' && contentType.trim()
        ? contentType.trim()
        : ext === '.pdf'
          ? 'application/pdf'
          : 'application/octet-stream';

    const baseKey = buildR2ObjectKey(
      typeof folder === 'string' && folder.trim() ? folder.trim() : 'lessons',
      filename,
      ext.slice(1)
    );

    const { uploadUrl, publicUrl, key } = await createPresignedR2UploadUrl({
      key: baseKey,
      contentType: resolvedContentType,
      expiresIn: 300,
    });

    return NextResponse.json({
      success: true,
      configured: true,
      uploadUrl,
      publicUrl,
      key,
    });
  } catch (err: any) {
    console.error('R2 presign route error:', err);
    return NextResponse.json(
      {
        success: false,
        error: err?.message || 'Failed to generate Cloudflare R2 upload URL.',
      },
      { status: 500 }
    );
  }
}
