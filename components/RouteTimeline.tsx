"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export type RouteStop = {
  code: string;
  title: string;
  description: string;
};

export default function RouteTimeline({ stops }: { stops: RouteStop[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative">
      <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-paper/10 md:left-1/2" />
      <motion.div
        style={{ scaleY: pathLength }}
        className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px origin-top bg-cargo md:left-1/2"
      />

      <div className="flex flex-col gap-12">
        {stops.map((stop, i) => {
          const leftSide = i % 2 === 0;
          return (
            <div
              key={stop.code}
              className="relative flex items-start gap-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-8"
            >
              <div className="hidden md:block">
                {leftSide && <RouteCard stop={stop} align="right" delay={i * 0.1} />}
              </div>

              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-cargo bg-ink-800 font-mono text-xs font-semibold text-cargo">
                {stop.code}
              </div>

              <div className="flex-1 md:hidden">
                <RouteCard stop={stop} align="left" delay={i * 0.1} />
              </div>

              <div className="hidden md:block">
                {!leftSide && <RouteCard stop={stop} align="left" delay={i * 0.1} />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RouteCard({
  stop,
  align,
  delay,
}: {
  stop: RouteStop;
  align: "left" | "right";
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "left" ? -16 : 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={align === "right" ? "text-right" : "text-left"}
    >
      <h3 className="font-display text-xl font-bold text-paper">{stop.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-paper/60">{stop.description}</p>
    </motion.div>
  );
}
