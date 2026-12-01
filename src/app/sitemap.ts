import type { MetadataRoute } from "next";
import { DOMAIN } from "@/lib/seo";
import pages from "@/data/pages.json";
import posts from "@/data/posts.json";
import site from "@/data/site.json";

const UPDATED = new Date("2026-12-01");

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: DOMAIN + path, lastModified: UPDATED, changeFrequency, priority });
  return [
    entry("/", 1, "weekly"), entry("/services", 0.9), entry("/work", 0.8), entry("/about", 0.6), entry("/contact", 0.9), entry("/sectors", 0.7), entry("/blog", 0.7, "weekly"),
    ...site.cases.map((c) => entry(`/work-${c.slug}`, 0.7)),
    ...pages.filter((p) => p.slug !== "services" && p.slug !== "sectors").map((p) => entry(`/${p.slug}`, 0.8)),
    ...posts.map((p) => entry(`/blog/${p.slug}`, 0.6)),
  ];
}
