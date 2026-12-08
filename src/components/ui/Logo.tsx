import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/app/lib/cn";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — Home`}
      className={cn(
        "group inline-flex min-h-11 shrink-0 items-center",
        "rounded-sm font-mono text-xl font-bold tracking-tight md:text-2xl",
        className,
      )}
    >
      <span aria-hidden="true" className="flex items-baseline">
        <span className="mr-2 text-primary">&gt;</span>

        <span className="text-foreground transition-colors duration-150 group-hover:text-primary-light motion-reduce:transition-none">
          {siteConfig.initials}
        </span>

        <span className="text-primary">_</span>
      </span>
    </Link>
  );
}
