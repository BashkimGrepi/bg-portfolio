import { FeaturedProject } from "../types/featuredProjects";

export const featuredProjects = [
  {
    slug: "yokoris",
    title: "Yökoris",
    category: "Full-Stack · Production",
    description:
      "A workforce management platform designed to streamline event scheduling, employee assignments and operational reporting.",
    technologies: ["NestJS", "React", "TypeScript", "PostgreSQL", "Prisma", "Azure"],
    image: {
      src: "/images/projects/yokoris/cover.png",
      alt: "Yökoris workforce management dashboard",
    },
  },
  {
    slug: "SmartPlanner",
    title: "SmartPlanner",
    category: "Constraint Programming & Optimization · Technical Demo",
    description:
      "An intelligent shift planning assistant that uses constraint optimization to recommend employee assignments.",
    technologies: ["Python", "FastAPI", "OR-Tools", "React", "PostgreSQL"],
    image: {
      src: "/images/projects/smartplanner/cover.png",
      alt: "SmartPlanner weekly planning dashboard",
    },
  },
  {
    slug: "saveit",
    title: "SaveIt",
    category: "Full-Stack · Group Project",
    description:
      "A receipt management application that extracts structured purchase information from receipt images using OCR.",
    technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Tesseract"],
    image: {
      src: "/images/projects/saveit/cover.png",
      alt: "SaveIt receipt management application",
    },
  },
] as const satisfies readonly FeaturedProject[];
