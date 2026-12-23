"use client";

import { useState, useRef, useEffect, FormEvent, Fragment } from "react";
import Link from "next/link";
import {
  Sparkles,
  X,
  Send,
  MessageCircle,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import { BRAND, buildWhatsAppUrl } from "@/data/catalog";

type Role = "user" | "model";

interface ChatMessage {
  id: string;
  role: Role;
  content: string;
}

const MAX_MESSAGE_LENGTH = 1000;

const INITIAL_GREETING: ChatMessage = {
  id: "welcome",
  role: "model",
  content:
    "Good morning, my beautiful customer — welcome to by_rukayyah! Just take a look around. I can help you with price ranges, booking a consultation, measurement guidance, fabric & style advice, or how to check your order status.",
};

const QUICK_PROMPTS = [
  "What are your price ranges?",
  "How do I book a consultation?",
  "How should I take my measurements?",
  "Help me choose a fabric & style",
  "How do I track my order?",
];

const TOKEN_PATTERN =
  /(https?:\/\/[^\s),.;]+|\/(?:collection|bespoke|about|contact)\b|\*\*[^*]+\*\*)/g;

/**
 * Safely renders assistant text with clickable links and subtle bold emphasis
 * without using dangerouslySetInnerHTML.
 */
function renderMessageContent(text: string, onNavigate: () => void) {
  const lines = text.split("\n");

  return lines.map((line, lineIndex) => {
    const parts = line.split(TOKEN_PATTERN);

    return (
      <Fragment key={lineIndex}>
        {parts.map((part, partIndex) => {
          if (!part) return null;

          if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
            return (
              <strong key={partIndex} className="font-medium text-charcoal">
                {part.slice(2, -2)}
              </strong>
            );
          }

          if (part.startsWith("http://") || part.startsWith("https://")) {
            const isWhatsApp = part.includes("wa.me/");
            return (
              <a
                key={partIndex}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-gold-dark underline underline-offset-2 break-all hover:text-charcoal transition-colors"
              >
                {isWhatsApp ? "Chat on WhatsApp" : part}
              </a>
            );
          }

          if (
            part === "/collection" ||
            part === "/bespoke" ||
            part === "/about" ||
            part === "/contact"
          ) {
            return (
              <Link
                key={partIndex}
                href={part}
                onClick={onNavigate}
                className="font-medium text-gold-dark underline underline-offset-2 hover:text-charcoal transition-colors"
              >
                {part}
              </Link>
            );
          }

          return <Fragment key={partIndex}>{part}</Fragment>;
        })}
        {lineIndex < lines.length - 1 && <br />}
      </Fragment>
    );
  });
}

