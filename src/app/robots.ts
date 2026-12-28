import { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/data/hijabVariants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-Web",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${BRAND_CONFIG.siteUrl}/sitemap.xml`,
    host: BRAND_CONFIG.siteUrl,
  };
}
