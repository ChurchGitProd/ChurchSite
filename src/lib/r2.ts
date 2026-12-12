import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { slugifyContentName } from './githubCommit';

export interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  publicUrl: string;
}

export function getR2Config(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();
  const publicUrl = process.env.R2_PUBLIC_URL?.trim();

  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName || !publicUrl) {
    return null;
  }

  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucketName,
    publicUrl: publicUrl.replace(/\/+$/, ''),
  };
}

export function isR2Configured(): boolean {
  return getR2Config() !== null;
}

let cachedS3Client: { key: string; client: S3Client } | null = null;

export function getR2Client(config?: R2Config): S3Client {
  const cfg = config ?? getR2Config();
  if (!cfg) {
    throw new Error(
      'Cloudflare R2 is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL.'
    );
  }

  const cacheKey = `${cfg.accountId}:${cfg.accessKeyId}`;
  if (!cachedS3Client || cachedS3Client.key !== cacheKey) {
    cachedS3Client = {
      key: cacheKey,
      client: new S3Client({
        region: 'auto',
        endpoint: `https://${cfg.accountId}.r2.cloudflarestorage.com`,
        credentials: {
          accessKeyId: cfg.accessKeyId,
          secretAccessKey: cfg.secretAccessKey,
        },
      }),
    };
  }

  return cachedS3Client.client;
}

export function buildR2ObjectKey(
  folder: string,
  filename: string,
  fallbackExt = 'pdf'
): string {
  const cleanFolder = folder
    .split('/')
    .map((seg) => slugifyContentName(seg))
    .filter(Boolean)
    .join('/');

  const dotIdx = filename.lastIndexOf('.');
  const rawBase = dotIdx > 0 ? filename.slice(0, dotIdx) : filename;
  const rawExt = dotIdx > 0 ? filename.slice(dotIdx + 1).toLowerCase() : fallbackExt;
  const cleanExt = rawExt.replace(/[^a-z0-9]/g, '') || fallbackExt;
  const cleanBase = slugifyContentName(rawBase) || `file-${Date.now()}`;

  return cleanFolder
    ? `${cleanFolder}/${cleanBase}.${cleanExt}`
    : `${cleanBase}.${cleanExt}`;
}

export function getR2PublicUrl(key: string, config?: R2Config): string {
  const cfg = config ?? getR2Config();
  if (!cfg) {
    throw new Error('Cloudflare R2 public URL is not configured.');
  }
  return `${cfg.publicUrl}/${key.replace(/^\/+/, '')}`;
}

export async function createPresignedR2UploadUrl({
  key,
  contentType,
  expiresIn = 300,
}: {
  key: string;
  contentType: string;
  expiresIn?: number;
}): Promise<{ uploadUrl: string; publicUrl: string; key: string }> {
  const cfg = getR2Config();
  if (!cfg) {
    throw new Error('Cloudflare R2 is not configured.');
  }

  const client = getR2Client(cfg);
  const command = new PutObjectCommand({
    Bucket: cfg.bucketName,
    Key: key,
    ContentType: contentType,
  });

  const uploadUrl = await getSignedUrl(client, command, { expiresIn });
  return {
    uploadUrl,
    publicUrl: getR2PublicUrl(key, cfg),
    key,
  };
}

export async function uploadBufferToR2({
  key,
  body,
  contentType,
}: {
  key: string;
  body: Buffer | Uint8Array;
  contentType: string;
}): Promise<{ publicUrl: string; key: string }> {
  const cfg = getR2Config();
  if (!cfg) {
    throw new Error('Cloudflare R2 is not configured.');
  }

  const client = getR2Client(cfg);
  await client.send(
    new PutObjectCommand({
      Bucket: cfg.bucketName,
      Key: key,
      Body: body,
      ContentType: contentType,
    })
  );

  return {
    publicUrl: getR2PublicUrl(key, cfg),
    key,
  };
}
