"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import { motionTransition } from "@/lib/motion/config";
import { fadeInVariants } from "@/lib/motion/variants";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion === false ? "hidden" : false}
      animate="visible"
      variants={fadeInVariants}
      transition={
        shouldReduceMotion === false
          ? {
              ...motionTransition.entrance,
              delay,
            }
          : motionTransition.reduced
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
