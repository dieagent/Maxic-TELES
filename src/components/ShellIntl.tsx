import React from "react";
import Motion from "./Motion";
import type { Frame } from "@/lib/frames";
import { botHref } from "@/lib/bot";

/* Header, footer and contact panel for pages that are not in English. The words are in lib/frames.ts. Same classes as Nav, Footer and ContactOverlay,
   so the design and the motion layer are the same. Links lead to English pages and say so. */
const Dot = () => <span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span>;
const Btn = ({ children, className = "" }: { children: string; className?: string }) => (
  <button className={`talk ${className} cta-btn`.replace("  ", " ")} type="button"><span className="talk-fill"></span><span className="talk-text">{children}</span><Dot /></button>
);
const L = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a className="f-link" href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{children}</a>
);

export default function ShellIntl({ frame: f, path = "/", children }: { frame: Frame; path?: string; children: React.ReactNode }) {
  return (
    <div lang={f.lang} dir={f.dir} style={{ display: "contents" }}>
      {/* The site-wide layout says lang="en"; this page is not in English. */}
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang="${f.lang}";document.documentElement.dir="${f.dir}"` }} />
      <header className="nav">
        <div className="nav-left">
          <a href="/services/" className="nav-pill">{f.services}</a>
          <a href="/work/" className="nav-pill">{f.work}</a>
          <a href="/about/" className="nav-pill">{f.about}</a>
        </div>
        <a href="/" className="nav-logo" aria-label={f.homeLabel}><svg className="logo-svg"><use href="#logo" /></svg></a>
        <div className="nav-right">
          <p className="nav-meta">{f.meta[0]}<br />{f.meta[1]}</p>
          <a className="talk nav-bot" href={botHref(path)} target="_blank" rel="noopener" aria-label={f.planLabel}>
            <span className="talk-fill"></span><span className="talk-text">{f.plan}</span><Dot />
          </a>
          <Btn className="magnetic">{f.contact}</Btn>
          <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label={f.openMenu}>
            <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" /><path className="m1" d="M7 9h10" /><path className="m2" d="M7 15h10" /></svg>
          </button>
        </div>
      </header>
      <div className="menu" id="menu" hidden>
        <nav className="menu-links" aria-label="Menu">
          <a href="/services/">{f.services}</a>
          <a href="/work/">{f.work}</a>
          <a href="/about/">{f.about}</a>
          <a href="/telegram-ads-cost/">{f.prices}</a>
          <a href="/contact/">{f.contact}</a>
        </nav>
        <Btn>{f.contact}</Btn>
      </div>
      {children}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-a">
            <h2 className="footer-title" data-split>{f.talk[0]} <br />{f.talk[1]}</h2>
            <Btn className="talk--sm magnetic">{f.contact}</Btn>
            <p className="f-dim">{f.emailNote}</p>
            <L href="mailto:work@telesads.com">work@telesads.com</L>
          </div>
          <div className="footer-b">
            <p className="f-dim">{f.englishPages}</p>
            <L href="/services/">{f.services}</L>
            <L href="/case-studies/">{f.cases}</L>
            <L href="/telegram-ads-cost/">{f.prices}</L>
            <L href="/telegram-ads-cpm/">{f.cpm}</L>
            <L href="/about/">{f.aboutUs}</L>
            <L href="/contact/">{f.contact}</L>
            <L href="/privacy-policy/">{f.privacy}</L>
          </div>
          <div className="footer-c">
            <L href="https://t.me/TeIeAd">Telegram ↗</L>
            <L href="https://t.me/TelesAds">{f.channel}</L>
            <L href="https://x.com/telesadsx">X ↗</L>
            <L href="https://www.instagram.com/telesads/">Instagram ↗</L>
          </div>
          <p className="footer-d" lang="en" dir="ltr">Automate. Advertise. <br />Achieve.</p>
          <p className="footer-e">{f.where[0]} <br />{f.where[1]}</p>
        </div>
        <p className="footer-legal">{f.legal}</p>
        <p className="footer-copy">© <span data-year>{new Date().getFullYear()}</span> TELES ADS</p>
        <div className="footer-mark-wrap" aria-hidden="true">
          <svg className="footer-mark logo-svg" viewBox="-6 -6 738 112"><use href="#logo" /></svg>
        </div>
      </footer>
      <div className="contact" role="dialog" aria-modal="true" aria-labelledby="contact-title" hidden>
        <svg className="contact-wipe" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-300 450 C 200 0, 600 900, 900 400 S 1500 0, 1900 500" /></svg>
        <div className="contact-inner">
          <div className="contact-top"><span className="contact-logo" role="img" aria-label="TELES ADS"><svg className="logo-svg"><use href="#logo" /></svg></span><button className="contact-close" type="button"><span>{f.close}</span> ✕</button></div>
          <div className="contact-left">
            <h2 id="contact-title" className="contact-title">{f.grow[0]} <br />{f.grow[1]}</h2>
            <p className="contact-copy">{f.contactCopy}</p>
          </div>
          <div className="contact-right">
            <p className="contact-h">{f.team}</p>
            <a className="contact-link" dir="ltr" href="https://t.me/TeIeAd" target="_blank" rel="noopener">@TeIeAd</a>
            <p className="contact-h">{f.email}</p>
            <a className="contact-link" dir="ltr" href="mailto:work@telesads.com">work@telesads.com</a>
          </div>
        </div>
      </div>
      <Motion page="seo" />
    </div>
  );
}
