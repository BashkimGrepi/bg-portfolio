import { caseStudySections } from "../data/caseStudySections";

interface CaseStudyNavigationProps {
  hasScreenshots: boolean;
}

export function CaseStudyNavigation({ hasScreenshots }: CaseStudyNavigationProps) {
  const sections = hasScreenshots
    ? [
        ...caseStudySections,
        {
          id: "screenshots",
          label: "Screenshots",
        },
      ]
    : caseStudySections;

  return (
    <nav
      aria-label="Case study sections"
      className="sticky top-24 z-30 min-w-0 rounded-xl border border-border bg-background/95 backdrop-blur-lg lg:top-32"
    >
      <ul className="flex items-center gap-2 overflow-x-auto overscroll-x-contain p-2">
        {sections.map((section) => (
          <li key={section.id} className="shrink-0">
            <a
              href={`#${section.id}`}
              className="inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium whitespace-nowrap text-muted transition-colors duration-150 hover:bg-surface-elevated hover:text-primary-light motion-reduce:transition-none"
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
