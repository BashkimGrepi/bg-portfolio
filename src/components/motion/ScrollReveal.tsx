"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { motion, useAnimationControls, useInView, useReducedMotion } from "motion/react";

import { motionDistance, motionTransition } from "@/lib/motion/config";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollReveal({ children, className, delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  const controls = useAnimationControls();
  const shouldReduceMotion = useReducedMotion();

  const isInView = useInView(ref, {
    amount: "some",
    once: false,
  });

  function showImmediately() {
    controls.stop();

    controls.set({
      opacity: 1,
      y: 0,
    });
  }

  useEffect(() => {
    const element = ref.current;

    controls.stop();

    if (shouldReduceMotion !== false || !isInView || element?.contains(document.activeElement)) {
      controls.set({
        opacity: 1,
        y: 0,
      });

      return;
    }

    controls.set({
      opacity: 0.85,
      y: motionDistance.small,
    });

    void controls.start({
      opacity: 1,
      y: 0,
      transition: {
        ...motionTransition.reveal,
        delay,
      },
    });

    return () => controls.stop();
  }, [controls, isInView, shouldReduceMotion, delay]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={controls}
      onFocusCapture={showImmediately}
      className={className}
    >
      {children}
    </motion.div>
  );
}
