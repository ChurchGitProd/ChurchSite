'use client';

import React, { useState } from 'react';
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
  const [isDownloading, setIsDownloading] = useState(false);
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
  const isExternalUrl = !driveDownloadUrl && !isLocalPath;

  let downloadHref: string;
  if (driveDownloadUrl) {
    downloadHref = driveDownloadUrl;
  } else if (isLocalPath) {
    // Direct static CDN link ensures large files (up to 100MB+) download reliably without serverless function limits
    downloadHref = sanitizedTarget.startsWith('/') ? sanitizedTarget : `/${sanitizedTarget}`;
  } else {
    // Direct external/R2 CDN link avoids proxying large files through serverless functions
    downloadHref = sanitizedTarget;
  }

  const handleExternalDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isExternalUrl || isDownloading) return;
    e.preventDefault();
    setIsDownloading(true);
    try {
      const response = await fetch(downloadHref, { mode: 'cors' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename || downloadHref.split('/').pop()?.split('?')[0] || 'download';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      // Fallback to opening the direct CDN URL if CORS is not enabled on the remote host
      window.open(downloadHref, '_blank', 'noopener,noreferrer');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <a
      href={downloadHref}
      download={driveDownloadUrl || isExternalUrl ? undefined : filename || true}
      target={driveDownloadUrl || isExternalUrl ? '_blank' : undefined}
      rel={driveDownloadUrl || isExternalUrl ? 'noopener noreferrer' : undefined}
      onClick={isExternalUrl ? handleExternalDownload : undefined}
      aria-busy={isDownloading || undefined}
      aria-label={ariaLabel}
      title={title}
      className={className}
    >
      {children}
    </a>
  );
}
