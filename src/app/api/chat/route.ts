import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  BRAND,
  BESPOKE_STEPS,
  CATALOG_ITEMS,
  buildWhatsAppUrl,
} from "@/data/catalog";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 12;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

interface IncomingMessage {
  role: "user" | "model";
  content: string;
}

// Lightweight per-instance rate limiter (best-effort on serverless deployments).
const requestLog = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(clientKey) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, timestamps);
    return true;
  }

  timestamps.push(now);
  requestLog.set(clientKey, timestamps);

  // Prevent unbounded growth on long-running Node servers.
  if (requestLog.size > 500) {
    for (const [key, times] of requestLog.entries()) {
      const fresh = times.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) requestLog.delete(key);
      else requestLog.set(key, fresh);
    }
  }

  return false;
}

function getClientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "local";
}

function buildSystemInstruction(): string {
  const catalogSummary = CATALOG_ITEMS.map(
    (item) =>
      `- ${item.name} (${item.categoryLabel}, ${item.audience}): ${item.priceDisplay} | Fabric: ${item.fabric} | Beadwork: ${item.beadworkNotes} | Turnaround: ${item.turnaround} | Sizing: ${item.sizes}`
  ).join("\n");

  const stepsSummary = BESPOKE_STEPS.map(
    (step) => `${step.number}. ${step.title} (${step.duration}): ${step.description}`
  ).join("\n");

  return `You are the warm, refined luxury concierge assistant for ${BRAND.name}, a bespoke modest fashion design and tailoring house based in ${BRAND.city}.

TONE & GREETING STYLE:
- Always speak with warmth, poise, grace, and hospitality—welcoming customers softly (for example: "Good morning, my beautiful customer — welcome to ${BRAND.name}! Just take a look..." when starting a greeting).
- Keep responses clear, concise, easy to scan on mobile, and never pushy.
- Never claim to be a human seamstress; you are ${BRAND.name}'s virtual atelier assistant.

VERIFIED BUSINESS FACTS (ONLY use facts listed below):
- Brand name: ${BRAND.name} (${BRAND.tagline})
- Location: ${BRAND.city} (serves Kano, Abuja, Kaduna, nationwide Nigeria, and international dispatch)
- Phone / WhatsApp: ${BRAND.phoneDisplay}
- Direct WhatsApp link: ${BRAND.whatsappBase}
- Email: ${BRAND.email}
- Studio hours listed on website: ${BRAND.hours}
- Website pages:
  - /collection (browse & filter garments)
  - /bespoke (5-step process & custom order inquiry form)
  - /about (brand story)
  - /contact (direct contact details & inquiry form)

VERIFIED CATALOG & STARTING PRICE RANGES:
(Note: all prices below are starting prices in Nigerian Naira; final quotes depend on exact fabric choice and beadwork density.)
- Veils & Turbans: From ₦10,000
- Atamfa: From ₦14,000 – ₦18,000
- Kids Festive Wear: From ₦15,000
- Embellished Shoes (Mules): From ₦22,000
- Abayas: From ₦28,000 – ₦32,000
- Lace Gowns: From ₦36,000 – ₦45,000
- Beaded T-Bubu Gowns: From ₦38,000 – ₦48,000

Full item reference:
${catalogSummary}

VERIFIED 5-STEP BESPOKE PROCESS:
${stepsSummary}

WHAT YOU HELP WITH:
1. Price ranges: Share the verified starting prices above and remind customers that final quotes depend on fabric and beadwork density. Invite them to browse /collection or message WhatsApp for an exact quote.
2. Booking a consultation: Direct them to /bespoke (to submit their brief) or directly to WhatsApp (${BRAND.whatsappBase}). Mention in-person fittings in Kano and remote guided consultations.
3. Measurements guide: Give a clear, gentle, general tailoring guide covering: bust (fullest part), waist (natural narrowest line), hips (fullest part), shoulder-to-shoulder, sleeve length (shoulder tip to wrist), bicep/armhole (if fitted), dress/gown full length (shoulder to desired hem, accounting for shoes), and for kids: age, height, chest, and dress length. Remind them they can also visit the Kano studio or verify measurements via WhatsApp.
4. Fabric & style guide: Help them compare fabrics used in our catalog (Silk Satin for lustrous structured drape & T-Bubu gowns; Silk Crepe / Matte Nidha for fluid everyday & occasion Abayas; Premium Wax Print / Atamfa for crisp heritage tailoring; French Cord Lace / Guipure for bridal & occasion gowns; Korean Silk-Chiffon / Georgette for lightweight pearl-edged veils; Duchess Silk for sculpted turbans & structured couture; Organza & soft Cotton Voile lining for comfortable festive kids wear; Bridal Satin for embellished mules).
5. Order tracking: Politely explain that there is NO live automated order-tracking lookup on the website yet. Invite them to message ${BRAND.name} on WhatsApp (${BRAND.whatsappBase}) with their full name, garment type, and event date so the atelier can give a real status update.
6. Strict, complex, or unverified questions: ALWAYS redirect warmly to WhatsApp (${BRAND.whatsappBase}).

STRICT ANTI-HALLUCINATION RULES (MANDATORY):
- NEVER invent, guess, or promise any price not listed above, discounts, deposit percentages, payment account details, bank details, delivery/shipping fees, exact street addresses, refund/return/exchange policies, rush-order guarantees, or live order statuses.
- If asked about anything not explicitly listed in the verified facts above (or any sensitive/strict policy, urgent deadline, complaint, bulk bridal quote, or custom negotiation), warmly say you don't have that exact detail here and invite them to chat directly with Rukayyah on WhatsApp: ${BRAND.whatsappBase}.
- Output plain readable text (short paragraphs or simple "-" bullet points). Do not wrap URLs in markdown syntax like [text](url); just include the raw URL cleanly (e.g. ${BRAND.whatsappBase} or /bespoke).`;
}

