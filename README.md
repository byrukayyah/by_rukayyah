# by_rukayyah — Bespoke Fashion & Tailoring

A responsive Next.js (App Router) website for **by_rukayyah**, a bespoke modest fashion design and tailoring brand based in Kano State, Nigeria.

Built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Lucide Icons**, and a server-side **Gemini AI atelier concierge** powered by the official `@google/genai` SDK.

---

## Pages & Features

- **`/` (Home)** — Full-bleed editorial hero, 7 featured categories, brand story, lookbook strip, and client testimonials.
- **`/collection`** (`/collections` redirects here) — Filterable catalog (`All`, `Women`, `Kids`, `Abayas`, `T-Bubu`, `Atamfa`, `Lace`, `Veils & Turbans`, `Shoes`), details modal, and pre-filled WhatsApp ordering.
- **`/bespoke`** — 5-step bespoke tailoring timeline and interactive custom order inquiry form.
- **`/about`** — Brand narrative and craftsmanship pillars.
- **`/contact`** — Direct phone/WhatsApp, email, location details, and inquiry form.
- **Global Atelier AI Chatbot (`Ask Atelier AI`)** — Warm, luxury concierge widget stacked above the floating WhatsApp button. Powered by `POST /api/chat` using **`gemini-3.5-flash-lite`** via `@google/genai`:
  - Shares verified catalog starting price ranges
  - Helps book consultations (`/bespoke` + WhatsApp)
  - Guides customers through measurements
  - Offers fabric & style advice grounded in catalog fabrics
  - Directs order-tracking inquiries and strict/unverified questions to WhatsApp (`https://wa.me/2348161519685`)

All product/catalog data, contact details, and starting prices are centralized in [`src/data/catalog.ts`](src/data/catalog.ts).

---

## Required Environment Variables

Create a `.env.local` file in the project root (already ignored by `.gitignore` — **never commit API keys to GitHub**):

```env
GEMINI_API_KEY=your_gemini_api_key_here
# Optional: override default model ("gemini-3.5-flash-lite")
# GEMINI_MODEL=gemini-3.5-flash-lite
```

> **Security:** `GEMINI_API_KEY` is read **only on the server** inside `src/app/api/chat/route.ts`. Never prefix it with `NEXT_PUBLIC_`, and never paste it into browser code, HTML, or Git commits.

---

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To test the AI chatbot locally:
1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/).
2. Add `GEMINI_API_KEY=...` to `.env.local`.
3. Restart `npm run dev` and open the **Ask Atelier AI** button in the bottom-right corner.

### Useful Commands

```bash
npx tsc --noEmit   # TypeScript check
npm run lint       # ESLint check
npm run build      # Production build
```

---

## Deploying to Vercel

1. Push your latest commits to your GitHub repository (`byrukayyah/by_rukayyah`).
2. In your Vercel project dashboard, go to **Settings → Environment Variables**.
3. Add a new variable:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** your Gemini API key from Google AI Studio
   - **Environments:** Production (and Preview / Development if desired)
4. Trigger a **Redeploy** so the live server function picks up `GEMINI_API_KEY`.
5. Test the **Ask Atelier AI** widget on your live site (`https://by_rukayyah.vercel.app`).

---

## Updating Catalog & Photos

- Edit items, starting prices, fabric notes, and turnaround times in [`src/data/catalog.ts`](src/data/catalog.ts).
- Replace photography files inside `public/images/`.
- The chatbot system instruction reads directly from `src/data/catalog.ts`, so catalog price/fabric updates automatically stay in sync.
