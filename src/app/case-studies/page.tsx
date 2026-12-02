import fs from "fs";
import path from "path";
import Shell from "@/components/Shell";
import { JsonLd } from "@/components/ui";
import { buildMetadata } from "@/lib/seo";
import CaseStudiesClient from "./CaseStudiesClient";
import ld from "@/content/case-studies-ld.json";
import "./tcs.css";

const title = "Case Studies | Telegram Channels Grown by TELES ADS";
const description = "50 Telegram channels, 10.48M combined subscribers: before and after results for Quotex, Pocket Option Winners, Cointelegraph and more.";
export const metadata = buildMetadata({ path: "/case-studies", title, description });

// Server-rendered once: the agent build markup goes into the HTML a single
// time (no client-component prop, so no duplicated RSC flight payload).
const markup = fs.readFileSync(path.join(process.cwd(), "src/content/case-studies-markup.html"), "utf8");

export default function CaseStudiesPage() {
  return (
    <Shell page="work">
      <JsonLd data={ld} />
      <div dangerouslySetInnerHTML={{ __html: markup }} />
      <CaseStudiesClient />
    </Shell>
  );
}
