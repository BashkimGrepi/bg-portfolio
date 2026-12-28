import Image from "next/image";
import { Expand } from "lucide-react";

import type { ProjectImage } from "@/features/projects/types/project";

interface GalleryDiagramProps {
  diagram: ProjectImage;
  onSelect: (image: ProjectImage) => void;
}

export function GalleryDiagram({ diagram, onSelect }: GalleryDiagramProps) {
  return (
    <figure className="space-y-4">
      <div className="rounded-xl border border-border bg-surface p-4 md:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h4 className="typography-label text-primary-light">Technical Workflow</h4>

          <button
            type="button"
            onClick={() => onSelect(diagram)}
            aria-label="Enlarge technical workflow"
            className="rounded-md border border-border p-3 transition-colors hover:border-primary"
          >
            <Expand size={18} />
          </button>
        </div>

        <Image
          src={diagram.src}
          alt={diagram.alt}
          width={diagram.width}
          height={diagram.height}
          unoptimized
          className="mx-auto block h-auto w-full max-w-xl object-contain"
        />
      </div>

      {diagram.caption && (
        <figcaption className="text-center typography-secondary">{diagram.caption}</figcaption>
      )}
    </figure>
  );
}
