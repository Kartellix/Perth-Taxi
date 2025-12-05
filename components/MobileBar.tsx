import { useEffect } from 'react';

export default function MobileBar() {
  // Hide on desktop, sticky on mobile
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-soft flex md:hidden justify-between items-center px-2 py-2 border-t border-light-grey">
      <a href="tel:+61XXXXXXXXX" className="flex-1 flex flex-col items-center justify-center px-1" aria-label="Call Now">
        <span className="flex items-center justify-center w-12 h-12 rounded-btn bg-black"><svg width="24" height="24" fill="none"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1C6.48 21 3 17.52 3 13.5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01l-2.2 2.2Z" fill="#FECF32"/></svg></span>
        <span className="text-xs mt-1 font-semibold">Call Now</span>
      </a>
      <a href="https://wa.me/61XXXXXXXXX" target="_blank" rel="noopener" className="flex-1 flex flex-col items-center justify-center px-1" aria-label="WhatsApp">
        <span className="flex items-center justify-center w-12 h-12 rounded-btn bg-whatsapp"><svg width="24" height="24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12c0 2.06.62 3.97 1.7 5.57L2 22l4.6-1.67A9.96 9.96 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm.01 17.93c-1.6 0-3.17-.47-4.49-1.36l-.32-.2-2.73.99.98-2.66-.21-.34A8.03 8.03 0 1 1 20.01 12c0 4.41-3.59 8-8 8Zm4.33-5.27c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.36.1-.48.1-.1.23-.26.34-.4.11-.14.15-.24.23-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.85.84-.85 2.06 0 1.22.87 2.41 1 2.58.12.16 1.71 2.6 4.15 3.54.58.2 1.03.32 1.39.41.58.14 1.12.12 1.54.07.47-.07 1.41-.57 1.61-1.12.2-.56.2-1.04.14-1.13-.06-.09-.22-.14-.46-.26Z" fill="#fff"/></svg></span>
        <span className="text-xs mt-1 font-semibold">WhatsApp</span>
      </a>
      <a href="/book" className="flex-1 flex flex-col items-center justify-center px-1" aria-label="Book Now">
        <span className="flex items-center justify-center w-12 h-12 rounded-btn bg-primary"><svg width="24" height="24" fill="none"><rect x="4" y="4" width="16" height="16" rx="4" fill="#1A1A1A"/><path d="M8 12h8M12 8v8" stroke="#FECF32" strokeWidth="2" strokeLinecap="round"/></svg></span>
        <span className="text-xs mt-1 font-semibold">Book Now</span>
      </a>
    </nav>
  );
}
