"use client";

import { track } from "@vercel/analytics";

// Número en formato internacional, sin "+" ni espacios.
const PHONE = "34684342984";
const MESSAGE = "Hola Dos Studio, he visto vuestra web y me gustaría saber más sobre vuestros servicios.";

export default function WhatsAppButton() {
  const href = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      onClick={() => track("whatsapp_click")}
      className="group fixed bottom-5 right-5 z-[90] flex items-center gap-3 md:bottom-8 md:right-8"
    >
      <span className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 md:block">
        ¿Hablamos por WhatsApp?
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M16.004 3C8.82 3 3 8.82 3 16.004c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75a12.96 12.96 0 0 0 6.32 1.62h.01C23.18 28.87 29 23.05 29 15.87 29 8.82 23.18 3 16.004 3Zm0 23.68h-.01a10.77 10.77 0 0 1-5.49-1.5l-.39-.23-3.97 1.04 1.06-3.87-.26-.4a10.73 10.73 0 0 1-1.65-5.72c0-5.94 4.84-10.78 10.79-10.78 5.94 0 10.77 4.84 10.77 10.78-.01 5.83-4.85 10.68-10.85 10.68Zm5.91-8.07c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.22.32-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.22-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.58 1.16 3.12 1.32 3.33.16.22 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.03.13.62-.09 1.92-.78 2.19-1.54.27-.76.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37Z" />
        </svg>
      </span>
    </a>
  );
}
