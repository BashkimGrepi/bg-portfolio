export interface CarouselState {
  activeIndex: number;
  snapPoints: number[];
  canScrollLeft: boolean;
  canScrollRight: boolean;
}

export function getSnapPoints(container: HTMLElement): number[] {
  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);

  const containerBounds = container.getBoundingClientRect();

  const points = Array.from(container.children).map((child) => {
    const bounds = child.getBoundingClientRect();

    const offset = bounds.left - containerBounds.left + container.scrollLeft;

    return Math.min(Math.max(offset, 0), maxScroll);
  });

  return [...new Set([0, ...points, maxScroll])].sort((a, b) => a - b);
}

export function getActiveIndex(scrollLeft: number, snapPoints: readonly number[]): number {
  let activeIndex = 0;
  let minimumDistance = Infinity;

  snapPoints.forEach((point, index) => {
    const distance = Math.abs(scrollLeft - point);

    if (distance < minimumDistance) {
      minimumDistance = distance;
      activeIndex = index;
    }
  });

  return activeIndex;
}

export function getCarouselState(container: HTMLElement): CarouselState {
  const snapPoints = getSnapPoints(container);

  const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);

  return {
    activeIndex: getActiveIndex(container.scrollLeft, snapPoints),
    snapPoints,
    canScrollLeft: container.scrollLeft > 1,
    canScrollRight: container.scrollLeft < maxScroll - 1,
  };
}
