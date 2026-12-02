import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { FeatureList } from "@/components/ui/FeatureList";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { Reveal } from "@/components/ui/Reveal";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, url: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const implemented = project.features.filter((f) => f.status === "implemented");
  const planned = project.features.filter((f) => f.status === "planned");

  return (
    <article className="pb-10 pt-28 sm:pt-36">
      <div className="container-page">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All projects
        </Link>

        <header className="mt-8 max-w-3xl">
          <p className="eyebrow">
            Project {String(index + 1).padStart(2, "0")} · {project.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{project.summary}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <ProjectLinks project={project} />
          </div>
        </header>

        <Reveal className="mt-12">
          <div className="card mx-auto max-w-3xl p-3 sm:p-4">
            <ProjectVisual project={project} priority />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-12">
            <section aria-labelledby="overview">
              <h2 id="overview" className="text-xl font-semibold tracking-tight">
                Overview
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {project.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {project.architecture.length > 0 ? (
              <section aria-labelledby="architecture">
                <h2 id="architecture" className="text-xl font-semibold tracking-tight">
                  Architecture &amp; backend
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
                  {project.architecture.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6">
            {implemented.length > 0 ? (
              <div className="card p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">Key features</h2>
                <FeatureList features={implemented} className="mt-4" />
              </div>
            ) : null}
            {planned.length > 0 ? (
              <div className="card p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">Planned scope</h2>
                <FeatureList features={planned} className="mt-4" />
              </div>
            ) : null}
            {project.stack.length > 0 ? (
              <div className="card p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">Technology stack</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t} className="chip font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>

        {next && next.slug !== project.slug ? (
          <nav aria-label="Next project" className="mt-20 border-t border-line pt-10">
            <Link href={`/projects/${next.slug}`} className="group flex items-center justify-between gap-6">
              <span>
                <span className="block font-mono text-xs uppercase tracking-[0.08em] text-subtle">Next project</span>
                <span className="mt-2 block text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
                  {next.title}
                </span>
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-accent/50 group-hover:text-accent">
                <ArrowRight className="size-5" aria-hidden />
              </span>
            </Link>
          </nav>
        ) : null}
      </div>
    </article>
  );
}