export default function ByRukayyahChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackWaUrl, setFallbackWaUrl] = useState<string>(() =>
    buildWhatsAppUrl(BRAND.defaultWhatsAppGreeting)
  );

  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const nextIdRef = useRef(1);

  const createId = (prefix: Role) => {
    const id = `${prefix}-${nextIdRef.current}`;
    nextIdRef.current += 1;
    return id;
  };

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();

    if (!trimmed) {
      setErrorMsg("Please type a question before sending.");
      return;
    }

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      setErrorMsg(
        `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`
      );
      return;
    }

    if (isLoading) return;

    setErrorMsg(null);

    const userMsg: ChatMessage = {
      id: createId("user"),
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map(({ role, content }) => ({ role, content })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
        whatsappUrl?: string;
      };

      if (data.whatsappUrl) {
        setFallbackWaUrl(data.whatsappUrl);
      }

      if (!response.ok || !data.reply) {
        setErrorMsg(
          data.error ??
            "Something went wrong while reaching our assistant. Please try again or message us on WhatsApp."
        );
        return;
      }

      const replyMsg: ChatMessage = {
        id: createId("model"),
        role: "model",
        content: data.reply,
      };
      setMessages((prev) => [...prev, replyMsg]);
    } catch {
      setErrorMsg(
        "Could not connect right now. Please check your connection or message us directly on WhatsApp."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_GREETING]);
    setErrorMsg(null);
    setInput("");
  };

  const directWaHref = buildWhatsAppUrl(
    `Assalamu alaikum ${BRAND.name}, I would love personal assistance with a bespoke order or question.`
  );

  return (
    <>
      {/* Launcher Pill stacked cleanly above FloatingWhatsApp */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open by_rukayyah AI atelier assistant"
          aria-expanded={isOpen}
          aria-controls="by-rukayyah-chat-panel"
          className="group fixed bottom-[4.9rem] right-5 sm:bottom-[5.35rem] sm:right-7 z-40 inline-flex items-center gap-2.5 rounded-full bg-surface px-4 py-3 sm:px-5 sm:py-3 text-charcoal shadow-[0_12px_32px_-10px_rgba(28,25,23,0.3)] border border-gold/60 transition-all duration-300 hover:bg-cream hover:border-gold hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory cursor-pointer"
        >
          <Sparkles
            className="w-4 h-4 text-gold-dark transition-transform duration-300 group-hover:scale-110"
            strokeWidth={1.7}
          />
          <span className="hidden sm:inline text-[11px] font-medium uppercase tracking-[0.18em]">
            Ask Atelier AI
          </span>
        </button>
      )}

      {/* Mobile-Friendly Editorial Chat Panel */}
      {isOpen && (
        <section
          id="by-rukayyah-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-label="by_rukayyah Atelier Concierge Chat"
          className="fixed inset-x-3 bottom-3 max-h-[82vh] sm:inset-x-auto sm:right-7 sm:bottom-7 sm:w-[400px] sm:max-h-[620px] z-50 flex flex-col bg-ivory border border-gold/45 shadow-[0_24px_60px_-16px_rgba(28,25,23,0.38)] overflow-hidden"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-3 bg-charcoal px-4 py-3.5 sm:px-5 text-ivory border-b border-gold/30 shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold shrink-0" strokeWidth={1.6} />
                <h2 className="font-serif text-xl leading-none tracking-[0.03em] truncate">
                  {BRAND.name} Concierge
                </h2>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-taupe-light/80 mt-1">
                Bespoke Atelier Assistant
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Start new conversation"
                aria-label="Start new conversation"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 text-taupe-light transition-colors hover:border-gold hover:text-gold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close atelier chat"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>
          </header>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-5 space-y-4 bg-ivory">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[86%] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      isUser
                        ? "bg-charcoal text-ivory border border-charcoal"
                        : "bg-surface text-stone border border-border-warm"
                    }`}
                  >
                    {isUser
                      ? msg.content
                      : renderMessageContent(msg.content, () => setIsOpen(false))}
                  </div>
                </div>
              );
            })}

            {/* Quick Prompt Chips (shown at start of conversation) */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-1 space-y-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-light">
                  Quick topics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="border border-border-warm bg-surface px-3 py-1.5 text-[11px] text-charcoal transition-colors hover:border-gold hover:bg-cream cursor-pointer text-left"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  role="status"
                  aria-live="polite"
                  className="inline-flex items-center gap-2 bg-surface border border-border-warm px-3.5 py-2.5 text-xs text-stone"
                >
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                    <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse [animation-delay:300ms]" />
                  </span>
                  <span>Replying from the atelier...</span>
                </div>
              </div>
            )}

            {/* Error State */}
            {errorMsg && (
              <div
                role="alert"
                className="bg-cream border border-gold/50 px-3.5 py-3 text-xs text-charcoal space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle
                    className="w-4 h-4 text-gold-dark shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <p className="leading-relaxed">{errorMsg}</p>
                </div>
                <a
                  href={fallbackWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-charcoal px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory hover:bg-gold hover:text-charcoal transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                  Chat on WhatsApp
                </a>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Composer & WhatsApp Strip */}
          <footer className="border-t border-border-warm bg-surface px-3.5 pt-3 pb-3 shrink-0 space-y-2.5">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <div className="flex-1">
                <label htmlFor="atelier-chat-input" className="sr-only">
                  Ask by_rukayyah a question
                </label>
                <textarea
                  ref={inputRef}
                  id="atelier-chat-input"
                  rows={1}
                  value={input}
                  maxLength={MAX_MESSAGE_LENGTH + 50}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void sendMessage(input);
                    }
                  }}
                  placeholder="Ask about prices, fittings, fabrics..."
                  className="w-full max-h-24 resize-none border border-border-warm bg-ivory px-3 py-2.5 text-[13px] text-charcoal placeholder:text-stone-light/75 focus:border-gold focus:bg-surface focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                aria-label="Send message"
                className="flex h-[42px] w-[42px] shrink-0 items-center justify-center bg-charcoal text-ivory transition-colors hover:bg-gold hover:text-charcoal disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Send className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </form>

            <div className="flex items-center justify-between gap-2 text-[10px] text-stone">
              <a
                href={directWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-gold-dark hover:text-charcoal transition-colors"
              >
                <MessageCircle className="w-3 h-3" strokeWidth={1.7} />
                Need Rukayyah directly? WhatsApp
              </a>
              <span
                className={
                  input.length > MAX_MESSAGE_LENGTH
                    ? "text-red-700 font-medium"
                    : "text-stone-light"
                }
              >
                {input.length}/{MAX_MESSAGE_LENGTH}
              </span>
            </div>
          </footer>
        </section>
      )}
    </>
  );
}
