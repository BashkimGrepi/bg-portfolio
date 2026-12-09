import { randomBetween } from "./math";

import type { CanvasDimensions, Particle, ParticleConfig } from "./types";

function createParticle(dimensions: CanvasDimensions, config: Readonly<ParticleConfig>): Particle {
  const angle = randomBetween(0, Math.PI * 2);

  const speed = randomBetween(config.minSpeed, config.maxSpeed);

  return {
    position: {
      x: randomBetween(0, dimensions.width),
      y: randomBetween(0, dimensions.height),
    },

    velocity: {
      x: Math.cos(angle) * speed,
      y: Math.sin(angle) * speed,
    },

    radius: randomBetween(config.minRadius, config.maxRadius),

    opacity: randomBetween(config.minOpacity, config.maxOpacity),
  };
}

export function createParticles(
  dimensions: CanvasDimensions,
  config: Readonly<ParticleConfig>,
): Particle[] {
  const { width, height } = dimensions;

  if (width <= 0 || height <= 0) {
    return [];
  }

  const count = Math.min(Math.floor((width * height) / config.density), config.maxParticles);

  return Array.from({ length: count }, () => createParticle(dimensions, config));
}
