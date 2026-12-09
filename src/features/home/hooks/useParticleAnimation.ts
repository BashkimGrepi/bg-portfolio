"use client";

import { useEffect, useRef } from "react";

import {
  particleConfig,
  particleAnimationConfig,
  mobileParticleConfig,
} from "@/lib/particles/config";

import { resizeCanvas } from "@/lib/particles/canvas";
import { createParticles } from "@/lib/particles/createParticles";
import { renderParticles } from "@/lib/particles/renderParticles";
import { updateParticles } from "@/lib/particles/updateParticles";

import { createPointerState, registerPointerEvents } from "@/lib/particles/pointer";

import type { CanvasDimensions, Particle } from "@/lib/particles/types";

export function useParticleAnimation(isPaused = false) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    const container = canvas.parentElement;

    if (!context || !container) {
      return;
    }

    const canvasElement = canvas;
    const canvasContext = context;

    const pointer = createPointerState();

    let dimensions: CanvasDimensions = {
      width: 0,
      height: 0,
    };

    let particles: Particle[] = [];
    let animationFrameId: number | null = null;
    let previousTimestamp: number | null = null;

    let isInViewport = false;
    let isDisposed = false;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const mobileViewport = window.matchMedia(
      `(max-width: ${particleAnimationConfig.mobileBreakpoint - 1}px)`,
    );

    function canAnimate(): boolean {
      return (
        !isDisposed &&
        !isPaused &&
        isInViewport &&
        !document.hidden &&
        !reducedMotion.matches &&
        !mobileViewport.matches &&
        dimensions.width > 0 &&
        dimensions.height > 0 &&
        particles.length > 0
      );
    }

    function render(): void {
      if (isDisposed) {
        return;
      }

      renderParticles(canvasContext, particles, dimensions, particleConfig.color);
    }

    function initialize(): void {
      if (isDisposed) {
        return;
      }

      const config = mobileViewport.matches ? mobileParticleConfig : particleConfig;

      dimensions = resizeCanvas(canvasElement, canvasContext, config.maxDevicePixelRatio);

      particles = createParticles(dimensions, config);

      pointer.isActive = false;

      render();
    }

    function animate(timestamp: number): void {
      animationFrameId = null;

      if (!canAnimate()) {
        previousTimestamp = null;
        return;
      }

      const deltaTime =
        previousTimestamp === null
          ? 0
          : Math.min((timestamp - previousTimestamp) / 1000, particleAnimationConfig.maxDeltaTime);

      previousTimestamp = timestamp;

      updateParticles(particles, dimensions, deltaTime, pointer);

      render();

      animationFrameId = requestAnimationFrame(animate);
    }

    function startAnimation(): void {
      if (animationFrameId !== null || !canAnimate()) {
        return;
      }

      previousTimestamp = null;

      animationFrameId = requestAnimationFrame(animate);
    }

    function stopAnimation(): void {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }

      previousTimestamp = null;
      pointer.isActive = false;
    }

    function synchronizeAnimation(): void {
      if (canAnimate()) {
        startAnimation();
      } else {
        stopAnimation();
      }
    }

    function handleResize(): void {
      stopAnimation();
      initialize();
      synchronizeAnimation();
    }

    const cleanupPointerEvents = registerPointerEvents(
      container,
      canvasElement,
      pointer,
      canAnimate,
    );

    const resizeObserver = new ResizeObserver(handleResize);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry || isDisposed) {
          return;
        }

        isInViewport =
          entry.isIntersecting &&
          entry.intersectionRatio >= particleAnimationConfig.visibilityThreshold;

        synchronizeAnimation();
      },
      {
        threshold: particleAnimationConfig.visibilityThreshold,
      },
    );

    initialize();

    resizeObserver.observe(canvasElement);
    intersectionObserver.observe(container);

    reducedMotion.addEventListener("change", synchronizeAnimation);

    mobileViewport.addEventListener("change", handleResize);

    document.addEventListener("visibilitychange", synchronizeAnimation);

    return () => {
      isDisposed = true;

      stopAnimation();
      cleanupPointerEvents();

      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      reducedMotion.removeEventListener("change", synchronizeAnimation);

      mobileViewport.removeEventListener("change", handleResize);

      document.removeEventListener("visibilitychange", synchronizeAnimation);

      particles = [];
    };
  }, [isPaused]);

  return canvasRef;
}
