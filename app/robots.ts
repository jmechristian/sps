import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const publicRule = {
  allow: "/",
  disallow: ["/registrants/", "/api/", "/email-preview"],
};

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...publicRule },
      { userAgent: "Googlebot", ...publicRule },
      { userAgent: "Bingbot", ...publicRule },
      { userAgent: "GPTBot", ...publicRule },
      { userAgent: "ChatGPT-User", ...publicRule },
      { userAgent: "OAI-SearchBot", ...publicRule },
      { userAgent: "ClaudeBot", ...publicRule },
      { userAgent: "Claude-User", ...publicRule },
      { userAgent: "anthropic-ai", ...publicRule },
      { userAgent: "Google-Extended", ...publicRule },
      { userAgent: "PerplexityBot", ...publicRule },
      { userAgent: "Applebot", ...publicRule },
      { userAgent: "Applebot-Extended", ...publicRule },
      { userAgent: "Amazonbot", ...publicRule },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
