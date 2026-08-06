import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustMarquee from "@/components/TrustMarquee";
import StatsBar from "@/components/StatsBar";
import Reveal from "@/components/Reveal";
import ServiceCard from "@/components/ServiceCard";
import CareShowcase from "@/components/CareShowcase";
import RouteTimeline from "@/components/RouteTimeline";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import GoogleMap from "@/components/GoogleMap";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Same-Day Courier & Removals in London",
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const services = [
  {
    icon: "Package" as const,
    title: "Same-Day Courier",
    description: "Point-to-point delivery for documents, parcels, and pallets across London.",
    features: ["Live GPS tracking", "Proof of delivery", "1-hour urgent slots"],
  },
  {
    icon: "Truck" as const,
    title: "House Removals",
    description: "Full-service home moves with packing, dismantling, and careful handling.",
    features: ["Trained moving crews", "Full furniture protection", "Flexible weekend slots"],
  },
  {
    icon: "Building2" as const,
    title: "Office & Commercial",
    description: "Out-of-hours office relocations built around your business continuity.",
    features: ["IT & equipment handling", "Overnight & weekend moves", "Dedicated project lead"],
  },
  {
    icon: "Boxes" as const,
    title: "Man & Van",
    description: "A driver and a van, by the hour, for single items or small loads.",
    features: ["No minimum job size", "Transparent hourly rate", "Same-day availability"],
  },
];

const routeStops = [
  {
    code: "01",
    title: "Tell us the job",
    description: "Share pickup, drop-off, and what's moving through the form, phone, or WhatsApp.",
  },
  {
    code: "02",
    title: "Get a fixed quote",
    description: "We confirm price and driver availability, usually within the hour.",
  },
  {
    code: "03",
    title: "Track it live",
    description: "Follow your courier or crew in real time from collection to delivery.",
  },
  {
    code: "04",
    title: "Sign-off & receipt",
    description: "Digital proof of delivery and an itemised receipt land in your inbox.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <StatsBar />

      <section className="py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we move</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper md:text-5xl">
              One fleet, four ways to book it.
            </h2>
            <p className="mt-4 text-paper/60">
              From a single urgent envelope to a full house move, every job runs through the
              same routing and tracking system — so nothing slips through the gaps.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.title} index={i} {...s} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">See it in action</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper md:text-5xl">
              Removals, parcels, and everything in between.
            </h2>
            <p className="mt-4 text-paper/60">
              From lifting a sofa to handing over a parcel with a smile — this is what a
              CompleteMoveServices job actually looks like, start to finish.
            </p>
          </Reveal>
          <div className="mt-12">
            <CareShowcase />
          </div>
        </div>
      </section>

      <section className="bg-ink-800 py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">How it works</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper md:text-5xl">
              From booking to doorstep.
            </h2>
          </Reveal>

          <div className="mt-16">
            <RouteTimeline stops={routeStops} />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Trusted across London</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper md:text-5xl">
              What clients say.
            </h2>
          </Reveal>
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </section>

      <CTASection />

      <section className="py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Find us</p>
            <h2 className="mt-4 font-display text-3xl font-bold text-paper md:text-4xl">
              Based in Dagenham, moving all of London.
            </h2>
            <p className="mt-4 max-w-md text-paper/60">
              {siteConfig.address.line1}, {siteConfig.address.line2}
              <br />
              {siteConfig.address.city}, {siteConfig.address.postcode}
            </p>
            <ul className="mt-6 space-y-2 font-mono text-sm text-paper/70">
              {siteConfig.hours.map((h) => (
                <li key={h.days} className="flex justify-between border-b border-paper/10 py-2">
                  <span>{h.days}</span>
                  <span className="text-paper/50">{h.time}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <GoogleMap className="h-full min-h-[360px]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
