import { notFound } from "next/navigation";
import ShellIntl from "./ShellIntl";
import SeoPage, { type ContentPage } from "./SeoPage";
import { JsonLd } from "./ui";
import { buildMetadata, graph, webpage, breadcrumb, faqPage } from "@/lib/seo";
import { FRAMES } from "@/lib/frames";
import { intlImage } from "@/lib/intl";
import intl from "@/data/pages-intl.json";

/* Pages in a language folder (/pt-br/, /nl/, /ar/, /ua/). Each folder has a small route file that uses these. */
const pagesOf = (dir: string) => (intl as (ContentPage & { dir: string })[]).filter((p) => p.dir === dir);
const findPage = (dir: string, slug: string) => pagesOf(dir).find((p) => p.slug === slug);

export const intlParams = (dir: string) => pagesOf(dir).map((p) => ({ slug: p.slug }));

export function intlMetadata(dir: string, slug: string) {
  const p = findPage(dir, slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/${dir}/${p.slug}`, title: p.title, description: p.description, image: intlImage(dir, p.slug) });
  return { ...m, openGraph: { ...m.openGraph, locale: FRAMES[dir].locale } };
}

export default function IntlPage({ dir, slug }: { dir: string; slug: string }) {
  const p = findPage(dir, slug);
  if (!p) notFound();
  const path = `/${dir}/${p.slug}`;
  const f = FRAMES[dir];
  return (
    <ShellIntl frame={f} path={path}>
      <JsonLd data={graph(
        { ...webpage(path, p.title, p.description), inLanguage: f.lang },
        breadcrumb([[f.ui.home, "/"], [p.short ?? p.kicker, path]]),
        { ...faqPage(p.faqs), inLanguage: f.lang },
      )} />
      <SeoPage page={p} ui={f.ui} />
    </ShellIntl>
  );
}
