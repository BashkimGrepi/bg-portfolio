import { HeroSection } from "@/features/home/components/HeroSection";
import { FeaturedProjects } from "@/features/home/components/FeaturedProjects";
import { TechnicalExpertise } from "@/features/home/components/TechnicalExpertise";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProjects />
      <TechnicalExpertise />
    </>
  );
}
