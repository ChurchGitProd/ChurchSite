import React from 'react';
import {
  sanitizeDocumentUrl,
  isValidPdfUrl,
  getGoogleDriveViewUrl,
} from '@/lib/media';

interface ReadPdfLinkProps {
  pdfFile?: string | null;
  children: React.ReactNode;
  className?: string;
  unavailableTitle?: string;
}

export default function ReadPdfLink({
  pdfFile,
  children,
  className = '',
  unavailableTitle = 'Lesson PDF is not available yet',
}: ReadPdfLinkProps) {
  const sanitized = sanitizeDocumentUrl(pdfFile);
  if (!isValidPdfUrl(sanitized)) {
    return (
      <span
        aria-disabled="true"
        title={unavailableTitle}
        className={`${className} opacity-50 cursor-not-allowed no-underline hover:no-underline`}
      >
        {children}
      </span>
    );
  }

  const driveViewUrl = getGoogleDriveViewUrl(sanitized);

  return (
    <a
      href={driveViewUrl || sanitized}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
