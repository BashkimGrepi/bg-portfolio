import { cn } from "@/app/lib/cn";
import { GalleryDiagram } from "./GalleryDiagram";
import { GalleryImageCard } from "./GalleryImageCard";

import type {
  ProjectGalleryGroup as GalleryGroup,
  ProjectImage,
} from "@/features/projects/types/project";

interface ProjectGalleryGroupProps {
  group: GalleryGroup;
  onSelect: (image: ProjectImage) => void;
}

export function ProjectGalleryGroup({ group, onSelect }: ProjectGalleryGroupProps) {
  if (group.images.length === 0) return null;

  const isPortrait = group.layout === "portrait";

  return (
    <section
      id={group.id}
      aria-labelledby={`${group.id}-heading`}
      className="scroll-mt-32 space-y-8"
    >
      <div className="max-w-3xl space-y-3">
        <h3 id={`${group.id}-heading`} className="typography-card">
          {group.title}
        </h3>

        {group.description && <p className="typography-secondary">{group.description}</p>}
      </div>

      <div
        className={cn(
          isPortrait
            ? "flex flex-wrap justify-center gap-4 md:gap-6"
            : "grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6",
        )}
      >
        {group.images.map((image) => (
          <div
            key={image.src}
            className={cn(
              "min-w-0",
              isPortrait &&
                "w-[calc((100%-1rem)/2)] max-w-[240px] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]",
            )}
          >
            <GalleryImageCard image={image} layout={group.layout} onSelect={onSelect} />
          </div>
        ))}
      </div>
      {group.diagram && <GalleryDiagram diagram={group.diagram} onSelect={onSelect} />}
    </section>
  );
}
