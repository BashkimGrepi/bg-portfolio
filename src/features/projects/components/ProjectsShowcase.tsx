import type { Project } from "../types/project";
import { ProjectShowcaseCard } from "./ProjectShowcaseCard";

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
        <div key={project.slug} className="border-t border-border pt-12 md:pt-16 lg:pt-24">
          <ProjectShowcaseCard project={project} index={index} />
        </div>
      ))}
    </section>
  );
}
