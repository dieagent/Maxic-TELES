import Shell from "@/components/Shell";
import AboutBody from "@/content/AboutBody";
import { Faq, JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb, faqPage } from "@/lib/seo";
import pageFaqs from "@/data/pageFaqs.json";

const title = "About TELES ADS | Telegram Advertising Agency since 2024";
const description = "TELES ADS started in August 2024 as a Telegram channel running ads for trading communities and grew into a Telegram-first agency with teams in India & the UAE.";
export const metadata = buildMetadata({ path: "/about", title, description });

export default function About() {
  return (
    <Shell page="about" current="/about" path="/about/">
      <JsonLd data={graph(webpage("/about", title, description, "AboutPage"), breadcrumb([["Home", "/"], ["About", "/about"]]), faqPage(pageFaqs.about),
        { "@type": "Person", "@id": "https://telesads.com/#shah-tosif", name: "Shah Tosif", jobTitle: "Founder", url: "https://telesads.com/about/", sameAs: ["https://t.me/irugy"], worksFor: { "@id": "https://telesads.com/#organization" },
          image: "https://telesads.com/team/teles-team-shah-tosif-founder-512.webp",
          description: "Founder of TELES ADS, a Telegram-first advertising agency serving India, the UAE and clients worldwide." })} />
      <AboutBody />
      <Faq faqs={pageFaqs.about} />
    </Shell>
  );
}
