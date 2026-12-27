import { describe, expect, it } from "vitest";

import { updateParticles } from "@/lib/particles/updateParticles";
import { createPointerState } from "@/lib/particles/pointer";

import type { Particle } from "@/lib/particles/types";

const dimensions = {
  width: 800,
  height: 600,
};

function createParticle(): Particle {
  return {
    position: { x: 100, y: 100 },
    velocity: { x: 10, y: 20 },
    radius: 2,
    opacity: 0.3,
  };
}

describe("Particle movement", () => {
  it("updates particle position using delta time", () => {
    const particle = createParticle();

    updateParticles([particle], dimensions, 0.5, createPointerState());

    expect(particle.position.x).toBeCloseTo(105);
    expect(particle.position.y).toBeCloseTo(110);
  });

  it("wraps particles around canvas boundaries", () => {
    const particle = createParticle();

    particle.position.x = 801;

    updateParticles([particle], dimensions, 0.5, createPointerState());

    expect(particle.position.x).toBe(-particle.radius);
  });

  it("ignores invalid delta time", () => {
    const particle = createParticle();

    updateParticles([particle], dimensions, -1, createPointerState());

    expect(particle.position).toEqual({
      x: 100,
      y: 100,
    });
  });

  it("attracts particles toward an active pointer", () => {
    const particle = createParticle();

    particle.velocity = { x: 0, y: 0 };

    updateParticles([particle], dimensions, 0.05, {
      x: 150,
      y: 100,
      isActive: true,
    });

    expect(particle.position.x).toBeGreaterThan(100);
    expect(particle.position.y).toBeCloseTo(100);
  });
});
