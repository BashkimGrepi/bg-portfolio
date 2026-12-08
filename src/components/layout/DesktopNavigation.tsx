"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/config/navigation";
import { isActiveRoute } from "@/lib/navigation";
import { cn } from "@/app/lib/cn";

export function DesktopNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      <ul className="flex items-center gap-8">
        {navigationItems.map(({ label, href }) => {
          const isActive = isActiveRoute(pathname, href);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center",
                  "rounded-sm text-sm font-medium",
                  "transition-colors duration-150",
                  "motion-reduce:transition-none",
                  isActive ? "text-primary-light" : "text-muted hover:text-foreground",
                )}
              >
                {label}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-1 h-0.5 rounded-full",
                    "bg-primary transition-opacity duration-150",
                    "motion-reduce:transition-none",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
