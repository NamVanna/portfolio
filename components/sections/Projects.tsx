import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="projects-title"
          index="03"
          eyebrow="Featured projects"
          title="Things I've been building."
          description="Each project is a way to learn something deeper — APIs, data modelling, system design and AI integration. Planned features are labelled as planned."
        />

        <div className="mt-12 space-y-6 sm:space-y-8">
          {projects.map((project, i) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
