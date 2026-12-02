import { Check, CircleDashed } from "lucide-react";
import type { ProjectFeature } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Feature list that clearly separates implemented work from planned scope. */
export function FeatureList({ features, className }: { features: ProjectFeature[]; className?: string }) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {features.map((f) => (
        <li key={f.label} className="flex items-start gap-3 text-sm">
          {f.status === "implemented" ? (
            <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          ) : (
            <CircleDashed className="mt-0.5 size-4 shrink-0 text-subtle" aria-hidden />
          )}
          <span className={f.status === "implemented" ? "text-fg/90" : "text-muted"}>
            {f.label}
            {f.status === "planned" ? (
              <span className="ml-2 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                Planned
              </span>
            ) : (
              <span className="sr-only"> (implemented)</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
