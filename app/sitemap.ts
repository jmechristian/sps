import type { MetadataRoute } from "next";
import { workshops } from "@/lib/workshops";
import { SITE_URL } from "@/lib/seo";

const pages: Array<{ path: string; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; priority: number }> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/workshops", changeFrequency: "weekly", priority: 0.9 },
  { path: "/agenda", changeFrequency: "weekly", priority: 0.9 },
  { path: "/register", changeFrequency: "weekly", priority: 0.9 },
  { path: "/ecosystem", changeFrequency: "monthly", priority: 0.8 },
  { path: "/people", changeFrequency: "monthly", priority: 0.8 },
  { path: "/suppliers", changeFrequency: "monthly", priority: 0.8 },
  { path: "/map", changeFrequency: "monthly", priority: 0.7 },
  { path: "/travel", changeFrequency: "monthly", priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/speak", changeFrequency: "monthly", priority: 0.6 },
  { path: "/sponsor", changeFrequency: "monthly", priority: 0.6 },
  { path: "/my-summit", changeFrequency: "monthly", priority: 0.6 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...pages.map((page) => ({
      url: page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`,
      lastModified,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
    ...workshops.map((workshop) => ({
      url: `${SITE_URL}/workshops/${workshop.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
