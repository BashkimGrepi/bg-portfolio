export function ContactIntro() {
  return (
    <header className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-primary" aria-hidden="true" />

        <span className="typography-label text-primary-light">~/portfolio/contact</span>
      </div>

      <h1 className="typography-page">Let&apos;s connect.</h1>

      <p className="max-w-xl typography-body text-muted">
        Professional opportunities, software development and collaboration.
      </p>
    </header>
  );
}
