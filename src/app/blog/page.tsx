import Shell from "@/components/Shell";
import { JsonLd, Swirl, Related, Cta, Arrow, type RelatedLink } from "@/components/ui";
import { buildMetadata, graph, webpage, breadcrumb, DOMAIN, ORG_ID } from "@/lib/seo";
import posts from "@/data/posts.json";
import pages from "@/data/pages.json";

const title = "Insights | Telegram Advertising Guides | TELES ADS";
const description = "Practical guides on Telegram advertising, channel promotion, media buying and compliant campaigns for trading and crypto communities.";
export const metadata = buildMetadata({ path: "/blog", title, description });

const guide = (slug: string): RelatedLink => {
  const p = pages.find((x) => x.slug === slug)!;
  return { href: `/${slug}/`, kicker: p.kicker, title: p.title.replace(/\s*\|\s*TELES ADS$/, ""), description: p.description };
};

export default function Blog() {
  const rot = [-1.5, 1.2, -1, 1.6];
  const blog = { "@type": "Blog", "@id": `${DOMAIN}/blog#blog`, name: "TELES ADS Insights", url: `${DOMAIN}/blog`, publisher: { "@id": ORG_ID },
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.h1, url: `${DOMAIN}/blog/${p.slug}/`, datePublished: p.date ?? "2026-09-20", author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, image: `${DOMAIN}/assets/og-image.jpg` })) };
  return (
    <Shell page="seo" path="/blog/">
      <JsonLd data={graph(webpage("/blog", title, description, "CollectionPage"), blog, breadcrumb([["Home", "/"], ["Insights", "/blog"]]))} />
      <main id="main" className="page-seo">
        <section className="sp-hero" id="top">
          <Swirl />
          <nav className="sp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">Insights</span></nav>
          <span className="pill pill--ink sp-kicker">Insights</span>
          <h1 className="sp-title">Field notes from running Telegram campaigns</h1>
          <p className="sp-intro">{description}</p>
        </section>
        <section className="posts">
          <div className="post-grid">
            {posts.map((p, i) => (
              <a className="post-card" href={`/blog/${p.slug}/`} key={p.slug} style={{ ["--r" as string]: `${rot[i % 4]}deg` }}>
                <span className="post-cat">{p.category}</span><span className="post-title">{p.h1}</span>
                <span className="post-desc">{p.description}</span><span className="post-meta">{p.readMeta}</span><Arrow />
              </a>
            ))}
          </div>
        </section>
        <Related links={["how-to-advertise-on-telegram", "telegram-ads-cost", "telegram-advertising"].map(guide)} title="Guides" />
        <Cta text="Have a campaign in mind rather than a question?" />
      </main>
    </Shell>
  );
}
