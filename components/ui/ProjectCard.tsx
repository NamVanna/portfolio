import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { FeatureList } from "./FeatureList";
import { ProjectLinks } from "./ProjectLinks";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="card card-hover grid gap-8 p-4 sm:p-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:p-8"
    >
      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden
        className={cn("group block", reversed && "lg:order-2")}
      >
        <div className="transition-transform duration-500 group-hover:scale-[1.015]">
          <ProjectVisual project={project} />
        </div>
      </Link>

      <div className="px-1 sm:px-0">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.08em]">
          <span className="text-accent">Project {number}</span>
          <span aria-hidden className="h-px w-6 bg-line-strong" />
          <span className="text-subtle">{project.category}</span>
        </p>
        <h3 id={`project-${project.slug}`} className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-[1.75rem]">
          {project.title}
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted text-pretty">{project.summary}</p>

        <FeatureList features={project.features.slice(0, 4)} className="mt-6" />

        {project.stack.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.stack.map((tech) => (
              <li key={tech} className="chip font-mono text-xs">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-7 flex flex-wrap items-center gap-2">
          <Link
            href={`/projects/${project.slug}`}
            className="group inline-flex h-10 items-center gap-2 rounded-full bg-tint/[0.06] px-4 text-sm font-medium text-fg transition-colors hover:bg-tint/[0.1]"
          >
            View Project
            <span className="sr-only">: {project.title}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
