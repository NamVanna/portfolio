import { skillCategories } from "@/data/skills";

/** Highlights pulled from skills data (practical + familiar), shown in an endless scroller. */
const HIGHLIGHTS = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "Java",
  "Spring Boot",
  "Spring Security",
  "Spring AI",
  "REST API",
  "MySQL",
  "Redis",
  "Spring Cloud",
  "RabbitMQ",
  "Docker",
  "Git",
];

const known = new Set(skillCategories.flatMap((c) => c.skills.map((s) => s.name)));
const items = HIGHLIGHTS.filter((name) => known.has(name));

export function TechMarquee() {
  return (
    <section aria-label="Technologies I work with" className="border-y border-line bg-tint/[0.01] py-5">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="marquee overflow-hidden" aria-hidden>
        <ul className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...items, ...items].map((name, i) => (
            <li key={`${name}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-mono text-sm text-muted transition-colors hover:text-fg">{name}</span>
              <span className="size-1 rounded-full bg-accent/60" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
