import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote, Sparkles, Scissors, MapPin } from "lucide-react";
import {
  BRAND,
  FEATURED_CATEGORIES,
  LOOKBOOK_ITEMS,
  TESTIMONIALS,
} from "@/data/catalog";

export default function HomePage() {
  return (
    <div className="bg-ivory">
      {/* 1. FULL-BLEED EDITORIAL HERO */}
      <section className="relative w-full overflow-hidden bg-cream md:min-h-[84vh] md:flex md:items-center">
        {/* Mobile Editorial Portrait Frame (unobstructed above copy) */}
        <div className="relative aspect-[4/3] w-full overflow-hidden md:hidden">
          <Image
            src="/images/hero.jpg"
            alt="by_rukayyah bespoke ivory and champagne-gold beaded modest gown"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[74%_18%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ivory to-transparent"
          />
        </div>

        {/* Desktop Full-Bleed Background Editorial Photography */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="by_rukayyah bespoke ivory and champagne-gold beaded modest gown"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_20%]"
          />
          {/* Soft Warm Gradient Overlay for High Typography Contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ivory/94 via-ivory/65 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory to-transparent"
          />
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 lg:px-10 pt-6 pb-16 md:py-24 bg-ivory md:bg-transparent">
          <div className="max-w-xl lg:max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
              <span className="h-[1px] w-8 bg-gold" />
              <span>{BRAND.city}</span>
            </div>

            <h1 className="mt-4 md:mt-5 font-serif text-[2.75rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] font-normal leading-[1.06] tracking-[-0.01em] text-charcoal">
              Quiet luxury, tailored{" "}
              <span className="italic text-gold-dark whitespace-nowrap">
                by hand
              </span>{" "}
              for your silhouette.
            </h1>

            <p className="mt-6 text-sm sm:text-base leading-relaxed text-stone max-w-lg">
              Bespoke Nigerian modest fashion crafted with architectural drape,
              intricate pearl beadwork, and heritage precision—from T-Bubu gowns
              and silk Abayas to Atamfa and festive kids couture.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
              <Link
                href="/collection"
                className="inline-flex items-center justify-center gap-2 bg-charcoal px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory transition-all duration-300 hover:bg-gold hover:text-charcoal"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
              <Link
                href="/bespoke"
                className="inline-flex items-center justify-center gap-2 border border-charcoal bg-ivory/80 backdrop-blur-xs px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal transition-all duration-300 hover:bg-charcoal hover:text-ivory"
              >
                Book Custom Order
              </Link>
            </div>

            {/* Subtle Craft Signals */}
            <div className="mt-10 pt-6 border-t border-charcoal/10 flex flex-wrap gap-x-7 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-stone">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.6} />
                Hand-Finished Beadwork
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.6} />
                Made-to-Measure
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.6} />
                Kano & Worldwide
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES GRID */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-border-warm">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
              Curated Wardrobe
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-charcoal leading-tight">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/collection"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-gold-dark transition-colors"
          >
            View All Pieces
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>

        {/* 7-category editorial grid (balanced on mobile, tablet, desktop) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FEATURED_CATEGORIES.map((category, idx) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group relative overflow-hidden bg-surface border border-border-warm flex flex-col transition-all duration-300 hover:border-taupe-dark ${
                idx === 2 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-cream ${
                  idx === 2
                    ? "aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                    : "aspect-[3/4]"
                }`}
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes={
                    idx === 2
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  }
                  className={`object-cover ${category.objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/15 to-transparent transition-opacity duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3 text-ivory">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-taupe-light">
                      {category.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-[1.75rem] leading-tight">
                      {category.title}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/40 bg-charcoal/30 backdrop-blur-xs transition-all duration-300 group-hover:bg-gold group-hover:border-gold group-hover:text-charcoal">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. BRAND STORY SNIPPET */}
      <section className="bg-cream border-y border-border-warm">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Editorial Detail Image Pair */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 overflow-hidden bg-surface border border-border-warm p-2.5 sm:p-3">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/beadwork-detail.jpg"
                    alt="Hand-sewn champagne gold beadwork detail at by_rukayyah atelier"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <div className="hidden sm:block absolute -bottom-8 right-2 lg:-right-4 w-48 aspect-[3/4] bg-surface border border-border-warm p-2 shadow-lg">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/atamfa-detail.jpg"
                    alt="Tailored warm earth-tone Atamfa cuffs"
                    fill
                    sizes="200px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Narrative */}
            <div className="lg:col-span-6 space-y-6 lg:pl-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
                The Atelier Story
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-charcoal leading-[1.1]">
                Tailored for women who wear{" "}
                <span className="italic text-gold-dark">grace</span> effortlessly.
              </h2>
              <div className="h-[1px] w-16 bg-gold" />
              <p className="text-sm sm:text-base leading-relaxed text-stone">
                Founded in Kano State, <strong className="font-medium text-charcoal">{BRAND.name}</strong>{" "}
                is dedicated to the art of custom female attire. Every garment
                begins with your exact posture, movement, and modesty
                preferences—never rushed, never off-the-rack.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-stone">
                Whether draping a flowing silk-crepe Abaya, matching geometric
                Atamfa motifs across every seam, or hand-stitching luminous
                pearls across a bridal T-Bubu, our finishes are built to feel
                serene against the skin and heirloom-worthy in photographs.
              </p>

              <div className="pt-3 grid grid-cols-3 gap-4 border-t border-border-warm">
                <div>
                  <p className="font-serif text-3xl text-charcoal">100%</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-stone mt-0.5">
                    Custom Fitted
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-charcoal">₦10k+</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-stone mt-0.5">
                    Starting Pieces
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-charcoal">5 Steps</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-stone mt-0.5">
                    Bespoke Process
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-b border-charcoal pb-1 text-[11px] uppercase tracking-[0.22em] text-charcoal transition-colors hover:border-gold-dark hover:text-gold-dark"
                >
                  Read Our Full Story
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOOKBOOK / SIGNATURE PIECES STRIP */}
      <section className="py-20 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
                Editorial Lookbook
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-charcoal leading-tight">
                Signature Pieces
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone max-w-sm">
              Scroll through our current season edit—crafted in soft ivory, warm
              taupe, antique champagne, and heritage earth tones.
            </p>
          </div>
        </div>

        {/* Horizontal Editorial Strip */}
        <div className="mt-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory">
            {LOOKBOOK_ITEMS.map((piece) => (
              <Link
                key={piece.id}
                href={piece.href}
                className="group snap-start shrink-0 w-[76vw] sm:w-[44vw] lg:w-[290px] flex flex-col"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream border border-border-warm">
                  <Image
                    src={piece.image}
                    alt={piece.title}
                    fill
                    sizes="(max-width: 640px) 76vw, (max-width: 1024px) 44vw, 290px"
                    className={`object-cover ${piece.objectPosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                </div>
                <div className="mt-3.5 flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl text-charcoal group-hover:text-gold-dark transition-colors">
                    {piece.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-taupe-dark shrink-0 group-hover:text-gold-dark transition-colors" strokeWidth={1.5} />
                </div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone mt-0.5">
                  {piece.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS */}
      <section className="bg-surface border-y border-border-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
              Client Reflections
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-charcoal">
              Worn & cherished across Nigeria
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between bg-ivory border border-border-warm p-7 sm:p-8"
              >
                <div>
                  <Quote
                    className="w-7 h-7 text-gold/70 mb-5"
                    strokeWidth={1.3}
                  />
                  <p className="font-serif text-xl sm:text-[1.35rem] leading-relaxed text-charcoal italic">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="mt-7 pt-5 border-t border-border-warm">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal">
                    {item.name}
                  </p>
                  <p className="text-xs text-stone mt-1">
                    {item.garment} · {item.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING BESPOKE CTA BAND */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-24">
        <div className="bg-cream border border-taupe/70 px-6 py-14 sm:px-12 sm:py-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
            Private Commissions
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal max-w-2xl mx-auto leading-[1.08]">
            Have an upcoming wedding, Nikah, or Eid celebration?
          </h2>
          <p className="mt-5 text-sm sm:text-base text-stone max-w-xl mx-auto leading-relaxed">
            Reserve your tailoring slot early. Begin with a relaxed consultation
            and let us craft a garment tailored exclusively for you.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              href="/bespoke"
              className="inline-flex items-center justify-center gap-2 bg-charcoal px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
            >
              Start a Custom Order
              <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
            </Link>
            <Link
              href="/collection"
              className="inline-flex items-center justify-center border border-charcoal bg-ivory px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
            >
              Browse Catalog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
