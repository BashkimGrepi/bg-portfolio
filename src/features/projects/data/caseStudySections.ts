interface CaseStudySection {
  id: string;
  label: string;
}

export const caseStudySections = [
  {
    id: "problem",
    label: "Problem",
  },
  {
    id: "solution",
    label: "Solution",
  },
  {
    id: "contributions",
    label: "My contributions",
  },
  {
    id: "architecture",
    label: "Architecture",
  },
  {
    id: "technical-decisions",
    label: "Technical decisions",
  },
  {
    id: "results",
    label: "Results",
  },
] as const satisfies readonly CaseStudySection[];
