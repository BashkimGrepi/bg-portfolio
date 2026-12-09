"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { Button } from "@/components/ui/Button";

import type { ProjectImage } from "../types/project";

interface ScreenshotLightboxProps {
  images: readonly ProjectImage[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ScreenshotLightbox({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: ScreenshotLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const image = images[activeIndex];
  const hasPrevious = activeIndex > 0;
  const hasNext = activeIndex < images.length - 1;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!image) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Screenshot viewer"
      className="fixed inset-0 m-auto max-h-[95dvh] w-[95vw] max-w-7xl overflow-y-auto rounded-xl border border-border bg-surface p-0 text-foreground backdrop:bg-black/85"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" && hasPrevious) {
          event.preventDefault();
          onNavigate(activeIndex - 1);
        }

        if (event.key === "ArrowRight" && hasNext) {
          event.preventDefault();
          onNavigate(activeIndex + 1);
        }
      }}
    >
      <div className="space-y-4 p-4 md:p-6">
        <header className="flex items-center justify-between gap-4">
          <span aria-live="polite" className="font-mono text-sm text-muted">
            {activeIndex + 1} / {images.length}
          </span>

          <Button
            variant="secondary"
            size="icon"
            aria-label="Close screenshot viewer"
            onClick={onClose}
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </Button>
        </header>

        <div className="relative h-[55dvh] md:h-[65dvh]">
          <Image src={image.src} alt={image.alt} fill sizes="95vw" className="object-contain" />
        </div>

        <footer className="flex items-center justify-between gap-4">
          <Button
            variant="secondary"
            size="icon"
            disabled={!hasPrevious}
            aria-label="Previous screenshot"
            onClick={() => onNavigate(activeIndex - 1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </Button>

          <p aria-live="polite" className="text-center text-sm text-muted">
            {image.caption ?? image.alt}
          </p>

          <Button
            variant="secondary"
            size="icon"
            disabled={!hasNext}
            aria-label="Next screenshot"
            onClick={() => onNavigate(activeIndex + 1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </Button>
        </footer>
      </div>
    </dialog>
  );
}
