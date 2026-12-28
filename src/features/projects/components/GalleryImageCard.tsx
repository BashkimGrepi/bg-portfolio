import Image from "next/image";
import { Expand } from "lucide-react";

import { cn } from "@/app/lib/cn";

import type { GalleryLayout, ProjectImage } from "@/features/projects/types/project";

interface GalleryImageCardProps {
  image: ProjectImage;
  layout: GalleryLayout;
  onSelect: (image: ProjectImage) => void;
}

export function GalleryImageCard({ image, layout, onSelect }: GalleryImageCardProps) {
  const isPortrait = layout === "portrait";

  return (
    <figure className="min-w-0 space-y-4">
      <button
        type="button"
        onClick={() => onSelect(image)}
        aria-label={`Enlarge ${image.alt}`}
        className={cn(
          "group relative block w-full cursor-zoom-in",
          "overflow-hidden border border-border bg-surface",
          "transition-colors duration-150",
          "hover:border-primary/50",
          isPortrait ? "rounded-2xl p-1.5" : "aspect-video rounded-xl",
        )}
      >
        {isPortrait ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 768px) 240px, 45vw"
            className="block h-auto w-full rounded-xl object-contain"
          />
        ) : (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        )}

        <span
          aria-hidden="true"
          className={cn(
            "absolute right-3 bottom-3 rounded-md",
            "border border-border bg-background/80 p-2",
            "opacity-100 transition-opacity",
            "md:opacity-0 md:group-hover:opacity-100",
            "group-focus-visible:opacity-100",
          )}
        >
          <Expand size={16} />
        </span>
      </button>

      <figcaption className={cn("space-y-2", isPortrait && "text-center")}>
        <p className="text-sm font-medium text-foreground">{image.alt}</p>

        {image.caption && <p className="typography-secondary">{image.caption}</p>}
      </figcaption>
    </figure>
  );
}
