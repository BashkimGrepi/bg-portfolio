import { siteConfig } from "@/config/site";

interface Profile {
  name: string;
  title: string;
  headline: string;
  introduction: string;
  location: string;
  portrait: {
    src: string;
    alt: string;
  };
  education: {
    institution: string;
    degree: string;
    specialization: string;
    startYear: number;
    status: string;
  };
  languages: {
    name: string;
    proficiency: string;
  }[];
  interests: string[];
  professionalFocus: readonly string[];
}

export const profile = {
  name: siteConfig.name,
  title: siteConfig.title,
  headline: siteConfig.headline,

  introduction:
    "I design and build reliable software, from backend architecture and databases to modern user interfaces and intelligent applications.",

  location: "Finland",

  portrait: {
    src: "/images/profile/professional_portrait.png",
    alt: `Portrait of ${siteConfig.name}`,
  },

  education: {
    institution: "Haaga-Helia University of Applied Sciences",
    degree: "Bachelor of Business Administration",
    specialization: "Business Information Technology",
    startYear: 2024,
    status: "Final-year student",
  },

  languages: [
    { name: "Finnish", proficiency: "Native" },
    { name: "English", proficiency: "Professional" },
    { name: "Albanian", proficiency: "Native" },
  ],
  professionalFocus: ["Backend Engineering", "Full-Stack Development", "AI Engineering"],
  interests: [
    "Backend Architecture",
    "AI Engineering",
    "System Design",
    "Cloud Computing",
    "Constraint Optimization",
    "Retrieval-Augmented Generation",
    "Data Engineering",
  ],
} as const satisfies Profile;
