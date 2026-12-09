import { BookOpen } from "lucide-react";

import { TechnologyTag } from "@/components/ui/TechnologyTag";
import { profile } from "@/content/profile";

import { AboutSection } from "./AboutSection";

export function CurrentlyExploring() {
  return (
    <AboutSection
      id="currently-exploring"
      index="04"
      label="Continuous learning"
      heading="Currently exploring."
    >
      <div className="flex flex-col gap-6 rounded-xl border border-border bg-surface p-6 md:p-8 lg:flex-row lg:items-start lg:gap-8">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
          <BookOpen size={24} className="text-primary-light" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1 space-y-6">
          <p className="max-w-2xl typography-body text-muted">
            I continuously expand my technical knowledge through hands-on projects, experimentation
            and independent learning.
          </p>

          <ul aria-label="Current learning interests" className="flex flex-wrap gap-3">
            {profile.interests.map((interest) => (
              <li key={interest}>
                <TechnologyTag name={interest} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AboutSection>
  );
}
