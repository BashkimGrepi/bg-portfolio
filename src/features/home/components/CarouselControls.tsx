"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/Button";

interface CarouselControlsProps {
  canScrollLeft: boolean;
  canScrollRight: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function CarouselControls({
  canScrollLeft,
  canScrollRight,
  onPrevious,
  onNext,
}: CarouselControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="secondary"
        size="icon"
        aria-label="Previous projects"
        disabled={!canScrollLeft}
        onClick={onPrevious}
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </Button>

      <Button
        variant="secondary"
        size="icon"
        aria-label="Next projects"
        disabled={!canScrollRight}
        onClick={onNext}
      >
        <ChevronRight size={20} aria-hidden="true" />
      </Button>
    </div>
  );
}
