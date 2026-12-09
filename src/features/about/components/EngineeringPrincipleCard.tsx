import type { EngineeringPrinciple } from "@/features/about/types/about";

interface EngineeringPrincipleCardProps {
  principle: EngineeringPrinciple;
  index: number;
}

export function EngineeringPrincipleCard({ principle, index }: EngineeringPrincipleCardProps) {
  return (
    <li className="flex h-full flex-col gap-4 rounded-xl border border-border bg-surface p-5 md:p-6">
      <span aria-hidden="true" className="font-mono text-sm text-primary-light">
        /{String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="text-lg font-semibold">{principle.title}</h3>

      <p className="typography-secondary">{principle.description}</p>
    </li>
  );
}
