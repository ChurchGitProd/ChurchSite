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
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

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
          type="text"
          id={input.name}
          name={input.name}
          value={input.value || ''}
          onChange={input.onChange}
          onBlur={input.onBlur}
          placeholder="https://pub-...r2.dev/lessons/...pdf or Google Drive PDF link"
          style={{
            flex: '1 1 240px',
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
      </div>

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
        Click <strong>Upload PDF to R2</strong> to store a PDF directly in Cloudflare R2, or paste an existing R2 / Google Drive PDF URL.
      </div>
    </div>
  );
});

export default R2PdfField;
