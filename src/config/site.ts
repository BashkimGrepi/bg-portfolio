interface SiteConfig {
  name: string;
  initials: string;
  title: string;
  description: string;
  headline: string;
  locale: string;
  url: string;
  contact: {
    email: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  resume: {
    url: string;
    filename: string;
  };
}

export const siteConfig = {
  name: "Bashkim Grepi",
  initials: "BG",
  title: "Full-Stack Developer",
  description:
    "Full-stack developer focused on backend architecture, databases, modern web applications and AI integrations.",
  headline: "Building software. Solving problems.",
  locale: "en",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contact: {
    email: "bashkim.grepi@gmail.com",
    githubUrl: "https://github.com/BashkimGrepi",
    linkedinUrl: "https://www.linkedin.com/in/bashkim-grepi/",
  },

  resume: {
    url: "/documents/resume.pdf",
    filename: "Bashkim_Grepi_CV.pdf",
  },
} as const satisfies SiteConfig;
