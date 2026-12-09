export interface ProfessionalStory {
  heading: string;
  paragraphs: readonly string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  description: string;
}

export interface EngineeringPrinciple {
  id: string;
  title: string;
  description: string;
}

export interface EngineeringPhilosophy {
  heading: string;
  description: string;
  principles: readonly EngineeringPrinciple[];
}

export interface AboutContent {
  heading: string;
  introduction: string;
  story: ProfessionalStory;
  timeline: readonly TimelineEntry[];
  philosophy: EngineeringPhilosophy;
}
