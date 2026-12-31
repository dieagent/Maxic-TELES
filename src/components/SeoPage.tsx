import React from "react";
import { Talk, Swirl, Faq, Related, Cta, Cases, PlansInner, type RelatedLink } from "./ui";
import { lastChanged, formatDate } from "@/lib/seo";
import { EN, type Ui } from "@/lib/intl";

export type Block =
  | { type: "h2"; id: string; n: number; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "bots"; items: { name: string; handle: string; desc: string; img?: string; demo: string }[] }
  | { type: "label"; text: string }
  | { type: "pills" | "list"; ordered: boolean; items: string[] }
  | { type: "quote"; text: string }
  | { type: "links"; items: { href: string; text: string }[] }
  | { type: "table"; head: string[]; rows: string[][]; stack?: boolean }
  | { type: "bars"; title: string; series: string[]; unit: string; rows: (string | number)[][]; caption: string };

export type ContentPage = {
  slug: string; kind: "landing" | "post"; kicker: string; h1: string; intro: string; metaLine: string;
  stats: { value: string; label: string }[]; body: Block[]; faqs: { q: string; a: string }[]; related: RelatedLink[];
  title: string; description: string; date?: string | null; short?: string; cases?: string[]; pricing?: boolean; relatedTitle?: string;
  category?: string; readMeta?: string;
  /** Optional button and proof line under the intro. */
  hero?: { button: { label: string; href: string }; proof: string };
  /** Written record to open for a client card that has no case-study page. */
  records?: Record<string, string>;
};

const STICKER_R = [-5, 4, -3, 6];

const URL_RE = /(\[[^\]]+\]\((?:\/|https:\/\/)[^\s)]*\)|https?:\/\/[^\s<")]*[^\s<").,;:])/g;
/** Text with links: a bare address, or [words](address) for a link on words. */
function Linked({ text }: { text: string }) {
  const parts = text.split(URL_RE);
  return (<>{parts.map((part, i) => {
    const named = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    const href = named ? named[2] : part;
    if (named || /^https?:\/\//.test(part)) {
      const ext = !href.startsWith("/") && !href.startsWith("https://telesads.com");
      return <a key={i} href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{named ? named[1] : part}</a>;
    }
    return part;
  })}</>);
}

