"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Database,
  Monitor,
  Network,
  Server,
  Smartphone,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SkillCategory, SkillIcon, SkillLevel } from "@/data/skills";
import { cn } from "@/lib/utils";

const icons: Record<SkillIcon, LucideIcon> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  architecture: Network,
  messaging: Workflow,
  ai: BrainCircuit,
  devops: Wrench,
  mobile: Smartphone,
};

/** Visual marker for proficiency: filled, half, outlined. */
export function LevelDot({ level, className }: { level: SkillLevel; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-2 shrink-0 rounded-full",
        level === "practical" && "bg-accent shadow-[0_0_6px_rgb(var(--accent-rgb)/0.6)]",
        level === "familiar" && "bg-[linear-gradient(90deg,var(--color-accent)_50%,transparent_50%)] ring-1 ring-accent/70",
        level === "learning" && "ring-1 ring-subtle",
        className,
      )}
    />
  );
}

const levelText: Record<SkillLevel, string> = {
  practical: "practical experience",
  familiar: "familiar",
  learning: "currently learning",
};

export function SkillCard({ category, filter }: { category: SkillCategory; filter: SkillLevel | "all" }) {
  const Icon = icons[category.icon];

  return (
    <article className="card card-hover flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl border border-line bg-tint/[0.03] text-accent">
          <Icon className="size-5" aria-hidden />
        </span>
        <h3 className="text-base font-semibold tracking-tight text-fg">{category.title}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted">{category.summary}</p>

      <motion.ul
        className="mt-5 flex flex-wrap gap-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "0px 0px -40px 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } } }}
      >
        {category.skills.map((skill) => {
          const dimmed = filter !== "all" && filter !== skill.level;
          return (
            <motion.li
              key={skill.name}
              variants={{
                hidden: { opacity: 0, y: 8, scale: 0.92 },
                show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 420, damping: 26 } },
              }}
            >
              <span
                className={cn(
                  "chip transition-[opacity,border-color,color] duration-200 hover:border-accent/40 hover:text-fg",
                  dimmed ? "opacity-30" : "text-fg/90",
                )}
              >
                <LevelDot level={skill.level} />
                {skill.name}
                <span className="sr-only">({levelText[skill.level]})</span>
              </span>
            </motion.li>
          );
        })}
      </motion.ul>
    </article>
  );
}
