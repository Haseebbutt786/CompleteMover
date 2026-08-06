"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Star, Clock3, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-ink py-28 md:min-h-[720px]">
      {/* full-bleed background photo */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="https://images.unsplash.com/photo-1715645948484-da40dd56bc93?auto=format&fit=crop&w=2000&q=80"
          alt="A CompleteMoveServices driver loading a delivery van"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* dark scrim so text stays readable over the photo */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-cargo/20 blur-3xl animate-blob"
      />

      <div className="container-page relative">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            <ShieldCheck size={14} />
            Fully insured &amp; GPS-tracked
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-6 font-display text-6xl font-black leading-[0.98] text-paper sm:text-7xl lg:text-[5.25rem]"
          >
            Anything.
            <br />
            Anywhere.
            <br />
            <span className="text-gradient animate-gradientShift">On time.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-7 max-w-lg text-base leading-relaxed text-paper/70 md:text-lg"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link href="/contact" className="btn-primary">
              Get a free quote
              <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="btn-secondary">
              View services
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-paper/10 pt-6"
          >
            <div className="flex items-center gap-1.5 text-paper/80">
              <div className="flex text-signal">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="text-sm font-semibold">4.9/5 rated</span>
            </div>
            <div className="flex items-center gap-1.5 text-paper/80">
              <Clock3 size={16} className="text-cargo-light" />
              <span className="text-sm font-semibold">Same-day availability</span>
            </div>
            <div className="flex items-center gap-1.5 text-paper/80">
              <MapPin size={16} className="text-cargo-light" />
              <span className="text-sm font-semibold">Dagenham &amp; all of London</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* live job card, floating bottom-right on larger screens */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="animate-float absolute bottom-10 right-6 z-10 hidden w-64 rounded-2xl border border-paper/10 bg-ink-800/80 p-4 shadow-2xl shadow-black/40 backdrop-blur-md lg:block"
      >
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">Live job</p>
          <span className="rounded-full bg-cargo/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-cargo-light">
            En route
          </span>
        </div>
        <p className="mt-2 text-sm font-semibold text-paper">Dagenham → Stratford</p>
        <div className="relative mt-3 h-8">
          <svg viewBox="0 0 200 24" className="h-full w-full" preserveAspectRatio="none">
            <line x1="0" y1="12" x2="200" y2="12" stroke="#FBF8F422" strokeWidth="2" strokeDasharray="5 5" />
            <motion.circle
              cy="12"
              r="4"
              fill="#FF6A00"
              animate={{ cx: [4, 196, 4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
