import type { Project } from "@/features/projects/types/project";

export const saveit = {
  slug: "saveit",
  title: "SaveIt — Intelligent Receipt Management",

  summary:
    "A receipt management application that uses optical character recognition to extract structured purchase information from receipt images, enabling users to manage, search and export their expenses digitally.",

  category: "full-stack",
  type: "group-project",
  role: "Full-Stack Developer — Backend & OCR Focus",

  technologies: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "PostgreSQL",
    "Tesseract OCR",
    "JWT",
    "JUnit",
    "GitHub Actions",
    "Render",
  ],

  featured: true,
  published: true,
  displayOrder: 3,

  coverImage: {
    src: "/images/projects/saveit/cover.png",
    alt: "SaveIt receipt management dashboard",
    width: 1920,
    height: 1080,
  },

  screenshots: [
    {
      src: "/images/projects/saveit/parsed_receipt.png",
      alt: "Structured information extracted from a receipt",
      width: 1920,
      height: 1080,
      caption: "Extracted receipt information available for user review and correction.",
    },
  ],

  caseStudy: {
    problem:
      "Managing physical receipts and manually recording purchase information is time-consuming. Receipt layouts vary between retailers, making automated extraction of accurate purchase information a challenging technical problem.",

    solution:
      "Developed a web application that converts receipt images into structured digital records using OCR and receipt-specific parsing logic. Users can upload receipts, review extracted information, correct inaccuracies, search stored receipts and export their purchase data.",

    contributions: [
      "Developed backend functionality using Java and Spring Boot.",

      "Implemented REST API endpoints for receipt management.",

      "Integrated Tesseract OCR for extracting text from receipt images.",

      "Developed image preprocessing functionality to support OCR text extraction.",

      "Designed receipt parsing logic adapted to Finnish retail receipt formats.",

      "Implemented JWT-based authentication and user-specific receipt access.",

      "Developed centralized exception handling and structured API error responses.",

      "Implemented CSV export functionality for stored receipt information.",

      "Developed automated tests for receipt parsing and backend functionality.",

      "Configured backend CI workflows using GitHub Actions.",

      "Contributed to application deployment using Render.",
    ],

    architecture: {
      diagram: {
        src: "/images/diagrams/saveit-architecture.svg",
        alt: "SaveIt architecture connecting the React frontend, Spring Boot backend, OCR processing pipeline and PostgreSQL database.",
        width: 1200,
        height: 900,
        caption: "High-level application architecture and receipt processing pipeline.",
      },
      description:
        "The application follows a client-server architecture with a React frontend, Spring Boot REST API and PostgreSQL database. Receipt processing is divided into image preprocessing, OCR text extraction and structured data parsing. Authentication and user-specific access controls protect stored receipt information.",

      components: [
        "React and TypeScript frontend",
        "Spring Boot REST API",
        "Spring Security and JWT authentication",
        "Receipt management service",
        "Image preprocessing service",
        "Tesseract OCR integration",
        "Receipt parsing service",
        "Spring Data JPA",
        "PostgreSQL relational database",
        "CSV export functionality",
        "GitHub Actions CI",
        "Render hosting",
      ],
    },

    technicalDecisions: [
      {
        title: "Separation of OCR and parsing",
        description:
          "Separated raw text extraction from structured receipt parsing to keep image processing, OCR integration and receipt interpretation independently maintainable.",
      },
      {
        title: "Image preprocessing",
        description:
          "Introduced image preprocessing techniques such as grayscale conversion to support text recognition and reduce unnecessary visual information before OCR processing.",
      },
      {
        title: "Receipt-specific parsing",
        description:
          "Developed parsing rules adapted to Finnish receipt formats, accounting for variations in retailer layouts, date formats and monetary values.",
      },
      {
        title: "User-scoped data access",
        description:
          "Implemented authenticated receipt operations that restrict users to their own stored receipt information.",
      },
      {
        title: "Manual correction of extracted information",
        description:
          "Allowed users to review and edit extracted receipt information because OCR and rule-based parsing cannot guarantee complete accuracy across all receipt formats.",
      },
      {
        title: "Centralized exception handling",
        description:
          "Implemented consistent API error handling to separate application error responses from individual controller implementations.",
      },
      {
        title: "Automated parsing verification",
        description:
          "Developed automated tests covering receipt parsing scenarios to identify regressions when modifying extraction rules.",
      },
      {
        title: "Portable data export",
        description:
          "Implemented CSV export to allow users to transfer structured receipt information into spreadsheet applications and external analysis tools.",
      },
    ],

    results: [
      "Delivered a functional receipt management application as a collaborative software development project.",

      "Implemented an end-to-end receipt processing workflow from image upload to structured data storage.",

      "Enabled users to review, edit and search their digital receipts.",

      "Implemented automated parsing tests for Finnish receipt formats.",

      "Provided authenticated access to user-specific receipt information.",

      "Enabled CSV export for external expense analysis.",

      "Established a deployed application with automated backend CI workflows.",
    ],
  },
} as const satisfies Project;
