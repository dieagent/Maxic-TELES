import React from "react";
import site from "@/data/site.json";

export default function Footer() {
  return (
    <footer className="footer">
    <svg className="footer-pattern" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-100 120 C 200 -40, 300 260, 160 300 C 40 330, 60 160, 220 180 C 420 200, 380 420, 560 380 C 740 340, 600 120, 760 90 C 900 60, 980 260, 860 300 C 760 330, 760 180, 920 170 C 1100 160, 1080 420, 1260 380 C 1400 350, 1380 160, 1540 200" />
      <path d="M-100 620 C 120 480, 260 760, 120 780 C 0 800, 20 620, 200 640 C 400 660, 420 860, 620 820 C 800 780, 700 560, 860 540 C 1000 520, 1060 700, 940 740 C 840 770, 860 600, 1020 590 C 1200 580, 1220 800, 1540 700" />
      <path d="M300 520 C 380 420, 520 460, 470 540 C 430 600, 350 560, 400 500 C 460 430, 640 470, 700 420" />
    </svg>
    <div className="footer-grid">
      <div className="footer-a">
        <h2 className="footer-title" data-split>That’s the <br />whole pitch</h2>
        <button className="talk talk--sm magnetic cta-btn" type="button"><span className="talk-fill"></span><span className="talk-text">Let’s Talk</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></button>
        <p className="f-dim">Free 24-hour channel audit · Starter starts any day</p>
        <p className="f-dim">Email us</p>
        <a className="f-link" href="mailto:work@telesads.com">work@telesads.com</a>
      </div>
      <div className="footer-b">
        <p className="f-dim">Main menu</p>
        <a className="f-link" href="/services/">Services</a>
        <a className="f-link" href="/sectors/">Sectors</a>
        <a className="f-link" href="/work/">Work</a>
        <a className="f-link" href="/case-studies/">Case studies</a>
        <a className="f-link" href="/about/">About us</a>
        <a className="f-link" href="/telegram-ads-cost/">Pricing guide</a>
        <a className="f-link" href="/how-to-advertise-on-telegram/">How-to guide</a>
        <a className="f-link" href="/tony-ai/">Ton&apos;y Ai, our ads agent</a>
        <a className="f-link" href="/blog/">Insights</a>
        <a className="f-link" href="/contact/">Contact</a>
        <a className="f-link" href="/privacy-policy/">Privacy policy</a>
      </div>
      <div className="footer-x">
        <p className="f-dim">Advertising</p>
        <a className="f-link" href="/telegram-advertising/">Telegram Advertising</a>
        <a className="f-link" href="/telegram-channel-promotion/">Channel Promotion</a>
        <a className="f-link" href="/telegram-bot-development/">Bot Development</a>
        <a className="f-link" href="/trading-ads/">Trading Ads</a>
        <a className="f-link" href="/forex-ads/">Forex Ads</a>
        <a className="f-link" href="/crypto-ads/">Crypto Ads</a>
        <a className="f-link" href="/binary-trading-ads/">Binary Trading Ads</a>
        <a className="f-link" href="/quotex-ads/">Quotex Ads</a>
        <a className="f-link" href="/pocket-option-ads/">Pocket Option Ads</a>
      </div>
      <div className="footer-x">
        <p className="f-dim">Guides</p>
        <a className="f-link" href="/telegram-ads-cpm/">Telegram Ads CPM in 2026</a>
        <a className="f-link" href="/telegram-advertising-agency-india/">Telegram advertising in India</a>
        <a className="f-link" href="/telegram-advertising-agency-uae/">Telegram advertising in the UAE</a>
        <a className="f-link" href="/telegram-ads-agency-netherlands/">Telegram ads agency for the Netherlands</a>
        <a className="f-link" href="/telegram-advertising-uk/">Telegram advertising in the UK</a>
        <a className="f-link" href="/telegram-ads-forex-brokers-cyprus/">Telegram ads for brokers in Cyprus</a>
        <a className="f-link" href="/telegram-ads-usa/">Telegram ads in the USA</a>
        <a className="f-link" href="/telegram-ads-singapore/">Telegram ads in Singapore</a>
        <a className="f-link" href="/telegram-ads-agency-singapore/">Telegram ads agency for Singapore</a>
        <a className="f-link" href="/telegram-ads-ukraine/">Telegram ads in Ukraine</a>
        <a className="f-link" href="/pt-br/anunciar-no-telegram/" hrefLang="pt-BR" lang="pt-BR">Anunciar no Telegram no Brasil</a>
        <a className="f-link" href="/nl/adverteren-op-telegram/" hrefLang="nl" lang="nl">Adverteren op Telegram in Nederland</a>
        <a className="f-link" href="/ua/reklama-v-telegram/" hrefLang="uk" lang="uk">Реклама в Telegram в Україні</a>
        <a className="f-link" href="/ar/telegram-advertising-agency-uae/" hrefLang="ar" lang="ar" dir="rtl">إعلانات تيليجرام في الإمارات</a>
        <a className="f-link" href="/telegram-ads-cost/">What Telegram advertising costs</a>
        <a className="f-link" href="/best-telegram-ads-agencies/">Telegram ads agencies compared</a>
        <a className="f-link" href="/telegram-ads-agency-comparison/">Agency comparison: the 5 checks</a>
      </div>
      <div className="footer-c">
        <a className="f-link" href="https://t.me/TeIeAd" target="_blank" rel="noopener">Telegram ↗</a>
        <a className="f-link" href="https://t.me/TelesAds" target="_blank" rel="noopener">Channel ↗</a>
        <a className="f-link" href="https://tonyads.app/" target="_blank" rel="noopener">Ton&apos;y Ai ↗</a>
        <a className="f-link" href="https://x.com/telesadsx" target="_blank" rel="noopener">X ↗</a>
        <a className="f-link" href="https://www.instagram.com/telesads/" target="_blank" rel="noopener">Instagram ↗</a>
        <a className="f-link" href="https://chatgpt.com/?q=What%20does%20TELES%20ADS%20publish%20about%20Telegram%20ads%20pricing%2C%20case%20studies%20and%20compliance%3F" target="_blank" rel="noopener">Ask AI: ChatGPT ↗</a>
        <a className="f-link" href="https://www.perplexity.ai/search?q=What%20does%20TELES%20ADS%20(telesads.com)%20publish%20about%20Telegram%20ads%20pricing%20and%20results%3F" target="_blank" rel="noopener">Ask AI: Perplexity ↗</a>
        <a className="f-link" href="https://claude.ai/new?q=What%20does%20TELES%20ADS%20publish%20about%20Telegram%20ads%20pricing%20and%20case%20studies%3F" target="_blank" rel="noopener">Ask AI: Claude ↗</a>
      </div>
      <p className="footer-d">Automate. Advertise. <br />Achieve.</p>
      <p className="footer-e">India · UAE <br />Worldwide</p>
    </div>
    <p className="footer-about"><b>About TELES ADS — </b>{site.aboutBlock}</p>
    <p className="footer-legal">Advertising results depend on niche, offer, creative, audience, budget and platform conditions. TELES ADS does not guarantee financial returns, member counts or conversions, and does not provide investment advice. Regulated categories run only where lawful and compliant with platform rules.</p>
    <p className="footer-copy">© <span data-year>{new Date().getFullYear()}</span> TELES ADS</p>
    <div className="footer-mark-wrap" aria-hidden="true">
      <svg className="footer-mark logo-svg" viewBox="-6 -6 738 112"><use href="#logo" /></svg>
    </div>
  </footer>
  );
}
