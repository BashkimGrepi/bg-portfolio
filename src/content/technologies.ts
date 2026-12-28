export type TechnologyCategory =
  "frontend" | "backend" | "database" | "ai" | "devops" | "engineering";

export interface Technology {
  id: string;
  name: string;
  category: TechnologyCategory;
  icon?: string;
}

export interface TechnologyGroup {
  id: TechnologyCategory;
  label: string;
}

export const technologyGroups = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Databases" },
  { id: "ai", label: "AI & Optimization" },
  { id: "devops", label: "Cloud & DevOps" },
  { id: "engineering", label: "Software Engineering" },
] as const satisfies readonly TechnologyGroup[];

export const technologies: readonly Technology[] = [
  // Frontend
  {
    id: "react",
    name: "React",
    category: "frontend",
    icon: "react.svg",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "frontend",
    icon: "typescript.svg",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "frontend",
    icon: "javascript.svg",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    icon: "nextjs.svg",
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "frontend",
    icon: "tailwindcss.svg",
  },

  // Backend
  {
    id: "python",
    name: "Python",
    category: "backend",
    icon: "python.svg",
  },
  {
    id: "java",
    name: "Java",
    category: "backend",
    icon: "java.svg",
  },
  {
    id: "nestjs",
    name: "NestJS",
    category: "backend",
    icon: "nestjs.svg",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "backend",
    icon: "fastapi.svg",
  },
  {
    id: "springboot",
    name: "Spring Boot",
    category: "backend",
    icon: "springboot.svg",
  },

  // Databases
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "database",
    icon: "postgresql.svg",
  },
  {
    id: "sql",
    name: "SQL",
    category: "database",
    icon: "sql.svg",
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "database",
    icon: "prisma.svg",
  },
  {
    id: "sqlalchemy",
    name: "SQLAlchemy",
    category: "database",
    icon: "sqlalchemy.svg",
  },

  // AI & Optimization
  {
    id: "rag",
    name: "RAG",
    category: "ai",
  },
  {
    id: "llm",
    name: "LLM Integration",
    category: "ai",
    icon: "llm.svg",
  },
  {
    id: "embeddings",
    name: "Vector Embeddings",
    category: "ai",
  },
  {
    id: "ortools",
    name: "OR-Tools",
    category: "ai",
    icon: "google-or.svg",
  },
  {
    id: "cpsat",
    name: "CP-SAT",
    category: "ai",
    icon: "cp-sat.svg",
  },

  // Cloud & DevOps
  {
    id: "docker",
    name: "Docker",
    category: "devops",
    icon: "docker.svg",
  },
  {
    id: "azure",
    name: "Microsoft Azure",
    category: "devops",
    icon: "azure.svg",
  },
  {
    id: "githubactions",
    name: "GitHub Actions",
    category: "devops",
    icon: "githubactions.svg",
  },
  {
    id: "git",
    name: "Git",
    category: "devops",
    icon: "git.svg",
  },

  // Software Engineering
  {
    id: "rest",
    name: "REST APIs",
    category: "engineering",
  },
  {
    id: "testing",
    name: "Automated Testing",
    category: "engineering",
  },
  {
    id: "architecture",
    name: "Software Architecture",
    category: "engineering",
  },
  {
    id: "datamodeling",
    name: "Data Modeling",
    category: "engineering",
  },
];
