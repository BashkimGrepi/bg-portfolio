"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { getCarouselState, type CarouselState } from "../utils/carousel";

const initialState: CarouselState = {
  activeIndex: 0,
  snapPoints: [],
  canScrollLeft: false,
  canScrollRight: false,
};

export function useCarousel(itemCount: number) {
  const carouselRef = useRef<HTMLUListElement>(null);

  const [state, setState] = useState<CarouselState>(initialState);

  useEffect(() => {
    const container = carouselRef.current;

    if (!container) {
      return;
    }

    function synchronize() {
      if (!container) {
        return;
      }

      setState(getCarouselState(container));
    }

    const resizeObserver = new ResizeObserver(synchronize);

    resizeObserver.observe(container);

    container.addEventListener("scroll", synchronize, {
      passive: true,
    });

    synchronize();

    return () => {
      resizeObserver.disconnect();

      container.removeEventListener("scroll", synchronize);
    };
  }, [itemCount]);

  const scrollToIndex = useCallback((index: number) => {
    const container = carouselRef.current;

    if (!container) {
      return;
    }

    const { snapPoints } = getCarouselState(container);
    const target = snapPoints[index];

    if (target === undefined) {
      return;
    }

    const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    container.scrollTo({
      left: target,
      behavior: shouldReduceMotion ? "instant" : "smooth",
    });
  }, []);

  function scrollPrevious() {
    scrollToIndex(state.activeIndex - 1);
  }

  function scrollNext() {
    scrollToIndex(state.activeIndex + 1);
  }

  return {
    carouselRef,
    ...state,
    scrollToIndex,
    scrollPrevious,
    scrollNext,
  };
}
