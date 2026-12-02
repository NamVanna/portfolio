import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { GitHubIcon } from "./BrandIcons";

/** GitHub + live demo links — rendered only when URLs are configured. */
export function ProjectLinks({ project }: { project: Project }) {
  const linkClass =
    "inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg";

  return (
    <>
      {project.repoUrl ? (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <GitHubIcon className="size-4" />
          Source<span className="sr-only"> code for {project.title} on GitHub (opens in a new tab)</span>
        </a>
      ) : null}
      {project.demoUrl ? (
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Live Demo<span className="sr-only"> of {project.title} (opens in a new tab)</span>
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      ) : null}
    </>
  );
}
