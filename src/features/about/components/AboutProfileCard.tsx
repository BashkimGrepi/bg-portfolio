import { Download } from "lucide-react";

import { ProfilePortrait } from "@/components/ui/ProfilePortrait";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SocialLinks } from "@/components/ui/SocialLinks";

import { profile } from "@/content/profile";
import { aboutContent } from "@/content/about";
import { siteConfig } from "@/config/site";

export function AboutProfileCard() {
  return (
    <div className="flex h-full flex-col gap-8 rounded-xl border border-border bg-surface p-6 md:p-8 lg:p-10">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <ProfilePortrait
          priority
          sizes="(min-width: 768px) 160px, 112px"
          className="size-28 md:size-40"
        />

        <div className="space-y-2">
          <span className="typography-label text-primary-light">Developer profile</span>

          <h2 className="typography-section">{profile.name}</h2>

          <p className="font-mono text-sm text-muted">{profile.title}</p>
        </div>
      </div>

      <p className="max-w-2xl typography-body text-muted">{aboutContent.introduction}</p>

      <div className="mt-auto flex flex-wrap items-center gap-4">
        <ButtonLink
          href={siteConfig.resume.url}
          download={siteConfig.resume.filename}
          variant="secondary"
        >
          <Download size={18} aria-hidden="true" />
          Download CV
        </ButtonLink>

        <SocialLinks showEmail />
      </div>
    </div>
  );
}
