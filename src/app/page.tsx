import { ScrollReveal } from "@/components/motion/ScrollReveal";

import { HeroSection } from "@/features/home/components/HeroSection";
import { FeaturedProjects } from "@/features/home/components/FeaturedProjects";
import { TechnicalExpertise } from "@/features/home/components/TechnicalExpertise";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <ScrollReveal>
        <FeaturedProjects />
      </ScrollReveal>

      <ScrollReveal>
        <TechnicalExpertise />
      </ScrollReveal>
    </>
  );
}
