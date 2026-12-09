"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";

import { useParticleAnimation } from "../hooks/useParticleAnimation";

export function ParticleBackground() {
  const [isPaused, setIsPaused] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const canvasRef = useParticleAnimation(isPaused);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 size-full"
      />

      {!shouldReduceMotion && (
        <button
          type="button"
          aria-label={isPaused ? "Resume background animation" : "Pause background animation"}
          onClick={() => setIsPaused((previous) => !previous)}
          className="absolute right-4 bottom-4 z-20 hidden size-11 items-center justify-center rounded-lg border border-border bg-surface/80 text-muted transition-colors hover:border-primary hover:text-primary-light md:flex"
        >
          {isPaused ? (
            <Play size={16} aria-hidden="true" />
          ) : (
            <Pause size={16} aria-hidden="true" />
          )}
        </button>
      )}
    </>
  );
}
