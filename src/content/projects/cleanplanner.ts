import type { Project } from "@/features/projects/types/project";

export const cleanplanner = {
  slug: "cleanplanner",
  title: "CleanPlanner - Intelligent Shift Planning",

  summary:
    "An intelligent workforce planning assistant that uses constraint programming to recommend employee assignments, reduce manual scheduling effort and support operational decision-making.",

  category: "ai-optimization",
  type: "technical-demo",
  role: "Full-Stack Developer",

  technologies: [
    "Python",
    "FastAPI",
    "Pydantic",
    "SQLAlchemy",
    "Alembic",
    "PostgreSQL",
    "OR-Tools",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "TanStack Query",
    "Docker",
    "Pytest",
    "GitHub Actions",
  ],

  featured: true,
  published: true,
  displayOrder: 2,

  coverImage: {
    src: "/images/projects/smartplanner/cover.png",
    alt: "CleanPlanner AI weekly workforce planning dashboard",
    width: 1920,
    height: 1080,
  },

  screenshots: [
    {
      src: "/images/projects/smartplanner/weekly_schedule_optimization_run.png",
      alt: "Preview of optimized employee assignments",
      width: 1920,
      height: 1080,
      caption: "Optimization recommendations displayed before applying scheduling changes.",
    },
    {
      src: "/images/projects/smartplanner/employee_workloads.png",
      alt: "Employee workload comparison during optimization preview",
      width: 1920,
      height: 1080,
      caption:
        "Comparison of existing and proposed employee workloads against weekly working-hour targets and limits.",
    },
    {
      src: "/images/projects/smartplanner/optimization_summary.png",
      alt: "Optimization summary after running the scheduling algorithm",
      width: 1920,
      height: 1080,
      caption:
        "Summary of the optimization results, highlighting staffing coverage and workload distribution.",
    },
  ],

  caseStudy: {
    problem:
      "Manual workforce scheduling requires managers to consider employee availability, qualifications, overlapping shifts, staffing requirements and contractual working-hour limits. Finding suitable employee assignments becomes increasingly complex as the number of shifts and employees grows.",

    solution:
      "Developed a browser-based shift planning assistant that combines business rule validation with mathematical optimization. The application generates employee assignment recommendations and allows managers to preview their impact before applying scheduling changes.",

    contributions: [
      "Designed the application architecture and relational database schema.",

      "Developed a REST API using FastAPI, Pydantic and SQLAlchemy.",

      "Implemented PostgreSQL database migrations using Alembic.",

      "Developed business rule validation for employee qualifications, availability, overlapping shifts, staffing capacity and weekly working-hour limits.",

      "Implemented a constraint optimization engine using Google OR-Tools CP-SAT.",

      "Designed optimization objectives that prioritize staffing coverage and balanced employee workloads.",

      "Implemented an optimization preview workflow that allows managers to review recommendations before applying them.",

      "Developed a responsive planning dashboard with weekly calendars, staffing metrics and employee workload visualizations.",

      "Implemented centralized exception handling and structured API error responses.",

      "Developed automated tests for scheduling rules, optimization behavior and frontend functionality.",

      "Configured separate frontend and backend CI pipelines using GitHub Actions.",
    ],

    architecture: {
      diagram: {
        src: "/images/diagrams/cleanplanner-architecture.svg",
        alt: "CleanPlanner architecture connecting the React frontend, FastAPI services, CP-SAT optimization engine and PostgreSQL database.",
        width: 1200,
        height: 900,
        caption: "High-level workforce planning and constraint optimization architecture.",
      },
      description:
        "The application follows a layered client-server architecture. A React frontend communicates with a FastAPI backend through REST endpoints. Business rule validation and optimization logic are separated from API routing and database access. The OR-Tools CP-SAT solver generates assignment recommendations based on scheduling data retrieved from PostgreSQL.",

      components: [
        "React and TypeScript frontend",
        "TanStack Query server-state management",
        "FastAPI REST API",
        "Pydantic request and response validation",
        "Scheduling business logic and validation services",
        "OR-Tools CP-SAT optimization engine",
        "SQLAlchemy ORM",
        "Alembic database migrations",
        "PostgreSQL relational database",
        "Docker development environment",
        "GitHub Actions CI pipelines",
      ],
    },

    technicalDecisions: [
      {
        title: "Constraint programming instead of generative AI",
        description:
          "Selected OR-Tools CP-SAT because workforce scheduling is a combinatorial optimization problem with explicit constraints and measurable objectives. This approach generates recommendations based on defined scheduling rules rather than probabilistic language model responses.",
      },
      {
        title: "Hard and soft constraints",
        description:
          "Separated mandatory scheduling requirements, such as employee availability, qualifications and working-hour limits, from optimization objectives such as staffing coverage and workload balance.",
      },
      {
        title: "Preservation of existing assignments",
        description:
          "Designed the optimization workflow to fill available staffing slots while preserving existing employee assignments, minimizing unnecessary changes to established schedules.",
      },
      {
        title: "Centralized business rule validation",
        description:
          "Implemented reusable validation logic to prevent invalid employee assignments and maintain scheduling consistency across application workflows.",
      },
      {
        title: "Human-in-the-loop optimization",
        description:
          "Separated recommendation generation from applying scheduling changes, allowing managers to review proposed assignments and their impact on employee workloads before accepting them.",
      },
      {
        title: "Consistent working-hour calculations",
        description:
          "Implemented timezone-aware scheduling and weekly workload calculations using UTC timestamps and Europe/Helsinki calendar boundaries.",
      },
      {
        title: "Structured API error handling",
        description:
          "Implemented domain-specific exceptions and centralized exception handlers to provide consistent, machine-readable responses for scheduling conflicts and missing resources.",
      },
      {
        title: "Pragmatic application architecture",
        description:
          "Separated API routing, business logic, optimization, database models and frontend presentation without introducing unnecessary infrastructure or architectural complexity.",
      },
    ],

    results: [
      "Delivered a functional browser-based workforce planning demo.",

      "Implemented automated employee assignment recommendations based on explicit scheduling constraints.",

      "Enabled managers to compare existing schedules with proposed assignments before applying changes.",

      "Provided visibility into staffing coverage, unfilled shifts and employee workloads.",

      "Implemented automated verification of scheduling rules and optimization behavior.",

      "Established a maintainable foundation for extending workforce planning functionality.",
    ],
  },
} as const satisfies Project;
