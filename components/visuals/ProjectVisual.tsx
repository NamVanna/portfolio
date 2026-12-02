import Image from "next/image";
import type { Project } from "@/data/projects";

/**
 * Shows the project screenshot when one is set, otherwise a stylized
 * illustration of the project's domain (not a real screenshot).
 */
export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface-2">
        <Image
          src={project.image}
          alt={project.imageAlt ?? `Screenshot of ${project.title}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Illustration for ${project.title} (screenshot coming soon)`}
      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-[radial-gradient(120%_80%_at_100%_0%,rgb(var(--accent-rgb)/0.08),transparent_60%),var(--color-surface-2)]"
    >
      <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-line px-3 py-2.5" aria-hidden>
        <span className="size-2 rounded-full bg-tint/10" />
        <span className="size-2 rounded-full bg-tint/10" />
        <span className="size-2 rounded-full bg-tint/10" />
        <span className="ml-3 h-2 w-28 rounded-full bg-tint/[0.06]" />
      </div>
      <div className="absolute inset-0 top-9 p-4 sm:p-5" aria-hidden>
        {project.visual === "diff" && <DiffArt />}
        {project.visual === "records" && <RecordsArt />}
        {project.visual === "chat" && <ChatArt />}
      </div>
    </div>
  );
}

function DiffArt() {
  const left = [
    { w: "70%", t: "" },
    { w: "55%", t: "del" },
    { w: "62%", t: "" },
    { w: "40%", t: "del" },
    { w: "75%", t: "" },
    { w: "50%", t: "" },
  ];
  const right = [
    { w: "70%", t: "" },
    { w: "64%", t: "add" },
    { w: "62%", t: "" },
    { w: "58%", t: "add" },
    { w: "48%", t: "add" },
    { w: "75%", t: "" },
  ];
  const Col = ({ rows }: { rows: typeof left }) => (
    <div className="space-y-2 rounded-lg border border-line bg-shade/20 p-3 font-mono text-[9px]">
      {rows.map((r, i) => (
        <div
          key={i}
          className={
            r.t === "add"
              ? "flex items-center gap-2 rounded bg-accent/10 px-1 py-0.5"
              : r.t === "del"
                ? "flex items-center gap-2 rounded bg-rose-400/10 px-1 py-0.5"
                : "flex items-center gap-2 px-1 py-0.5"
          }
        >
          <span className={r.t === "add" ? "text-accent" : r.t === "del" ? "text-danger" : "text-subtle"}>
            {r.t === "add" ? "+" : r.t === "del" ? "−" : i + 1}
          </span>
          <span
            className={
              "h-1.5 rounded-full " +
              (r.t === "add" ? "bg-accent/50" : r.t === "del" ? "bg-rose-300/40" : "bg-tint/10")
            }
            style={{ width: r.w }}
          />
        </div>
      ))}
    </div>
  );
  return (
    <div className="grid h-full grid-cols-2 content-center gap-3">
      <Col rows={left} />
      <Col rows={right} />
    </div>
  );
}

function RecordsArt() {
  const Entity = ({ name, rows }: { name: string; rows: number }) => (
    <div className="rounded-lg border border-line bg-shade/25">
      <p className="border-b border-line px-2.5 py-1.5 font-mono text-[9px] text-accent">{name}</p>
      <div className="space-y-1.5 p-2.5">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="size-1 rounded-full bg-tint/20" />
            <span className="h-1.5 rounded-full bg-tint/10" style={{ width: `${45 + ((i * 17) % 40)}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="relative grid h-full grid-cols-3 content-center gap-3">
      <Entity name="patients" rows={4} />
      <Entity name="appointments" rows={5} />
      <Entity name="doctors" rows={4} />
      <div className="pointer-events-none absolute inset-x-[30%] top-1/2 h-px bg-gradient-to-r from-accent/0 via-accent/40 to-accent/0" />
    </div>
  );
}

function ChatArt() {
  return (
    <div className="flex h-full flex-col justify-center gap-2.5">
      <div className="ml-auto w-3/5 rounded-2xl rounded-br-md bg-accent/15 p-2.5">
        <div className="h-1.5 w-4/5 rounded-full bg-accent/50" />
        <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-accent/40" />
      </div>
      <div className="w-3/4 rounded-2xl rounded-bl-md border border-line bg-shade/25 p-2.5">
        <div className="h-1.5 w-11/12 rounded-full bg-tint/15" />
        <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-tint/10" />
        <div className="mt-1.5 h-1.5 w-2/3 rounded-full bg-tint/10" />
      </div>
      <div className="flex w-16 items-center gap-1 rounded-full border border-line bg-shade/25 px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 rounded-full bg-accent/70 animate-[float-y_1.2s_ease-in-out_infinite]"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
      <div className="mt-1 flex items-center gap-2 rounded-xl border border-line bg-shade/30 px-3 py-2">
        <span className="h-1.5 flex-1 rounded-full bg-tint/[0.07]" />
        <span className="grid size-5 place-items-center rounded-md bg-accent/80" />
      </div>
    </div>
  );
}
