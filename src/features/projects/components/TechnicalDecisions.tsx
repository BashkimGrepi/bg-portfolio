import type { ProjectDecision } from "../types/project";

interface TechnicalDecisionsProps {
  decisions: readonly ProjectDecision[];
}

export function TechnicalDecisions({ decisions }: TechnicalDecisionsProps) {
  return (
    <ol className="space-y-4">
      {decisions.map((decision, index) => (
        <li key={decision.title} className="rounded-xl border border-border bg-surface p-5 md:p-6">
          <div className="flex items-start gap-4">
            <span className="mt-1 shrink-0 font-mono text-sm text-primary">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0 space-y-3">
              <h3 className="text-lg font-semibold">{decision.title}</h3>

              <p className="typography-secondary">{decision.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