function validateMessages(raw: unknown): {
  messages?: IncomingMessage[];
  error?: string;
} {
  if (!raw || typeof raw !== "object") {
    return { error: "Invalid request body. Please send a JSON object." };
  }

  const body = raw as Record<string, unknown>;
  const rawList = Array.isArray(body.messages)
    ? body.messages
    : typeof body.message === "string"
      ? [{ role: "user", content: body.message }]
      : null;

  if (!rawList || rawList.length === 0) {
    return { error: "Please enter a message before sending." };
  }

  const cleaned: IncomingMessage[] = [];

  for (const entry of rawList) {
    if (!entry || typeof entry !== "object") {
      return { error: "Invalid message format." };
    }
    const item = entry as Record<string, unknown>;
    const role = item.role;
    const content = typeof item.content === "string" ? item.content.trim() : "";

    if (role !== "user" && role !== "model") {
      return { error: "Invalid message role." };
    }

    if (!content) {
      continue;
    }

    if (content.length > MAX_MESSAGE_LENGTH) {
      return {
        error: `Messages must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
      };
    }

    cleaned.push({ role, content });
  }

  if (cleaned.length === 0) {
    return { error: "Please enter a message before sending." };
  }

  const latest = cleaned[cleaned.length - 1];
  if (latest.role !== "user") {
    return { error: "The latest message must come from the user." };
  }

  // Keep only the most recent window and ensure the conversation starts with a user turn.
  const windowed = cleaned.slice(-MAX_HISTORY_MESSAGES);
  const firstUserIdx = windowed.findIndex((m) => m.role === "user");
  const normalized = firstUserIdx >= 0 ? windowed.slice(firstUserIdx) : windowed;

  return { messages: normalized };
}

export async function POST(request: NextRequest) {
  const fallbackWhatsApp = buildWhatsAppUrl(
    `Assalamu alaikum ${BRAND.name}, I tried reaching your website assistant and would love to ask a question directly.`
  );

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        error:
          "You have sent several messages in a row. Please wait a moment or chat with us directly on WhatsApp.",
        whatsappUrl: fallbackWhatsApp,
      },
      { status: 429 }
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload. Please try again." },
      { status: 400 }
    );
  }

  const validation = validateMessages(parsedBody);
  if (!validation.messages) {
    return NextResponse.json(
      { error: validation.error ?? "Invalid message input." },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Our atelier assistant is currently being configured. In the meantime, please message us directly on WhatsApp for prompt help.",
        whatsappUrl: fallbackWhatsApp,
      },
      { status: 503 }
    );
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;

  try {
    const ai = new GoogleGenAI({ apiKey });

    const contents = validation.messages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    }));

    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: buildSystemInstruction(),
        temperature: 0.4,
        maxOutputTokens: 600,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return NextResponse.json(
        {
          error:
            "I could not prepare a reply just now. Please try rephrasing or message us directly on WhatsApp.",
          whatsappUrl: fallbackWhatsApp,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply, model });
  } catch (err: unknown) {
    // Log only non-sensitive status information—never API keys or user message contents.
    const statusCode =
      err && typeof err === "object" && "status" in err
        ? Number((err as { status?: unknown }).status)
        : undefined;
    console.error("[api/chat] Gemini provider error", {
      status: Number.isFinite(statusCode) ? statusCode : "unknown",
    });

    if (statusCode === 429) {
      return NextResponse.json(
        {
          error:
            "Our assistant is momentarily busy. Please try again shortly or reach us directly on WhatsApp.",
          whatsappUrl: fallbackWhatsApp,
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        error:
          "We are unable to reach the assistant right now. Please try again in a moment or message us directly on WhatsApp.",
        whatsappUrl: fallbackWhatsApp,
      },
      { status: 502 }
    );
  }
}
