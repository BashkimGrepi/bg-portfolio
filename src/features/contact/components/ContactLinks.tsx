import { ArrowUpRight, ArrowDown, ArrowLeft, Mail } from "lucide-react";

import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyEmailButton } from "./CopyEmailButton";
import { ContactRow } from "./ContactRow";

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
        <ContactRow icon={ArrowDown} label="GitHub" value="Developer profile">
          <ButtonLink
            href={githubUrl}
            target="_blank"
            variant="secondary"
            size="icon"
            aria-label="Open GitHub profile"
          >
            <ArrowUpRight size={18} aria-hidden="true" />
          </ButtonLink>
        </ContactRow>
      )}

      {linkedinUrl && (
        <ContactRow icon={ArrowLeft} label="LinkedIn" value="Professional profile">
          <ButtonLink
            href={linkedinUrl}
            target="_blank"
            variant="secondary"
            size="icon"
            aria-label="Open LinkedIn profile"
          >
            <ArrowUpRight size={18} aria-hidden="true" />
          </ButtonLink>
        </ContactRow>
      )}
    </dl>
  );
}
