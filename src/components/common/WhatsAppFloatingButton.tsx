import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppChatUrl } from '@/lib/navConfig';

interface WhatsAppFloatingButtonProps {
  enabled: boolean;
  phoneNumber: string;
  prefillMessage?: string;
}

export default function WhatsAppFloatingButton({
  enabled,
  phoneNumber,
  prefillMessage,
}: WhatsAppFloatingButtonProps) {
  if (!enabled || !phoneNumber.trim()) {
    return null;
  }

  const href = buildWhatsAppChatUrl(phoneNumber, prefillMessage);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 group">
      <span
        className="pointer-events-none hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-secondary/95 text-secondary-foreground text-xs font-medium shadow-lg border border-tertiary-bright/35 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap"
      >
        Chat on WhatsApp ({phoneNumber})
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${phoneNumber})`}
        title={`WhatsApp ${phoneNumber}`}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-[0_6px_22px_rgba(37,211,102,0.45)] ring-2 ring-white/90 hover:scale-110 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-tertiary-bright"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
