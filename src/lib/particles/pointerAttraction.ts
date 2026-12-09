import type { Particle, PointerState, PointerAttractionConfig, Vector2D } from "./types";

export function calculatePointerAttraction(
  particle: Particle,
  pointer: PointerState,
  config: Readonly<PointerAttractionConfig>,
): Vector2D {
  if (!pointer.isActive) {
    return { x: 0, y: 0 };
  }

  const dx = pointer.x - particle.position.x;
  const dy = pointer.y - particle.position.y;

  const distance = Math.hypot(dx, dy);

  if (distance < 1 || distance >= config.radius) {
    return { x: 0, y: 0 };
  }

  const falloff = 1 - distance / config.radius;

  const force = config.strength * falloff * Math.min(distance / 20, 1);

  return {
    x: (dx / distance) * force,
    y: (dy / distance) * force,
  };
}
