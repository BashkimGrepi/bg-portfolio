"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { ProjectImage } from "@/features/projects/types/project";

interface GalleryLightboxProps {
  image: ProjectImage | null;
  onClose: () => void;
}

export function GalleryLightbox({ image, onClose }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (image && !dialog.open) {
      dialog.showModal();
    }

    if (!image && dialog.open) {
      dialog.close();
    }
  }, [image]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Project screenshot preview"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-7xl overflow-y-auto rounded-xl border border-border bg-surface p-4 text-foreground backdrop:bg-black/85 backdrop:backdrop-blur-sm md:p-6"
    >
      {image && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <p className="typography-secondary">{image.alt}</p>

            <Button
              variant="secondary"
              size="icon"
              onClick={onClose}
              aria-label="Close image preview"
            >
              <X size={20} />
            </Button>
          </div>

          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="95vw"
            className="mx-auto block h-auto max-h-[75dvh] w-auto max-w-full rounded-lg object-contain"
          />

          {image.caption && <p className="text-center typography-secondary">{image.caption}</p>}
        </div>
      )}
    </dialog>
  );
}
