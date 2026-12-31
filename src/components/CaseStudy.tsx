import React from "react";
import { lastChanged, formatDate } from "@/lib/seo";
import dims from "@/data/imageDims.json";
const D = (f: string) => (dims as unknown as Record<string, [number, number]>)[f] ?? [900, 1200];
import site from "@/data/site.json";
import { small } from "@/lib/small";
import { clientBySlug, ProjectCardInner } from "./ui";

type Case = (typeof site.cases)[number];

/** Case-study page body: hero, context, results, before/after gallery, more work. */
export default function CaseStudy({ data }: { data: Case }) {
  const c = clientBySlug(data.slug);
  const more = site.cases.filter((x) => x.slug !== data.slug).slice(0, 3);
  return (
    <main id="main" className="page-case" style={{ ["--c" as string]: c.color, ["--bg" as string]: c.bg }}>
      <section className="cs-hero" id="top">
        <img className="cs-hero-img" {...small(`/assets/cases/hero-${c.slug}.jpg`, "100vw", 1800)} src={`/assets/cases/hero-${c.slug}.jpg`} alt={`${c.name} channel before and after`} width={1800} height={1000} />
        <a className="cs-back nav-pill" href="/work/">← Back to our work</a>
        <h1 className="cs-title">{c.name}</h1>
        {(c as { slug?: string }).slug === "quotex" && <p className="cs-disclaimer">Results shown are for our clients' Telegram channels. Teles Ads does not offer trading or investment services.</p>}
        <p className="cs-headline">{((site.cases as { slug: string; headline?: string }[]).find((x) => x.slug === (c as { slug?: string }).slug) ?? (c as { headline?: string })).headline}</p>
      </section>

      <section className="cs-info">
        <div className="cs-side"><p className="kicker">{data.category}</p><p className="cs-when">{data.when}</p><p className="cs-when">Updated {formatDate(lastChanged(`/work-${data.slug}/`))}</p></div>
        <div className="cs-body">
          <h2 className="cs-h">The context</h2><p className="cs-p">{data.context}</p>
          <h2 className="cs-h">What we did</h2><p className="cs-p">{data.solution}</p>
          {data.story && (<>
            <h2 className="cs-h">How the campaign ran</h2>
            {data.story.map((para, i) => <p className="cs-p" key={i}>{para}</p>)}
          </>)}
          <ul className="cs-tags">{data.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="cs-results">
        <p className="kicker">The results</p>
        <div className="cs-stats">{data.stats.map((s) => <div className="cs-stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>)}</div>
        {data.value && <p className="cs-value">{data.value}</p>}
        {data.quote && <blockquote className="cs-quote"><p>“{data.quote.text}”</p><cite>{data.quote.by}</cite></blockquote>}
        <p className="cs-note">Member counts are rounded as displayed in the channel, so growth figures are approximate and include organic joins and leaves. Past results don’t guarantee future ones.</p>
      </section>

      <section className="cs-gallery">
        <figure className="cs-shot"><span className="cs-shot-tag">{data.shotLabels[0]}</span><img src={`/assets/clients/${c.slug}-before.jpg`} width={D(`${c.slug}-before.jpg`)[0]} height={D(`${c.slug}-before.jpg`)[1]} alt={`${c.name} channel before the campaign`} loading="lazy" /></figure>
        <figure className="cs-shot"><span className="cs-shot-tag cs-shot-tag--c">{data.shotLabels[1]}</span><img src={`/assets/clients/${c.slug}-after.jpg`} width={D(`${c.slug}-after.jpg`)[0]} height={D(`${c.slug}-after.jpg`)[1]} alt={`${c.name} channel after the campaign`} loading="lazy" /></figure>
        <figure className="cs-wide"><img src={`/assets/cases/hover-${c.slug}.jpg`} width={900} height={1125} alt={`${c.name} results summary`} loading="lazy" /></figure>
      </section>

      <section className="work cs-more">
        <div className="sec-head"><p className="kicker">Featured work</p><h2 className="sec-title dual" data-split="">More <br />work</h2></div>
        <div className="projects">{more.map((m) => <ProjectCardInner key={m.slug} slug={m.slug} />)}</div>
      </section>
    </main>
  );
}
