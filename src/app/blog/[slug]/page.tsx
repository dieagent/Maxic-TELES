import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import SeoPage, { type ContentPage } from "@/components/SeoPage";
import { JsonLd } from "@/components/ui";
import { buildMetadata, lastChanged, graph, webpage, breadcrumb, article, faqPage } from "@/lib/seo";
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
  const base = buildMetadata({ path: `/blog/${p.slug}`, title: p.title, description: p.description, type: "article" });
  return { ...base, other: { ...(base.other ?? {}), author: "TELES ADS Editorial" } };
}

export default async function Post({ params }: Params) {
  const p = find((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const published = p.date ?? "2026-09-20";
  return (
    <Shell page="seo" path={path}>
      {/* React 19 hoists these into <head> */}
      <meta name="author" content="TELES ADS Editorial" />
      <meta property="article:published_time" content={published} />
      <meta property="article:modified_time" content={lastChanged(path)} />
      <JsonLd data={graph(webpage(path, p.title, p.description), article(path, p.h1, p.description, `/assets/og/og-${p.slug}.jpg`, published, "BlogPosting", { articleSection: p.category }),
        breadcrumb([["Home", "/"], ["Insights", "/blog"], [p.h1, path]]), ...(p.faqs?.length ? [faqPage(p.faqs)] : []))} />
      <SeoPage page={p} />
    </Shell>
  );
}
