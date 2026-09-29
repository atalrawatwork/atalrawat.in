import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog";
import { SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools";

type Freq = "weekly" | "monthly" | "yearly";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: Freq, lastModified: Date = now) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/services", 0.9, "monthly"),
    page("/tools", 0.9, "weekly"),
    ...TOOLS.map((t) => page(`/tools/${t.slug}`, 0.8, "monthly")),
    page("/blog", 0.8, "weekly"),
    ...POSTS.map((p) => page(`/blog/${p.slug}`, 0.7, "monthly", new Date(p.date))),
    page("/about", 0.7, "monthly"),
    page("/contact", 0.7, "monthly"),
    page("/privacy-policy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
    page("/disclaimer", 0.3, "yearly"),
  ];
}
