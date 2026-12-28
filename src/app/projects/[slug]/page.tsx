import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { ProjectHero } from "@/features/projects/components/ProjectHero";
import { ProjectMetadata } from "@/features/projects/components/ProjectMetadata";
import { ProjectCaseStudy } from "@/features/projects/components/ProjectCaseStudy";
import { getProjectBySlug, getPublishedProjectSlugs } from "@/lib/content/projects";
import { CaseStudyNavigation } from "@/features/projects/components/CaseStudyNavigation";
import { ProjectNavigation } from "@/features/projects/components/ProjectNavigation";
import { ProjectGallery } from "@/features/projects/components/ProjectGallery";
import type { Metadata } from "next";
import { createProjectMetadata } from "@/lib/content/projectMetadata";
import { ProjectGalleryGroups } from "@/features/projects/components/ProjectGalleryGroups";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return getPublishedProjectSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return notFound();
  }

  return createProjectMetadata(project);
}

async function ProjectPageContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const hasGalleryGroups = project.galleryGroups?.some((group) => group.images.length > 0) ?? false;

  const hasScreenshots = project.screenshots.length > 0 || hasGalleryGroups;

  return (
    <Container className="space-y-10 py-section-mobile md:space-y-12 md:py-section-tablet lg:space-y-16 lg:py-section-desktop">
      <ProjectHero project={project} />

      <ProjectMetadata project={project} />

      <CaseStudyNavigation hasScreenshots={hasScreenshots} />
      <ProjectCaseStudy caseStudy={project.caseStudy} />

      {hasGalleryGroups && project.galleryGroups ? (
        <ProjectGalleryGroups groups={project.galleryGroups} />
      ) : (
        <ProjectGallery images={project.screenshots} />
      )}
      <ProjectNavigation slug={project.slug} />
    </Container>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectPageLoading />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}

function ProjectPageLoading() {
  return (
    <Container className="py-section-mobile md:py-section-tablet lg:py-section-desktop">
      <p role="status" className="text-muted">
        Loading project...
      </p>
    </Container>
  );
}
