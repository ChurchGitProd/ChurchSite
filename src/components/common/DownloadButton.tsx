import React from 'react';
import { sanitizeDocumentUrl, getGoogleDriveDownloadUrl } from '@/lib/media';

interface DownloadButtonProps {
  url?: string;
  file?: string;
  filename?: string;
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  disabledTooltip?: string;
  ariaLabel?: string;
  title?: string;
}

export default function DownloadButton({
  url,
  file,
  filename,
  children,
  className = '',
  disabled = false,
  disabledTooltip = 'Document currently unavailable',
  ariaLabel,
  title,
}: DownloadButtonProps) {
  const rawTarget = file || url || '';
  const sanitizedTarget = sanitizeDocumentUrl(rawTarget);
  const isUnavailable = disabled || (!url && !file) || !sanitizedTarget;

  if (isUnavailable) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={ariaLabel}
        title={title || disabledTooltip}
        className={`${className} opacity-60 cursor-not-allowed`}
      >
        {children}
      </button>
    );
  }

  // Determine effective target
  const driveDownloadUrl = getGoogleDriveDownloadUrl(sanitizedTarget);
  const isLocalPath =
    sanitizedTarget.startsWith('/') ||
    sanitizedTarget.startsWith('uploads/') ||
    sanitizedTarget.startsWith('documents/');

  let downloadHref: string;
  if (driveDownloadUrl) {
    downloadHref = driveDownloadUrl;
  } else if (isLocalPath) {
    // Direct static CDN link ensures large files (up to 100MB+) download reliably without serverless function limits
    downloadHref = sanitizedTarget.startsWith('/') ? sanitizedTarget : `/${sanitizedTarget}`;
  } else {
    const queryParams = new URLSearchParams();
    if (/^https?:\/\//i.test(sanitizedTarget)) {
      queryParams.set('url', sanitizedTarget);
    } else if (file) {
      queryParams.set('file', sanitizedTarget);
    } else if (url) {
      queryParams.set('url', sanitizedTarget);
    }
    if (filename) queryParams.set('filename', filename);
    downloadHref = `/api/download?${queryParams.toString()}`;
  }

  return (
    <a
      href={downloadHref}
      download={driveDownloadUrl ? undefined : filename || true}
      target={driveDownloadUrl ? '_blank' : undefined}
      rel={driveDownloadUrl ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      title={title}
      className={className}
    >
      {children}
    </a>
  );
}
