export interface Vector2D {
  x: number;
  y: number;
}

export interface CanvasDimensions {
  width: number;
  height: number;
}

export interface Particle {
  position: Vector2D;
  velocity: Vector2D;
  radius: number;
  opacity: number;
}

export interface ParticleConfig {
  minRadius: number;
  maxRadius: number;
  minOpacity: number;
  maxOpacity: number;
  minSpeed: number;
  maxSpeed: number;
  density: number;
  maxParticles: number;
  maxDevicePixelRatio: number;
  color: string;
}


export interface PointerState extends Vector2D {
  isActive: boolean;
}

export interface PointerAttractionConfig {
  radius: number;
  strength: number;
}