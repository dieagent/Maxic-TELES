import React from "react";
import { waHref, hasWhatsApp } from "@/components/WhatsApp";

export default function ContactBody() {
  return (
    <main id="main" className="page-seo page-contact">
    <section className="sp-hero" id="top">
      <svg className="sp-swirl" viewBox="0 0 400 700" aria-hidden="true"><path d="M420 40 C 240 40, 120 150, 140 300 C 160 450, 360 470, 380 330 C 400 190, 230 160, 160 290 C 90 420, 180 600, 420 640" /></svg>
      <nav className="sp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">Contact</span></nav>
      <span className="pill pill--ink sp-kicker">Contact</span>
      <h1 className="sp-title">Tell us what you’re growing</h1>
      <p className="sp-intro">Packages start at $359 for 3 days. Exact scope and total budget, including whether ad spend is included, need a written quote. Share your brief and we’ll come back with a plan.</p>
      <div className="sp-stats"><div className="sp-stat" style={{"--r": "-5deg"}}><b>Telegram</b><span>Fastest reply</span></div><div className="sp-stat" style={{"--r": "4deg"}}><b>8</b><span>Questions, 2 minutes</span></div><div className="sp-stat" style={{"--r": "-3deg"}}><b>0</b><span>Data stored on this site</span></div></div>
    </section>
    <section className="brief">
      <div className="brief-side">
        <p className="kicker">Talk to us directly</p>
        <a className="brief-link" href="https://t.me/TeIeAd" target="_blank" rel="noopener">@TeIeAd</a>
        {hasWhatsApp() && <a className="brief-link" href={waHref()} target="_blank" rel="noopener">WhatsApp ↗</a>}
        <a className="brief-link" href="mailto:work@telesads.com">work@telesads.com</a>
        <a className="brief-link brief-link--sm" href="https://t.me/TelesAds" target="_blank" rel="noopener">Channel @TelesAds ↗</a>
        <a className="brief-link brief-link--sm" href="https://t.me/Teles_Feedback" target="_blank" rel="noopener">Client feedback ↗</a>
      </div>
      <form className="brief-form" id="brief" noValidate>
        <h2 className="brief-title">The brief</h2>
        <p className="brief-note">These are the questions we ask in discovery. Fill them in and your brief opens ready to send in Telegram or your email app. Nothing is stored on this site.</p>
        <label>Your name<input name="name" type="text" placeholder="Alex" autoComplete="name" /></label>
        <label>Niche<input name="niche" type="text" placeholder="Forex, crypto, binary…" /></label>
        <label className="wide">Telegram or destination link<input name="destination" type="url" placeholder="https://t.me/yourchannel" /></label>
        <label>Target countries<input name="countries" type="text" placeholder="India, UAE…" /></label>
        <label>Objective<select name="goal"><option>Members</option><option>Leads</option><option>Sales</option><option>Traffic</option><option>Awareness</option></select></label>
        <label>Budget (USD)<input name="budget" type="text" placeholder="e.g. 1,500" /></label>
        <label>Duration<input name="duration" type="text" placeholder="2 weeks" /></label>
        <fieldset className="wide"><legend>Creatives</legend><label className="radio"><input type="radio" name="creatives" value="I have them" defaultChecked /> I have them</label><label className="radio"><input type="radio" name="creatives" value="I need them" /> I need them</label></fieldset>
        <label className="wide">Anything else<textarea name="notes" rows={4} placeholder="Offer, past campaigns, deadlines…"></textarea></label>
        <div className="brief-actions wide">
          <button className="talk" type="submit" value="telegram"><span className="talk-fill"></span><span className="talk-text">Send on Telegram</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></button>
          <button className="talk talk--light" type="submit" value="email"><span className="talk-fill"></span><span className="talk-text">Send by email</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></button>
        </div>
        <p className="brief-status" role="status" aria-live="polite"></p>
      </form>
    </section>

    <section className="sp-body" id="after">
      <aside className="sp-toc"></aside>
      <div className="sp-content">
        <h2 className="sp-h2" id="after-you-send"><span className="sp-n">01</span>What happens after you send it</h2>
        <ol className="sp-list">
          <li>We read the brief and reply with questions or a plan — usually the same day on Telegram.</li>
          <li>You get a written quote with exact scope and total budget, including whether ad spend is included, before anything is committed.</li>
          <li>Once approved, the campaign runs with reports on the package rhythm — and every run ends with before/after numbers you can check.</li>
        </ol>
        <p className="sp-p">No follow-up spam, no stored data, no pressure. If we're not the right fit for your niche, we'll say so and point you somewhere honest.</p>
      </div>
    </section>
  </main>
  );
}
