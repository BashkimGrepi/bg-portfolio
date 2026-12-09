import { CheckCircle2 } from "lucide-react";

interface CaseStudyListProps {
  items: readonly string[];
}

export function CaseStudyList({ items }: CaseStudyListProps) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckCircle2 size={18} className="mt-1 shrink-0 text-primary" aria-hidden="true" />

          <span className="typography-body text-muted">{item}</span>
        </li>
      ))}
    </ul>
  );
}
