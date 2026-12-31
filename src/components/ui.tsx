import React from "react";
import site from "@/data/site.json";
import { EN, type Ui } from "@/lib/intl";
import { small } from "@/lib/small";

/** Structured data for search engines and AI assistants. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

const ArrowPath = () => <svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg>;
export const Arrow = () => <span className="project-arrow"><ArrowPath /></span>;

/** Pill button with an orange dot that fills on hover (animated by the motion layer). */
export function Talk({ label, href, light = false, cta = true, className = "" }: { label: string; href?: string; light?: boolean; cta?: boolean; className?: string }) {
  const cls = ["talk", light ? "talk--light" : "", cta && !href ? "cta-btn" : "", className].filter(Boolean).join(" ");
  const inner = (<><span className="talk-fill"></span><span className="talk-text">{label}</span><span className="talk-dot"><ArrowPath /></span></>);
  return href ? <a className={cls} href={href}>{inner}</a> : <button className={cls} type="button">{inner}</button>;
}

/** Orange loop drawn in the corner of content-page heroes. */
export const Swirl = () => (
  <svg className="sp-swirl" viewBox="0 0 400 700" aria-hidden="true"><path d="M420 40 C 240 40, 120 150, 140 300 C 160 450, 360 470, 380 330 C 400 190, 230 160, 160 290 C 90 420, 180 600, 420 640" /></svg>
);

type Client = (typeof site.clients)[number];
export const clientBySlug = (slug: string): Client => {
  const c = site.clients.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown client: ${slug}`);
  return c;
};

/** Work card: clip-reveal on scroll, brush + second image on hover. Non-case clients open a before/after lightbox. */
export function ProjectCardInner({ slug, record }: { slug: string; record?: string }) {
  const c = clientBySlug(slug);
  const href = record ?? (c.caseStudy ? `/work-${c.slug}/` : `/assets/clients/${c.slug}-after.jpg`);
  const lightbox = record || c.caseStudy ? {} : { "data-lightbox": c.slug, "data-name": c.name };
  return (
    <a className="project" href={href} style={{ ["--c" as string]: c.color }} {...lightbox}>
      <div className="project-media" data-hover={`/assets/cases/hover-${c.slug}.jpg`}>
        <img {...small(`/assets/cases/card-${c.slug}.jpg`, "(max-width: 767px) 95vw, (max-width: 991px) 48vw, 32vw", 900)} src={`/assets/cases/card-${c.slug}.jpg`} alt={`${c.name} channel before and after a TELES ADS campaign`} width={900} height={1125} loading="lazy" />
      </div>
      <div className="project-meta">
        <span className="project-ico" style={{ background: c.color }}>{c.initials}</span>
        <span className="project-name">{c.name}<small>{c.category}</small></span>
        {(() => { const h = (site.cases as { slug: string; headline?: string }[]).find((x) => x.slug === c.slug)?.headline; return h ? <span className="project-headline">{h}</span> : null; })()}
        <Arrow />
      </div>
    </a>
  );
}

/** Package cards. "features" shows bullet lists (home); "summary" shows one paragraph (pricing guide). */
export function PlansInner({ variant = "features" }: { variant?: "features" | "summary" }) {
  const rot = [-2, 1.5, -1, 2];
  return (
    <div className="plans">
      {site.packages.map((p, i) => (
        <article key={p.name} className={`plan${p.style ? ` plan--${p.style}` : ""}`} style={{ ["--r" as string]: `${rot[i]}deg` }}>
          <p className="plan-name">{p.name}</p>
          <p className="plan-price"><b>${p.price.toLocaleString("en-US")}</b><span>/ {p.per}</span></p>
          {variant === "features" ? <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul> : <p className="plan-desc">{p.summary}</p>}
          <Talk label={`Get ${p.name}`} href={`https://t.me/TeIeAd?text=${encodeURIComponent(`Hi! I want the ${p.name} package ($${p.price.toLocaleString("en-US")} / ${p.per}).`)}`} />
        </article>
      ))}
    </div>
  );
}

/** Chat-bubble FAQ (one item always open). */
export function Faq({ faqs, heading = EN.faqTitle, kicker = EN.faqKicker }: { faqs: { q: string; a: string }[]; heading?: string; kicker?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="faq" id="faq">
      <div className="faq-left">
        <p className="kicker">{kicker}</p>
        <h2 className="sec-title dual" data-split="">{heading}</h2>
      </div>
      <div className="faq-list">
        {faqs.map((f) => (
          <div className="faq-item" key={f.q}>
            <button className="faq-q-btn" type="button">{f.q}</button>
            <div className="faq-a"><p>{f.a}</p><span className="faq-logo">TA</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export type RelatedLink = { href: string; kicker: string; title: string; description: string };
export function Related({ links, title = "Keep reading", kicker = EN.related }: { links: RelatedLink[]; title?: string; kicker?: string }) {
  if (!links.length) return null;
  return (
    <section className="related">
      <div className="sec-head"><p className="kicker">{kicker}</p><h2 className="sec-title dual" data-split="">{title}</h2></div>
      <div className="rel-grid">
        {links.map((l) => (
          <a className="rel-card" href={l.href} key={l.href}>
            <span className="rel-kick">{l.kicker}</span><span className="rel-title">{l.title}</span><span className="rel-desc">{l.description}</span><Arrow />
          </a>
        ))}
      </div>
    </section>
  );
}

export function Cta({ ui = EN, text = ui.cta }: { text?: string; ui?: Ui }) {
  return (
    <section className="sp-cta">
      <h2 className="sp-cta-title" data-split="">{text}</h2>
      <div className="sp-cta-btns"><Talk label={ui.ctaStart} /><Talk label={ui.ctaBrief} href="/contact/" light /></div>
      <p className="sp-cta-follow">{ui.followA} <a href="https://t.me/TelesAds" target="_blank" rel="noopener">@TelesAds ↗</a> {ui.followB}</p>
    </section>
  );
}

export function Cases({ slugs, records = {} }: { slugs: string[]; records?: Record<string, string> }) {
  if (!slugs.length) return null;
  return (
    <section className="work sp-cases">
      <div className="sec-head"><p className="kicker">Proof</p><h2 className="sec-title dual" data-split="">Channels <br />we grew</h2></div>
      <div className="projects">{slugs.map((s) => <ProjectCardInner key={s} slug={s} record={records[s]} />)}</div>
    </section>
  );
}
