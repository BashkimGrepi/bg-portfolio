import { aboutContent } from "@/content/about";

import { AboutSection } from "./AboutSection";
import { EngineeringPrincipleCard } from "./EngineeringPrincipleCard";

export function EngineeringPhilosophy() {
  const { philosophy } = aboutContent;

  return (
    <AboutSection
      id="engineering-philosophy"
      index="03"
      label="Engineering philosophy"
      heading={philosophy.heading}
    >
      <p className="max-w-3xl typography-body text-muted">{philosophy.description}</p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {philosophy.principles.map((principle, index) => (
          <EngineeringPrincipleCard key={principle.id} principle={principle} index={index} />
        ))}
      </ul>
    </AboutSection>
  );
}
