import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/catalog";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Collection" },
  { href: "/bespoke", label: "Bespoke Tailoring" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const CATEGORY_LINKS = [
  { href: "/collection?category=t-bubu", label: "Beaded T-Bubu" },
  { href: "/collection?category=abayas", label: "Abayas" },
  { href: "/collection?category=atamfa", label: "Atamfa" },
  { href: "/collection?category=lace", label: "Lace Gowns" },
  { href: "/collection?category=veils-turbans", label: "Veils & Turbans" },
  { href: "/collection?category=kids", label: "Kids Wears" },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(BRAND.defaultWhatsAppGreeting);
  const currentYear = 2026;

  return (
    <footer className="bg-charcoal text-ivory border-t border-gold/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl tracking-[0.05em] text-ivory">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-taupe-light/80 max-w-sm">
              A bespoke fashion design and tailoring house rooted in Kano State,
              Nigeria—dedicated to precision cuts, hand-finished beadwork, and
              timeless modest elegance for women and children.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="by_rukayyah on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with by_rukayyah on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email by_rukayyah"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <Mail className="w-4 h-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.25em] text-gold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-taupe-light/85">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.25em] text-gold">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-taupe-light/85">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.25em] text-gold">
              Atelier & Contact
            </h3>
            <ul className="space-y-3.5 text-sm text-taupe-light/85">
              <li>
                <a
                  href={`tel:${BRAND.phoneDisplay}`}
                  className="flex items-start gap-3 transition-colors hover:text-gold"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-start gap-3 transition-colors hover:text-gold break-all"
                >
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>
                  {BRAND.city}
                  <br />
                  <span className="text-xs text-taupe-light/60">
                    Serving Kano, Abuja & beyond
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-ivory/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-taupe-light/60">
          <p>© {currentYear} {BRAND.name}. All rights reserved.</p>
          <p className="tracking-[0.06em]">
            Crafted with precision in Kano State, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
