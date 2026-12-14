import React, { useRef, useState } from 'react';
import { wrapFieldsWithMeta } from 'tinacms';

/**
 * Custom TinaCMS field component for PDF URLs with direct Cloudflare R2 upload.
 * Supports pasting a URL (R2 or Google Drive) OR uploading a local .pdf directly
 * into Cloudflare R2 via presigned PUT URL (no server upload size limits).
 */
export const R2PdfField = wrapFieldsWithMeta((props: any) => {
  const { input } = props;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const urlInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const isSupportedPdfLink = (val: string): boolean => {
    const trimmed = val.trim();
    if (!trimmed) return false;
    if (/^https?:\/\/(drive|docs)\.google\.com\//i.test(trimmed)) return true;
    const clean = trimmed.split('?')[0].split('#')[0].toLowerCase();
    return clean.endsWith('.pdf');
  };

  const applyPastedUrl = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      setIsError(true);
      setStatusMsg('Clipboard is empty. Copy your Cloudflare PDF URL first, then click Paste URL.');
      return;
    }

    input.onChange(trimmed);
    if (typeof input.onBlur === 'function') {
      input.onBlur();
    }

    if (isSupportedPdfLink(trimmed)) {
      setIsError(false);
      setStatusMsg('PDF URL pasted and ready to save. Click "Test PDF ↗" below to preview.');
    } else {
      setIsError(true);
      setStatusMsg('URL pasted, but it should end with .pdf (or be a Google Drive PDF link).');
    }
  };

  const handlePasteClick = async () => {
    try {
      if (navigator?.clipboard?.readText) {
        const clipText = await navigator.clipboard.readText();
        applyPastedUrl(clipText);
        return;
      }
    } catch {
      // Clipboard API permission denied or unsupported — fall back to prompt/focus
    }

    const manual = window.prompt('Paste your Cloudflare R2 / PDF URL below:');
    if (manual !== null) {
      applyPastedUrl(manual);
    } else {
      urlInputRef.current?.focus();
    }
  };

  const handleClear = () => {
    input.onChange('');
    if (typeof input.onBlur === 'function') {
      input.onBlur();
    }
    setStatusMsg(null);
    setIsError(false);
    urlInputRef.current?.focus();
  };

  const currentVal = String(input.value || '').trim();
  const canTestLink = /^https?:\/\/.+/i.test(currentVal) && isSupportedPdfLink(currentVal);

  const inferFolderFromHash = () => {
    if (typeof window !== 'undefined' && window.location.hash.includes('/collections/book')) {
      return 'books';
    }
    return 'lessons';
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setIsError(true);
      setStatusMsg('Please choose a valid .pdf file.');
      e.target.value = '';
      return;
    }

    setUploading(true);
    setIsError(false);
    setStatusMsg(`Requesting Cloudflare R2 upload link for "${file.name}"...`);

    try {
      const presignRes = await fetch('/api/r2/presign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          contentType: 'application/pdf',
          folder: inferFolderFromHash(),
        }),
      });

      const presignData = await presignRes.json();
      if (!presignRes.ok || !presignData.success || !presignData.uploadUrl) {
        throw new Error(presignData.error || 'Could not initialize Cloudflare R2 upload.');
      }

      setStatusMsg(`Uploading "${file.name}" to Cloudflare R2...`);
      const putRes = await fetch(presignData.uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/pdf',
        },
        body: file,
      });

      if (!putRes.ok) {
        throw new Error(`R2 upload failed (HTTP ${putRes.status}). Check R2 bucket CORS settings.`);
      }

      input.onChange(presignData.publicUrl);
      setIsError(false);
      setStatusMsg(`Uploaded to Cloudflare R2: ${presignData.key}`);
    } catch (err: any) {
      setIsError(true);
      setStatusMsg(err?.message || 'Failed to upload PDF to Cloudflare R2.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          ref={urlInputRef}
          type="text"
          id={input.name}
          name={input.name}
          value={input.value || ''}
          onChange={(e) => {
            input.onChange(e);
            if (!e.target.value.trim()) {
              setStatusMsg(null);
              setIsError(false);
            }
          }}
          onBlur={(e) => {
            const trimmed = e.target.value.trim();
            if (trimmed !== e.target.value) {
              input.onChange(trimmed);
            }
            input.onBlur?.(e);
          }}
          placeholder="https://pub-...r2.dev/...pdf or Google Drive PDF link"
          style={{
            flex: '1 1 220px',
            padding: '10px 12px',
            fontSize: '13px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            outline: 'none',
            boxSizing: 'border-box',
            backgroundColor: '#ffffff',
            color: '#0f172a',
          }}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={handlePasteClick}
          title="Paste copied PDF URL from clipboard"
          style={{
            padding: '9px 14px',
            fontSize: '12px',
            fontWeight: 600,
            color: '#ffffff',
            backgroundColor: '#163b6c',
            border: '1px solid #0e2646',
            borderRadius: '6px',
            cursor: uploading ? 'not-allowed' : 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          }}
        >
          📋 Paste URL
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileSelected}
          style={{ display: 'none' }}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          style={{
            padding: '9px 14px',
            fontSize: '12px',
            fontWeight: 600,
            color: '#ffffff',
            backgroundColor: uploading ? '#64748b' : '#f38020',
            border: '1px solid #d96b0f',
            borderRadius: '6px',
            cursor: uploading ? 'not-allowed' : 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          }}
        >
          {uploading ? 'Uploading to R2...' : '☁ Upload PDF to R2'}
        </button>
        {currentVal && (
          <button
            type="button"
            disabled={uploading}
            onClick={handleClear}
            title="Clear PDF URL"
            style={{
              padding: '9px 12px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#475569',
              backgroundColor: '#f1f5f9',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              cursor: uploading ? 'not-allowed' : 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Clear
          </button>
        )}
      </div>

      {canTestLink && (
        <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
          <a
            href={currentVal}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#1d4b8a',
              fontWeight: 600,
              textDecoration: 'underline',
            }}
          >
            Test PDF ↗
          </a>
          <span style={{ color: '#64748b', fontSize: '11px' }}>
            Opens the linked PDF in a new tab to verify before saving.
          </span>
        </div>
      )}

      {statusMsg && (
        <div
          style={{
            marginTop: '6px',
            padding: '6px 10px',
            borderRadius: '5px',
            fontSize: '11px',
            backgroundColor: isError ? '#fef2f2' : '#f0fdf4',
            color: isError ? '#b91c1c' : '#15803d',
            border: `1px solid ${isError ? '#fecaca' : '#bbf7d0'}`,
            wordBreak: 'break-word',
          }}
        >
          {statusMsg}
        </div>
      )}

      <div style={{ marginTop: '6px', fontSize: '11px', color: '#64748b', lineHeight: '1.4' }}>
        Click <strong>📋 Paste URL</strong> to paste your Cloudflare R2 / CDN PDF link, or click <strong>☁ Upload PDF to R2</strong> to upload a new PDF file.
      </div>
    </div>
  );
});

export default R2PdfField;
