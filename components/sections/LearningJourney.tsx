import { learningJourney } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { TimelineLine } from "@/components/visuals/TimelineLine";

export function LearningJourney() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="journey-title"
          index="04"
          eyebrow="Learning journey & education"
          title="From Spring Boot fundamentals to distributed systems."
          description="Technical training and self-directed learning that shaped how I build software. These are learning experiences, not professional certifications."
        />

        <div className="relative mt-14">
        <TimelineLine className="absolute bottom-2 left-[11px] top-2 w-px sm:left-[15px]" />
        <ol className="relative space-y-10">
          {learningJourney.map((entry, i) => {
            const isLast = i === learningJourney.length - 1;
            return (
              <li key={entry.id} className="relative pl-10 sm:pl-14">
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-1 grid size-6 place-items-center rounded-full border bg-bg sm:size-8",
                    isLast ? "border-line-strong" : "border-accent/50",
                  )}
                >
                  <span className={cn("size-2 rounded-full", isLast ? "bg-subtle" : "bg-accent")} />
                </span>

                <Reveal>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.08em]">
                    <span className="text-accent">{entry.kind}</span>
                    {entry.period ? <span className="text-subtle">· {entry.period}</span> : null}
                    {entry.provider ? <span className="text-subtle">· {entry.provider}</span> : null}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-fg sm:text-2xl">{entry.title}</h3>
                  <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">{entry.description}</p>

                  {entry.topics.length > 0 ? (
                    <div className="card mt-6 p-5 sm:p-6">
                      <p className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
                        Topics covered · {entry.topics.length}
                      </p>
                      <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {entry.topics.map((topic, t) => (
                          <li key={topic} className="flex items-baseline gap-3 text-sm text-fg/90">
                            <span className="w-5 shrink-0 font-mono text-[11px] text-subtle">
                              {String(t + 1).padStart(2, "0")}
                            </span>
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </Reveal>
              </li>
            );
          })}
        </ol>
        </div>
      </div>
    </section>
  );
}
