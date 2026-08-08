import Link from "next/link";
import Reveal from "./Reveal";
import { siteConfig } from "@/lib/site-config";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-ink-800 py-24 text-paper">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #FF6A00 0, #FF6A00 2px, transparent 2px, transparent 22px)",
        }}
      />
      <div className="container-page relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <Reveal className="max-w-xl">
          <p className="eyebrow">Ready when you are</p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] md:text-5xl">
            Get a fixed quote in under ten minutes.
          </h2>
          <p className="mt-4 text-paper/60">
            Tell us the pickup, the drop-off, and what needs moving. We&apos;ll confirm a price
            and a driver — no call centre, no guesswork.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Request a quote
          </Link>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="btn-ghost-light"
          >
            Call {siteConfig.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
