import { Compass, Gauge, LayoutGrid, Search, Tag, Type, type LucideIcon } from "lucide-react";
import { asoIntro, asoTopics, type AsoIcon } from "@/data/aso";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<AsoIcon, LucideIcon> = {
  fundamentals: Gauge,
  keywords: Tag,
  copy: Type,
  listing: LayoutGrid,
  search: Search,
  discover: Compass,
};

export function ASO() {
  return (
    <section id="aso" aria-labelledby="aso-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="aso-title"
          index="05"
          eyebrow="Basic knowledge"
          title="Mobile Ecosystem & App Store Optimization"
          description={asoIntro}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <Reveal>
            <ListingIllustration />
          </Reveal>

          <ul className="grid gap-3 sm:grid-cols-2">
            {asoTopics.map((topic, i) => {
              const Icon = icons[topic.icon];
              return (
                <li key={topic.title}>
                  <Reveal delay={(i % 2) * 0.05} className="h-full">
                    <div className="card card-hover flex h-full gap-4 p-5">
                      <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
                      <div>
                        <h3 className="text-[0.9375rem] font-medium text-fg">{topic.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{topic.description}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Abstract app-store listing showing which parts ASO touches. Decorative. */
function ListingIllustration() {
  return (
    <div className="card h-full p-5 sm:p-6" aria-hidden>
      <div className="flex items-center gap-4">
        <div className="size-16 shrink-0 rounded-2xl bg-[linear-gradient(135deg,rgb(var(--accent-rgb)/0.7),rgb(var(--accent-rgb)/0.1))] shadow-[0_8px_24px_-8px_rgb(var(--accent-rgb)/0.5)]" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-28 rounded-full bg-tint/25" />
            <span className="rounded border border-accent/40 px-1.5 font-mono text-[9px] text-accent">title</span>
          </div>
          <span className="block h-2 w-20 rounded-full bg-tint/10" />
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className={`size-2 rounded-sm ${i < 4 ? "bg-accent/60" : "bg-tint/10"}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="aspect-[9/16] rounded-lg border border-line bg-tint/[0.03]" />
        ))}
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] text-accent">description</span>
          <span className="h-px flex-1 bg-line" />
        </div>
        <span className="block h-1.5 w-full rounded-full bg-tint/10" />
        <span className="block h-1.5 w-11/12 rounded-full bg-tint/10" />
        <span className="block h-1.5 w-3/4 rounded-full bg-tint/10" />
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {["keyword", "search", "discover"].map((k) => (
          <span key={k} className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[10px] text-accent">
            #{k}
          </span>
        ))}
      </div>
    </div>
  );
}
