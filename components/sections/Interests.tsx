import { interests, type InterestArt } from "@/data/interests";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Interests() {
  return (
    <section id="interests" aria-labelledby="interests-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="interests-title"
          index="06"
          eyebrow="Personal interests"
          title="Beyond the Code"
          description="The things I enjoy away from the keyboard — most of them are about patterns, strategy and learning."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((interest, i) => (
            <li key={interest.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="card card-hover group flex h-full flex-col p-5 sm:p-6">
                  <div className="grid h-28 place-items-center rounded-xl border border-line bg-shade/20">
                    <Art kind={interest.art} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-fg">{interest.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{interest.description}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Art({ kind }: { kind: InterestArt }) {
  switch (kind) {
    case "chess":
      return <ChessArt />;
    case "cube":
      return <CubeArt />;
    case "reading":
      return <ReadingArt />;
    case "research":
      return <ResearchArt />;
  }
}

/** 5×5 board with a knight's L-shaped move highlighted. */
function ChessArt() {
  const path = new Set(["1-1", "2-1", "3-1", "3-2"]);
  return (
    <div aria-hidden className="grid grid-cols-5 gap-0.5 rounded-md p-1">
      {Array.from({ length: 25 }, (_, i) => {
        const r = Math.floor(i / 5);
        const c = i % 5;
        const key = `${r}-${c}`;
        const dark = (r + c) % 2 === 1;
        const start = key === "1-1";
        const end = key === "3-2";
        return (
          <span
            key={key}
            className={[
              "relative size-4 rounded-[3px] transition-colors duration-500",
              dark ? "bg-tint/[0.09]" : "bg-tint/[0.03]",
              path.has(key) ? "group-hover:bg-accent/25" : "",
            ].join(" ")}
          >
            {start || end ? (
              <span
                className={`absolute inset-1 rounded-full ${end ? "bg-accent shadow-[0_0_8px_rgb(var(--accent-rgb))]" : "border border-accent/70"}`}
              />
            ) : null}
          </span>
        );
      })}
    </div>
  );
}

/** 3×3 cube face with cells cycling through a pattern. */
function CubeArt() {
  const order = [0, 1, 2, 5, 8, 7, 6, 3, 4];
  return (
    <div aria-hidden className="grid grid-cols-3 gap-1 rounded-lg border border-line-strong p-1.5 [transform:rotate(-8deg)]">
      {Array.from({ length: 9 }, (_, i) => (
        <span
          key={i}
          className="size-5 rounded-[4px] bg-tint/[0.06] animate-[cube-cycle_3.6s_ease-in-out_infinite]"
          style={{ animationDelay: `${order.indexOf(i) * 0.4}s` }}
        />
      ))}
    </div>
  );
}

/** Open book with lines being highlighted. */
function ReadingArt() {
  const Page = ({ side }: { side: "l" | "r" }) => (
    <div
      className={`flex h-16 w-14 flex-col justify-center gap-1.5 border border-line-strong bg-tint/[0.03] px-2 ${side === "l" ? "rounded-l-md" : "rounded-r-md"}`}
    >
      {[90, 75, 85, 60].map((w, i) => (
        <span key={i} className="relative h-1 overflow-hidden rounded-full bg-tint/10" style={{ width: `${w}%` }}>
          {side === "r" && i === 1 ? (
            <span className="absolute inset-0 origin-left rounded-full bg-accent/70 animate-[scan_3s_ease-in-out_infinite]" />
          ) : null}
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="flex">
      <Page side="l" />
      <Page side="r" />
    </div>
  );
}

/** Orbiting nodes around a core — exploring ideas. */
function ResearchArt() {
  return (
    <div aria-hidden className="relative size-20">
      <span className="absolute inset-0 rounded-full border border-dashed border-line-strong" />
      <span className="absolute inset-4 rounded-full border border-line" />
      <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent-rgb))]" />
      <span className="absolute inset-0 animate-[orbit_8s_linear_infinite]">
        <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-accent/80" />
      </span>
      <span className="absolute inset-4 animate-[orbit_5s_linear_infinite_reverse]">
        <span className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-tint/60" />
      </span>
    </div>
  );
}
