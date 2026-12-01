import Shell from "@/components/Shell";
import AboutBody from "@/content/AboutBody";
import { JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb } from "@/lib/seo";

const title = "About TELES ADS | Telegram Advertising Agency since 2024";
const description = "TELES ADS started in August 2024 as a Telegram channel running ads for trading communities and grew into a Telegram-first growth agency, with representation in India and the UAE.";
export const metadata = buildMetadata({ path: "/about", title, description });

export default function About() {
  return (
    <Shell page="about" current="/about">
      <JsonLd data={graph(webpage("/about", title, description, "AboutPage"), breadcrumb([["Home", "/"], ["About", "/about"]]))} />
      <AboutBody />
    </Shell>
  );
}
