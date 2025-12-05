import { useEffect } from 'react';

export default function WhatsAppButton() {
  // Floating button, always visible bottom right; smaller and higher on desktop
  return (
    <a
      href="https://wa.me/61XXXXXXXXX"
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed z-50 bottom-6 right-6 bg-whatsapp rounded-full p-2 shadow-soft hover:bg-whatsapp/80 focus:outline-none focus:ring-2 focus:ring-whatsapp transition md:bottom-24 md:right-10 md:p-2.5"
      style={{ boxShadow: '0 4px 24px rgba(37, 211, 102, 0.18)' }}
    >
      <svg width="28" height="28" fill="none" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="16" fill="#25D366" />
        <path d="M22.1 18.8c-.3-.2-1.7-.8-2-1s-.5-.2-.7.1-.8 1-1 1.2-.4.2-.7.1c-.9-.3-1.7-.8-2.3-1.5-.6-.6-1.1-1.4-1.3-2.3 0-.2 0-.5.2-.6.2-.2.4-.5.6-.7.1-.2.2-.4.1-.7-.1-.2-.7-1.7-.9-2.3-.2-.5-.5-.4-.7-.4-.2 0-.4 0-.6 0-.2 0-.5.1-.7.3-.2.2-1 1-1 2.3s.7 2.7 2.2 4c1.5 1.3 3.3 2.1 4.7 2.1 1.4 0 2.1-.6 2.3-.9.2-.3.3-.7.2-.8-.1-.1-.4-.3-.7-.5z" fill="#fff"/>
      </svg>
    </a>
  );
}
