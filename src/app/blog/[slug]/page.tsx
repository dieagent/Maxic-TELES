import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import SeoPage, { type ContentPage } from "@/components/SeoPage";
import { JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb, article } from "@/lib/seo";
import posts from "@/data/posts.json";

type Params = { params: Promise<{ slug: string }> };
const find = (slug: string) => (posts as ContentPage[]).find((p) => p.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Params) {
  const p = find((await params).slug);
  if (!p) return {};
  return buildMetadata({ path: `/blog/${p.slug}`, title: p.title, description: p.description, type: "article" });
}

export default async function Post({ params }: Params) {
  const p = find((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  return (
    <Shell page="seo">
      <JsonLd data={graph(webpage(path, p.title, p.description), article(path, p.h1, p.description, "/assets/og-image.jpg", p.date ?? "2026-09-20", "BlogPosting", { articleSection: p.category }),
        breadcrumb([["Home", "/"], ["Insights", "/blog"], [p.h1, path]]))} />
      <SeoPage page={p} />
    </Shell>
  );
}
