"use client";

import { useState } from "react";
import { skillCategories, skillLevels, type SkillLevel } from "@/data/skills";
import { LevelDot, SkillCard } from "@/components/ui/SkillCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type Filter = SkillLevel | "all";

export function Skills() {
  const [filter, setFilter] = useState<Filter>("all");
  const levels = Object.keys(skillLevels) as SkillLevel[];

  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow="Technical skills"
          title="A toolkit built around the backend — and everything it connects to."
          description="An honest view of where I am: what I've used hands-on, what I'm familiar with, and what I'm learning now."
        />

        <Reveal className="mt-10">
          <div role="group" aria-label="Highlight skills by proficiency" className="flex flex-wrap gap-2">
            <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>
              All skills
            </FilterButton>
            {levels.map((level) => (
              <FilterButton
                key={level}
                active={filter === level}
                onClick={() => setFilter(filter === level ? "all" : level)}
              >
                <LevelDot level={level} />
                {skillLevels[level].label}
                <span className="hidden text-subtle sm:inline">· {skillLevels[level].description}</span>
              </FilterButton>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 3) * 0.05} className={i === 0 ? "lg:col-span-2" : undefined}>
              <SkillCard category={category} filter={filter} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-colors",
        active
          ? "border-accent/50 bg-accent/10 text-fg"
          : "border-line text-muted hover:border-line-strong hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}
