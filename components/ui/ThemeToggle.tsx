"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

/** Keep in sync with the inline script in app/layout.tsx and --color-bg in globals.css. */
const STORAGE_KEY = "theme";
const THEME_COLOR: Record<Theme, string> = { dark: "#08090b", light: "#f6f7f9" };

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Matches the browser UI colour (mobile address bar) to the page background. */
function syncThemeColor(theme: Theme) {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute("content", THEME_COLOR[theme]));
}

/**
 * Light/dark switch. The theme lives on <html data-theme>, so both icons are
 * rendered and CSS picks one — no hydration mismatch, no flash.
 */
export function ThemeToggle({ className }: { className?: string }) {
  useEffect(() => {
    syncThemeColor(currentTheme());

    // Follow the OS setting until the visitor picks a theme themselves.
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        /* storage unavailable: keep following the system */
      }
      const next: Theme = e.matches ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      syncThemeColor(next);
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    syncThemeColor(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this page view only */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      className={cn(
        "grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:bg-tint/[0.05]",
        className,
      )}
    >
      <Sun className="size-[18px] light:hidden" aria-hidden />
      <Moon className="hidden size-[18px] light:block" aria-hidden />
    </button>
  );
}
