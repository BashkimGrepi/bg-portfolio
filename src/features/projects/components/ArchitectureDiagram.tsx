import Image from "next/image";

import type { ProjectImage } from "../types/project";

interface ArchitectureDiagramProps {
  diagram: ProjectImage;
}

export function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  return (
    <figure className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-border bg-surface p-4 md:p-6">
        <Image
          src={diagram.src}
          alt={diagram.alt}
          width={diagram.width}
          height={diagram.height}
          unoptimized
          className="mx-auto h-auto w-full min-w-[480px]"
        />
      </div>

      {diagram.caption && (
        <figcaption className="typography-secondary">{diagram.caption}</figcaption>
      )}
    </figure>
  );
}
