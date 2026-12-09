import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TextLink } from "@/components/ui/TextLink";
import { TechnologyTag } from "@/components/ui/TechnologyTag";

import { getProjectHref, getProjectLabel } from "@/lib/content/projectPresentation";

import type { Project } from "@/features/projects/types/project";

interface FeaturedProjectCardProps {
  project: Project;
}

export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  return (
    <SpotlightCard className="h-full min-w-0">
      <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface">
        <div className="relative aspect-video overflow-hidden border-b border-border">
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            fill
            sizes="(min-width: 1280px) 370px, (min-width: 768px) 45vw, 85vw"
            className="object-cover object-top"
          />
        </div>

        <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
          <span className="typography-label text-primary-light">{getProjectLabel(project)}</span>

          <h3 className="typography-card">{project.title}</h3>

          <p className="typography-secondary">{project.summary}</p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 6).map((technology) => (
              <TechnologyTag key={technology} name={technology} />
            ))}

            {project.technologies.length > 6 && (
              <TechnologyTag name={`+${project.technologies.length - 6} more`} />
            )}
          </div>

          <div className="mt-auto pt-3">
            <TextLink
              href={getProjectHref(project)}
              aria-label={`View ${project.title} case study`}
            >
              View case study
              <ArrowUpRight size={16} aria-hidden="true" />
            </TextLink>
          </div>
        </div>
      </article>
    </SpotlightCard>
  );
}
