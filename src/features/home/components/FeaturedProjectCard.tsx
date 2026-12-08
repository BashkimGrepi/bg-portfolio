import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { TextLink } from "@/components/ui/TextLink";
import { TechnologyTag } from "@/components/ui/TechnologyTag";
import { FeaturedProject } from "../types/featuredProjects";

interface FeaturedProjectCardProps {
  project: FeaturedProject;
}

export function FeaturedProjectCard({ project }: FeaturedProjectCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface">
      <div className="relative aspect-video overflow-hidden border-b border-border bg-surface-elevated">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1280px) 370px, (min-width: 768px) 45vw, 85vw"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 md:p-6">
        <p className="typography-label text-primary">{project.category}</p>

        <h3 className="typography-card">{project.title}</h3>

        <p className="typography-secondary">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <TechnologyTag key={technology} name={technology} />
          ))}
        </div>

        <div className="mt-auto pt-3">
          <TextLink
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} case study`}
          >
            View case study
            <ArrowUpRight size={16} aria-hidden="true" />
          </TextLink>
        </div>
      </div>
    </article>
  );
}
