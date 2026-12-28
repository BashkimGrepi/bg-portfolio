import type { Project, ProjectImage, ProjectLink } from "@/features/projects/types/project";
import { validateGalleryGroups } from "./validateGalleryGroups";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validateRequiredText(value: string, field: string, errors: string[]): void {
  if (!value.trim()) {
    errors.push(`${field} must not be empty.`);
  }
}

function validateImage(image: ProjectImage, field: string, errors: string[]): void {
  if (!image.src.startsWith("/images/")) {
    errors.push(`${field}.src must be a local image path.`);
  }

  validateRequiredText(image.alt, `${field}.alt`, errors);

  if (!Number.isInteger(image.width) || image.width <= 0) {
    errors.push(`${field}.width must be a positive integer.`);
  }

  if (!Number.isInteger(image.height) || image.height <= 0) {
    errors.push(`${field}.height must be a positive integer.`);
  }
}

function validateLink(link: ProjectLink, field: string, errors: string[]): void {
  validateRequiredText(link.label, `${field}.label`, errors);

  try {
    const url = new URL(link.url);

    if (url.protocol !== "https:") {
      errors.push(`${field}.url must use HTTPS.`);
    }
  } catch {
    errors.push(`${field}.url must be a valid URL.`);
  }
}

function validateTextList(values: readonly string[], field: string, errors: string[]): void {
  if (values.length === 0) {
    errors.push(`${field} must contain at least one item.`);
  }

  values.forEach((value, index) => {
    validateRequiredText(value, `${field}[${index}]`, errors);
  });
}

function validateProject(project: Project): string[] {
  const errors: string[] = [];

  if (!SLUG_PATTERN.test(project.slug)) {
    errors.push("slug must use lowercase kebab-case.");
  }

  validateRequiredText(project.title, "title", errors);
  validateRequiredText(project.summary, "summary", errors);
  validateRequiredText(project.role, "role", errors);

  if (!Number.isInteger(project.displayOrder) || project.displayOrder < 1) {
    errors.push("displayOrder must be a positive integer.");
  }

  if (project.featured && !project.published) {
    errors.push("A featured project must be published.");
  }

  validateTextList(project.technologies, "technologies", errors);

  const normalizedTechnologies = project.technologies.map((technology) =>
    technology.trim().toLowerCase(),
  );

  if (new Set(normalizedTechnologies).size !== normalizedTechnologies.length) {
    errors.push("technologies must not contain duplicates.");
  }

  validateImage(project.coverImage, "coverImage", errors);

  project.screenshots.forEach((image, index) => {
    validateImage(image, `screenshots[${index}]`, errors);
  });

  if (project.repository) {
    validateLink(project.repository, "repository", errors);
  }

  if (project.demo) {
    validateLink(project.demo, "demo", errors);
  }

  if (project.published) {
    validateCaseStudy(project, errors);
  }

  return errors;
}

function validateCaseStudy(project: Project, errors: string[]): void {
  const { caseStudy } = project;

  validateRequiredText(caseStudy.problem, "caseStudy.problem", errors);

  validateRequiredText(caseStudy.solution, "caseStudy.solution", errors);

  validateTextList(caseStudy.contributions, "caseStudy.contributions", errors);

  validateRequiredText(
    caseStudy.architecture.description,
    "caseStudy.architecture.description",
    errors,
  );

  validateTextList(caseStudy.architecture.components, "caseStudy.architecture.components", errors);

  if (caseStudy.architecture.diagram) {
    validateImage(caseStudy.architecture.diagram, "caseStudy.architecture.diagram", errors);
  }

  if (caseStudy.technicalDecisions.length === 0) {
    errors.push("caseStudy.technicalDecisions must contain at least one decision.");
  }

  caseStudy.technicalDecisions.forEach((decision, index) => {
    const field = `caseStudy.technicalDecisions[${index}]`;

    validateRequiredText(decision.title, `${field}.title`, errors);

    validateRequiredText(decision.description, `${field}.description`, errors);
  });

  validateTextList(caseStudy.results, "caseStudy.results", errors);
}

export function validateProjects(projects: readonly Project[]): void {
  const errors: string[] = [];

  const slugs = new Set<string>();
  const displayOrders = new Set<number>();

  for (const project of projects) {
    const identifier = project.slug || project.title || "unknown";

    if (slugs.has(project.slug)) {
      errors.push(`[${identifier}] Duplicate project slug.`);
    }

    slugs.add(project.slug);

    if (displayOrders.has(project.displayOrder)) {
      errors.push(`[${identifier}] Duplicate displayOrder: ${project.displayOrder}.`);
    }

    displayOrders.add(project.displayOrder);

    const projectErrors = validateProject(project);

    errors.push(...projectErrors.map((error) => `[${identifier}] ${error}`));

    if (project.galleryGroups) {
      errors.push(
        ...validateGalleryGroups(project.galleryGroups).map(
          (error) => `[${project.slug}] ${error}`,
        ),
      );
    }
  }

  if (errors.length > 0) {
    throw new Error(`Project content validation failed:\n${errors.join("\n")}`);
  }
}
