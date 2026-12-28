"use client";

import { useState } from "react";

import { ProjectGalleryGroup } from "./ProjectGalleryGroup";

import type {
  ProjectGalleryGroup as GalleryGroup,
  ProjectImage,
} from "@/features/projects/types/project";
import { GalleryLightbox } from "./GalleryLightBox";

interface ProjectGalleryGroupsProps {
  groups: readonly GalleryGroup[];
}

export function ProjectGalleryGroups({ groups }: ProjectGalleryGroupsProps) {
  const [selectedImage, setSelectedImage] = useState<ProjectImage | null>(null);

  const visibleGroups = groups.filter((group) => group.images.length > 0);

  if (visibleGroups.length === 0) return null;

  return (
    <section
      id="screenshots"
      aria-labelledby="screenshots-heading"
      className="scroll-mt-32 space-y-12 border-t border-border pt-10 md:space-y-16 md:pt-12"
    >
      <div className="space-y-3">
        <h2 id="screenshots-heading" className="typography-section">
          Application Gallery
        </h2>

        <p className="typography-secondary">
          A closer look at the application and its core functionality.
        </p>
      </div>

      {visibleGroups.map((group) => (
        <ProjectGalleryGroup key={group.id} group={group} onSelect={setSelectedImage} />
      ))}

      <GalleryLightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </section>
  );
}
