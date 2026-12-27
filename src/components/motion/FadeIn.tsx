"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";

import { motionTransition } from "@/lib/motion/config";
import { fadeInVariants } from "@/lib/motion/variants";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  const controls = useAnimationControls();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    controls.stop();

    if (shouldReduceMotion !== false) {
      controls.set("visible");
      return;
    }

    controls.set("hidden");

    void controls.start("visible", {
      ...motionTransition.entrance,
      delay,
    });

    return () => controls.stop();
  }, [controls, shouldReduceMotion, delay]);

  return (
    <motion.div initial={false} animate={controls} variants={fadeInVariants} className={className}>
      {children}
    </motion.div>
  );
}
