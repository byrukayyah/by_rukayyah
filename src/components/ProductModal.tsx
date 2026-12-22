"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, MessageCircle, Clock, Ruler, Sparkles, Scissors } from "lucide-react";
import { CatalogItem, buildWhatsAppUrl } from "@/data/catalog";

interface ProductModalProps {
  item: CatalogItem | null;
  onClose: () => void;
}

export default function ProductModal({ item, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const whatsappMessage = `Assalamu alaikum by_rukayyah, I am interested in "${item.name}" (${item.priceDisplay}, ${item.fabric}). I would like to place a custom order or ask about available color options.`;
  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface border border-border-warm shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close garment details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ivory/95 border border-border-warm text-charcoal transition-colors hover:bg-charcoal hover:text-ivory hover:border-charcoal cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.6} />
        </button>

        {/* Garment Image */}
        <div className="relative md:col-span-6 aspect-[3/4] md:aspect-auto md:min-h-[520px] bg-cream">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`object-cover ${item.objectPosition ?? "object-center"}`}
          />
          {item.tag && (
            <span className="absolute top-4 left-4 bg-ivory/95 border border-border-warm px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-charcoal">
              {item.tag}
            </span>
          )}
        </div>

        {/* Garment Details */}
        <div className="md:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-surface">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-medium">
              {item.categoryLabel}
            </p>
            <h2
              id="product-modal-title"
              className="mt-2 font-serif text-3xl sm:text-4xl leading-tight text-charcoal"
            >
              {item.name}
            </h2>
            <p className="mt-2 text-lg font-medium text-charcoal">
              {item.priceDisplay}
              <span className="ml-2 text-xs font-normal text-stone">
                (Final quote depends on fabric & beadwork density)
              </span>
            </p>

            <div className="my-6 h-[1px] w-14 bg-gold" />

            <p className="text-sm leading-relaxed text-stone">
              {item.description}
            </p>

            {/* Specifications */}
            <dl className="mt-6 space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <Scissors
                  className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="font-medium text-charcoal">Fabric</dt>
                  <dd className="text-stone mt-0.5">{item.fabric}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sparkles
                  className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="font-medium text-charcoal">
                    Beadwork & Craft Notes
                  </dt>
                  <dd className="text-stone mt-0.5">{item.beadworkNotes}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Ruler
                  className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="font-medium text-charcoal">Sizing</dt>
                  <dd className="text-stone mt-0.5">{item.sizes}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <dt className="font-medium text-charcoal">
                    Estimated Turnaround
                  </dt>
                  <dd className="text-stone mt-0.5">{item.turnaround}</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* CTAs */}
          <div className="mt-8 pt-6 border-t border-border-warm space-y-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              Order on WhatsApp
            </a>
            <Link
              href={`/bespoke?category=${encodeURIComponent(item.categoryLabel)}&piece=${encodeURIComponent(item.name)}`}
              onClick={onClose}
              className="flex w-full items-center justify-center border border-border-warm bg-ivory px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-charcoal hover:bg-cream"
            >
              Request Custom Adaptation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
