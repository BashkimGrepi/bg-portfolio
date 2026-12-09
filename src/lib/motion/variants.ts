import type { Variants } from "motion/react";

import { motionDistance, motionDuration, motionEase } from "./config";

export const fadeInVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
  },
} satisfies Variants;

export const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: motionDistance.medium,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
} satisfies Variants;

export const fadeDownVariants = {
  hidden: {
    opacity: 0,
    y: -motionDistance.medium,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
} satisfies Variants;

export const staggerContainerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
} satisfies Variants;

export const staggerItemVariants = {
  hidden: {
    opacity: 0,
    y: motionDistance.small,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: motionDuration.slow,
      ease: motionEase.enter,
    },
  },
} satisfies Variants;
