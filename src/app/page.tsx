import Shell from "@/components/Shell";
import HomeBody from "@/content/HomeBody";
import { JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, faqPage, organization, offers, DOMAIN, ORG_ID } from "@/lib/seo";
import site from "@/data/site.json";

const title = "TELES ADS | Telegram Advertising & Growth Agency";
const description = "Telegram advertising and growth agency for forex, binary, crypto and signal channels: Telegram Ads, Meta, Google, creative and bots. From $359.";
export const metadata = buildMetadata({ path: "/", title, description });

export default function Home() {
  const professional = {
    "@type": "ProfessionalService", "@id": `${DOMAIN}/#service`, name: "TELES ADS", url: `${DOMAIN}/`, image: `${DOMAIN}/assets/og-image.jpg`,
    email: "work@telesads.com", priceRange: "$359 – $1,869", areaServed: organization.areaServed, parentOrganization: { "@id": ORG_ID },
    hasOfferCatalog: offers, description: organization.description,
  };
  return (
    <Shell page="home">
      <JsonLd data={graph(professional, webpage("/", title, description), faqPage(site.homeFaqs))} />
      <HomeBody />
    </Shell>
  );
}
