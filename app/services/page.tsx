import type { Metadata } from "next";
import { Truck, Package, Building2, Boxes, Warehouse, Globe2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Same-day courier, house removals, office relocations, man & van, storage and packing, and long-distance moves — all fully insured and GPS-tracked.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    icon: Package,
    title: "Same-Day Courier",
    tagline: "Documents to pallets, across London within hours.",
    description:
      "Point-to-point delivery for time-critical items — contracts, medical samples, retail stock, or urgent parcels. Book online or by phone and we'll confirm a collection window immediately.",
    features: [
      "1-hour, 2-hour, and same-day service tiers",
      "Live GPS tracking shared by link",
      "Photographic proof of delivery",
      "Bike, car, and van options by item size",
    ],
  },
  {
    icon: Truck,
    title: "House Removals",
    tagline: "Full-service home moves, start to finish.",
    description:
      "A dedicated crew handles packing, dismantling, loading, transport, and reassembly. We supply protective wrapping for furniture and provide a fixed quote after a free video or in-person survey.",
    features: [
      "2–4 person trained moving crews",
      "Full furniture blankets & protection",
      "Optional packing & unpacking service",
      "Flexible weekday and weekend slots",
    ],
  },
  {
    icon: Building2,
    title: "Office & Commercial Relocation",
    tagline: "Minimal downtime, maximum coordination.",
    description:
      "We plan office and commercial moves around your business hours, including out-of-hours and overnight slots, with a single project lead coordinating IT equipment, furniture, and archiving.",
    features: [
      "Dedicated relocation project manager",
      "IT & server equipment handling",
      "Overnight and weekend availability",
      "Asset labelling & floor-plan placement",
    ],
  },
  {
    icon: Boxes,
    title: "Man & Van",
    tagline: "A driver and a van, by the hour.",
    description:
      "For single items, small flat moves, or last-minute runs that don't need a full crew. No minimum job size, transparent hourly pricing, and drivers who help with loading.",
    features: [
      "Hourly rate, no hidden minimums",
      "Same-day booking, most postcodes",
      "Ideal for single items or studio flats",
      "Optional extra hands for heavier loads",
    ],
  },
  {
    icon: Warehouse,
    title: "Storage & Packing",
    tagline: "Short or long-term, fully inventoried.",
    description:
      "Secure, dry storage for anything from a few boxes to a full household, plus professional packing materials and labour if you'd rather not wrap the china yourself.",
    features: [
      "Flexible weekly or monthly storage",
      "Inventoried & photographed on intake",
      "Professional packing materials supplied",
      "Easy access for partial collections",
    ],
  },
  {
    icon: Globe2,
    title: "Long-Distance & International",
    tagline: "Beyond London, without losing visibility.",
    description:
      "UK-wide removals and courier runs, plus European delivery partnerships for larger relocations — with the same tracking and communication standard as our local jobs.",
    features: [
      "UK-wide house & office moves",
      "European delivery via trusted partners",
      "Customs paperwork support",
      "Consolidated or dedicated-vehicle options",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink py-20 md:py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Services</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] text-paper md:text-6xl">
              Every way to move something, one provider.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-paper/60 md:text-lg">
              Whichever service you need, it runs through the same tracked, insured operation —
              so quality doesn&apos;t drop just because the job is small, or scale up in price just
              because it&apos;s large.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-page space-y-6">
          {services.map((s, i) => (
            <Reveal
              key={s.title}
              delay={i * 0.05}
              className="grid gap-8 rounded-xl border border-paper/10 bg-ink-800 p-8 md:grid-cols-[auto_1fr_1fr] md:items-start md:gap-12 md:p-10"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-paper/10 text-cargo">
                <s.icon size={26} />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cargo">{s.tagline}</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-paper md:text-3xl">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-paper/60">{s.description}</p>
              </div>
              <ul className="space-y-3 md:border-l md:border-paper/10 md:pl-8">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-paper/70">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cargo" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
