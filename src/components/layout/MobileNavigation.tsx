"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { navigationItems } from "@/config/navigation";
import { isActiveRoute } from "@/lib/navigation";
import { cn } from "@/app/lib/cn";

export function MobileNavigation() {
  const pathname = usePathname();

  return <MobileNavigationMenu key={pathname} pathname={pathname} />;
}

function MobileNavigationMenu({ pathname }: { pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    const desktopMedia = window.matchMedia("(min-width: 64rem)");

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    document.addEventListener("keydown", handleKeyDown);

    desktopMedia.addEventListener("change", handleBreakpointChange);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);

      document.removeEventListener("keydown", handleKeyDown);

      desktopMedia.removeEventListener("change", handleBreakpointChange);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="lg:hidden">
      <Button
        ref={triggerRef}
        variant="tertiary"
        size="icon"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((previous) => !previous)}
      >
        {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </Button>

      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className={cn(
          "absolute inset-x-0 top-[calc(100%+0.5rem)]",
          "max-h-[calc(100dvh-6rem)] overflow-y-auto",
          "rounded-xl border border-border",
          "bg-background/95 p-4 shadow-xl",
          "backdrop-blur-lg",
        )}
      >
        <nav aria-label="Mobile navigation">
          <ul className="space-y-1">
            {navigationItems.map(({ label, href }) => {
              const isActive = isActiveRoute(pathname, href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center",
                      "rounded-md border-l-2 px-4",
                      "text-sm font-medium",
                      "transition-colors duration-150",
                      "motion-reduce:transition-none",
                      isActive
                        ? "border-primary bg-primary/10 text-primary-light"
                        : "border-transparent text-muted hover:bg-surface-elevated hover:text-foreground",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="my-4 border-t border-border" />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SocialLinks />

          <ResumeButton />
        </div>
      </div>
    </div>
  );
}
