import Shell from "@/components/Shell";
import { JsonLd, Swirl, Talk, Faq } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb, faqPage } from "@/lib/seo";

const title = "Ton'y Ai: the Telegram Ads Agent Made by Teles Ads";
const description = "Ton'y Ai is an AI agent from Teles Ads that plans Telegram ad campaigns by chat. See what it does, what it costs and when an agency fits better.";
export const metadata = buildMetadata({ path: "/tony-ai", title, description });

/* SoftwareApplication node per the Ton'y intro plan (25 Dec 2026). Organization keeps its @id via graph(). */
const APP = {
  "@type": "SoftwareApplication", "@id": "https://tonyads.app/#app",
  name: "Ton'y Ai", alternateName: "TonyadAi",
  url: "https://tonyads.app/", sameAs: ["https://t.me/TonyadAi"],
  description: "An AI ads agent for Telegram Ads that works inside Telegram. It suggests targeting, writes the ad, plans the budget and launches only after the user approves the preview.",
  applicationCategory: "BusinessApplication", operatingSystem: "Telegram", inLanguage: ["en", "hi"],
  publisher: { "@id": "https://telesads.org/#organization" },
};

const faqs = [
  { q: "Is Ton'y the same as Teles Agent?", a: "No. Teles Agent (@TelesAgentBot) is the agency's assistant: it answers questions about our services and takes briefs. Ton'y Ai (@TonyadAi) is a product for people who want to plan and run their own Telegram ads." },
  { q: "Does Ton'y launch ads without asking?", a: "No. Nothing launches until you approve the exact preview." },
  { q: "Which languages does Ton'y speak?", a: "The app works in English and Hindi." },
  { q: "Where can I get help with Ton'y?", a: "For Ton'y, write to support@tonyads.app. For agency work, message @TeIeAd or write to work@telesads.com." },
  { q: "Who makes Ton'y Ai?", a: "Teles Ads makes and owns Ton'y Ai. Teles Ads is a Telegram advertising agency founded by Shah Tosif in August 2024, with representation in India and the UAE." },
];

export default function TonyAi() {
  return (
    <Shell page="seo">
      <JsonLd data={graph(webpage("/tony-ai", title, description), APP, breadcrumb([["Home", "/"], ["Ton'y Ai", "/tony-ai/"]]), faqPage(faqs))} />
      <main id="main" className="page-seo">
        <section className="sp-hero" id="top">
          <Swirl />
          <nav className="sp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">Ton'y Ai</span></nav>
          <span className="pill pill--ink sp-kicker">Our AI ads agent</span>
          <h1 className="sp-title">Ton'y Ai, the Telegram ads agent made by Teles Ads</h1>
          <p className="sp-intro">Ton'y Ai is an AI ads agent for Telegram Ads. It works inside Telegram as a bot and mini app. You describe what you want to promote, and Ton'y suggests the targeting, writes the ad, plans the budget and shows you a preview. It launches the campaign only after you approve that preview.</p>
          <p className="sp-ctarow" style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 8 }}>
            <Talk label="Open tonyads.app ↗" href="https://tonyads.app/" />
            <Talk label="Ask the agency for a free channel audit" href="/contact/" light />
          </p>
        </section>

        <section className="sp-body">
          <div className="sp-content">
            <h2 className="sp-h2" id="who-makes"><span className="sp-n">01</span>Who makes Ton'y Ai?</h2>
            <p className="sp-p">Teles Ads makes and owns Ton'y Ai. Teles Ads is a Telegram advertising agency founded by Shah Tosif in August 2024, with representation in India and the UAE.</p>

            <h2 className="sp-h2" id="what-it-does"><span className="sp-n">02</span>What does Ton'y do?</h2>
            <ul className="sp-list">
              <li>Reads your public Telegram channel to learn its topic.</li>
              <li>Suggests countries, languages, topics, channels and search keywords.</li>
              <li>Writes several versions of the ad.</li>
              <li>Shows the ad, targeting, budget and days on one card.</li>
              <li>Launches the campaign after you approve it. Telegram reviews every ad before it runs.</li>
              <li>Shows spend, views, clicks and joins in a dashboard.</li>
            </ul>

            <h2 className="sp-h2" id="cost"><span className="sp-n">03</span>What does Ton'y cost?</h2>
            <p className="sp-p">A message costs 1, 3 or 8 credits, depending on the version you choose. Credits are bought with Telegram Stars, and packs start at 299 Stars. The ad budget is separate and paid in TON: if you deposit 1 TON, your ad budget grows by 1 TON. The <a href="https://tonyads.app/pricing" target="_blank" rel="noopener">Ton'y pricing page</a> has the current prices.</p>

            <h2 className="sp-h2" id="tony-or-agency"><span className="sp-n">04</span>Ton'y Ai or the agency: which one fits you?</h2>
            <figure className="sp-tablewrap">
              <table className="sp-table">
                <thead><tr><th></th><th>Ton'y Ai</th><th>Teles Ads agency</th></tr></thead>
                <tbody>
                  <tr><td>Who does the work</td><td>You, by chat, with Ton'y's suggestions</td><td>Our team</td></tr>
                  <tr><td>Where ads run</td><td>Telegram Ads</td><td>Telegram Ads, channel placements, Meta, Instagram and Google</td></tr>
                  <tr><td>Starting price</td><td>Credit packs from 299 Stars, plus your ad budget in TON</td><td>Packages from $359</td></tr>
                  <tr><td>Landing pages and bots</td><td>Not included</td><td>Available</td></tr>
                  <tr><td>Good for</td><td>One Telegram campaign you want to control yourself</td><td>Several platforms, or no time to run ads</td></tr>
                </tbody>
              </table>
            </figure>
            <p className="sp-p">Neither one can guarantee members, sales or profits. Results depend on your niche, offer, ad, audience and budget.</p>
          </div>
        </section>

        <Faq faqs={faqs} />
      </main>
    </Shell>
  );
}
