import type { MetadataRoute } from "next";
import { projects } from "@/app/data/portfolio";
import { articles } from "@/app/data/writing";
import { getSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: project.featured ? 0.8 : 0.6,
    })),
    ...articles.map((article) => ({
      url: `${siteUrl}/writing/${article.slug}`,
      lastModified: article.published,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
