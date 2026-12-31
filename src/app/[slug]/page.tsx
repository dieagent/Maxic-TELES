import { notFound } from "next/navigation";
import Shell from "@/components/Shell";
import SeoPage, { type ContentPage } from "@/components/SeoPage";
import TonyStage from "@/components/TonyStage";
import CaseStudy from "@/components/CaseStudy";
import { Faq, JsonLd, clientBySlug } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb, service, faqPage, article, tonyApp, ORG_ID } from "@/lib/seo";
import pages from "@/data/pages.json";
import site from "@/data/site.json";

/* One route for every top-level content page:
   landing pages (/forex-ads …), /services, /sectors and case studies (/work-quotex …). */
type Params = { params: Promise<{ slug: string }> };
const content = pages as ContentPage[];

/* Service schema only on real service, niche and market pages (Phase 4 step 4).
   Guides, the pricing page, /tony-ai and privacy-policy stay plain WebPages. */
const SERVICE_SLUGS = new Set([
  "telegram-advertising", "telegram-channel-promotion", "telegram-bot-development",
  "trading-ads", "forex-ads", "crypto-ads", "binary-trading-ads", "quotex-ads", "pocket-option-ads",
  "telegram-advertising-agency-india", "telegram-advertising-agency-uae",
  "meta-instagram-advertising", "automation-ai", "creative-studio", "creators-brands",
]);
const findPage = (slug: string) => content.find((p) => p.slug === slug);
const findCase = (slug: string) => (slug.startsWith("work-") ? site.cases.find((c) => `work-${c.slug}` === slug) : undefined);

export const dynamicParams = false;
export function generateStaticParams() {
  return [...content.map((p) => ({ slug: p.slug })), ...site.cases.map((c) => ({ slug: `work-${c.slug}` }))];
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const cs = findCase(slug);
  if (cs) return buildMetadata({ path: `/${slug}`, title: `${clientBySlug(cs.slug).name}: ${(cs as { headline?: string }).headline ?? "Telegram growth"} | TELES ADS`, description: cs.description, type: "article" });
  const p = findPage(slug);
  return p ? buildMetadata({ path: `/${slug}`, title: p.title, description: p.description }) : {};
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const path = `/${slug}`;
  const cs = findCase(slug);
  if (cs) {
    const name = clientBySlug(cs.slug).name;
    const caseFaqs = (cs as { faqs?: { q: string; a: string }[] }).faqs ?? [];
    return (
      <Shell page="case" path={path}>
        <JsonLd data={graph(webpage(path, cs.title, cs.description), article(path, `${name}: Telegram growth case study`, cs.description, `/assets/cases/hero-${cs.slug}.jpg`, "2026-10-15", "Article", { about: name }),
          breadcrumb([["Home", "/"], ["Work", "/work"], [name, path]]), ...(caseFaqs.length ? [faqPage(caseFaqs)] : []))} />
        <CaseStudy data={cs} />
        {caseFaqs.length > 0 && <Faq faqs={caseFaqs} />}
      </Shell>
    );
  }
  const p = findPage(slug);
  if (!p) notFound();
  const isHub = slug === "services" || slug === "sectors";
  const nodes = [
    webpage(path, p.title, p.description, slug === "sectors" ? "CollectionPage" : "WebPage"),
    ...(SERVICE_SLUGS.has(slug) ? [service(path, p.h1, p.short ?? p.kicker, p.description)] : []),
    breadcrumb([["Home", "/"], [p.short ?? p.kicker, path]]),
    ...(p.faqs.length ? [faqPage(p.faqs)] : []),
    ...(slug === "tony-ai" ? [tonyApp] : []),
    ...(slug === "services" ? [{
      "@type": "ItemList", name: "TELES ADS services",
      itemListElement: ["Telegram Advertising", "Meta & Instagram Advertising", "Google Advertising", "Creative Services", "Telegram Growth Consulting", "Telegram Bot Development", "Automation & AI"]
        .map((name, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name, provider: { "@id": ORG_ID } } })),
    }] : []),
  ];
  return (
    <Shell page="seo" current={slug === "services" ? "/services" : undefined} path={path}>
      <JsonLd data={graph(...nodes)} />
      <SeoPage page={p} stage={slug === "tony-ai" ? <TonyStage /> : undefined} />
    </Shell>
  );
}
