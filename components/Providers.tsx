"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Same-page hash links (e.g. "/#contact" while on "/").
 * Next's <Link> ignores a click when the URL already equals the href, so a
 * second click on "Contact Me" would do nothing. This handler always scrolls
 * to the target section and keeps the URL hash in sync.
 */
function useSamePageHashScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.("a");
      if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;

      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      e.preventDefault(); // Next's <Link> skips navigation when the event is already handled.
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (window.location.hash !== url.hash) window.history.pushState(window.history.state, "", url.hash);
    };

    // Capture phase so this runs before React/Next link handlers.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);
}

/** Feeds the pointer position into every `.card` so CSS can draw a spotlight glow. */
function useCardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = (e.target as Element | null)?.closest?.<HTMLElement>(".card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
}

/** App-wide client providers. */
export function Providers({ children }: { children: React.ReactNode }) {
  useSamePageHashScroll();
  useCardSpotlight();
  // Respect the user's OS "reduce motion" setting for every Framer Motion animation.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
