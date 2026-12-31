import React from "react";
import { botHref } from "@/lib/bot";

export default function Nav({ current, path = "/" }: { current?: string; path?: string }) {
  return (
    <>
    <header className="nav">
    <div className="nav-left">
      <a href="/services/" className="nav-pill" aria-current={current === "/services" ? "page" : undefined}>Services</a>
      <a href="/work/" className="nav-pill" aria-current={current === "/work" ? "page" : undefined}>Work</a>
      <a href="/about/" className="nav-pill" aria-current={current === "/about" ? "page" : undefined}>About us</a>
    </div>
    <a href="/" className="nav-logo" aria-label="TELES ADS home"><svg className="logo-svg"><use href="#logo" /></svg></a>
    <div className="nav-right">
      <p className="nav-meta">Telegram-first<br />India · UAE · Worldwide</p>
      <a className="talk nav-bot" href={botHref(path)} target="_blank" rel="noopener" aria-label="Free ad plan, opens our Telegram bot">
        <span className="talk-fill"></span>
        <span className="talk-text">Free ad plan</span>
        <span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span>
      </a>
      <button className="talk magnetic cta-btn" type="button">
        <span className="talk-fill"></span>
        <span className="talk-text">Let’s Talk</span>
        <span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span>
      </button>
      <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu">
        <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" /><path className="m1" d="M7 9h10" /><path className="m2" d="M7 15h10" /></svg>
      </button>
    </div>
  </header>
    <div className="menu" id="menu" data-lenis-prevent hidden>
    <nav className="menu-links" aria-label="Mobile">
      <a href="/services/">Services</a>
      <a href="/work/">Work</a>
      <a href="/about/">About us</a>
      <a href="/telegram-ads-cost/">Pricing</a>
      <a href="/blog/">Insights</a>
      <a href="/contact/">Contact</a>
    </nav>
    <button className="talk cta-btn" type="button"><span className="talk-fill"></span><span className="talk-text">Let’s Talk</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></button>
  </div>

    </>
  );
}
