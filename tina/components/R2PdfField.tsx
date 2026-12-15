import React, { useRef, useState } from 'react';
import { wrapFieldsWithMeta } from 'tinacms';

/**
 * Custom TinaCMS field component for PDF URLs (Cloudflare R2 / CDN / Google Drive).
 * Provides one-click Paste URL, Clear, validation, and Test PDF preview controls.
 */
export const R2PdfField = wrapFieldsWithMeta((props: any) => {
  const { input } = props;
  const urlInputRef = useRef<HTMLInputElement | null>(null);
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
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          }}
        >
          📋 Paste URL
        </button>
        {currentVal && (
          <button
            type="button"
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
              cursor: 'pointer',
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
        Click <strong>📋 Paste URL</strong> to paste your Cloudflare R2 / CDN PDF link or Google Drive PDF URL.
      </div>
    </div>
  );
});

export default R2PdfField;
