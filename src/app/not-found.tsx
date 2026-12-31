import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { Swirl, Related, type RelatedLink } from "@/components/ui";
import pages from "@/data/pages.json";

export const metadata: Metadata = { title: { absolute: "Page not found | TELES ADS" }, robots: { index: false, follow: true } };

const link = (slug: string): RelatedLink => {
  const p = pages.find((x) => x.slug === slug)!;
  return { href: `/${slug}/`, kicker: p.kicker, title: p.title.replace(/\s*\|\s*TELES ADS$/, ""), description: p.description };
};

export default function NotFound() {
  return (
    <Shell page="seo" path="/404">
      <main id="main" className="page-seo">
        <section className="sp-hero sp-hero--404" id="top">
          <Swirl />
          <span className="pill pill--ink sp-kicker">404</span>
          <h1 className="sp-title">This page took a wrong turn</h1>
          <p className="sp-intro">The link may be old or mistyped. Here are the places people usually look for.</p>
        </section>
        <Related links={["telegram-advertising", "telegram-ads-cost", "services"].map(link).concat([{ href: "/contact/", kicker: "Contact", title: "Send a brief", description: "Tell us what you are promoting and where it needs to reach." }])} title="Try these" />
      </main>
    </Shell>
  );
}
