export function ProjectsIntro() {
  return (
    <header className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-primary" aria-hidden="true" />

        <span className="typography-label text-primary-light">~/portfolio/projects</span>
      </div>

      <h1 className="typography-page">Engineering in practice.</h1>

      <p className="max-w-2xl text-lg leading-relaxed text-muted">
        A collection of software projects focused on practical problems, reliable architecture and
        maintainable solutions. Explore the technical decisions, implementation and engineering
        behind each project.
      </p>
    </header>
  );
}
