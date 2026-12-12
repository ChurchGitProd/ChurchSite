'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, ExternalLink, CheckCircle2, ClipboardList } from 'lucide-react';

interface OneTimeGoogleFormModalProps {
  enabled: boolean;
  title: string;
  description: string;
  formUrl: string;
}

const COMPLETED_STORAGE_KEY = 'jlm_google_form_completed_v1';
const COMPLETED_COOKIE_NAME = 'jlm_google_form_completed_v1';
const SNOOZE_SESSION_KEY = 'jlm_google_form_snoozed_session';

function buildEmbedUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.set('embedded', 'true');
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

function getCookieValue(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

function isFormCompleted(formUrl: string): boolean {
  try {
    if (localStorage.getItem(COMPLETED_STORAGE_KEY) === formUrl) {
      return true;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return getCookieValue(COMPLETED_COOKIE_NAME) === formUrl;
}

function markFormCompleted(formUrl: string): void {
  try {
    localStorage.setItem(COMPLETED_STORAGE_KEY, formUrl);
  } catch {
    // Ignore storage access restrictions
  }
  try {
    const oneYearSeconds = 60 * 60 * 24 * 365;
    document.cookie = `${COMPLETED_COOKIE_NAME}=${encodeURIComponent(
      formUrl
    )}; path=/; max-age=${oneYearSeconds}; SameSite=Lax`;
  } catch {
    // Ignore cookie access restrictions
  }
}

export default function OneTimeGoogleFormModal({
  enabled,
  title,
  description,
  formUrl,
}: OneTimeGoogleFormModalProps) {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const iframeLoadCount = useRef(0);

  useEffect(() => {
    if (!enabled || !formUrl.trim()) return;
    if (isFormCompleted(formUrl)) return;

    try {
      if (sessionStorage.getItem(SNOOZE_SESSION_KEY) === formUrl) {
        return;
      }
    } catch {
      // Ignore sessionStorage errors
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [enabled, formUrl]);

  if (!enabled || !formUrl.trim() || !visible) {
    return null;
  }

  const embedUrl = buildEmbedUrl(formUrl);

  const finalizeCompletion = () => {
    markFormCompleted(formUrl);
    setSubmitted(true);
    window.setTimeout(() => {
      setVisible(false);
    }, 1800);
  };

  const handleIframeLoad = () => {
    iframeLoadCount.current += 1;
    // 1st load is the initial form; 2nd load occurs when Google Form navigates to /formResponse after submit.
    if (iframeLoadCount.current >= 2) {
      finalizeCompletion();
    }
  };

  const handleLater = () => {
    try {
      sessionStorage.setItem(SNOOZE_SESSION_KEY, formUrl);
    } catch {
      // Ignore sessionStorage errors
    }
    setVisible(false);
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="google-form-modal-title"
    >
      <div className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#0F2A4D] text-white px-5 py-4 flex items-start justify-between gap-4 border-b border-[#F3CF7A]/25">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#F3CF7A]/15 border border-[#F3CF7A]/40 flex items-center justify-center text-[#F3CF7A] shrink-0 mt-0.5">
              <ClipboardList className="w-4 h-4" />
            </div>
            <div>
              <h2 id="google-form-modal-title" className="font-heading text-lg font-bold text-[#F3CF7A]">
                {title}
              </h2>
              <p className="text-xs text-[#E2EAF4] leading-relaxed mt-0.5">{description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLater}
            aria-label="Remind me later"
            title="Remind me later"
            className="p-1.5 rounded-lg text-[#E2EAF4]/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {submitted ? (
          <div className="p-10 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-heading text-xl font-bold text-primary">
              Thank you! Form completed.
            </h3>
            <p className="text-xs text-muted-foreground">
              This form will no longer appear on the website for you.
            </p>
          </div>
        ) : (
          <div className="flex-1 min-h-[380px] sm:min-h-[460px] bg-white overflow-hidden">
            <iframe
              src={embedUrl}
              title={title}
              onLoad={handleIframeLoad}
              className="w-full h-full min-h-[380px] sm:min-h-[460px] border-0"
            >
              Loading…
            </iframe>
          </div>
        )}

        {/* Footer Controls */}
        {!submitted && (
          <div className="px-5 py-3.5 bg-muted/60 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs">
            <a
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-tertiary transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Form in New Tab</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLater}
                className="px-3 py-1.5 rounded-lg border border-border bg-card text-muted-foreground hover:text-primary font-medium transition-colors"
              >
                Later
              </button>
              <button
                type="button"
                onClick={finalizeCompletion}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 font-semibold transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>I&apos;ve Submitted</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
