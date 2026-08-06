"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  Send,
  ArrowLeft,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";

type Sender = "bot" | "user";
type Message = { id: string; sender: Sender; text: string };
type QuickReply = { label: string; action: () => void };

type FlowStep =
  | "menu"
  | "quote-service"
  | "quote-size"
  | "quote-result"
  | "faq"
  | "chat";

const SERVICE_OPTIONS = [
  { label: "Same-day courier", key: "courier" },
  { label: "House removal", key: "house" },
  { label: "Office / commercial move", key: "office" },
  { label: "Man & van (hourly)", key: "manvan" },
] as const;

const SIZE_OPTIONS: Record<string, { label: string; key: string }[]> = {
  courier: [
    { label: "Small parcel / envelope", key: "small" },
    { label: "A few boxes", key: "medium" },
    { label: "Pallet / large item", key: "large" },
  ],
  house: [
    { label: "Studio / 1 bedroom", key: "small" },
    { label: "2–3 bedroom", key: "medium" },
    { label: "4+ bedroom", key: "large" },
  ],
  office: [
    { label: "Small office (under 10 desks)", key: "small" },
    { label: "Medium office (10–30 desks)", key: "medium" },
    { label: "Large office (30+ desks)", key: "large" },
  ],
  manvan: [
    { label: "1–2 items", key: "small" },
    { label: "Small flat move", key: "medium" },
    { label: "Several hours of loading", key: "large" },
  ],
};

const PRICE_TABLE: Record<string, Record<string, string>> = {
  courier: { small: "£24–£32", medium: "£35–£55", large: "£60–£95" },
  house: { small: "£420–£580", medium: "£650–£950", large: "£1,050–£1,600" },
  office: { small: "£480–£700", medium: "£800–£1,300", large: "£1,500+" },
  manvan: { small: "£45–£90 (1–2 hrs)", medium: "£135–£225 (3–5 hrs)", large: "£270+ (6+ hrs)" },
};

const FAQ_ENTRIES: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["insur", "cover", "damage", "liab"],
    answer:
      "Yes — every job, from a single parcel to a full house move, is covered by our goods-in-transit insurance as standard. Certificates are available on request for high-value items.",
  },
  {
    keywords: ["area", "cover", "dagenham", "london", "where"],
    answer: `We're based in ${siteConfig.address.city} and cover all of East London, Greater London, and the wider South East — plus UK-wide removals on request.`,
  },
  {
    keywords: ["how long", "same day", "urgent", "fast", "quick"],
    answer:
      "Courier jobs can usually be collected within 1–2 hours of booking. Removals are best booked a few days ahead, but we do accommodate urgent same-day and next-day moves where possible — just call or WhatsApp us.",
  },
  {
    keywords: ["cancel", "reschedul", "postpone"],
    answer:
      "Courier bookings can be cancelled free of charge up to 30 minutes before the confirmed collection window. Removals and man & van bookings can be rescheduled or cancelled free of charge up to 48 hours before the job.",
  },
  {
    keywords: ["stairs", "lift", "access", "parking"],
    answer:
      "Standard access (ground floor, or a working lift) is included in every quote. Multiple flights of stairs, long carry distances, or restricted parking may add to a removals quote — we always ask about access upfront so there are no surprises on the day.",
  },
  {
    keywords: ["pack", "box", "wrap", "material"],
    answer:
      "We supply professional packing materials and furniture blankets as standard on removals, and can pack and unpack for you if you'd rather not do it yourself — just add it when you request your quote.",
  },
  {
    keywords: ["pay", "price", "cost", "much", "rate"],
    answer:
      "Courier jobs start from £24, man & van is £45/hour with no minimum, and full removals start from £420. Every quote is confirmed in writing before you book — no hidden extras. Want a rough estimate for your job? Tap 'Get an instant quote' below.",
  },
  {
    keywords: ["storage", "store"],
    answer:
      "Yes, we offer secure, dry short and long-term storage, fully inventoried and photographed on intake, with easy access for partial collections.",
  },
  {
    keywords: ["contact", "phone", "call", "email", "human", "person", "speak"],
    answer: `You can reach the team directly on ${siteConfig.phoneDisplay} or ${siteConfig.email} — or tap 'Talk to a human' below to jump straight to WhatsApp.`,
  },
  {
    keywords: ["hour", "open", "time", "when"],
    answer:
      "We're open Monday–Friday 07:00–19:00 and Saturday 08:00–16:00, with on-call availability for urgent courier jobs on Sundays.",
  },
];

function matchFAQ(text: string): string | null {
  const lower = text.toLowerCase();
  for (const entry of FAQ_ENTRIES) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return entry.answer;
    }
  }
  return null;
}

