import { describe, expect, it } from "vitest";

import {
  getPublishedProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getPublishedProjectSlugs,
} from "@/lib/content/projects";

describe("Project content", () => {
  it("contains published projects", () => {
    expect(getPublishedProjects().length).toBeGreaterThan(0);
  });

  it("returns only published projects", () => {
    expect(getPublishedProjects().every((project) => project.published)).toBe(true);
  });

  it("returns featured and published projects only", () => {
    expect(getFeaturedProjects().every((project) => project.featured && project.published)).toBe(
      true,
    );
  });

  it("returns projects in display order", () => {
    const orders = getPublishedProjects().map((project) => project.displayOrder);

    expect(orders).toEqual([...orders].sort((a, b) => a - b));
  });

  it("contains unique project slugs", () => {
    const slugs = getPublishedProjectSlugs();

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("finds every published project by slug", () => {
    for (const project of getPublishedProjects()) {
      expect(getProjectBySlug(project.slug)).toEqual(project);
    }
  });

  it("returns undefined for an unknown project", () => {
    expect(getProjectBySlug("non-existent-project")).toBeUndefined();
  });
});
