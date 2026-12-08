import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <section className="flex flex-1 items-center">
      <Container className="space-y-6 py-section-mobile text-center">
        <p className="typography-label text-primary">{siteConfig.title}</p>

        <h1 className="typography-hero">{siteConfig.name}</h1>

        <p className="typography-body text-muted">{siteConfig.headline}</p>
      </Container>
    </section>
  );
}
