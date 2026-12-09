import { aboutContent } from "@/content/about";

import { AboutSection } from "./AboutSection";
import { TimelineItem } from "./TimelineItem";

export function ExperienceTimeline() {
  const { timeline } = aboutContent;

  if (timeline.length === 0) {
    return null;
  }

  return (
    <AboutSection
      id="experience-timeline"
      index="02"
      label="Professional development"
      heading="My development journey."
    >
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-[13px] w-px bg-linear-to-b from-primary/60 to-border lg:top-[13px] lg:right-0 lg:bottom-auto lg:left-3 lg:h-px lg:w-auto lg:bg-linear-to-r"
        />

        <ol className="relative grid lg:grid-cols-4 lg:gap-6">
          {timeline.map((entry, index) => (
            <TimelineItem key={entry.id} entry={entry} index={index} />
          ))}
        </ol>
      </div>
    </AboutSection>
  );
}
