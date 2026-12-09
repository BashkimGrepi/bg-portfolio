"use client";

import type { KeyboardEvent } from "react";

import type { Project } from "@/features/projects/types/project";

import { useCarousel } from "../hooks/useCarousel";

import { FeaturedProjectCard } from "./FeaturedProjectCard";
import { CarouselIndicators } from "./CarouselIndicators";
import { CarouselControls } from "./CarouselControls";

interface FeaturedProjectsCarouselProps {
  projects: readonly Project[];
}

export function FeaturedProjectsCarousel({ projects }: FeaturedProjectsCarouselProps) {
  const {
    carouselRef,
    activeIndex,
    snapPoints,
    canScrollLeft,
    canScrollRight,
    scrollToIndex,
    scrollPrevious,
    scrollNext,
  } = useCarousel(projects.length);

  const hasMultiplePositions = snapPoints.length > 1;

  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.target !== event.currentTarget) {
      return;
    }

    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        scrollPrevious();
        break;

      case "ArrowRight":
        event.preventDefault();
        scrollNext();
        break;

      case "Home":
        event.preventDefault();
        scrollToIndex(0);
        break;

      case "End":
        event.preventDefault();
        scrollToIndex(snapPoints.length - 1);
        break;
    }
  }

  if (projects.length === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      className="space-y-4"
    >
      <ul
        ref={carouselRef}
        tabIndex={0}
        aria-label="Featured project cards"
        onKeyDown={handleKeyDown}
        className="project-carousel grid snap-x snap-mandatory auto-cols-[85%] grid-flow-col gap-5 overflow-x-auto pt-2 pb-8 md:auto-cols-[calc((100%-1.5rem)/2)] md:gap-6 xl:auto-cols-[calc((100%-4rem)/3)] xl:gap-8"
      >
        {projects.map((project) => (
          <li key={project.slug} className="min-w-0 snap-start">
            <FeaturedProjectCard project={project} />
          </li>
        ))}
      </ul>

      {hasMultiplePositions && (
        <div className="flex items-center justify-between gap-4">
          <CarouselIndicators
            count={snapPoints.length}
            activeIndex={activeIndex}
            onSelect={scrollToIndex}
          />

          <CarouselControls
            canScrollLeft={canScrollLeft}
            canScrollRight={canScrollRight}
            onPrevious={scrollPrevious}
            onNext={scrollNext}
          />
        </div>
      )}
    </div>
  );
}
