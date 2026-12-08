import { BoxesLinked, StarCheck, Mail } from "lucide-react";

import { siteConfig } from "@/config/site";
import { cn } from "@/app/lib/cn";
import { Star } from "lucide-react";

interface SocialLinksProps {
  className?: string;
  showEmail?: boolean;
}

export function SocialLinks({ className, showEmail = false }: SocialLinksProps) {
  const { githubUrl, linkedinUrl, email } = siteConfig.contact;

  const links = [
    {
      label: "GitHub",
      href: githubUrl,
      icon: BoxesLinked,
      external: true,
    },
    {
      label: "LinkedIn",
      href: linkedinUrl,
      icon: StarCheck,
      external: true,
    },
    {
      label: "Email",
      href: showEmail && email ? `mailto:${email}` : "",
      icon: Mail,
      external: false,
    },
  ].filter(({ href }) => href.trim().length > 0);

  if (links.length === 0) {
    return null;
  }

  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {links.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={label}
            className={cn(
              "inline-flex size-11 items-center justify-center",
              "rounded-md text-muted",
              "hover:bg-surface-elevated hover:text-primary-light",
              "transition-colors duration-150",
              "motion-reduce:transition-none",
            )}
          >
            <Icon size={20} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
