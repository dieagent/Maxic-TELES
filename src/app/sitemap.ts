import type { MetadataRoute } from "next";
import pages from "@/data/pages.json";
import intl from "@/data/pages-intl.json";
import posts from "@/data/posts.json";
import site from "@/data/site.json";
import dates from "@/data/dates.json";
import { intlImage } from "@/lib/intl";

/* Build-time sitemap (Phase 3): generated from the same data that builds the
   pages, with per-URL lastmod from src/data/dates.json (last real git change).
   Re-run `node scripts/sitemap-dates.mjs` whenever data or routes change. */

type Entry = MetadataRoute.Sitemap[number];

const FALLBACK = process.env.SITEMAP_FALLBACK_DATE ?? "2026-12-20";
const lastmod = (path: string): string => (dates as Record<string, string>)[path] ?? FALLBACK;

/* The share image of a page, the same file its og:image points to. */
const ogName = (path: string): string => path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replace(/^blog\//, "").replace(/^work-/, "cs-");

const entry = (path: string, priority: number, freq: "weekly" | "monthly"): Entry => ({
  url: `https://telesads.com${path}`,
  lastModified: lastmod(path),
  changeFrequency: freq,
  images: [`https://telesads.com/assets/og/og-${ogName(path)}.jpg`],
  priority,
});

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed: Entry[] = [
    entry("/", 1.0, "weekly"),
    entry("/about/", 0.5, "monthly"),
    entry("/work/", 0.7, "monthly"),
    entry("/case-studies/", 0.6, "monthly"),
    entry("/blog/", 0.8, "weekly"),
    entry("/contact/", 0.9, "monthly"),
  ];
  const pageUrls: Entry[] = (pages as { slug: string }[]).map((p) =>
    entry(`/${p.slug}/`, p.slug === "privacy-policy" ? 0.3 : 0.8, "monthly"),
  );
  const postUrls: Entry[] = (posts as { slug: string }[]).map((p) =>
    entry(`/blog/${p.slug}/`, 0.6, "monthly"),
  );
  const caseUrls: Entry[] = (site.cases as { slug: string }[]).map((c) =>
    entry(`/work-${c.slug}/`, 0.7, "monthly"),
  );
  const intlUrls: Entry[] = (intl as { dir: string; slug: string }[]).map((p) =>
    ({ ...entry(`/${p.dir}/${p.slug}/`, 0.8, "monthly"), images: [`https://telesads.com${intlImage(p.dir, p.slug)}`] }),
  );
  return [...fixed, ...pageUrls, ...intlUrls, ...postUrls, ...caseUrls];
}
