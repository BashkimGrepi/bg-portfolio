import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getFeaturedProjects } from "@/lib/content/projects";

import { FeaturedProjectsCarousel } from "./FeaturedProjectsCarousel";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  if (projects.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="featured-projects-heading" className="border-t border-border">
      <Container className="space-y-10 py-section-mobile md:space-y-12 md:py-section-tablet lg:py-section-desktop">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-4">
            <span className="typography-label text-primary-light">01 / Selected work</span>

            <h2 id="featured-projects-heading" className="typography-section">
              Featured projects
            </h2>

            <p className="typography-body text-muted">
              A selection of projects focused on practical problems, reliable software and
              thoughtful engineering.
            </p>
          </div>

          <ButtonLink href="/projects" variant="secondary">
            View all projects
            <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>

        <FeaturedProjectsCarousel projects={projects} />
      </Container>
    </section>
  );
}
