import { AboutIntro } from "./AboutIntro";
import { AboutProfileCard } from "./AboutProfileCard";
import { ProfileInformation } from "./ProfileInformation";

export function AboutHero() {
  return (
    <section aria-label="About me" className="space-y-10 md:space-y-12">
      <AboutIntro />

      <div className="grid items-stretch gap-4 lg:grid-cols-12 lg:gap-6">
        <div className="min-w-0 lg:col-span-8">
          <AboutProfileCard />
        </div>

        <div className="min-w-0 lg:col-span-4">
          <ProfileInformation />
        </div>
      </div>
    </section>
  );
}
