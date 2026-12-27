import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AboutHero } from "@/features/about/components/AboutHero";
import { ProfessionalStory } from "@/features/about/components/ProfessionalStory";
import { ExperienceTimeline } from "@/features/about/components/ExperienceTimeline";
import { EngineeringPhilosophy } from "@/features/about/components/EngineeringPhilosophy";
import { CurrentlyExploring } from "@/features/about/components/CurrentlyExploring";

import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: aboutContent.introduction,

  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <Container className="space-y-12 py-section-mobile md:space-y-16 md:py-section-tablet lg:space-y-24 lg:py-section-desktop">
      <AboutHero />

      <ScrollReveal>
        <ProfessionalStory />
      </ScrollReveal>

      <ScrollReveal>
        <ExperienceTimeline />
      </ScrollReveal>

      <ScrollReveal>
        <EngineeringPhilosophy />
      </ScrollReveal>

      <ScrollReveal>
        <CurrentlyExploring />
      </ScrollReveal>
    </Container>
  );
}
