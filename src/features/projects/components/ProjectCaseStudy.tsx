import type { ReactNode } from "react";

import type { ProjectCaseStudy as ProjectCaseStudyData } from "../types/project";

import { caseStudySections } from "../data/caseStudySections";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CaseStudySection } from "./CaseStudySection";
import { CaseStudyList } from "./CaseStudyList";
import { ProjectArchitecture } from "./ProjectArchitecture";
import { TechnicalDecisions } from "./TechnicalDecisions";

interface ProjectCaseStudyProps {
  caseStudy: ProjectCaseStudyData;
}

type CaseStudySectionId = (typeof caseStudySections)[number]["id"];

export function ProjectCaseStudy({ caseStudy }: ProjectCaseStudyProps) {
  const sectionContent: Record<CaseStudySectionId, ReactNode> = {
    problem: <p className="typography-body text-muted">{caseStudy.problem}</p>,

    solution: <p className="typography-body text-muted">{caseStudy.solution}</p>,

    contributions: <CaseStudyList items={caseStudy.contributions} />,

    architecture: <ProjectArchitecture architecture={caseStudy.architecture} />,

    "technical-decisions": <TechnicalDecisions decisions={caseStudy.technicalDecisions} />,

    results: <CaseStudyList items={caseStudy.results} />,
  };

  return (
    <div className="space-y-10 md:space-y-14 lg:space-y-16">
      {caseStudySections.map((section, index) => (
        <ScrollReveal key={section.id}>
          <CaseStudySection id={section.id} title={section.label} index={index}>
            {sectionContent[section.id]}
          </CaseStudySection>
        </ScrollReveal>
      ))}
    </div>
  );
}
