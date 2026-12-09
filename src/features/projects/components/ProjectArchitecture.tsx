import { Layers3 } from "lucide-react";

import type { ProjectArchitecture as ProjectArchitectureData } from "../types/project";

import { ArchitectureDiagram } from "./ArchitectureDiagram";

interface ProjectArchitectureProps {
  architecture: ProjectArchitectureData;
}

export function ProjectArchitecture({ architecture }: ProjectArchitectureProps) {
  return (
    <div className="space-y-8">
      <p className="typography-body text-muted">{architecture.description}</p>

      {architecture.diagram && <ArchitectureDiagram diagram={architecture.diagram} />}

      <div className="space-y-4">
        <h3 className="typography-label text-muted">System components</h3>

        <ul className="grid gap-3 sm:grid-cols-2">
          {architecture.components.map((component) => (
            <li
              key={component}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4"
            >
              <Layers3 size={18} className="shrink-0 text-primary" aria-hidden="true" />

              <span className="text-sm font-medium">{component}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
