"use client";

import { motion } from "framer-motion";
import { AnimatedText } from "@/components/ui/AnimatedText";

/** "Hi, I'm <name>." — greeting words rise in, then the name blurs in with a shimmer. */
export function HeroHeading({ name }: { name: string }) {
  return (
    <h1 className="mt-8 text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-[4.25rem]">
      <AnimatedText text="Hi, I'm" trigger="mount" stagger={0.09} />{" "}
      <span className="sr-only">{name}.</span>
      <motion.span
        aria-hidden
        className="text-shimmer inline-block pb-1"
        initial={{ opacity: 0, y: "0.3em", filter: "blur(10px)" }}
        animate={{ opacity: 1, y: "0em", filter: "blur(0px)" }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {name}.
      </motion.span>
    </h1>
  );
}
