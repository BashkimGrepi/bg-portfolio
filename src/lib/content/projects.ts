import { projects } from "@/content/projects";
import type { Project } from "@/features/projects/types/project";

export function getPublishedProjects(): Project[] {
  return projects
    .filter((project) => project.published)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.published && project.slug === slug);
}

export function getPublishedProjectSlugs(): string[] {
  return getPublishedProjects().map((project) => project.slug);
}

interface AdjacentProjects {
  previous: Project | null;
  next: Project | null;
}

export function getAdjacentProjects(slug: string): AdjacentProjects {
  const publishedProjects = getPublishedProjects();

  const currentIndex = publishedProjects.findIndex((project) => project.slug === slug);

  if (currentIndex === -1) {
    return {
      previous: null,
      next: null,
    };
  }

  return {
    previous: publishedProjects[currentIndex - 1] ?? null,
    next: publishedProjects[currentIndex + 1] ?? null,
  };
}
