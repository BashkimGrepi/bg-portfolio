"use client";

import type { ComponentPropsWithoutRef, PointerEvent } from "react";

import { cn } from "@/app/lib/cn";

type SpotlightCardProps = ComponentPropsWithoutRef<"div">;

export function SpotlightCard({ children, className, ...props }: SpotlightCardProps) {
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") {
      return;
    }

    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();

    element.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);

    element.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <div
      {...props}
      onPointerMove={handlePointerMove}
      className={cn("spotlight-card relative isolate rounded-xl", className)}
    >
      {children}
    </div>
  );
}
