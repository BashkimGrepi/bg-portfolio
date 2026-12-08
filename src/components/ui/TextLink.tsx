import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/app/lib/cn";

type TextLinkProps = ComponentProps<typeof Link>;

export function TextLink({ className, children, target, rel, ...props }: TextLinkProps) {
  return (
    <Link
      {...props}
      target={target}
      rel={target === "_blank" ? (rel ?? "noopener noreferrer") : rel}
      className={cn(
        "inline-flex items-center gap-1.5",
        "font-medium text-primary-light",
        "underline-offset-4 hover:underline",
        "transition-colors duration-150",
        "hover:text-foreground",
        "motion-reduce:transition-none",
        className,
      )}
    >
      {children}
    </Link>
  );
}