let idCounter = 0;
function nextId() {
  idCounter += 1;
  return `m-${idCounter}`;
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState<FlowStep>("menu");
  const [pendingService, setPendingService] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      addBot(
        `Hi! I'm the ${siteConfig.shortName} assistant. I can give you an instant ballpark quote, answer common questions, or connect you to the team. What would you like to do?`
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function addBot(text: string) {
    setMessages((m) => [...m, { id: nextId(), sender: "bot", text }]);
  }
  function addUser(text: string) {
    setMessages((m) => [...m, { id: nextId(), sender: "user", text }]);
  }

  function resetToMenu() {
    setStep("menu");
    setPendingService(null);
    addBot("Sure — what would you like to do?");
  }

  function handleMenuSelect(choice: "quote" | "faq" | "human") {
    if (choice === "quote") {
      addUser("Get an instant quote");
      setStep("quote-service");
      addBot("Great — what kind of job is it?");
    } else if (choice === "faq") {
      addUser("I have a question");
      setStep("faq");
      addBot("Ask away — I can help with pricing, insurance, areas we cover, access, and more.");
    } else {
      addUser("Talk to a human");
      addBot("Opening WhatsApp for you now — the team typically replies within minutes during business hours.");
      window.open(
        `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi, I'd like some help with a quote.")}`,
        "_blank"
      );
    }
  }

  function handleServiceSelect(key: string, label: string) {
    addUser(label);
    setPendingService(key);
    setStep("quote-size");
    addBot("Got it. Roughly what size is the job?");
  }

  function handleSizeSelect(key: string, label: string) {
    addUser(label);
    const service = pendingService ?? "courier";
    const price = PRICE_TABLE[service]?.[key] ?? "Contact us for a tailored price";
    setStep("quote-result");
    addBot(
      `Based on what you've told me, a ballpark estimate is ${price}. This isn't a final price — the exact quote depends on distance, access, and timing. Want me to pass this along to the team for a firm quote?`
    );
  }

  function handleFAQText(text: string) {
    addUser(text);
    const answer = matchFAQ(text);
    if (answer) {
      addBot(answer);
    } else {
      addBot(
        `I don't have a ready answer for that one — but the team will. Call ${siteConfig.phoneDisplay}, email ${siteConfig.email}, or tap 'Talk to a human' below and we'll get you sorted.`
      );
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput("");
    if (step === "faq" || step === "chat" || step === "menu") {
      setStep("faq");
      handleFAQText(text);
    }
  }

  return (
    <>
      <motion.button
        type="button"
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        onClick={() => setOpen((v) => !v)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-cargo shadow-lg shadow-ink/30"
      >
        {!open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-20" />
        )}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Sparkles size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 left-6 z-50 flex h-[520px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-2xl border border-paper/10 bg-ink-800 shadow-2xl shadow-black/40"
          >
            <div className="flex items-center gap-3 bg-ink px-5 py-4 text-paper">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cargo/20 text-cargo">
                <Sparkles size={18} />
              </div>
              <div>
                <p className="text-sm font-bold">{siteConfig.shortName} Assistant</p>
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-paper/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-cargo animate-pulseDot" />
                  Instant quotes &amp; answers
                </p>
              </div>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.sender === "user"
                        ? "rounded-br-sm bg-cargo text-white"
                        : "rounded-bl-sm bg-ink-700 text-paper"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {step === "menu" && (
                <QuickReplies
                  options={[
                    { label: "💰 Get an instant quote", action: () => handleMenuSelect("quote") },
                    { label: "❓ Ask a question", action: () => handleMenuSelect("faq") },
                    { label: "👋 Talk to a human", action: () => handleMenuSelect("human") },
                  ]}
                />
              )}

              {step === "quote-service" && (
                <QuickReplies
                  options={SERVICE_OPTIONS.map((s) => ({
                    label: s.label,
                    action: () => handleServiceSelect(s.key, s.label),
                  }))}
                />
              )}

              {step === "quote-size" && pendingService && (
                <QuickReplies
                  options={SIZE_OPTIONS[pendingService].map((s) => ({
                    label: s.label,
                    action: () => handleSizeSelect(s.key, s.label),
                  }))}
                />
              )}

              {step === "quote-result" && (
                <QuickReplies
                  options={[
                    {
                      label: "✅ Send to the team",
                      action: () => {
                        addUser("Send to the team");
                        addBot("Perfect — opening WhatsApp with your details pre-filled.");
                        window.open(
                          `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                            "Hi, I got an estimate from your website assistant and would like a firm quote."
                          )}`,
                          "_blank"
                        );
                      },
                    },
                    { label: "↩ Start over", action: resetToMenu },
                  ]}
                />
              )}

              {step === "faq" && (
                <QuickReplies
                  options={[
                    { label: "💰 Get an instant quote instead", action: () => handleMenuSelect("quote") },
                    { label: "👋 Talk to a human", action: () => handleMenuSelect("human") },
                  ]}
                />
              )}
            </div>

            {(step === "faq" || step === "chat") && (
              <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-paper/10 p-3">
                <button
                  type="button"
                  onClick={resetToMenu}
                  aria-label="Back to menu"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-paper/50 hover:bg-ink-700"
                >
                  <ArrowLeft size={16} />
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question…"
                  className="flex-1 rounded-full border border-paper/20 bg-ink-700 px-4 py-2 text-sm text-paper outline-none placeholder:text-paper/30 focus:border-cargo"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cargo text-white transition-transform hover:scale-105"
                >
                  <Send size={15} />
                </button>
              </form>
            )}

            {step !== "faq" && step !== "chat" && (
              <div className="flex items-center justify-between gap-3 border-t border-paper/10 px-4 py-3">
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-paper/60 hover:text-cargo"
                >
                  <Phone size={13} /> Call
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-paper/60 hover:text-cargo"
                >
                  <MessageCircle size={13} /> WhatsApp
                </a>
                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-cargo-light">
                  <CheckCircle2 size={13} /> No booking fee
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function QuickReplies({ options }: { options: QuickReply[] }) {
  return (
    <div className="flex flex-col items-start gap-2 pt-1">
      {options.map((opt) => (
        <button
          key={opt.label}
          type="button"
          onClick={opt.action}
          className="rounded-full border border-cargo/30 bg-cargo/5 px-4 py-2 text-left text-xs font-semibold text-cargo-dark transition-colors hover:bg-cargo hover:text-white"
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
