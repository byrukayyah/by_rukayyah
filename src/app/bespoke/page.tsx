import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { MessageCircle, MapPin, Clock } from "lucide-react";
import { BESPOKE_STEPS, BRAND, buildWhatsAppUrl } from "@/data/catalog";
import BespokeForm from "@/components/BespokeForm";

export const metadata: Metadata = {
  title: "Bespoke Tailoring",
  description:
    "Discover our 5-step bespoke tailoring process in Kano State, Nigeria and submit your custom garment inquiry directly to by_rukayyah on WhatsApp.",
};

function FormFallback() {
  return (
    <div className="bg-surface border border-border-warm p-10 text-sm text-stone">
      Preparing custom order form...
    </div>
  );
}

export default function BespokePage() {
  const consultationWa = buildWhatsAppUrl(
    "Assalamu alaikum by_rukayyah, I would like to book a bespoke tailoring consultation."
  );

  return (
    <div className="bg-ivory min-h-screen">
      {/* Header */}
      <section className="bg-cream border-b border-border-warm">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
            Custom Commissions
          </p>
          <div className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.08]">
                Bespoke Tailoring, crafted around{" "}
                <span className="italic text-gold-dark">you.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-stone leading-relaxed">
                From your first inspiration note to the final steamed press,
                every by_rukayyah garment follows a thoughtful five-step process
                designed for serene, exact fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Visual Process Timeline */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
            The Process
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-charcoal">
            Five deliberate steps
          </h2>
        </div>

        {/* Desktop horizontal connecting line + Responsive cards */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-6 right-6 h-[1px] bg-taupe"
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5">
            {BESPOKE_STEPS.map((step) => (
              <li
                key={step.number}
                className="relative flex flex-col bg-surface border border-border-warm p-6 transition-colors hover:border-gold"
              >
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal font-serif text-lg text-ivory border border-gold/40">
                    {step.number}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-medium">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-stone">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Custom Order Inquiry Form + Studio Sidebar */}
      <section className="bg-cream border-t border-border-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Interactive Form */}
            <div className="lg:col-span-8">
              <Suspense fallback={<FormFallback />}>
                <BespokeForm />
              </Suspense>
            </div>

            {/* Editorial Studio Card */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-surface border border-border-warm p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
                  <Image
                    src="/images/lace.jpg"
                    alt="by_rukayyah bespoke lace evening gown fitting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="bg-surface border border-border-warm p-6 sm:p-7 space-y-4">
                <h3 className="font-serif text-2xl text-charcoal">
                  Atelier Guidance
                </h3>
                <ul className="space-y-3 text-sm text-stone">
                  <li className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <span>
                      We recommend booking{" "}
                      <strong className="font-medium text-charcoal">
                        2–3 weeks
                      </strong>{" "}
                      ahead for beaded T-Bubu gowns and bridal lace.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <span>
                      In-person fittings in {BRAND.city}, plus guided remote
                      measurements for clients nationwide and abroad.
                    </span>
                  </li>
                </ul>

                <div className="pt-3 border-t border-border-warm">
                  <a
                    href={consultationWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 border border-charcoal bg-ivory px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                    Quick WhatsApp Chat
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
