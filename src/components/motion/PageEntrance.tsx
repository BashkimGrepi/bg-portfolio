"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";

import { cn } from "@/app/lib/cn";
import { motionTransition } from "@/lib/motion/config";
import { fadeUpVariants } from "@/lib/motion/variants";

interface PageEntranceProps {
  children: ReactNode;
  className?: string;
}

export function PageEntrance({ children, className }: PageEntranceProps) {
  const controls = useAnimationControls();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    controls.stop();

    if (shouldReduceMotion !== false) {
      controls.set("visible");
      return;
    }

    controls.set("hidden");

    void controls.start("visible", motionTransition.entrance);

    return () => controls.stop();
  }, [controls, shouldReduceMotion]);

  return (
    <motion.div
      initial={false}
      animate={controls}
      variants={fadeUpVariants}
      className={cn("flex min-w-0 flex-1 flex-col", className)}
    >
      {children}
    </motion.div>
  );
}
