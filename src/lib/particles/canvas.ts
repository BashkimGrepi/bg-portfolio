import type { CanvasDimensions } from "./types";

export function resizeCanvas(
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  maxDevicePixelRatio: number,
): CanvasDimensions {
  const { width, height } = canvas.getBoundingClientRect();

  const devicePixelRatio = Math.min(window.devicePixelRatio || 1, maxDevicePixelRatio);

  canvas.width = Math.round(width * devicePixelRatio);
  canvas.height = Math.round(height * devicePixelRatio);

  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

  return { width, height };
}
