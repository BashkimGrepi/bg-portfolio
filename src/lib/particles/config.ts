import type { ParticleConfig, PointerAttractionConfig } from "./types";


export const particleConfig: Readonly<ParticleConfig> = {
  minRadius: 0.8,
  maxRadius: 2.2,

  minOpacity: 0.1,
  maxOpacity: 0.45,

  minSpeed: 8,
  maxSpeed: 20,

  density: 14000,
  maxParticles: 100,

  maxDevicePixelRatio: 2,

  color: "#10b981",
};


export const particleAnimationConfig = {
  maxDeltaTime: 0.05,
  mobileBreakpoint: 768,
  visibilityThreshold: 0.01,
} as const;


export const pointerAttractionConfig: Readonly<PointerAttractionConfig> = {
  radius: 180,
  strength: 65,
};


export const mobileParticleConfig: Readonly<ParticleConfig> = {
  ...particleConfig,
  density: 20000,
  maxParticles: 35,
  maxOpacity: 0.3,
  maxDevicePixelRatio: 1.5,
};