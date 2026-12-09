import { Container } from "@/components/layout/Container";
import { getFeaturedProjects } from "@/lib/content/projects";

import { HeroIntroduction } from "./HeroIntroduction";
import { InteractiveTerminal } from "./InteractiveTerminal";
import { ParticleBackground } from "./ParticleBackground";

export function HeroSection() {
  const projects = getFeaturedProjects();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-6rem)] items-center lg:min-h-[calc(100svh-8rem)]"
    >
      <ParticleBackground />

      <Container className="relative z-10 py-section-mobile md:py-section-tablet lg:py-section-desktop">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <HeroIntroduction />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <InteractiveTerminal projects={projects} />
          </div>
        </div>
      </Container>
    </section>
  );
}
