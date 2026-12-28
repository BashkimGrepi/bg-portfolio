export type ProjectCategory = "full-stack" | "backend" | "ai-engineering" | "ai-optimization";

export type ProjectType =
  "production" | "technical-demo" | "group-project" | "personal-project" | "learning-project";

export type GalleryLayout = "landscape" | "portrait";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectDecision {
  title: string;
  description: string;
}

export interface ProjectArchitecture {
  description: string;
  diagram?: ProjectImage;
  components: readonly string[];
}

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  contributions: readonly string[];
  architecture: ProjectArchitecture;
  technicalDecisions: readonly ProjectDecision[];
  results: readonly string[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;

  category: ProjectCategory;
  type: ProjectType;
  role: string;

  technologies: readonly string[];

  featured: boolean;
  published: boolean;
  displayOrder: number;

  coverImage: ProjectImage;
  screenshots: readonly ProjectImage[];

  repository?: ProjectLink;
  demo?: ProjectLink;

  caseStudy: ProjectCaseStudy;
  galleryGroups?: readonly ProjectGalleryGroup[];
}

export interface ProjectGalleryGroup {
  id: string;
  title: string;
  description?: string;
  layout: GalleryLayout;
  images: readonly ProjectImage[];
}

export interface ProjectGalleryGroup {
  id: string;
  title: string;
  description?: string;
  layout: GalleryLayout;
  images: readonly ProjectImage[];
  diagram?: ProjectImage;
}
