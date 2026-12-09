import { calculatePointerAttraction } from "./pointerAttraction";
import { pointerAttractionConfig } from "./config";

import type { CanvasDimensions, Particle, PointerState } from "./types";


function wrapParticle(particle: Particle, dimensions: CanvasDimensions): void {
  const { position, radius } = particle;
  const { width, height } = dimensions;

  if (position.x < -radius) {
    position.x = width + radius;
  } else if (position.x > width + radius) {
    position.x = -radius;
  }

  if (position.y < -radius) {
    position.y = height + radius;
  } else if (position.y > height + radius) {
    position.y = -radius;
  }
}

export function updateParticles(
  particles: readonly Particle[],
  dimensions: CanvasDimensions,
  deltaTime: number,
  pointer: PointerState,
): void {
  if (
    !Number.isFinite(deltaTime) ||
    deltaTime <= 0 ||
    dimensions.width <= 0 ||
    dimensions.height <= 0
  ) {
    return;
  }

  for (const particle of particles) {
    const attraction = calculatePointerAttraction(particle, pointer, pointerAttractionConfig);

    particle.position.x += (particle.velocity.x + attraction.x) * deltaTime;

    particle.position.y += (particle.velocity.y + attraction.y) * deltaTime;

    wrapParticle(particle, dimensions);
  }
}
