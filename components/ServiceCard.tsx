"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Package, Truck, Building2, Boxes, Warehouse, Globe2 } from "lucide-react";

const iconMap = {
  Package,
  Truck,
  Building2,
  Boxes,
  Warehouse,
  Globe2,
} as const;

export type ServiceIconName = keyof typeof iconMap;

export default function ServiceCard({
  icon,
  index,
  title,
  description,
  features,
  href = "/services",
}: {
  icon: ServiceIconName;
  index: number;
  title: string;
  description: string;
  features: string[];
  href?: string;
}) {
  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-paper/10 bg-ink-800 p-8 transition-shadow duration-300 hover:shadow-xl hover:shadow-black/30"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-steel">{String(index + 1).padStart(2, "0")}</span>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper/10 text-cargo transition-colors duration-300 group-hover:bg-cargo group-hover:text-ink">
            <Icon size={20} />
          </div>
        </div>
        <h3 className="mt-6 font-display text-2xl font-bold text-paper">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-paper/60">{description}</p>
        <ul className="mt-5 space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-paper/70">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cargo" />
              {f}
            </li>
          ))}
        </ul>
      </div>
      <Link
        href={href}
        className="mt-8 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wide text-paper transition-colors group-hover:text-cargo"
      >
        Learn more
        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  );
}
