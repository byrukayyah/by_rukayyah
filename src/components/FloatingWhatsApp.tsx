"use client";

import { MessageCircle } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/catalog";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(BRAND.defaultWhatsAppGreeting);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or chat with by_rukayyah on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 rounded-full bg-charcoal px-4 py-3 sm:px-5 sm:py-3.5 text-ivory shadow-[0_12px_32px_-8px_rgba(28,25,23,0.45)] border border-gold/40 transition-all duration-300 hover:bg-gold hover:text-charcoal hover:border-gold hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
    >
      <MessageCircle
        className="w-5 h-5 text-gold transition-colors group-hover:text-charcoal"
        strokeWidth={1.7}
      />
      <span className="hidden sm:inline text-[11px] font-medium uppercase tracking-[0.18em]">
        WhatsApp Order
      </span>
    </a>
  );
}
