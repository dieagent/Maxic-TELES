import { notFound } from "next/navigation";
import ShellPtBr from "@/components/ShellPtBr";
import SeoPage, { type ContentPage } from "@/components/SeoPage";
import { JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb, faqPage } from "@/lib/seo";
import { PT_BR } from "@/lib/intl";
import intl from "@/data/pages-intl.json";

/* Pages for Brazil, in Brazilian Portuguese. */
type Params = { params: Promise<{ slug: string }> };
const content = (intl as (ContentPage & { dir: string })[]).filter((p) => p.dir === "pt-br");
const findPage = (slug: string) => content.find((p) => p.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return content.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const p = findPage((await params).slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/pt-br/${p.slug}`, title: p.title, description: p.description, image: `/assets/og/og-${p.slug}.jpg` });
  return { ...m, openGraph: { ...m.openGraph, locale: "pt_BR" } };
}

export default async function Page({ params }: Params) {
  const p = findPage((await params).slug);
  if (!p) notFound();
  const path = `/pt-br/${p.slug}`;
  return (
    <ShellPtBr>
      <JsonLd data={graph(
        { ...webpage(path, p.title, p.description), inLanguage: "pt-BR" },
        breadcrumb([["Início", "/"], [p.short ?? p.kicker, path]]),
        { ...faqPage(p.faqs), inLanguage: "pt-BR" },
      )} />
      <SeoPage page={p} ui={PT_BR} />
    </ShellPtBr>
  );
}
