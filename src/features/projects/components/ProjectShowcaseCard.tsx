import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { TechnologyTag } from "@/components/ui/TechnologyTag";
import { cn } from "@/app/lib/cn";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { getProjectHref, getProjectLabel } from "@/lib/content/projectPresentation";

import type { Project } from "../types/project";

interface ProjectShowcaseCardProps {
  project: Project;
  index: number;
}

export function ProjectShowcaseCard({ project, index }: ProjectShowcaseCardProps) {
  const isReversed = index % 2 !== 0;
  const isPrimary = index === 0;

  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <SpotlightCard
        className={cn(
          "w-full min-w-0",
          index === 0 ? "lg:col-span-8" : "lg:col-span-7",
          index % 2 !== 0 && "lg:order-2",
        )}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface">
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-contain"
          />
        </div>
      </SpotlightCard>

      <div
        className={cn(
          "flex min-w-0 flex-col items-start gap-5",
          isPrimary ? "lg:col-span-4" : "lg:col-span-5",
          isReversed && "lg:order-1",
        )}
      >
        <span className="font-mono text-sm text-muted">
          {String(index + 1).padStart(2, "0")} / PROJECT
        </span>

        <span className="typography-label text-primary-light">{getProjectLabel(project)}</span>

        <h2 id={`project-${project.slug}`} className="typography-section">
          {project.title}
        </h2>

        <p className="typography-body text-muted">{project.summary}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <TechnologyTag key={technology} name={technology} />
          ))}
        </div>

        <ButtonLink
          href={getProjectHref(project)}
          variant="secondary"
          className="mt-2"
          aria-label={`View ${project.title} case study`}
        >
          View case study
          <ArrowUpRight size={18} aria-hidden="true" />
        </ButtonLink>
      </div>
    </article>
  );
}
