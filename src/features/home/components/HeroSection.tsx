import { Container } from "@/components/layout/Container";

import { HeroIntroduction } from "./HeroIntroduction";
import { InteractiveTerminal } from "./InteractiveTerminal";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-6rem)] items-center lg:min-h-[calc(100svh-8rem)]"
    >
      <Container className="py-section-mobile md:py-section-tablet lg:py-section-desktop">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <HeroIntroduction />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <InteractiveTerminal />
          </div>
        </div>
      </Container>
    </section>
  );
}
