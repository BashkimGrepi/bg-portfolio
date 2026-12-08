import { Container } from "@/components/layout/Container";
import { getGroupedTechnologies } from "@/lib/content/technologies";
import { TechnologyGroup } from "./TechnologyGroup";

export function TechnicalExpertise() {
  const groups = getGroupedTechnologies();

  return (
    <section
      id="technical-expertise"
      aria-labelledby="technical-expertise-heading"
      className="border-t border-border"
    >
      <Container className="space-y-10 py-section-mobile md:space-y-12 md:py-section-tablet lg:py-section-desktop">
        <div className="space-y-4">
          <p className="typography-label text-primary">02 / Technical expertise</p>

          <h2 id="technical-expertise-heading" className="typography-section">
            Technologies & tools
          </h2>

          <p className="max-w-xl typography-body text-muted">
            The technologies I work with to build, test and deploy software applications.
          </p>
        </div>

        <div className="space-y-8 md:space-y-10">
          {groups.map((group) => (
            <TechnologyGroup key={group.id} group={group} />
          ))}
        </div>
      </Container>
    </section>
  );
}
