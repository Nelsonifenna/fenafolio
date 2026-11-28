import type { MetadataRoute } from "next";
import { site, navigation } from "@/data/site";
import { caseStudyProjects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navigation.map((item) => ({
    url: `${site.url}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));

  // Placeholder case studies are excluded until they contain real content.
  const caseStudies = caseStudyProjects
    .filter((p) => !p.placeholder)
    .map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    }));

  return [...pages, ...caseStudies];
}
