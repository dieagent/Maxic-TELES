import Shell from "@/components/Shell";
import HomeBody from "@/content/HomeBody";
import { JsonLd } from "@/components/ui";
import { buildMetadata, graph, webpage, faqPage, organization, offers, DOMAIN, ORG_ID, type Json } from "@/lib/seo";
import site from "@/data/site.json";

const title = "TELES ADS | Telegram Advertising & Growth Agency";
const description = "Teles Ads is a Telegram-first ad agency running Forex, crypto and trading-channel campaigns in India, the UAE and worldwide, from $359.";
export const metadata = buildMetadata({ path: "/", title, description });

/* Service + Offer nodes (Phase 4 GEO graph, matches ai/service.json) */
const serviceNodes: Json[] = [
  { name: "Telegram advertising", description: "Official Telegram Ads campaigns and direct channel placements, managed end to end.", url: `${DOMAIN}/telegram-advertising` },
  { name: "Telegram channel promotion", description: "Paid and organic placement programmes that grow Telegram channels with real members.", url: `${DOMAIN}/telegram-channel-promotion` },
  { name: "Telegram bot development", description: "Custom bots for onboarding, lead collection and support.", url: `${DOMAIN}/telegram-bot-development` },
  { name: "Meta & Instagram advertising", description: "Meta and Instagram campaigns that support Telegram-first funnels.", url: `${DOMAIN}/services` },
  { name: "Google Ads", description: "Search and YouTube campaigns alongside Telegram acquisition.", url: `${DOMAIN}/services` },
  { name: "Ad creative & landing pages", description: "Ad copy, static and motion creative, and landing pages built for campaign goals.", url: `${DOMAIN}/services` },
  { name: "Growth consulting & automation", description: "Audience research, funnel planning, automation and AI workflows for client teams.", url: `${DOMAIN}/services` },
].map((s) => ({ "@type": "Service", serviceType: s.name, provider: { "@id": ORG_ID }, areaServed: organization.areaServed, ...s }));

const offerNodes: Json[] = [
  { name: "Starter package", price: "359", description: "3-day campaign: 3 Telegram campaigns with 40-80K target reach each, 2 Instagram ads, 1 banner ad, ad spend included" },
  { name: "Growth package", price: "1159", description: "2-week engagement, ad spend included" },
  { name: "Pro package", price: "1399", description: "3-week engagement, ad spend included" },
  { name: "Elite package", price: "1869", description: "monthly retainer, ad spend included" },
].map((o) => ({ "@type": "Offer", priceCurrency: "USD", availability: "https://schema.org/InStock", offeredBy: { "@id": ORG_ID }, ...o }));

export default function Home() {
  const professional = {
    "@type": "ProfessionalService", "@id": `${DOMAIN}/#service`, name: "TELES ADS", url: `${DOMAIN}/`, image: `${DOMAIN}/assets/og-image.jpg`,
    email: "work@telesads.com", priceRange: "$359 – $1,869", areaServed: organization.areaServed, parentOrganization: { "@id": ORG_ID },
    hasOfferCatalog: offers, description: organization.description,
  };
  return (
    <Shell page="home" path="/">
      <JsonLd data={graph(professional, webpage("/", title, description), faqPage(site.homeFaqs), ...serviceNodes, ...offerNodes)} />
      <HomeBody />
    </Shell>
  );
}
