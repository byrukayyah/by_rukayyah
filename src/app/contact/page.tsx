import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/catalog";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach by_rukayyah in Kano State, Nigeria via phone or WhatsApp (08161519685) or email (rukayyas475@gmail.com) for bespoke fittings and custom orders.",
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(BRAND.defaultWhatsAppGreeting);

  return (
    <div className="bg-ivory min-h-screen">
      {/* Header */}
      <section className="bg-cream border-b border-border-warm">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
            Get In Touch
          </p>
          <div className="mt-3 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.08]">
              Contact the Atelier
            </h1>
            <p className="text-sm sm:text-base text-stone max-w-lg leading-relaxed">
              Whether you are booking a fitting in Kano State, coordinating a
              bridal wardrobe, or requesting nationwide delivery, we are happy to
              assist.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Phone / WhatsApp Card */}
          <div className="bg-surface border border-border-warm p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream border border-gold/40 text-gold-dark">
                <Phone className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-gold-dark font-medium">
                Phone & WhatsApp
              </p>
              <h2 className="mt-1.5 font-serif text-3xl text-charcoal">
                {BRAND.phoneDisplay}
              </h2>
              <p className="mt-2 text-sm text-stone">
                Fastest response for custom quotes, fabric photos, and fitting
                schedules.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-charcoal px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                WhatsApp
              </a>
              <a
                href={`tel:${BRAND.phoneDisplay}`}
                className="inline-flex items-center gap-1.5 border border-border-warm bg-ivory px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-charcoal"
              >
                Call Now
              </a>
            </div>
          </div>

          {/* Email Card */}
          <div className="bg-surface border border-border-warm p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream border border-gold/40 text-gold-dark">
                <Mail className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-gold-dark font-medium">
                Email
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-[1.65rem] text-charcoal break-all">
                {BRAND.email}
              </h2>
              <p className="mt-2 text-sm text-stone">
                Ideal for sharing detailed lookbooks, bridal moodboards, or
                wholesale inquiries.
              </p>
            </div>
            <div className="mt-6">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-1.5 border border-charcoal bg-ivory px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.6} />
                Send Email
              </a>
            </div>
          </div>

          {/* Location Card */}
          <div className="bg-surface border border-border-warm p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cream border border-gold/40 text-gold-dark">
                <MapPin className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <p className="mt-5 text-[10px] uppercase tracking-[0.24em] text-gold-dark font-medium">
                Location
              </p>
              <h2 className="mt-1.5 font-serif text-3xl text-charcoal">
                {BRAND.city}
              </h2>
              <p className="mt-2 text-sm text-stone">
                Studio consultations by appointment, with reliable nationwide &
                international dispatch.
              </p>
            </div>
            <div className="mt-6 flex items-start gap-2 text-xs text-stone pt-3 border-t border-border-warm">
              <Clock className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" strokeWidth={1.5} />
              <span>{BRAND.hours}</span>
            </div>
          </div>
        </div>

        {/* Simple Inquiry Form */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          <aside className="lg:col-span-4 bg-cream border border-taupe/70 p-7 sm:p-8 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-medium">
              Before You Message
            </p>
            <h3 className="font-serif text-2xl text-charcoal">
              Helpful details to share
            </h3>
            <ul className="space-y-3 text-sm text-stone list-disc pl-4 marker:text-gold-dark">
              <li>The garment name or inspiration photos you love</li>
              <li>Your preferred color palette or fabric type</li>
              <li>The date of your event or desired pickup date</li>
              <li>Whether you need Kano pickup or delivery to another city</li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}
