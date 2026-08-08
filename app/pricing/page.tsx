import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PricingCard from "@/components/PricingCard";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent, fixed-quote pricing for same-day courier, man & van, and full house or office removals in London.",
  alternates: { canonical: "/pricing" },
};

const tiers = [
  {
    name: "Courier",
    price: "£24",
    unit: "from, per drop",
    description: "For documents, parcels, and small urgent items across London.",
    features: [
      "Same-day & next-day slots",
      "Live GPS tracking link",
      "Proof of delivery photo",
      "No booking fee",
    ],
  },
  {
    name: "Man & Van",
    price: "£45",
    unit: "per hour",
    description: "A driver, a van, and a helping hand — billed by the hour, no minimums.",
    features: [
      "1-hour minimum booking",
      "Furniture blankets included",
      "Ideal for flats & single items",
      "Extra loader available on request",
    ],
    featured: true,
  },
  {
    name: "Full Removal",
    price: "£420",
    unit: "from, per move",
    description: "Full house or office move with a trained crew and dedicated vehicle.",
    features: [
      "2–4 person crew",
      "Free pre-move survey",
      "Packing materials available",
      "Fixed price, confirmed in writing",
    ],
  },
];

const faqs = [
  {
    question: "Are these prices final, or will I get extra charges later?",
    answer:
      "Every quote is confirmed in writing before the job is booked. For removals and man & van jobs, the price is based on details you give us during the quote call or survey — if the job turns out to be significantly different on the day (extra items, no parking access, etc.), we'll always tell you before continuing, not after.",
  },
  {
    question: "How is a courier price calculated?",
    answer:
      "Courier pricing depends on distance, vehicle size, and how urgent the collection window is. Our £24 starting rate covers short-distance, same-postcode-area drops for documents and small parcels; you'll see the exact price before confirming.",
  },
  {
    question: "Do you charge extra for stairs, lifts, or difficult access?",
    answer:
      "Standard access (ground floor, or a working lift) is included. Multiple flights of stairs, long carry distances, or restricted parking may add to a removals quote — we ask about access up front specifically so there are no surprises on moving day.",
  },
  {
    question: "Is my delivery or move insured?",
    answer:
      "Yes. Every job, from a single parcel to a full house move, is covered by our goods-in-transit insurance as standard. Certificates are available on request for high-value items.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "Courier bookings can be cancelled free of charge up to 30 minutes before the confirmed collection window. Removals and man & van bookings can be rescheduled or cancelled free of charge up to 48 hours before the job.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-ink py-20 md:py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Pricing</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] text-paper md:text-6xl">
              Straightforward rates, confirmed before you book.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-paper/60 md:text-lg">
              These are starting rates for the most common jobs. Every quote is tailored to
              distance, size, and access — and always confirmed in writing before we lock in a
              driver.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {tiers.map((t, i) => (
            <PricingCard key={t.name} index={i} {...t} />
          ))}
        </div>
      </section>

      <section className="border-t border-paper/10 bg-ink-800 py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper">
              Pricing questions, answered.
            </h2>
            <p className="mt-4 text-sm text-paper/60">
              Can&apos;t find what you need here? Message us on WhatsApp or call the team directly —
              we&apos;ll talk you through a quote in a couple of minutes.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <FAQAccordion items={faqs} />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
