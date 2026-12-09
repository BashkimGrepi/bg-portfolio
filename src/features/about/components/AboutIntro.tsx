import { aboutContent } from "@/content/about";

export function AboutIntro() {
  return (
    <header className="max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-primary" aria-hidden="true" />

        <span className="typography-label text-primary-light">~/portfolio/about</span>
      </div>

      <h1 className="typography-page">{aboutContent.heading}</h1>
    </header>
  );
}
