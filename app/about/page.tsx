import type { Metadata } from "next";
import { Target, HeartHandshake, Gauge, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import RouteTimeline from "@/components/RouteTimeline";
import CTASection from "@/components/CTASection";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "CompleteMoveServices was built on one idea: logistics should be predictable. Meet the team behind Dagenham and East London's most reliable courier and removals service.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: Gauge,
    title: "Precision over promises",
    description:
      "We quote what we can deliver and we deliver what we quote. Every job is routed and timed before it's confirmed.",
  },
  {
    icon: ShieldCheck,
    title: "Fully accountable",
    description:
      "Goods-in-transit insurance, DBS-checked crews, and a digital paper trail on every single job — no exceptions.",
  },
  {
    icon: HeartHandshake,
    title: "One point of contact",
    description:
      "You speak to the person who knows your job, not a call queue. Updates come from a human, not a bot.",
  },
  {
    icon: Target,
    title: "Built for repeat business",
    description:
      "Most of our courier volume comes from law firms, agencies, and studios who book us weekly. Consistency is the product.",
  },
];

const milestones = [
  {
    code: "'14",
    title: "Founded as a two-van courier run",
    description: "Started with two drivers covering document runs between City law firms.",
  },
  {
    code: "'18",
    title: "Removals division launched",
    description: "Added house and office removals after demand from existing courier clients.",
  },
  {
    code: "'21",
    title: "Live tracking rolled out",
    description: "Every job became trackable end-to-end, from booking through to signed delivery.",
  },
  {
    code: "'26",
    title: "20,000+ jobs completed",
    description: "Now running a fleet across London and the South East, still privately owned.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink pb-20 pt-16 md:pt-20">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] text-paper md:text-6xl">
              Built by people who were tired of unreliable logistics.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-paper/60 md:text-lg">
              {siteConfig.name} started in 2014 as a two-van courier operation running urgent
              documents between City law firms. Clients kept asking us to move bigger things —
              first office equipment, then entire homes. We said yes, and built the same
              discipline into removals that we&apos;d already proven on courier work: fixed quotes,
              tracked jobs, and a single point of contact from booking to delivery.
            </p>
            <p className="mt-4 text-base leading-relaxed text-paper/60 md:text-lg">
              Today we run a mixed fleet of vans and Luton trucks covering same-day courier,
              house and office removals, and man-and-van work across London and the South East —
              still privately owned, still answering the phone ourselves.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-4">
              {siteConfig.stats.map((stat) => (
                <div key={stat.label} className="card-surface p-6">
                  <p className="font-display text-3xl font-bold text-paper">{stat.value}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-steel">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-paper/10 bg-ink-800 py-24">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we stand for</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper md:text-5xl">
              Four rules we don&apos;t bend on.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="flex gap-5 rounded-xl border border-paper/10 bg-ink-700 p-7">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper/10 text-cargo">
                  <v.icon size={20} />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-paper">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/60">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">Milestones</p>
            <h2 className="mt-4 font-display text-4xl font-bold text-paper md:text-5xl">
              Twelve years on the road.
            </h2>
          </Reveal>
          <div className="mt-16">
            <RouteTimeline stops={milestones} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
