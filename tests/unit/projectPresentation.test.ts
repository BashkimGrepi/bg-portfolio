import { describe, expect, it } from "vitest";

import { getProjectHref, getProjectLabel } from "@/lib/content/projectPresentation";

import { getPublishedProjects } from "@/lib/content/projects";

describe("Project presentation", () => {
  it("generates correct project routes", () => {
    expect(getProjectHref({ slug: "yokoris" })).toBe("/projects/yokoris");
  });

  it("generates a valid label for every published project", () => {
    for (const project of getPublishedProjects()) {
      const label = getProjectLabel(project);

      expect(label.trim().length).toBeGreaterThan(0);
      expect(label).not.toContain("undefined");
    }
  });
});
