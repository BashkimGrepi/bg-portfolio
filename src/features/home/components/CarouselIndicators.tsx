"use client";

import { cn } from "@/app/lib/cn";

interface CarouselIndicatorsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function CarouselIndicators({ count, activeIndex, onSelect }: CarouselIndicatorsProps) {
  if (count <= 1) {
    return null;
  }

  return (
    <div role="group" aria-label="Carousel position" className="flex items-center">
      {Array.from({ length: count }, (_, index) => {
        const isActive = index === activeIndex;

        return (
          <button
            key={index}
            type="button"
            aria-label={`Go to carousel position ${index + 1}`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => onSelect(index)}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-md"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 rounded-full transition-all duration-250 motion-reduce:transition-none",
                isActive ? "w-7 bg-primary" : "w-2 bg-muted/40 hover:bg-muted",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
