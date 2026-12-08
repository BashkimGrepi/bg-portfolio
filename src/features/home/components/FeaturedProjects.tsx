import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

import { featuredProjects } from "../data/featuredProjects";
import { FeaturedProjectsCarousel } from "./FeaturedProjectsCarousel";

export function FeaturedProjects() {
  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-heading"
      className="border-t border-border"
    >
      <Container className="space-y-10 py-section-mobile md:space-y-12 md:py-section-tablet lg:py-section-desktop">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <p className="typography-label text-primary">01 / Selected work</p>

            <h2 id="featured-projects-heading" className="typography-section">
              Featured projects
            </h2>

            <p className="max-w-xl typography-body text-muted">
              A selection of projects focused on practical problems, reliable software and
              thoughtful engineering.
            </p>
          </div>

          <ButtonLink href="/projects" variant="secondary" className="self-start md:self-end">
            View all projects
            <ArrowRight size={18} aria-hidden="true" />
          </ButtonLink>
        </div>

        <FeaturedProjectsCarousel projects={featuredProjects} />
      </Container>
    </section>
  );
}
