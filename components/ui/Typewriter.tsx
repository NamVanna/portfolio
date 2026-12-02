"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  phrases: readonly string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  hold?: number;
}

/** Types and deletes a list of phrases in a loop, with a blinking caret. */
export function Typewriter({ phrases, className, typeSpeed = 65, deleteSpeed = 35, hold = 1600 }: TypewriterProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const current = phrases[index % phrases.length];

  useEffect(() => {
    if (reduce) return;
    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && length === current.length) delay = hold;
    if (deleting && length === 0) delay = 300;

    const id = window.setTimeout(() => {
      if (!deleting && length === current.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(id);
  }, [reduce, deleting, length, current, phrases.length, typeSpeed, deleteSpeed, hold]);

  const shown = reduce ? phrases[0] : current.slice(0, length);

  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden className="whitespace-pre">
        {shown}
      </span>
      <span aria-hidden className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-blink bg-accent" />
    </span>
  );
}
