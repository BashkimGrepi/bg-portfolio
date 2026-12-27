import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getPublishedProjects } from "@/lib/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/about", "/contact"];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: new URL(route || "/", siteConfig.url).toString(),
  }));

  const projectPages: MetadataRoute.Sitemap = getPublishedProjects().map((project) => ({
    url: new URL(`/projects/${project.slug}`, siteConfig.url).toString(),
  }));

  return [...staticPages, ...projectPages];
}
