"use client";

import { useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  MessageCircle,
  Copy,
  Check,
  RotateCcw,
} from "lucide-react";
import {
  BESPOKE_GARMENT_CATEGORIES,
  buildWhatsAppUrl,
} from "@/data/catalog";

interface BespokeFormData {
  name: string;
  phone: string;
  whatsapp: string;
  category: string;
  fabricStyle: string;
  eventDate: string;
  measurementNotes: string;
}

const INITIAL_DATA: BespokeFormData = {
  name: "",
  phone: "",
  whatsapp: "",
  category: BESPOKE_GARMENT_CATEGORIES[0],
  fabricStyle: "",
  eventDate: "",
  measurementNotes: "",
};

function matchCategory(raw: string | null): string {
  if (!raw) return BESPOKE_GARMENT_CATEGORIES[0];
  const lower = raw.toLowerCase();
  const found = BESPOKE_GARMENT_CATEGORIES.find((cat) =>
    cat.toLowerCase().includes(lower) || lower.includes(cat.split(" ")[0].toLowerCase())
  );
  return found ?? BESPOKE_GARMENT_CATEGORIES[0];
}

export default function BespokeForm() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState<BespokeFormData>(() => {
    const categoryParam = searchParams.get("category");
    const pieceParam = searchParams.get("piece");
    return {
      ...INITIAL_DATA,
      category: categoryParam
        ? matchCategory(categoryParam)
        : INITIAL_DATA.category,
      fabricStyle: pieceParam ? `Inspired by ${pieceParam} — ` : "",
    };
  });
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string>("");
  const [summaryMessage, setSummaryMessage] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      setError("Please enter your full name and phone number to continue.");
      return;
    }

    const messageLines = [
      "Assalamu alaikum by_rukayyah, I would like to book a bespoke custom order:",
      "",
      `• Name: ${formData.name.trim()}`,
      `• Phone: ${formData.phone.trim()}`,
      `• WhatsApp: ${formData.whatsapp.trim() || formData.phone.trim()}`,
      `• Garment Category: ${formData.category}`,
      formData.fabricStyle.trim()
        ? `• Preferred Fabric / Style: ${formData.fabricStyle.trim()}`
        : null,
      formData.eventDate
        ? `• Event Date: ${formData.eventDate}`
        : null,
      formData.measurementNotes.trim()
        ? `• Measurement & Design Notes: ${formData.measurementNotes.trim()}`
        : null,
      "",
      "Please share consultation availability and starting quote. Thank you!",
    ].filter(Boolean);

    const formatted = messageLines.join("\n");
    setSummaryMessage(formatted);
    setWhatsappUrl(buildWhatsAppUrl(formatted));
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData(INITIAL_DATA);
    setError("");
    setCopied(false);
  };

  if (submitted) {
    return (
      <div className="bg-surface border border-gold/40 p-7 sm:p-10 lg:p-12 animate-fade-up">
        <div className="flex flex-col items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream border border-gold/40 text-gold-dark">
            <CheckCircle2 className="w-6 h-6" strokeWidth={1.6} />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-medium">
              Inquiry Prepared
            </p>
            <h3 className="mt-1 font-serif text-3xl sm:text-4xl text-charcoal">
              Thank you, {formData.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone max-w-xl">
              Your bespoke order brief is ready to send straight to our Kano
              atelier on WhatsApp. Click the button below to open your
              pre-filled message and begin your consultation.
            </p>
          </div>
        </div>

        {/* Summary Card */}
        <div className="mt-7 bg-ivory border border-border-warm p-5 sm:p-6 space-y-2.5 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-stone">
                Garment Category
              </span>
              <span className="font-medium text-charcoal">
                {formData.category}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-stone">
                Phone / WhatsApp
              </span>
              <span className="font-medium text-charcoal">
                {formData.whatsapp.trim() || formData.phone.trim()}
              </span>
            </div>
            {formData.eventDate && (
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-stone">
                  Event Date
                </span>
                <span className="font-medium text-charcoal">
                  {formData.eventDate}
                </span>
              </div>
            )}
            {formData.fabricStyle.trim() && (
              <div className="sm:col-span-2">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-stone">
                  Preferred Fabric / Style
                </span>
                <span className="text-charcoal">{formData.fabricStyle}</span>
              </div>
            )}
            {formData.measurementNotes.trim() && (
              <div className="sm:col-span-2">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-stone">
                  Measurement Notes
                </span>
                <span className="text-charcoal whitespace-pre-line">
                  {formData.measurementNotes}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 bg-charcoal px-6 py-4 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-charcoal"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
            Send Inquiry on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 border border-border-warm bg-ivory px-5 py-4 text-[11px] uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-charcoal cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-gold-dark" strokeWidth={1.6} />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" strokeWidth={1.6} />
                Copy Brief
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-5 inline-flex items-center gap-1.5 text-xs text-stone underline underline-offset-4 hover:text-charcoal cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
          Edit or submit another custom inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface border border-border-warm p-6 sm:p-10 lg:p-12 space-y-6"
      noValidate
    >
      <div>
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark font-medium">
          Custom Order Brief
        </p>
        <h3 className="mt-1 font-serif text-3xl sm:text-4xl text-charcoal">
          Tell us about your garment
        </h3>
        <p className="mt-2 text-sm text-stone">
          Fill in your details below. Submitting prepares a pre-filled WhatsApp
          message directly to our tailoring desk in Kano State.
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
        {/* Name */}
        <div className="space-y-2 sm:col-span-2">
          <label
            htmlFor="bespoke-name"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Full Name <span className="text-gold-dark">*</span>
          </label>
          <input
            id="bespoke-name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Amina Ibrahim"
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label
            htmlFor="bespoke-phone"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Phone Number <span className="text-gold-dark">*</span>
          </label>
          <input
            id="bespoke-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="e.g., 0801 234 5678"
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          />
        </div>

        {/* WhatsApp */}
        <div className="space-y-2">
          <label
            htmlFor="bespoke-whatsapp"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            WhatsApp Number
          </label>
          <input
            id="bespoke-whatsapp"
            name="whatsapp"
            type="tel"
            value={formData.whatsapp}
            onChange={handleChange}
            placeholder="Same as phone if blank"
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          />
        </div>

        {/* Garment Category */}
        <div className="space-y-2">
          <label
            htmlFor="bespoke-category"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Garment Category
          </label>
          <select
            id="bespoke-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          >
            {BESPOKE_GARMENT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Event Date */}
        <div className="space-y-2">
          <label
            htmlFor="bespoke-date"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Event / Needed-By Date
          </label>
          <input
            id="bespoke-date"
            name="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={handleChange}
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          />
        </div>

        {/* Preferred Fabric / Style */}
        <div className="space-y-2 sm:col-span-2">
          <label
            htmlFor="bespoke-fabric"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Preferred Fabric / Style
          </label>
          <input
            id="bespoke-fabric"
            name="fabricStyle"
            type="text"
            value={formData.fabricStyle}
            onChange={handleChange}
            placeholder="e.g., Champagne silk satin with subtle pearl neckline beading, matching chiffon veil"
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
          />
        </div>

        {/* Measurement Notes */}
        <div className="space-y-2 sm:col-span-2">
          <label
            htmlFor="bespoke-notes"
            className="block text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium"
          >
            Measurement & Design Notes
          </label>
          <textarea
            id="bespoke-notes"
            name="measurementNotes"
            rows={4}
            value={formData.measurementNotes}
            onChange={handleChange}
            placeholder="Share bust, waist, hip, height, sleeve length, or mention if you prefer an in-studio fitting in Kano."
            className="w-full border border-border-warm bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-stone-light/70 focus:border-gold focus:bg-surface focus:outline-none transition-colors resize-y"
          />
        </div>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-charcoal px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-charcoal cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
          Prepare WhatsApp Order
        </button>
        <p className="text-xs text-stone">
          No online payment required to inquire.
        </p>
      </div>
    </form>
  );
}
