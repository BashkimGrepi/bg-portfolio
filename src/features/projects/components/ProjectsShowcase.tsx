import type { Project } from "../types/project";
import { ProjectShowcaseCard } from "./ProjectShowcaseCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";


interface ProjectShowcaseProps {
  projects: readonly Project[];
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8">
        <p className="text-muted">No projects have been published yet.</p>
      </div>
    );
  }

  return (
    <section aria-label="Published projects" className="space-y-12 md:space-y-16 lg:space-y-24">
      {projects.map((project, index) => (
        <ScrollReveal key={project.slug}>
          <div className="border-t border-border pt-10 md:pt-12 lg:pt-16">
            <ProjectShowcaseCard project={project} index={index} />
          </div>
        </ScrollReveal>
      ))}
    </section>
  );
}
