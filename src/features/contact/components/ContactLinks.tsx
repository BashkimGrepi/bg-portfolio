import { ArrowUpRight, ArrowDown, ArrowLeft, Mail } from "lucide-react";

import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyEmailButton } from "./CopyEmailButton";
import { ContactRow } from "./ContactRow";
import { IconBrandGithub, IconBrandLinkedin } from "@tabler/icons-react";

export function ContactLinks() {
  const { email, githubUrl, linkedinUrl } = siteConfig.contact;

  return (
    <dl className="space-y-4">
      {email && (
        <ContactRow icon={Mail} label="Email" value={email}>
          <CopyEmailButton email={email} />
        </ContactRow>
      )}
      {githubUrl && (
        <ContactRow icon={IconBrandGithub} label="GitHub" value="Developer profile">
          <ButtonLink
            href={githubUrl}
            target="_blank"
            variant="secondary"
            size="icon"
            aria-label="Open GitHub profile"
          >
            <IconBrandGithub size={18} aria-hidden="true" />
          </ButtonLink>
        </ContactRow>
      )}

      {linkedinUrl && (
        <ContactRow icon={IconBrandLinkedin} label="LinkedIn" value="Professional profile">
          <ButtonLink
            href={linkedinUrl}
            target="_blank"
            variant="secondary"
            size="icon"
            aria-label="Open LinkedIn profile"
          >
            <IconBrandLinkedin size={18} aria-hidden="true" />
          </ButtonLink>
        </ContactRow>
      )}
    </dl>
  );
}
