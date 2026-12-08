import { cn } from "@/app/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

type ContainerProps = ComponentPropsWithoutRef<"div">;

export function Container({ children, className, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-content",
        "px-page-mobile md:px-page-tablet lg:px-page-desktop",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
