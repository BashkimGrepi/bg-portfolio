import type { Technology, TechnologyGroup as TechnologyGroupType } from "@/content/technologies";

import { TechnologyCard } from "./TechnologyCard";

interface TechnologyGroupProps {
  group: TechnologyGroupType & {
    technologies: readonly Technology[];
  };
}

export function TechnologyGroup({ group }: TechnologyGroupProps) {
  if (group.technologies.length === 0) return null;

  return (
    <section aria-labelledby={`technology-group-${group.id}`} className="space-y-4">
      <div className="flex items-center gap-4">
        <h3
          id={`technology-group-${group.id}`}
          className="shrink-0 font-mono text-sm font-medium text-primary-light"
        >
          {group.label}
        </h3>

        <div aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>

      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:gap-4 lg:grid-cols-5 xl:grid-cols-6">
        {group.technologies.map((technology) => (
          <li key={technology.id} className="min-w-0">
            <TechnologyCard technology={technology} />
          </li>
        ))}
      </ul>
    </section>
  );
}
