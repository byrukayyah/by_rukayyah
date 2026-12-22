"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Mail, MessageCircle, RotateCcw } from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/catalog";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please provide your name and a short message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    const waText = `Assalamu alaikum by_rukayyah,\nName: ${name}\n${email ? `Email: ${email}\n` : ""}${subject ? `Subject: ${subject}\n` : ""}\n${message}`;
    const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject || `Website Inquiry from ${name}`)}&body=${encodeURIComponent(waText)}`;

    return (
      <div className="bg-surface border border-gold/40 p-7 sm:p-10 animate-fade-up space-y-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream border border-gold/40 text-gold-dark">
          <CheckCircle2 className="w-6 h-6" strokeWidth={1.6} />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-medium">
            Message Ready
          </p>
          <h3 className="mt-1 font-serif text-3xl text-charcoal">
            We look forward to speaking with you, {name}
          </h3>
          <p className="mt-2 text-sm text-stone leading-relaxed">
            For the fastest response, send your inquiry directly to our atelier
            on WhatsApp or launch your email client below.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 bg-charcoal px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
            Send via WhatsApp
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex flex-1 items-center justify-center gap-2 border border-border-warm bg-ivory px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-charcoal"
          >
            <Mail className="w-4 h-4" strokeWidth={1.6} />
            Send via Email
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
          }}
          className="inline-flex items-center gap-1.5 text-xs text-stone underline underline-offset-4 hover:text-charcoal cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface border border-border-warm p-6 sm:p-10 space-y-5"
      noValidate
    >
      <div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-medium">
          Direct Inquiry
        </p>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl text-charcoal">
          Send a note to our studio
        </h2>
        <p className="mt-2 text-sm text-stone">
          Questions about fabrics, bulk bridal orders, fittings in Kano, or
          nationwide shipping? We reply promptly.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="bg-cream border-l-2 border-gold-dark px-4 py-3 text-sm text-charcoal"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Your Name <span className="text-gold-dark">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g., Bridal Inquiry, Fitting Appointment, Shipping"
          className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
        >
          Message <span className="text-gold-dark">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can assist you..."
          className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-charcoal px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-charcoal cursor-pointer"
      >
        Send Inquiry
      </button>
    </form>
  );
}
