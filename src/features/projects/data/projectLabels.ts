import type { ProjectCategory, ProjectType } from "../types/project";

export const projectCategoryLabels: Record<ProjectCategory, string> = {
  "full-stack": "Full-Stack",
  backend: "Backend",
  "ai-engineering": "AI Engineering",
  "ai-optimization": "AI & Optimization",
};

export const projectTypeLabels: Record<ProjectType, string> = {
  production: "Production",
  "technical-demo": "Technical Demo",
  "group-project": "Group Project",
  "personal-project": "Personal Project",
  "learning-project": "Learning Project",
};
