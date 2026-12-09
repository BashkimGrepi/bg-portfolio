import type { Transition } from "motion/react";

export const motionDuration = {
  fast: 0.15,
  normal: 0.25,
  slow: 0.4,
  entrance: 0.6,
} as const;

export const motionEase = {
  standard: [0.4, 0, 0.2, 1],
  enter: [0, 0, 0.2, 1],
  exit: [0.4, 0, 1, 1],
} as const;

export const motionDistance = {
  small: 8,
  medium: 16,
  large: 24,
} as const;

export const motionTransition = {
  default: {
    duration: motionDuration.normal,
    ease: motionEase.standard,
  },

  entrance: {
    duration: motionDuration.entrance,
    ease: motionEase.enter,
  },

  reveal: {
    duration: motionDuration.slow,
    ease: motionEase.enter,
  },

  reduced: {
    duration: 0,
  },
} satisfies Record<string, Transition>;

export const motionViewport = {
  amount: 0.15,
  once: false,
} as const;
