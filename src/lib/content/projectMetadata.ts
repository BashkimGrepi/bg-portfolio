import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { getProjectHref } from "@/lib/content/projectPresentation";

import type { Project } from "@/features/projects/types/project";

export function createProjectMetadata(project: Project): Metadata {
  const url = new URL(getProjectHref(project), siteConfig.url).toString();

  const imageUrl = new URL(project.coverImage.src, siteConfig.url).toString();

  return {
    title: project.title,
    description: project.summary,

    keywords: [
      project.title,
      ...project.technologies,
      "Software Development",
      "Technical Case Study",
      siteConfig.name,
    ],

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      url,
      siteName: siteConfig.name,

      images: [
        {
          url: imageUrl,
          width: project.coverImage.width,
          height: project.coverImage.height,
          alt: project.coverImage.alt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.name}`,
      description: project.summary,
      images: [
        {
          url: imageUrl,
          alt: project.coverImage.alt,
        },
      ],
    },
  };
}
