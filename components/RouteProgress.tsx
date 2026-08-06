"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function RouteProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full bg-[repeating-linear-gradient(90deg,#FF6A00_0_10px,transparent_10px_16px)]"
      />
    </div>
  );
}
