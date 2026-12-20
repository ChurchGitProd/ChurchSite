import Link from 'next/link';
import { Video } from 'lucide-react';

interface ZoomFloatingButtonProps {
  enabled: boolean;
  url: string;
  label?: string;
}

export default function ZoomFloatingButton({
  enabled,
  url,
  label = 'Connect Portal (Zoom)',
}: ZoomFloatingButtonProps) {
  if (!enabled || !url.trim()) {
    return null;
  }

  const trimmedUrl = url.trim();
  const isExternal = /^https?:\/\//i.test(trimmedUrl);
  const displayLabel = label.trim() || 'Connect Portal (Zoom)';

  const bubbleClass =
    'w-14 h-14 rounded-full bg-[#0B5CFF] hover:bg-[#0847CC] text-white flex items-center justify-center shadow-[0_6px_22px_rgba(11,92,255,0.42)] ring-2 ring-white/90 hover:scale-110 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-tertiary-bright';

  return (
    <div className="fixed bottom-24 right-5 z-50 flex items-center gap-2.5 group">
      <span className="pointer-events-none hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-secondary/95 text-secondary-foreground text-xs font-medium shadow-lg border border-tertiary-bright/35 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
        {displayLabel}
      </span>
      {isExternal ? (
        <a
          href={trimmedUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={displayLabel}
          title={displayLabel}
          className={bubbleClass}
        >
          <Video className="w-7 h-7" />
        </a>
      ) : (
        <Link
          href={trimmedUrl}
          aria-label={displayLabel}
          title={displayLabel}
          className={bubbleClass}
        >
          <Video className="w-7 h-7" />
        </Link>
      )}
    </div>
  );
}
