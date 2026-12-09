"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

import { motionTransition } from "@/lib/motion/config";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user" transition={motionTransition.default}>
      {children}
    </MotionConfig>
  );
}
