"use client";

import { Star } from "lucide-react";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Our office move was meant to be a nightmare — thirty desks, servers, the lot. CompleteMoveServices had it done overnight and we opened on time the next morning without a single missing cable.",
    name: "Priya Anand",
    role: "Operations Director, Fenwick & Cole",
  },
  {
    quote:
      "Weekly courier runs for time-critical documents, always on time, always tracked. It's the reliability that keeps us coming back.",
    name: "Marcus Webb",
    role: "Senior Partner, Webb Halloran LLP",
  },
  {
    quote:
      "They wrapped and moved my late mother's piano without a scratch, and were genuinely gentle about it. It mattered more than they probably realised.",
    name: "Elena Torres",
    role: "Homeowner, Dagenham",
  },
];

export default function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal key={t.name} delay={i * 0.1}>
          <figure className="card-surface flex h-full flex-col justify-between p-8 transition-transform duration-300 hover:-translate-y-1">
            <div>
              <div className="flex gap-1 text-signal">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-paper/75">
                “{t.quote}”
              </blockquote>
            </div>
            <figcaption className="mt-6 border-t border-ink/10 pt-4">
              <p className="font-display text-base font-bold text-paper">{t.name}</p>
              <p className="font-mono text-[11px] uppercase tracking-wide text-steel">{t.role}</p>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}
