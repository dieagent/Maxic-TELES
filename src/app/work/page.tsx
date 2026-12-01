import Shell from "@/components/Shell";
import WorkBody from "@/content/WorkBody";
import { JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb } from "@/lib/seo";

const title = "Work | Telegram Channels Grown by TELES ADS";
const description = "Forex, binary, crypto and signal channels TELES ADS has run campaigns for, with before and after screenshots and case studies.";
export const metadata = buildMetadata({ path: "/work", title, description });

export default function Work() {
  return (
    <Shell page="work" current="/work">
      <JsonLd data={graph(webpage("/work", title, description, "CollectionPage"), breadcrumb([["Home", "/"], ["Work", "/work"]]))} />
      <WorkBody />
    </Shell>
  );
}
