"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";

import { FeaturedProjectCard } from "./FeaturedProjectCard";
import { FeaturedProject } from "../types/featuredProjects";

interface FeaturedProjectsCarouselProps {
  projects: readonly FeaturedProject[];
}

interface CarouselState {
  canScrollLeft: boolean;
  canScrollRight: boolean;
  progress: number;
}

const INITIAL_STATE: CarouselState = {
  canScrollLeft: false,
  canScrollRight: false,
  progress: 0,
};

export function FeaturedProjectsCarousel({ projects }: FeaturedProjectsCarouselProps) {
  const carouselRef = useRef<HTMLUListElement>(null);

  const [carouselState, setCarouselState] = useState<CarouselState>(INITIAL_STATE);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    function updateCarouselState() {
      if (!carousel) return;

      const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);

      const scrollPosition = Math.max(0, Math.min(carousel.scrollLeft, maxScroll));

      setCarouselState({
        canScrollLeft: scrollPosition > 1,
        canScrollRight: scrollPosition < maxScroll - 1,
        progress: maxScroll > 0 ? (scrollPosition / maxScroll) * 100 : 100,
      });
    }

    const resizeObserver = new ResizeObserver(updateCarouselState);

    resizeObserver.observe(carousel);

    carousel.addEventListener("scroll", updateCarouselState, { passive: true });

    updateCarouselState();

    return () => {
      resizeObserver.disconnect();

      carousel.removeEventListener("scroll", updateCarouselState);
    };
  }, [projects.length]);

  function scrollCarousel(direction: "left" | "right") {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const firstItem = carousel.children.item(0);

    if (!(firstItem instanceof HTMLElement)) return;

    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;

    const scrollDistance = firstItem.getBoundingClientRect().width + gap;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    carousel.scrollBy({
      left: direction === "left" ? -scrollDistance : scrollDistance,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

  if (projects.length === 0) return null;

  return (
    <div role="region" aria-label="Featured projects carousel" className="min-w-0 space-y-6">
      <ul
        ref={carouselRef}
        tabIndex={0}
        aria-label="Featured projects"
        className="grid snap-x snap-mandatory auto-cols-[85%] grid-flow-col gap-5 overflow-x-auto pb-2 md:auto-cols-[calc((100%-1.5rem)/2)] md:gap-6 xl:auto-cols-[calc((100%-4rem)/3)] xl:gap-8"
      >
        {projects.map((project) => (
          <li key={project.slug} className="min-w-0 snap-start">
            <FeaturedProjectCard project={project} />
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-6">
        <div
          aria-hidden="true"
          className="h-1 w-full max-w-48 overflow-hidden rounded-full bg-surface-elevated"
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{
              width: `${carouselState.progress}%`,
            }}
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Previous project"
            disabled={!carouselState.canScrollLeft}
            onClick={() => scrollCarousel("left")}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </Button>

          <Button
            variant="secondary"
            size="icon"
            aria-label="Next project"
            disabled={!carouselState.canScrollRight}
            onClick={() => scrollCarousel("right")}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
