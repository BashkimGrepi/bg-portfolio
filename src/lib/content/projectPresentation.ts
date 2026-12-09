import { projectCategoryLabels, projectTypeLabels } from "@/features/projects/data/projectLabels";

import type { Project } from "@/features/projects/types/project";

export function getProjectLabel(project: Pick<Project, "category" | "type">): string {
  const category = projectCategoryLabels[project.category];
  const type = projectTypeLabels[project.type];

  return `${category} · ${type}`;
}

export function getProjectHref(project: Pick<Project, "slug">): string {
  return `/projects/${project.slug}`;
}
