"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

export default function PricingCard({
  index,
  name,
  price,
  unit,
  description,
  features,
  featured = false,
}: {
  index: number;
  name: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  featured?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex flex-col rounded-xl border p-8 ${
        featured
          ? "border-cargo bg-ink-700 text-paper shadow-2xl shadow-cargo/10 md:-translate-y-4"
          : "border-paper/10 bg-ink-800 text-paper"
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-8 rounded-xl bg-cargo px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-paper">
          Most booked
        </span>
      )}
      <p className={`font-mono text-xs uppercase tracking-[0.16em] ${featured ? "text-cargo-light" : "text-cargo"}`}>
        {name}
      </p>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-4xl font-bold">{price}</span>
        <span className={`text-sm ${featured ? "text-paper/50" : "text-paper/50"}`}>{unit}</span>
      </div>
      <p className={`mt-3 text-sm leading-relaxed ${featured ? "text-paper/60" : "text-paper/60"}`}>
        {description}
      </p>
      <ul className="mt-6 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Check size={16} className={`mt-0.5 shrink-0 ${featured ? "text-cargo-light" : "text-cargo"}`} />
            <span className={featured ? "text-paper/80" : "text-paper/75"}>{f}</span>
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className={`mt-8 w-full text-center ${featured ? "btn-ghost-light" : "btn-secondary"}`}
      >
        Get this rate
      </Link>
    </motion.div>
  );
}
