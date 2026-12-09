"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

import type { ProjectImage } from "../types/project";

import { ScreenshotLightbox } from "./ScreenshotLightbox";

interface ProjectGalleryProps {
  images: readonly ProjectImage[];
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return null;
  }

  return (
    <section
      id="screenshots"
      aria-labelledby="screenshots-heading"
      className="scroll-mt-20 space-y-8 border-t border-border pt-10"
    >
      <header className="space-y-3">
        <span className="typography-label text-primary-light">APPLICATION PREVIEW</span>

        <h2 id="screenshots-heading" className="typography-section">
          Screenshots
        </h2>
      </header>

      <ul className="grid gap-6 sm:grid-cols-2">
        {images.map((image, index) => (
          <li key={image.src} className="min-w-0">
            <figure className="space-y-3">
              <button
                type="button"
                aria-label={`Enlarge screenshot: ${image.alt}`}
                onClick={() => setActiveIndex(index)}
                className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-150 hover:border-primary/50 motion-reduce:transition-none"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 580px, (min-width: 640px) 50vw, 100vw"
                  className="object-contain"
                />

                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-md border border-border bg-background/90 text-foreground transition-colors group-hover:text-primary-light motion-reduce:transition-none"
                >
                  <Maximize2 size={18} />
                </span>
              </button>

              {image.caption && (
                <figcaption className="typography-secondary">{image.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      {activeIndex !== null && (
        <ScreenshotLightbox
          images={images}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </section>
  );
}
