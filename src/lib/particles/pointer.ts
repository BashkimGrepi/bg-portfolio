import type { PointerState } from "./types";

export function createPointerState(): PointerState {
  return {
    x: 0,
    y: 0,
    isActive: false,
  };
}

export function registerPointerEvents(
  container: HTMLElement,
  canvas: HTMLCanvasElement,
  pointer: PointerState,
  isEnabled: () => boolean,
): () => void {
  function handlePointerMove(event: PointerEvent) {
    if (!isEnabled() || event.pointerType !== "mouse") {
      pointer.isActive = false;
      return;
    }

    const bounds = canvas.getBoundingClientRect();

    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.isActive = true;
  }
  function deactivatePointer() {
    pointer.isActive = false;
  }

  container.addEventListener("pointermove", handlePointerMove, { passive: true });

  container.addEventListener("pointerleave", deactivatePointer);

  container.addEventListener("pointercancel", deactivatePointer);

  window.addEventListener("blur", deactivatePointer);

  return () => {
    container.removeEventListener("pointermove", handlePointerMove);

    container.removeEventListener("pointerleave", deactivatePointer);

    container.removeEventListener("pointercancel", deactivatePointer);

    window.removeEventListener("blur", deactivatePointer);

    deactivatePointer();
  };
}
