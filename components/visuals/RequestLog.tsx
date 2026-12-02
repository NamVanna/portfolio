"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/** Illustrative log lines — decorative only. */
const LINES = [
  { method: "GET", path: "/api/projects", status: "200", ms: "18ms" },
  { method: "POST", path: "/api/auth/token", status: "200", ms: "41ms" },
  { method: "GET", path: "/api/courses?page=1", status: "200", ms: "9ms" },
  { method: "POST", path: "/api/ai/ask", status: "200", ms: "312ms" },
  { method: "GET", path: "/api/health", status: "200", ms: "3ms" },
  { method: "PUT", path: "/api/profile", status: "204", ms: "27ms" },
];

const VISIBLE = 3;

export function RequestLog() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(VISIBLE);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2100);
    return () => window.clearInterval(id);
  }, [reduce]);

  const rows = Array.from({ length: VISIBLE }, (_, i) => {
    const n = tick - VISIBLE + i;
    return { key: n, ...LINES[n % LINES.length] };
  });

  return (
    <div aria-hidden className="h-[84px] overflow-hidden font-mono text-[11px] sm:text-xs">
      {rows.map((r, i) => (
        <motion.div
          key={r.key}
          initial={i === VISIBLE - 1 ? { opacity: 0, x: -6 } : false}
          animate={{ opacity: i === 0 ? 0.5 : 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="flex h-7 items-center gap-3 whitespace-nowrap"
        >
          <span className="w-10 text-accent">{r.method}</span>
          <span className="min-w-0 flex-1 truncate text-muted">{r.path}</span>
          <span className="text-fg/80">{r.status}</span>
          <span className="w-12 text-right text-subtle">{r.ms}</span>
        </motion.div>
      ))}
    </div>
  );
}
