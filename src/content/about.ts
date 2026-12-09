import type { AboutContent } from "@/features/about/types/about";

export const aboutContent: AboutContent = {
  heading: "The developer behind the code.",

  introduction:
    "I'm a full-stack developer and final-year Business Information Technology student at Haaga-Helia University of Applied Sciences, with a particular interest in backend engineering, databases and intelligent software applications.",

  story: {
    heading: "From learning to building.",

    paragraphs: [
      "My journey into software development began with an interest in understanding how software systems work and how technology can solve practical problems.",

      "During my studies at Haaga-Helia, I developed a foundation in programming, relational databases, software architecture and web development. I have since applied this knowledge to increasingly complex software projects.",

      "My experience includes developing a production workforce management platform, building an OCR-powered receipt management application and implementing a workforce planning assistant using mathematical optimization.",

      "I am particularly interested in the intersection of backend engineering, data and artificial intelligence. My goal is to develop reliable software that combines sound engineering practices with practical business value.",
    ],
  },

  timeline: [
    {
      id: "education",
      period: "2024 — Present",
      title: "Software Development Studies",
      description:
        "Building a foundation in programming, databases, software development and business information technology at Haaga-Helia University of Applied Sciences.",
    },
    {
      id: "full-stack",
      period: "Project experience",
      title: "Full-Stack Development",
      description:
        "Developing complete web applications with modern frontend frameworks, REST APIs, relational databases and authentication.",
    },
    {
      id: "production",
      period: "Production experience",
      title: "Production Software Engineering",
      description:
        "Developing and deploying a workforce management platform for real operational use, including scheduling, role-based access control and administrative reporting.",
    },
    {
      id: "ai-engineering",
      period: "Current focus",
      title: "AI Engineering & Optimization",
      description:
        "Expanding my software engineering capabilities through constraint optimization, language model integrations, semantic search and retrieval-augmented generation.",
    },
  ],

  philosophy: {
    heading: "Simplicity. Quality. Reliability.",

    description:
      "I believe in solving practical problems through clear architecture, maintainable code, meaningful testing and pragmatic engineering decisions.",

    principles: [
      {
        id: "simplicity",
        title: "Keep it simple",
        description:
          "Prefer straightforward solutions over unnecessary abstraction and architectural complexity.",
      },
      {
        id: "maintainability",
        title: "Build for maintainability",
        description:
          "Write readable code with clear responsibilities, explicit contracts and consistent conventions.",
      },
      {
        id: "reliability",
        title: "Design for reliability",
        description:
          "Consider error handling, data integrity, validation and unexpected behavior throughout development.",
      },
      {
        id: "testing",
        title: "Verify behavior",
        description:
          "Use meaningful automated tests to protect business rules, critical workflows and application behavior.",
      },
      {
        id: "pragmatism",
        title: "Avoid overengineering",
        description:
          "Choose technologies and architectural patterns based on actual requirements rather than unnecessary complexity.",
      },
      {
        id: "learning",
        title: "Keep improving",
        description:
          "Continuously evaluate technical decisions, learn from implementation experience and expand engineering knowledge.",
      },
    ],
  },
}; 
