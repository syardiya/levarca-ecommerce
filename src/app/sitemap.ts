import { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/data/hijabVariants";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${BRAND_CONFIG.siteUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
