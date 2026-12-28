import type { ProjectGalleryGroup, ProjectImage } from "@/features/projects/types/project";

function validateImage(image: ProjectImage): string[] {
  const errors: string[] = [];

  if (!image.src.startsWith("/images/")) {
    errors.push(`Invalid image path: ${image.src}`);
  }

  if (!image.alt.trim()) {
    errors.push(`Missing image alt text: ${image.src}`);
  }

  if (
    !Number.isInteger(image.width) ||
    !Number.isInteger(image.height) ||
    image.width <= 0 ||
    image.height <= 0
  ) {
    errors.push(`Invalid image dimensions: ${image.src}`);
  }

  return errors;
}

export function validateGalleryGroups(groups: readonly ProjectGalleryGroup[]): string[] {
  const errors: string[] = [];
  const groupIds = new Set<string>();

  for (const group of groups) {
    const prefix = `[Gallery: ${group.id}]`;

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(group.id)) {
      errors.push(`${prefix} Invalid group ID.`);
    }

    if (groupIds.has(group.id)) {
      errors.push(`${prefix} Duplicate group ID.`);
    }

    groupIds.add(group.id);

    if (!group.title.trim()) {
      errors.push(`${prefix} Missing title.`);
    }

    if (group.images.length === 0) {
      errors.push(`${prefix} Gallery contains no images.`);
    }

    if (group.layout !== "portrait" && group.layout !== "landscape") {
      errors.push(`${prefix} Invalid gallery layout.`);
    }

    const imagePaths = new Set<string>();

    for (const image of group.images) {
      if (imagePaths.has(image.src)) {
        errors.push(`${prefix} Duplicate image: ${image.src}`);
      }

      imagePaths.add(image.src);

      errors.push(...validateImage(image).map((error) => `${prefix} ${error}`));
    }

    if (group.diagram) {
      errors.push(...validateImage(group.diagram).map((error) => `${prefix} ${error}`));
    }
  }

  return errors;
}