function BodyBlock({ b }: { b: Block }) {
  switch (b.type) {
    case "h2": return <h2 className="sp-h2" id={b.id}><span className="sp-n">{String(b.n).padStart(2, "0")}</span>{" "}{b.text}</h2>;
    case "h3": return <h3 className="sp-h3">{b.text}</h3>;
    case "p": return <p className="sp-p"><Linked text={b.text} /></p>;
    case "label": return <p className="sp-label">{b.text}</p>;
    case "pills": return <ul className="sp-pills">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "list": {
      const items = b.items.map((i, k) => <li key={k}><Linked text={i} /></li>);
      return b.ordered ? <ol className="sp-list">{items}</ol> : <ul className="sp-list">{items}</ul>;
    }
    case "links": return (
      <p className="sp-links">
        {b.items.map((l) => <a key={l.href} className="talk" href={l.href} {...(l.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}><span className="talk-fill"></span><span className="talk-text">{l.text}</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></a>)}
      </p>
    );
    case "quote": return <blockquote className="sp-quote"><p>{b.text}</p></blockquote>;
    case "table": return (
      <figure className="sp-tablewrap">
        <table className={`sp-table${b.stack ? " sp-table--stack" : ""}`} role="table">
          <thead role="rowgroup"><tr role="row">{b.head.map((h) => <th key={h} role="columnheader">{h}</th>)}</tr></thead>
          <tbody role="rowgroup">{b.rows.map((r, i) => <tr key={i} role="row">{r.map((c, j) => <td key={j} role="cell" data-label={j ? b.head[j] : undefined}><Linked text={c} /></td>)}</tr>)}</tbody>
        </table>
      </figure>
    );
    case "bars": {
      const max = Math.max(...b.rows.flatMap((r) => r.slice(1) as number[]));
      const fill = ["#A39B95", "var(--orange)"];
      return (
        <figure className="sp-tablewrap">
          <div style={{ border: "2px solid var(--ink)", background: "var(--card)", padding: "1.25rem 1rem" }}>
            <p style={{ fontWeight: 800, margin: 0 }}>{b.title}</p>
            <p style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem 1.25rem", margin: "0.5rem 0 0", fontSize: "0.95rem" }}>
              {b.series.map((s, i) => <span key={s} style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}><i style={{ width: 14, height: 14, borderRadius: 4, background: fill[i] }}></i>{s}</span>)}
            </p>
            {b.rows.map((r) => (
              <div key={r[0]} style={{ marginTop: "1rem" }}>
                <p style={{ fontWeight: 600, margin: "0 0 0.3rem" }}>{r[0]}</p>
                {(r.slice(1) as number[]).map((v, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: 2 }}>
                    <span aria-hidden="true" style={{ height: 18, width: `calc((100% - 4rem) * ${(v / max).toFixed(4)})`, borderRadius: "0 4px 4px 0", background: fill[i] }}></span>
                    <span style={{ fontWeight: 600, fontSize: "0.95rem", lineHeight: 1.2 }}>{v.toFixed(1)}{b.unit}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <figcaption style={{ marginTop: "0.6rem", fontSize: "0.95rem" }}>{b.caption}</figcaption>
        </figure>
      );
    }
    case "bots": return (
      <ul className="bots-grid">
        {b.items.map((bot) => (
          <li key={bot.handle} className="bot-card">
            {bot.img
              ? <img className="bot-avatar" src={bot.img} alt={`${bot.name} Telegram profile photo`} width={96} height={96} loading="lazy" decoding="async" />
              : <svg className="bot-avatar bot-avatar--ph" viewBox="0 0 96 96" aria-label={`${bot.name} bot , no profile photo`} role="img"><rect x="8" y="8" width="80" height="80" rx="20" fill="var(--card)" stroke="var(--ink)" strokeWidth="4" /><circle cx="36" cy="42" r="6" fill="var(--ink)" /><circle cx="60" cy="42" r="6" fill="var(--ink)" /><path d="M34 62 Q48 72 62 62" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" /><path d="M40 20 h16 M48 20 v10" stroke="var(--orange)" strokeWidth="5" strokeLinecap="round" /></svg>}
            <h3 className="bot-name">{bot.name}</h3>
            <p className="bot-desc">{bot.desc}</p>
            <a className="bot-demo" href={`https://t.me/${bot.demo}`} target="_blank" rel="noopener">Open @{bot.demo} ↗</a>
          </li>
        ))}
      </ul>
    );
  }
}

/** Template for landing pages, services, sectors and blog posts. */
export default function SeoPage({ page, stage, ui = EN }: { page: ContentPage; stage?: React.ReactNode; ui?: Ui }) {
  const post = page.kind === "post";
  const toc = page.body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");
  return (
    <main id="main" className={`page-seo${post ? " page-post" : ""}`}>
      <section className={`sp-hero${post ? " sp-hero--post" : ""}`} id="top">
        <Swirl />
        <nav className="sp-crumbs" aria-label="Breadcrumb">
          <a href="/">{ui.home}</a><span>/</span>
          {post && (<><a href="/blog/">Insights</a><span>/</span></>)}
          <span aria-current="page">{page.kicker || page.h1}</span>
        </nav>
        {page.kicker && !post && <span className="pill pill--ink sp-kicker">{page.kicker}</span>}
        {page.metaLine && <p className="sp-meta">{page.metaLine}</p>}
        {post && <p className="sp-meta">Updated {formatDate(lastChanged(`/blog/${page.slug}/`))}</p>}
        <h1 className="sp-title">{page.h1}</h1>
        <p className="sp-intro">{page.intro}</p>
        {page.hero && (
          <div className="sp-hero-act">
            <Talk label={page.hero.button.label} href={page.hero.button.href} />
            <p><Linked text={page.hero.proof} /></p>
          </div>
        )}
        {page.stats.length > 0 && (
          <div className="sp-stats">
            {page.stats.map((s, i) => (
              <div className="sp-stat" key={s.label} style={{ ["--r" as string]: `${STICKER_R[i % 4]}deg` }}><b>{s.value}</b><span>{s.label}</span></div>
            ))}
          </div>
        )}
      </section>

      {stage}

      <section className="sp-body">
        <aside className="sp-toc">
          {toc.length > 1 && (<><p className="kicker">{ui.onThisPage}</p><ol>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}</ol></>)}
        </aside>
        <div className="sp-content">{page.body.map((b, i) => <BodyBlock key={i} b={b} />)}</div>
      </section>

      {page.pricing && (
        <section className="sp-plans">
          <div className="sec-head"><p className="kicker">Packages</p><h2 className="sec-title dual" data-split="">Starting <br />prices</h2></div>
          <PlansInner variant="summary" />
          <p className="plans-note">Reach figures are campaign targets, not guarantees. Prices are starting points and include the ad spend; a written quote confirms scope.</p>
        </section>
      )}
      <Cases slugs={page.cases ?? []} records={page.records} />
      <Faq faqs={page.faqs} heading={ui.faqTitle} kicker={ui.faqKicker} />
      <Related links={page.related} title={page.relatedTitle ?? "Keep reading"} kicker={ui.related} />
      <Cta text={post ? "Want this run for you instead of by you?" : undefined} ui={ui} />
    </main>
  );
}
