import type { ReactNode } from "react";

interface CaseStudySectionProps {
  id: string;
  title: string;
  index: number;
  children: ReactNode;
}

export function CaseStudySection({ id, title, index, children }: CaseStudySectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="grid scroll-mt-20 gap-6 border-t border-border pt-8 md:pt-10 lg:grid-cols-12 lg:gap-10"
    >
      <div className="space-y-3 lg:col-span-4">
        <span className="typography-label text-primary-light">
          {String(index).padStart(2, "0")} / CASE STUDY
        </span>

        <h2 id={`${id}-heading`} className="typography-section">
          {title}
        </h2>
      </div>

      <div className="min-w-0 space-y-6 lg:col-span-8">{children}</div>
    </section>
  );
}
