import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { TextLink } from "@/components/ui/TextLink";
import { getProjectLabel } from "@/lib/content/projectPresentation";

import type { Project } from "../types/project";

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <header className="space-y-8 md:space-y-10">
      <TextLink href="/projects">
        <ArrowLeft size={16} aria-hidden="true" />
        All projects
      </TextLink>

      <div className="max-w-4xl space-y-5">
        <span className="typography-label text-primary-light">{getProjectLabel(project)}</span>

        <h1 className="typography-page">{project.title}</h1>

        <p className="max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>

        {(project.repository || project.demo) && (
          <div className="flex flex-wrap gap-3">
            {project.demo && (
              <ButtonLink href={project.demo.url} target="_blank">
                {project.demo.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </ButtonLink>
            )}

            {project.repository && (
              <ButtonLink href={project.repository.url} variant="secondary" target="_blank">
                {project.repository.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </ButtonLink>
            )}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-surface">
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          width={project.coverImage.width}
          height={project.coverImage.height}
          sizes="(min-width: 1280px) 1184px, 100vw"
          preload
          className="h-auto w-full"
        />
      </div>
    </header>
  );
}
