"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  /** Extra classes applied to each word (e.g. a gradient). */
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** "view" animates when scrolled into view, "mount" animates immediately. */
  trigger?: "view" | "mount";
}

const container: Variants = {
  hidden: {},
  show: (custom: { delay: number; stagger: number }) => ({
    transition: { delayChildren: custom.delay, staggerChildren: custom.stagger },
  }),
};

const word: Variants = {
  hidden: { opacity: 0, y: "0.45em", filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Reveals text word by word. Screen readers get the plain sentence. */
export function AnimatedText({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  trigger = "view",
}: AnimatedTextProps) {
  const words = text.split(" ");
  const triggerProps =
    trigger === "view"
      ? { whileInView: "show", viewport: { once: false, margin: "0px 0px -60px 0px" } }
      : { animate: "show" };

  return (
    <span className={cn("inline", className)}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden initial="hidden" custom={{ delay, stagger }} variants={container} {...triggerProps}>
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-block whitespace-pre">
            <motion.span variants={word} className={cn("inline-block", wordClassName)}>
              {w}
            </motion.span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
