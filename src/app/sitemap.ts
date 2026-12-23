import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    {
      url: siteUrl,
      lastModified: "2026-12-23",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/projects/nexflow`,
      lastModified: "2026-12-23",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
