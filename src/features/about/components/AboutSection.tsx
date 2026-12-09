import type { ReactNode } from "react";

interface AboutSectionProps {
  id: string;
  index: string;
  label: string;
  heading: string;
  children: ReactNode;
}

export function AboutSection({ id, index, label, heading, children }: AboutSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="space-y-8 border-t border-border pt-10 md:pt-12 lg:pt-16"
    >
      <header className="max-w-3xl space-y-4">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />

          <span className="typography-label text-primary-light">
            {index} / {label}
          </span>
        </div>

        <h2 id={`${id}-heading`} className="typography-section">
          {heading}
        </h2>
      </header>

      {children}
    </section>
  );
}
