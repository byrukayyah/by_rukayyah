import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Scissors, Sparkles, Globe, HeartHandshake, ArrowRight } from "lucide-react";
import { BRAND } from "@/data/catalog";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about by_rukayyah — a Kano State bespoke fashion design and tailoring house devoted to precision cuts, hand beadwork, and timeless modest elegance.",
};

const PILLARS = [
  {
    icon: Scissors,
    title: "Precision Tailoring",
    description:
      "Every curve, shoulder slope, cuff, and hem is cut from individual measurements and lined with clean internal seams for enduring structure.",
  },
  {
    icon: Sparkles,
    title: "Intricate Hand Beadwork",
    description:
      "Pearls, glass seed beads, and subtle crystals are sewn by hand—creating balanced luminosity that moves gracefully without feeling heavy.",
  },
  {
    icon: HeartHandshake,
    title: "Modest Dignity First",
    description:
      "Our designs celebrate femininity with calm confidence: opaque silk linings, generous sleeve drape, and coordinated veils or sculpted turbans.",
  },
  {
    icon: Globe,
    title: "Kano State & Beyond",
    description:
      "Rooted in the rich textile heritage of Kano, we welcome studio visits locally and ship finished bespoke pieces across Nigeria and worldwide.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-ivory min-h-screen">
      {/* Header */}
      <section className="bg-cream border-b border-border-warm">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
            Our Story
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.08] max-w-3xl">
            Where Kano textile heritage meets{" "}
            <span className="italic text-gold-dark">modern bespoke craft.</span>
          </h1>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6 text-sm sm:text-base leading-relaxed text-stone">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              A slower, more personal way of dressing.
            </h2>
            <div className="h-[1px] w-16 bg-gold" />
            <p>
              <strong className="font-medium text-charcoal">{BRAND.name}</strong>{" "}
              was born from a simple conviction: modest Nigerian womenswear
              deserves the same quiet refinement, patience, and fit discipline
              as classic couture ateliers.
            </p>
            <p>
              From our studio in Kano State, we work closely with brides,
              mothers, professionals, and young girls—turning fine Atamfa,
              fluid silk-crepe, French cord lace, and satin into garments that
              feel unmistakable the moment they are slipped on.
            </p>
            <p>
              Nothing leaves our cutting table without careful hand-pressing,
              beadwork inspection, and balanced proportion checks. That devotion
              to detail is why our clients return season after season—for Eid
              wardrobes, Nikah ceremonies, weddings, and everyday pieces crafted
              to last.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/bespoke"
                className="inline-flex items-center justify-center gap-2 bg-charcoal px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
              >
                Book a Commission
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
              <Link
                href="/collection"
                className="inline-flex items-center justify-center border border-charcoal bg-ivory px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Editorial Photo Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
            <div className="space-y-4 sm:space-y-5">
              <div className="relative aspect-[3/4] overflow-hidden bg-surface border border-border-warm p-2">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/atamfa.jpg"
                    alt="Tailored Atamfa heritage couture by by_rukayyah"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden bg-surface border border-border-warm p-2">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/beadwork-detail.jpg"
                    alt="Close-up of delicate pearl and crystal hand beadwork"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-4 sm:space-y-5 pt-8 sm:pt-12">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface border border-border-warm p-2">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/lace-detail.jpg"
                    alt="Champagne French cord lace detailing"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
              <div className="relative aspect-[3/4] overflow-hidden bg-surface border border-border-warm p-2">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src="/images/abaya.jpg"
                    alt="Sand-taupe silk-crepe abaya draped with chiffon veil"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship Pillars */}
      <section className="bg-surface border-y border-border-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
              Our Standards
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-charcoal">
              Defined by detail
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-ivory border border-border-warm p-7 flex flex-col"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream border border-gold/40 text-gold-dark">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-20 text-center">
        <p className="font-serif text-3xl sm:text-4xl italic text-charcoal leading-snug">
          “Modesty should never feel ordinary. With the right drape and patient
          handwork, every silhouette becomes timeless.”
        </p>
        <p className="mt-5 text-[11px] uppercase tracking-[0.26em] text-gold-dark font-medium">
          — {BRAND.name}, Kano State
        </p>
      </section>
    </div>
  );
}
