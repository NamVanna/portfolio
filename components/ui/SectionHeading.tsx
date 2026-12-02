import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { AnimatedText } from "./AnimatedText";

interface SectionHeadingProps {
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

/** Consistent section header. `id` is used for aria-labelledby on the section. */
export function SectionHeading({ id, index, eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      <p className="eyebrow flex items-center gap-3">
        <span className="text-subtle">{index}</span>
        <span aria-hidden className="h-px w-8 bg-accent/40" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 text-3xl font-semibold tracking-tight text-fg text-balance sm:text-4xl">
        {typeof title === "string" ? <AnimatedText text={title} delay={0.1} stagger={0.045} /> : title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted text-pretty sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
