import type { Project } from "@/features/projects/types/project";

export const yokoris = {
  slug: "yokoris",
  title: "Workforce Management Platform",

  summary:
    "A production workforce management platform developed for Helsingin NMKY's Yökoris operations, centralizing event scheduling, employee assignments, attendance tracking and operational reporting.",

  category: "full-stack",
  type: "production",
  role: "Full-Stack Developer",

  technologies: [
    "TypeScript",
    "NestJS",
    "React",
    "Vite",
    "Tailwind CSS",
    "PostgreSQL",
    "Prisma",
    "Docker",
    "Azure",
    "GitHub Actions",
  ],

  featured: true,
  published: true,
  displayOrder: 1,

  coverImage: {
    src: "/images/projects/yokoris/cover.png",
    alt: "Workforce management dashboard",
    width: 1920,
    height: 1080,
  },

  screenshots: [
    {
      src: "/images/projects/yokoris/hours-yokoris.png",
      alt: "Administrative working-hour reporting interface",
      width: 1920,
      height: 1080,
      caption: "Administrative reporting with working-hour calculations and exports.",
    },
    {
      src: "/images/projects/yokoris/edit_assignments.png",
      alt: "Edit / create assignments interface",
      width: 1920,
      height: 1080,
      caption: "Edit and create employee assignments for events in a hourly schedule.",
    },
    {
      src: "/images/projects/yokoris/analytics_yokoris.png",
      alt: "Analytics dashboard interface",
      width: 1920,
      height: 1080,
      caption: "Analytics dashboard with operational insights and reporting.",
    },

    // mobile
    {
      src: "/images/projects/yokoris/yokoris-mobile-homepage.png",
      alt: "Mobile homepage interface",
      width: 1080,
      height: 1080,
      caption: "Mobile homepage with quick access to scheduling and assignments.",
    },
    {
      src: "/images/projects/yokoris/hours-mobile.png",
      alt: "Mobile working-hour inspection interface",
      width: 1080,
      height: 1080,
      caption: "Mobile interface for inspecting and reporting working hours.",
    },
    {
      src: "/images/projects/yokoris/event_report.png",
      alt: "Mobile event report interface",
      width: 1080,
      height: 1080,
      caption: "Mobile interface for inspecting and reporting event details.",
    },
  ],

  caseStudy: {
    problem:
      "Managing seasonal operations involving approximately 50–60 employees, multiple managers and recurring events across numerous locations requires coordination between scheduling, employee availability, attendance and working-hour reporting.",

    solution:
      "Developed a centralized, role-based web application that supports the complete operational workflow, from event planning and employee assignments to attendance confirmation and administrative reporting.",

    contributions: [
      "Designed the relational database schema and application architecture.",

      "Developed REST API endpoints using NestJS, Prisma and PostgreSQL.",

      "Implemented JWT authentication and role-based access control for administrators, managers and workers.",

      "Built responsive user interfaces for event scheduling, employee assignments and operational management.",

      "Implemented drag-and-drop scheduling, open shift claiming and cancellation request workflows.",

      "Developed attendance confirmation, event reporting and working-hour calculations.",

      "Implemented administrative reporting with CSV and Excel exports.",

      "Containerized and deployed the application to Azure using Docker.",

      "Configured GitHub Actions workflows for automated builds and deployment.",
    ],

    architecture: {
      diagram: {
        src: "/images/diagrams/yokoris-architecture.svg",
        alt: "Yökoris architecture connecting the React frontend, NestJS backend, Prisma ORM and PostgreSQL database, with Azure deployment.",
        width: 1200,
        height: 900,
        caption: "High-level system architecture and deployment infrastructure.",
      },
      description:
        "The application follows a client-server architecture with a React frontend, a modular NestJS backend and a PostgreSQL relational database. Prisma provides type-safe database access, while authentication and authorization protect role-specific operations.",

      components: [
        "React and TypeScript frontend",
        "NestJS modular REST API",
        "JWT authentication and role-based authorization",
        "Prisma ORM and database migrations",
        "PostgreSQL relational database",
        "Docker containerization",
        "Azure hosting",
        "GitHub Actions CI/CD",
      ],
    },

    technicalDecisions: [
      {
        title: "Modular backend architecture",
        description:
          "Organized backend functionality into domain-specific NestJS modules to separate responsibilities and improve maintainability.",
      },
      {
        title: "Relational data modeling",
        description:
          "Used PostgreSQL to model relationships between users, events, assignments, employee availability, cancellation requests and operational reports.",
      },
      {
        title: "Role-based access control",
        description:
          "Separated administrator, manager and worker permissions to ensure users can only access functionality appropriate to their operational responsibilities.",
      },
      {
        title: "Explicit operational workflows",
        description:
          "Modeled event and assignment statuses explicitly to support scheduling, cancellation, attendance confirmation and reporting workflows.",
      },
      {
        title: "Consistent timezone handling",
        description:
          "Stored timestamps in UTC and presented operational dates and times using the Europe/Helsinki timezone.",
      },
      {
        title: "Mobile-first employee experience",
        description:
          "Designed worker and manager interfaces for mobile use while providing administrators with desktop-oriented scheduling and reporting tools.",
      },
      {
        title: "Automated deployment",
        description:
          "Used Docker and GitHub Actions to create a repeatable application build and Azure deployment workflow.",
      },
    ],

    results: [
      "Delivered a functional application for real operational use.",

      "Centralized event planning, employee assignments and attendance management.",

      "Supported role-specific workflows for administrators, managers and workers.",

      "Enabled working-hour reporting and funding-based administrative exports.",

      "Established a containerized deployment workflow for ongoing maintenance and development.",
    ],
  },
} as const satisfies Project;
