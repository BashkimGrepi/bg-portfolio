import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { getAdjacentProjects } from "@/lib/content/projects";
import { getProjectHref } from "@/lib/content/projectPresentation";

interface ProjectNavigationProps {
  slug: string;
}

export function ProjectNavigation({ slug }: ProjectNavigationProps) {
  const { previous, next } = getAdjacentProjects(slug);

  if (!previous && !next) {
    return null;
  }

  return (
    <nav
      aria-label="Project navigation"
      className="grid gap-4 border-t border-border pt-10 md:grid-cols-2"
    >
      {previous && (
        <Link
          href={getProjectHref(previous)}
          className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-primary/50 motion-reduce:transition-none"
        >
          <ArrowLeft size={20} className="shrink-0 text-primary" aria-hidden="true" />

          <div className="min-w-0 space-y-2">
            <p className="typography-label text-muted">Previous project</p>

            <p className="font-semibold group-hover:text-primary-light">{previous.title}</p>
          </div>
        </Link>
      )}

      {next && (
        <Link
          href={getProjectHref(next)}
          className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-primary/50 motion-reduce:transition-none md:col-start-2"
        >
          <div className="min-w-0 space-y-2">
            <p className="typography-label text-muted">Next project</p>

            <p className="font-semibold group-hover:text-primary-light">{next.title}</p>
          </div>

          <ArrowRight size={20} className="shrink-0 text-primary" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
