import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { TextLink } from "@/components/ui/TextLink";
import { getProjectLabel } from "@/lib/content/projectPresentation";

import type { Project } from "../types/project";
import { cn } from "@/app/lib/cn";

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const { coverImage } = project;

  const isPortrait = coverImage.height > coverImage.width;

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

      <div
        className={cn(
          "relative mx-auto w-full overflow-hidden rounded-xl border border-border bg-surface",
          isPortrait ? "max-w-sm" : "max-w-full",
        )}
      >
        <Image
          src={coverImage.src}
          alt={coverImage.alt}
          width={coverImage.width}
          height={coverImage.height}
          sizes={
            isPortrait ? "(max-width: 640px) 100vw, 384px" : "(max-width: 1280px) 100vw, 1280px"
          }
          className="block h-auto w-full object-contain"
          loading="eager"
        />
      </div>
    </header>
  );
}
