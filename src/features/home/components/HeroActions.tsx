import { ArrowRight, Download } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";

export function HeroActions() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/projects" size="lg">
          Explore my work
          <ArrowRight size={18} aria-hidden="true" />
        </ButtonLink>

        <ButtonLink
          href={siteConfig.resume.url}
          download={siteConfig.resume.filename}
          variant="secondary"
          size="lg"
        >
          <Download size={18} aria-hidden="true" />
          Download CV
        </ButtonLink>
      </div>

      <SocialLinks showEmail />
    </div>
  );
}
