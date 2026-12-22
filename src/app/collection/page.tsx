import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CollectionClient from "@/components/CollectionClient";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Explore bespoke Nigerian modest fashion by by_rukayyah: beaded T-Bubu gowns, silk Abayas, tailored Atamfa, French cord lace, veils, turbans, embellished mules, and kids wear.",
};

function CollectionFallback() {
  return (
    <div className="py-16 text-center text-sm text-stone">
      Loading curated collection...
    </div>
  );
}

export default function CollectionPage() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Page Header */}
      <section className="bg-cream border-b border-border-warm">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
            The Catalog
          </p>
          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.08]">
              Curated Collection
            </h1>
            <p className="text-sm sm:text-base text-stone max-w-lg leading-relaxed">
              Each piece can be ordered as shown or tailored in your preferred
              fabric, color palette, and modest coverage. Tap any garment to
              view craft notes or order directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Catalog */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        <Suspense fallback={<CollectionFallback />}>
          <CollectionClient />
        </Suspense>
      </section>

      {/* Bottom Bespoke Prompt */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pb-20">
        <div className="bg-surface border border-border-warm p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-medium">
              Need Something Unique?
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl text-charcoal">
              Bring your own fabric or inspiration sketch.
            </h2>
            <p className="mt-2 text-sm text-stone max-w-xl">
              Our Kano atelier happily works with client-supplied Atamfa, lace,
              or silk for completely custom commissions.
            </p>
          </div>
          <Link
            href="/bespoke"
            className="shrink-0 inline-flex items-center justify-center gap-2 bg-charcoal px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
          >
            Book Custom Order
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>
      </section>
    </div>
  );
}
