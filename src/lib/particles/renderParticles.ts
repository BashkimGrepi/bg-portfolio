import type { CanvasDimensions, Particle } from "./types";

export function renderParticles(
  context: CanvasRenderingContext2D,
  particles: readonly Particle[],
  dimensions: CanvasDimensions,
  color: string,
): void {
  context.clearRect(0, 0, dimensions.width, dimensions.height);

  context.save();
  context.fillStyle = color;

  for (const particle of particles) {
    context.globalAlpha = particle.opacity;

    context.beginPath();

    context.arc(particle.position.x, particle.position.y, particle.radius, 0, Math.PI * 2);

    context.fill();
  }

  context.restore();
}
