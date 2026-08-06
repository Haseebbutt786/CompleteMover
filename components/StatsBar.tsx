import { siteConfig } from "@/lib/site-config";
import Reveal from "./Reveal";

export default function StatsBar() {
  return (
    <div className="border-y border-paper/10 bg-ink-800 text-paper">
      <div className="container-page grid grid-cols-2 divide-x divide-paper/10 md:grid-cols-4">
        {siteConfig.stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="px-4 py-8 text-center md:px-6">
            <p className="font-display text-3xl font-bold text-paper md:text-4xl">{stat.value}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/50">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
