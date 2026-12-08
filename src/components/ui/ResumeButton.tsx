import { Download } from "lucide-react";

import { siteConfig } from "@/config/site";

import { ButtonLink } from "./ButtonLink";

interface ResumeButtonProps {
  className?: string;
}

export function ResumeButton({ className }: ResumeButtonProps) {
  return (
    <ButtonLink
      href={siteConfig.resume.url}
      download={siteConfig.resume.filename}
      variant="secondary"
      className={className ?? ""}
    >
      <Download size={16} aria-hidden="true" />
      Resume
    </ButtonLink>
  );
}
