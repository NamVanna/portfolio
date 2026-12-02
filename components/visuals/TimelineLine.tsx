"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/** Vertical timeline rail that fills with the accent colour as you scroll through it. */
export function TimelineLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} aria-hidden className={className}>
      <div className="absolute inset-0 bg-line-strong" />
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-accent/80 to-accent/20 shadow-[0_0_10px_rgb(var(--accent-rgb)/0.6)]"
      />
    </div>
  );
}
