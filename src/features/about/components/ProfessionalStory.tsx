import { aboutContent } from "@/content/about";
import { profile } from "@/content/profile";
import { AboutSection } from "./AboutSection";

export function ProfessionalStory() {
  const { story } = aboutContent;

  return (
    <AboutSection id="professional-story" index="01" label="My journey" heading={story.heading}>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph} className="typography-body text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="flex items-start lg:col-span-4">
          <div className="w-full space-y-5 rounded-xl border border-border bg-surface p-6 md:p-8">
            <span className="typography-label text-primary-light">Professional focus</span>

            <p className="text-xl leading-relaxed font-medium">
              Building reliable software that solves practical problems.
            </p>

            <div className="h-px bg-border" aria-hidden="true" />

            <ul className="space-y-3 font-mono text-sm text-muted">
              {profile.professionalFocus.map((focus) => (
                <li key={focus} className="flex items-center gap-3">
                  <span className="text-primary" aria-hidden="true">
                    &gt;
                  </span>

                  {focus}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </AboutSection>
  );
}
