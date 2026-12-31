import fs from "fs";
import path from "path";
import Shell from "@/components/Shell";
import { Faq, JsonLd } from "@/components/ui";
import { buildMetadata, faqPage, graph, type Json } from "@/lib/seo";
import CaseStudiesClient from "./CaseStudiesClient";
import ld from "@/content/case-studies-ld.json";
import pageFaqs from "@/data/pageFaqs.json";
import { small } from "@/lib/small";
import "./tcs.css";

const title = "Case Studies | Telegram Channels Grown by TELES ADS";
const description = "52 Telegram channels, 10.63M combined subscribers: before and after results for Quotex, Pocket Option Winners, Cointelegraph and more.";
export const metadata = buildMetadata({ path: "/case-studies", title, description });

// Server-rendered once: the agent build markup goes into the HTML a single
// time (no client-component prop, so no duplicated RSC flight payload).
const markup = fs.readFileSync(path.join(process.cwd(), "src/content/case-studies-markup.html"), "utf8")
  // Cards show the screenshots small, so phones get a small copy; the enlarged view (data-full) opens the original.
  .replace(/<img src="(\/assets\/clients\/[^"]+\.jpg)"([^>]*?width="(\d+)")/g, (all, src, rest, w) => {
    const s = small(src, "(max-width: 560px) 36vw, (max-width: 900px) 42vw, 260px", Number(w));
    return s.srcSet ? `<img srcset="${s.srcSet}" sizes="${s.sizes}" src="${src}"${rest}` : all;
  });

export default function CaseStudiesPage() {
  return (
    <Shell page="work" path="/case-studies/">
      <JsonLd data={graph(...((ld as { "@graph": Json[] })["@graph"]))} />
      <JsonLd data={faqPage(pageFaqs["case-studies"])} />
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <CaseStudiesClient />
      <Faq faqs={pageFaqs["case-studies"]} />
    </Shell>
  );
}
