import { Suspense } from "react";

import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ResumeButton } from "@/components/ui/ResumeButton";

import { Container } from "./Container";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-3 z-50 lg:top-6">
      <Container>
        <div className="relative flex h-16 items-center justify-between rounded-xl border border-border bg-background/85 px-4 backdrop-blur-lg lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr] lg:px-6">
          <div className="flex items-center justify-start">
            <Logo />
          </div>

          <div className="hidden lg:block">
            <Suspense fallback={<div className="h-11 w-72" />}>
              <DesktopNavigation />
            </Suspense>
          </div>

          <div className="hidden items-center justify-end gap-3 lg:flex">
            <SocialLinks />
            <ResumeButton />
          </div>

          <Suspense fallback={<div className="size-11 lg:hidden" />}>
            <MobileNavigation />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}
