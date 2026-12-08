import { ProfilePortrait } from "@/components/ui/ProfilePortrait";
import { profile } from "@/content/profile";

import { HeroActions } from "./HeroActions";

export function HeroIntroduction() {
  return (
    <div className="flex min-w-0 flex-col justify-center gap-6">
      <div className="flex items-center gap-4">
        <ProfilePortrait priority />

        <div className="space-y-1">
          <p className="text-lg font-semibold text-foreground">{profile.name}</p>

          <p className="typography-label text-primary">{profile.title}</p>
        </div>
      </div>

      <h1 id="hero-heading" className="typography-hero">
        {profile.headline}
      </h1>

      <p className="max-w-xl typography-body text-muted">{profile.introduction}</p>

      <HeroActions />
    </div>
  );
}
