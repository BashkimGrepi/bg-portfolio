import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/config/site";

import { Container } from "./Container";

export async function Footer() {
  "use cache";

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col items-center gap-4 py-6 md:flex-row md:justify-between md:py-8">
        <p className="typography-secondary">
          © {currentYear} {siteConfig.name}
        </p>

        <p className="typography-label text-muted normal-case">
          Designed & developed by <span className="text-primary">{siteConfig.initials}</span>
        </p>

        <SocialLinks showEmail />
      </Container>
    </footer>
  );
}
