import React from 'react';

interface WhatsAppIconProps {
  className?: string;
}

/**
 * Clean WhatsApp messenger glyph reused across the floating bubble and footer community card.
 */
export default function WhatsAppIcon({ className = 'w-6 h-6' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.38.64 4.61 1.76 6.53L3 29l6.65-1.74A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Zm0 2.4c5.85 0 10.6 4.75 10.6 10.6S21.85 26.6 16 26.6c-2.06 0-3.98-.59-5.6-1.6l-.4-.24-3.95 1.03 1.05-3.85-.26-.41A10.55 10.55 0 0 1 5.4 16C5.4 10.15 10.15 5.4 16 5.4Zm-4.26 5.3c-.23 0-.6.08-.91.42-.31.34-1.2 1.17-1.2 2.86 0 1.68 1.23 3.31 1.4 3.54.17.23 2.37 3.79 5.85 5.16 2.89 1.14 3.48.91 4.11.86.63-.06 2.02-.83 2.31-1.62.28-.8.28-1.48.2-1.62-.09-.15-.32-.23-.66-.4-.34-.17-2.02-.99-2.34-1.11-.31-.11-.54-.17-.77.17-.23.34-.88 1.11-1.08 1.34-.2.23-.4.25-.74.08-.34-.17-1.44-.53-2.75-1.69-1.02-.91-1.7-2.03-1.9-2.37-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.12-.23.06-.43-.03-.6-.09-.17-.75-1.85-1.05-2.53-.26-.63-.54-.54-.77-.55h-.65Z"
        fill="currentColor"
      />
    </svg>
  );
}
