"use client";

import Image from "next/image";
import { MessageCircle, Eye } from "lucide-react";
import { CatalogItem, buildWhatsAppUrl } from "@/data/catalog";

interface ProductCardProps {
  item: CatalogItem;
  onSelect: (item: CatalogItem) => void;
}

export default function ProductCard({ item, onSelect }: ProductCardProps) {
  const whatsappMessage = `Assalamu alaikum by_rukayyah, I would like to inquire about ordering the "${item.name}" (${item.priceDisplay}). Could you share availability and tailoring timelines?`;
  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  return (
    <article className="group flex h-full flex-col bg-surface border border-border-warm/80 transition-all duration-300 hover:border-taupe hover:shadow-[0_16px_40px_-24px_rgba(28,25,23,0.22)]">
      {/* Image Container */}
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`View details for ${item.name}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-cream text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover ${item.objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/10" />

        {item.tag && (
          <span className="absolute top-3.5 left-3.5 bg-ivory/95 backdrop-blur-sm border border-border-warm px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-charcoal">
            {item.tag}
          </span>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.22em] text-gold-dark font-medium">
            {item.categoryLabel}
          </span>
          <span className="text-xs font-medium text-charcoal whitespace-nowrap">
            {item.priceDisplay}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-[1.45rem] leading-snug text-charcoal">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="text-left transition-colors hover:text-gold-dark focus:outline-none"
          >
            {item.name}
          </button>
        </h3>

        <div className="mt-3 space-y-2 text-xs leading-relaxed text-stone flex-1">
          <p>
            <span className="text-charcoal font-medium">Fabric:</span>{" "}
            {item.fabric}
          </p>
          <p className="line-clamp-2">
            <span className="text-charcoal font-medium">Beadwork:</span>{" "}
            {item.beadworkNotes}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-border-warm/70 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 border border-border-warm bg-ivory px-3 py-2.5 text-[11px] uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-charcoal hover:bg-cream cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.6} />
            Details
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 bg-charcoal px-3 py-2.5 text-[11px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
          >
            <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
            Order
          </a>
        </div>
      </div>
    </article>
  );
}
