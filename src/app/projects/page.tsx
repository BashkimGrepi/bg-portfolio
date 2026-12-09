import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { ProjectsIntro } from "@/features/projects/components/ProjectsIntro";
import { getPublishedProjects } from "@/lib/content/projects";
import { ProjectShowcase } from "@/features/projects/components/ProjectsShowcase";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Projects",

  description:
    "Explore my software development projects, technical case studies, application architectures and engineering decisions.",

  alternates: {
    canonical: "/projects",
  },

  openGraph: {
    type: "website",
    title: `Projects | ${siteConfig.name}`,
    description:
      "Explore full-stack development, backend engineering and intelligent software applications through technical case studies.",
    url: "/projects",
    siteName: siteConfig.name,
  },

  twitter: {
    card: "summary",
    title: `Projects | ${siteConfig.name}`,
    description: "Software development projects and technical case studies.",
  },
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <Container className="space-y-12 py-section-mobile md:space-y-16 md:py-section-tablet lg:space-y-24 lg:py-section-desktop">
      <ProjectsIntro />

      <ProjectShowcase projects={projects} />
    </Container>
  );
}
