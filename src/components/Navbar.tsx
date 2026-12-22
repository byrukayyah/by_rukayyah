"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/catalog";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Collection" },
  { href: "/bespoke", label: "Bespoke" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-border-warm shadow-[0_2px_20px_-12px_rgba(28,25,23,0.12)]"
          : "bg-ivory/90 backdrop-blur-sm border-b border-border-warm/60"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          {/* Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex flex-col leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="font-serif text-[1.75rem] sm:text-[1.9rem] font-medium tracking-[0.04em] text-charcoal transition-colors group-hover:text-gold-dark">
              {BRAND.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-stone mt-0.5">
              Kano · Bespoke Atelier
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[12px] uppercase tracking-[0.2em] transition-colors py-1 ${
                    active
                      ? "text-charcoal font-medium"
                      : "text-stone hover:text-charcoal"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-[1px] bg-gold transition-all duration-300 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/bespoke"
              className="inline-flex items-center gap-1.5 border border-charcoal bg-charcoal px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-ivory transition-all duration-300 hover:bg-gold hover:border-gold hover:text-charcoal"
            >
              Book Order
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center p-2 text-charcoal hover:text-gold-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {menuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.5} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`md:hidden fixed inset-x-0 top-20 bottom-0 z-50 bg-ivory transition-all duration-300 ease-out ${
          menuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-2"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 py-10 overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-border-warm">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-5 font-serif text-3xl tracking-[0.02em] transition-colors ${
                    active ? "text-gold-dark italic" : "text-charcoal hover:text-gold-dark"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-taupe-dark" strokeWidth={1.3} />
                </Link>
              );
            })}
          </nav>

          <div className="mt-10 pt-8 border-t border-border-warm space-y-4">
            <Link
              href="/bespoke"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-4 text-[12px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
            >
              Book Custom Order
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <div className="text-center text-xs text-stone space-y-1 pt-2">
              <p>{BRAND.city}</p>
              <p>
                {BRAND.phoneDisplay} · {BRAND.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
