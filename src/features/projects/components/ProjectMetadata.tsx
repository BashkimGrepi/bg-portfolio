import { TechnologyTag } from "@/components/ui/TechnologyTag";

import { projectCategoryLabels, projectTypeLabels } from "../data/projectLabels";

import type { Project } from "../types/project";

interface ProjectMetadataProps {
  project: Project;
}

export function ProjectMetadata({ project }: ProjectMetadataProps) {
  const metadata = [
    {
      label: "Role",
      value: project.role,
    },
    {
      label: "Category",
      value: projectCategoryLabels[project.category],
    },
    {
      label: "Project type",
      value: projectTypeLabels[project.type],
    },
  ];

  return (
    <section
      aria-label="Project information"
      className="rounded-xl border border-border bg-surface p-6 md:p-8"
    >
      <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {metadata.map(({ label, value }) => (
          <div key={label} className="space-y-2">
            <dt className="typography-label text-muted">{label}</dt>

            <dd className="font-medium text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 space-y-3 border-t border-border pt-6">
        <h2 className="typography-label text-muted">Technology stack</h2>

        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li key={technology}>
              <TechnologyTag name={technology} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
