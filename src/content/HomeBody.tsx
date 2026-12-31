import React from "react";
import ProofStrip from "@/components/ProofStrip";
import ProjectCard from "@/components/ProjectCard";
import Plans from "@/components/Plans";
import { TeamPreview } from "@/components/TeamSection";
import TonyMascot from "@/components/TonyMascot";
import { Talk } from "@/components/ui";

export default function HomeBody() {
  return (
    <main id="main">
    
    <section className="hero" id="top">
      <svg className="hero-swirl hero-swirl--l" viewBox="0 0 300 700" aria-hidden="true"><path d="M-60 40 C 160 120, 260 360, 150 470 C 60 560, -60 470, 20 380 C 110 280, 220 520, 120 640 C 80 690, 20 700, -60 690" /></svg>
      <svg className="hero-swirl hero-swirl--r" viewBox="0 0 300 700" aria-hidden="true"><path d="M360 20 C 200 40, 80 180, 110 300 C 140 420, 300 420, 280 300 C 260 180, 120 220, 70 340 C 30 440, 150 560, 360 560" /></svg>

      <h1 className="hero-title" aria-label="Telegram Ads Agency for Forex, Crypto and Trading Channels">
        <span className="hero-line">Telegram Ads Agency</span>{" "}
        <span className="hero-line hero-line--big">for Forex, Crypto and Trading Channels</span>{" "}
        <span className="hero-line hero-tagline" aria-hidden={undefined} style={{display: "block", fontSize: "clamp(1rem,1.6vw,1.25rem)", letterSpacing: ".14em", textTransform: "uppercase", opacity: .72, marginTop: "1.2rem", fontWeight: 600}}>Built to be seen</span>
      </h1>
      <a className="hero-offer hero-offer--tony" href="https://tonyads.app/" target="_blank" rel="noopener">
        <TonyMascot /><span>Ton&apos;y Ai is live: plan Telegram ads by chat <span className="hero-offer-dot">→</span> tonyads.app</span>
      </a>
      <div className="hero-pills" aria-hidden="true">
        <span className="pill pill--ink" style={{"--r": "-9deg", "left": "26%", "top": "30%"}}>Telegram-first</span>
        <span className="pill pill--ink" style={{"--r": "3deg", "left": "45%", "top": "7%"}}>Growth agency</span>
        <span className="pill pill--ink" style={{"--r": "-6deg", "left": "64%", "top": "58%"}}>No guesswork</span>
      </div>

      <svg className="hero-art" viewBox="0 0 1000 420" aria-hidden="true">
        {/* Megaphone */}
        <g className="art art-mega">
          <g transform="translate(110 170) rotate(-14)">
            <path className="sl" d="M248 50 q34 50 0 100" /><path className="sl" d="M272 26 q52 74 0 148" /><path className="sl" d="M296 2 q70 98 0 196" />
            <path d="M60 150 L68 232 L104 226 L97 160" fill="#fff" />
            <path d="M0 62 L178 0 L178 200 L0 138 Z" fill="var(--orange)" />
            <ellipse cx="178" cy="100" rx="30" ry="100" fill="#fff" />
            <ellipse cx="178" cy="100" rx="14" ry="56" fill="var(--pink)" />
            <rect x="-34" y="56" width="40" height="88" rx="12" fill="var(--ink)" />
            <path d="M40 76 L140 44" className="hl" />
          </g>
        </g>
        {/* Phone with a Telegram-style chat */}
        <g className="art art-phone">
          <g transform="translate(400 22) rotate(-6)">
            <rect width="204" height="384" rx="36" fill="var(--ink)" />
            <rect x="12" y="14" width="180" height="356" rx="26" fill="#fff" />
            <rect x="77" y="24" width="50" height="10" rx="5" fill="var(--ink)" />
            <circle cx="48" cy="66" r="17" fill="var(--orange)" />
            <path d="M40 66 L56 59 L52 74 L48 68 Z" fill="#fff" stroke="none" />
            <rect x="74" y="56" width="86" height="9" rx="4.5" fill="var(--ink)" stroke="none" />
            <rect x="74" y="71" width="52" height="7" rx="3.5" fill="#cfcfcf" stroke="none" />
            <rect x="28" y="106" width="120" height="40" rx="15" fill="var(--pink)" />
            <rect x="58" y="160" width="118" height="54" rx="15" fill="var(--orange)" />
            <rect x="28" y="228" width="104" height="36" rx="15" fill="var(--pink)" />
            <rect x="28" y="300" width="148" height="44" rx="22" fill="var(--ink)" />
            <text stroke="none" x="102" y="329" textAnchor="middle" className="art-text">JOIN</text>
          </g>
          <g className="art-plus" transform="translate(642 86)">
            <circle r="38" fill="var(--orange)" />
            <text stroke="none" y="12" textAnchor="middle" className="art-text art-text--big">+1</text>
          </g>
        </g>
        {/* Paper plane with a dashed flight path */}
        <path className="art-trail" d="M612 330 C 690 430, 790 380, 740 300 C 700 236, 780 196, 820 226" />
        <g className="art art-plane">
          <g transform="translate(770 60) rotate(-12)">
            <path d="M0 122 L232 0 L152 212 L106 152 Z" fill="#fff" />
            <path d="M106 152 L232 0 L82 137 Z" fill="var(--orange)" />
            <path d="M106 152 L96 208 L132 178" fill="var(--orange)" />
          </g>
        </g>
        {/* Sparkles */}
        <path className="spark" d="M330 40 l8 22 22 8 -22 8 -8 22 -8 -22 -22 -8 22 -8z" />
        <path className="spark" d="M700 360 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" />
        <path className="spark" d="M950 300 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" />
      </svg>
    </section>

    
    <section className="ribbon" aria-label="Automate, advertise, achieve">
      <svg className="ribbon-svg" viewBox="0 0 1440 330" preserveAspectRatio="xMidYMid slice">
        <defs>
          <path id="ribbon-curve" d="M-43 292.8C179.6 174.3 464 116.5 712.7 90.6C934.6 67.6 1166.5 74.6 1436.9 105.1 L 5000 507" fill="none" />
          <mask id="ribbon-mask" maskUnits="userSpaceOnUse">
            <path className="ribbon-mask-path" d="M-43 292.8C179.6 174.3 464 116.5 712.7 90.6C934.6 67.6 1166.5 74.6 1436.9 105.1" stroke="#fff" strokeWidth="220" strokeLinecap="round" fill="none" />
          </mask>
        </defs>
        <path className="ribbon-bg" d="M-43 292.8C179.6 174.3 464 116.5 712.7 90.6C934.6 67.6 1166.5 74.6 1436.9 105.1" stroke="var(--orange)" strokeWidth="154" strokeLinecap="round" fill="none" />
        <g className="ribbon-text-group" mask="url(#ribbon-mask)">
          <text className="ribbon-text" dominantBaseline="central">
            <textPath href="#ribbon-curve" className="ribbon-tp" startOffset="0"><tspan className="ribbon-unit">AUTOMATE • ADVERTISE • ACHIEVE • </tspan>AUTOMATE • ADVERTISE • ACHIEVE • AUTOMATE • ADVERTISE • ACHIEVE • AUTOMATE • ADVERTISE • ACHIEVE • AUTOMATE • ADVERTISE • ACHIEVE •</textPath>
          </text>
        </g>
      </svg>
    </section>

    
    <section className="about" id="about">
      <div className="about-pin">
        <p className="kicker">A bit about us</p>
        <div className="about-body">
          <p className="about-text">We don’t buy attention. We buy the right attention. Telegram is our core discipline, so every campaign is researched before a cent is spent, measured at every step and reported honestly.</p>
          <span className="pill pill--orange about-pill" style={{"--r": "-8deg", "left": "58%", "top": "14%"}}>Telegram nerds</span>
          <span className="pill pill--orange about-pill" style={{"--r": "6deg", "left": "2%", "top": "52%"}}>Research first</span>
          <span className="pill pill--orange about-pill" style={{"--r": "-4deg", "left": "54%", "top": "76%"}}>Allergic to guessing</span>
        </div>
      </div>
    </section>


    
    <section className="showcase" aria-label="What we work on">
      <div className="slider" data-speed="2">
        <div className="slider-track">
          <div className="slide" style={{"--bg": "var(--orange)", "--fg": "#fff"}}><img className="slide-img" src="/icons/services/teles-icon-telegram-ads-512.webp" alt="Telegram ads 3D icon" width={512} height={512} decoding="async" /><span>Telegram Ads</span></div>
          <div className="slide" style={{"--bg": "var(--ink)", "--fg": "#fff"}}><img className="slide-img" src="/icons/services/teles-icon-telegram-bots-512.webp" alt="Telegram bots 3D icon" width={512} height={512} decoding="async" /><span>Telegram Bots</span></div>
          <div className="slide" style={{"--bg": "#FDE1FD", "--fg": "var(--ink)"}}><img className="slide-img" src="/icons/services/teles-icon-meta-instagram-512.webp" alt="Meta and Instagram ads 3D icon" width={512} height={512} decoding="async" /><span>Meta & Instagram</span></div>
          <div className="slide" style={{"--bg": "#1A54E4", "--fg": "#fff"}}><img className="slide-img" src="/icons/services/teles-icon-crypto-web3-512.webp" alt="Crypto and Web3 3D icon" width={512} height={512} decoding="async" loading="lazy" /><span>Crypto & Web3</span></div>
          <div className="slide" style={{"--bg": "#DFF5E8", "--fg": "var(--ink)"}}><img className="slide-img" src="/icons/services/teles-icon-forex-trading-512.webp" alt="Forex and trading 3D icon" width={512} height={512} decoding="async" loading="lazy" /><span>Forex & Trading</span></div>
          <div className="slide" style={{"--bg": "var(--pink)", "--fg": "var(--orange)"}}><img className="slide-img" src="/icons/services/teles-icon-automation-ai-512.webp" alt="Automation and AI 3D icon" width={512} height={512} decoding="async" loading="lazy" /><span>Automation & AI</span></div>
          <div className="slide" style={{"--bg": "#FFE9C7", "--fg": "var(--ink)"}}><img className="slide-img" src="/icons/services/teles-icon-creative-studio-512.webp" alt="Creative studio 3D icon" width={512} height={512} decoding="async" loading="lazy" /><span>Creative Studio</span></div>
          <div className="slide" style={{"--bg": "#B18CFF", "--fg": "#fff"}}><img className="slide-img" src="/icons/services/teles-icon-creators-brands-512.webp" alt="Creators and brands 3D icon" width={512} height={512} decoding="async" loading="lazy" /><span>Creators & Brands</span></div>
        </div>
      </div>
    </section>

    
    <section className="work" id="work">
      <div className="sec-head">
        <p className="kicker">Selected work</p>
        <h2 className="sec-title dual" data-split>Channels <br />we grew</h2>
      </div>
      <div className="projects">{["forex-advance", "trading-signals", "fxtradingvision", "quotex", "gtmofx", "forex-gold-analysis"].map((s) => <ProjectCard key={s} slug={s} />)}      </div>

      <div className="projects-end">
        <h3 className="projects-end-title">There’s more where <br />that came from</h3>
        <span className="pill pill--ink pe-pill" style={{"--r": "-6deg", "left": "8%", "top": "22%"}}>Forex</span>
        <span className="pill pill--ink pe-pill" style={{"--r": "8deg", "left": "74%", "top": "18%"}}>Binary</span>
        <span className="pill pill--ink pe-pill" style={{"--r": "-4deg", "left": "66%", "top": "52%"}}>Crypto</span>
        <a className="talk talk--sm" href="/case-studies/"><span className="talk-fill"></span><span className="talk-text">Client works, our results</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></a>
      </div>
    </section>

    
    <section className="services" id="services">
      <div className="sec-head sec-head--services">
        <p className="kicker">Our services</p>
        <h2 className="sec-title dual" data-split>This is <br />what we do</h2>
      </div>
      <div className="services-stage">
        <svg className="services-path" viewBox="0 0 1000 2400" preserveAspectRatio="none" aria-hidden="true">
          <path className="sp-light" d="" />
          <path className="sp-dark" d="" />
        </svg>
        <ol className="service-list">
          <li className="service"><a className="service-link" href="/telegram-advertising/"><div className="service-block"><span className="sw">Telegram</span><span className="service-svg"><svg viewBox="0 0 64 64"><rect x="4" y="8" width="56" height="48" rx="12" fill="var(--pink)" /><path d="M12 34 L52 16 L42 50 L32 40 Z" fill="var(--orange)" /><path d="M32 40 L52 16 L26 37 Z" fill="#fff" /></svg></span><span className="sw">Ads</span></div><p className="service-para">Channel promotion and targeted audience acquisition built on real channel research.</p></a></li>
          <li className="service"><a className="service-link" href="/services/#meta-instagram-advertising"><div className="service-block"><span className="sw">Meta</span><span className="service-svg"><svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="16" fill="var(--orange)" /><circle cx="32" cy="32" r="11" fill="#fff" /><circle cx="46" cy="18" r="4" fill="#fff" /></svg></span><span className="sw">Ads</span></div><p className="service-para">Conversion-focused Facebook and Instagram campaigns with structured creative testing.</p></a></li>
          <li className="service"><a className="service-link" href="/services/#google-advertising"><div className="service-block"><span className="sw">Google</span><span className="service-svg"><svg viewBox="0 0 64 64"><circle cx="27" cy="27" r="18" fill="#fff" /><circle cx="27" cy="27" r="9" fill="var(--orange)" /><path d="M40 40 L56 56" strokeWidth="7" /></svg></span><span className="sw">Ads</span></div><p className="service-para">Search and traffic acquisition planned around your landing page, offer and intent.</p></a></li>
          <li className="service"><a className="service-link" href="/services/#creative-services"><div className="service-block"><span className="sw">Creative</span><span className="service-svg"><svg viewBox="0 0 64 64"><rect x="6" y="10" width="52" height="40" rx="6" fill="#fff" /><circle cx="22" cy="24" r="6" fill="var(--orange)" /><path d="M6 44 L24 32 L36 40 L46 30 L58 40 L58 50 L6 50 Z" fill="var(--orange)" /></svg></span><span className="sw">Studio</span></div><p className="service-para">Copy, banners, video concepts and the pages they land on.</p></a></li>
          <li className="service"><a className="service-link" href="/services/#telegram-growth-consulting"><div className="service-block"><span className="sw">Growth</span><span className="service-svg"><svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="10" fill="#fff" /><path d="M14 46 L26 32 L36 38 L50 18" fill="none" strokeWidth="5" /><path d="M42 18 H50 V26" fill="none" strokeWidth="5" /><rect x="12" y="48" width="40" height="4" fill="var(--orange)" stroke="none" /></svg></span><span className="sw">Consulting</span></div><p className="service-para">Direction, diagnosis and a community funnel that actually holds.</p></a></li>
          <li className="service"><a className="service-link" href="/telegram-bot-development/"><div className="service-block"><span className="sw">Telegram</span><span className="service-svg"><svg viewBox="0 0 64 64"><rect x="10" y="18" width="44" height="34" rx="10" fill="var(--orange)" /><circle cx="24" cy="34" r="5" fill="#fff" /><circle cx="40" cy="34" r="5" fill="#fff" /><path d="M32 18 V8" strokeWidth="4" /><circle cx="32" cy="7" r="4" fill="#fff" /></svg></span><span className="sw">Bots</span></div><p className="service-para">Custom bots that onboard, qualify and support your community around the clock.</p></a></li>
          <li className="service"><a className="service-link" href="/services/#automation-ai"><div className="service-block"><span className="sw">Automation</span><span className="service-svg"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#fff" /><circle cx="32" cy="32" r="9" fill="var(--orange)" /><path d="M32 4 V14 M32 50 V60 M4 32 H14 M50 32 H60" strokeWidth="6" /></svg></span><span className="sw">& AI</span></div><p className="service-para">Dashboards, automated reports and assistants that remove manual campaign work.</p></a></li>
        </ol>
      </div>
    </section>


    <section className="pricing" id="tony-ai">
      <div className="sec-head">
        <p className="kicker">Our own AI agent</p>
        <h2 className="sec-title dual" data-split>Prefer to <br />run it yourself?</h2>
      </div>
      <p className="plans-note">Ton'y Ai is the Telegram ads agent we built. Tell it what you want to promote, check the preview and approve — it launches only after you do.</p>
      <p style={{ textAlign: "center", marginTop: 28 }}><Talk label="See how Ton'y works" href="/tony-ai/" /></p>
    </section>


    
    <section className="pricing" id="pricing">
      <div className="sec-head">
        <p className="kicker">Packages</p>
        <h2 className="sec-title dual" data-split>Pick your <br />push</h2>
      </div>
      <Plans variant="features" />
      <p className="plans-note">Every price includes the ad spend. Reach figures are campaign targets, not guarantees. Member growth depends on your niche, offer, creative and budget.</p>
      <p className="plans-note" style={{ marginTop: "1.2rem" }}>
        Planning deeper:{" "}
        <a href="/telegram-ads-cpm/">Telegram Ads CPM in 2026</a> ·{" "}
        <a href="/telegram-advertising-agency-india/">Telegram advertising in India</a> ·{" "}
        <a href="/telegram-advertising-agency-uae/">Telegram advertising in the UAE</a> ·{" "}
        <a href="/best-telegram-ads-agencies/">agencies compared honestly</a>
      </p>
    </section>

    
    <section className="principles" id="principles">
      <div className="sec-head sec-head--center">
        <p className="kicker">How we think</p>
        <h2 className="sec-title dual" data-split>Four rules, <br />no exceptions</h2>
      </div>
      <div className="deck-panel">
        <button className="deck-next" type="button" aria-label="Next card"><svg viewBox="0 0 16 16"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></button>
        <div className="deck" aria-live="polite">
          <article className="deck-card"><span className="deck-n">01</span><h3>Specialists, not generalists</h3><p>Telegram is the core discipline, not a line item bolted onto a social media retainer. Everything else we do supports it.</p></article>
          <article className="deck-card"><span className="deck-n">02</span><h3>Research before spend</h3><p>Channel discovery, audience and competitor research decide placement. Nothing runs on a guess.</p></article>
          <article className="deck-card"><span className="deck-n">03</span><h3>Compliance is the filter</h3><p>We work in regulated niches, which means we read the rules before we write the ad.</p></article>
          <article className="deck-card"><span className="deck-n">04</span><h3>Honest measurement</h3><p>We report what is verifiable and name the attribution gaps out loud, instead of filling them with a guess.</p></article>
        </div>
        <span className="deck-cursor" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></span>
        <div className="deck-ticks" role="tablist" aria-label="Choose card"></div>
      </div>
    </section>

    
    <ProofStrip />
    <section className="faq" id="faq">
      <div className="faq-left">
        <p className="kicker">Frequently asked questions</p>
        <h2 className="sec-title dual" data-split>Questions <br />we get a lot</h2>
        <svg className="faq-art" viewBox="0 0 420 300" aria-hidden="true">
          <g className="faq-bot">
            <path d="M210 70 V40" /><circle cx="210" cy="32" r="10" fill="var(--orange)" />
            <rect x="110" y="70" width="200" height="150" rx="40" fill="#fff" />
            <rect x="140" y="105" width="140" height="70" rx="26" fill="var(--ink)" />
            <circle className="eye" cx="180" cy="140" r="12" fill="var(--orange)" stroke="none" />
            <circle className="eye" cx="240" cy="140" r="12" fill="var(--orange)" stroke="none" />
            <path d="M190 196 q20 14 40 0" fill="none" />
            <rect x="140" y="220" width="140" height="60" rx="18" fill="var(--orange)" />
          </g>
          <g className="faq-q q1"><circle cx="70" cy="80" r="36" fill="var(--orange)" /><text stroke="none" x="70" y="96" textAnchor="middle" className="art-text art-text--q">?</text></g>
          <g className="faq-q q2"><circle cx="356" cy="60" r="28" fill="#fff" /><text stroke="none" x="356" y="73" textAnchor="middle" className="art-text art-text--q2">?</text></g>
        </svg>
      </div>
      <div className="faq-list">
        <div className="faq-item"><button className="faq-q-btn" type="button">Which platforms do you advertise on?</button><div className="faq-a"><p>Telegram is our core. We also run Meta (Facebook and Instagram) and Google campaigns, and handle the creative and landing pages they need.</p><span className="faq-logo">TA</span></div></div>
        <div className="faq-item"><button className="faq-q-btn" type="button">Do you guarantee results?</button><div className="faq-a"><p>No. Results depend on niche, offer, creative, audience, budget and platform conditions. We don’t guarantee returns, member counts or conversions, and we don’t give investment advice. We do promise honest, verifiable reporting.</p><span className="faq-logo">TA</span></div></div>
        <div className="faq-item"><button className="faq-q-btn" type="button">Do you work with trading and crypto projects?</button><div className="faq-a"><p>Yes, it’s a big part of what we do, but only where the offer is lawful and compliant with platform rules and local advertising policy. No misleading claims, no guaranteed-profit language.</p><span className="faq-logo">TA</span></div></div>
        <div className="faq-item"><button className="faq-q-btn" type="button">Where are you based?</button><div className="faq-a"><p>We have representation in India and the UAE and work with clients worldwide. Telegram is borderless, so we plan campaigns around where your audience is.</p><span className="faq-logo">TA</span></div></div>
        <div className="faq-item"><button className="faq-q-btn" type="button">Can you build a Telegram bot for us?</button><div className="faq-a"><p>Yes. We build custom bots for onboarding, lead collection, qualification and support, plus the automation and reporting around them.</p><span className="faq-logo">TA</span></div></div>
        <div className="faq-item"><button className="faq-q-btn" type="button">Which niches do you cover?</button><div className="faq-a"><p>Forex, crypto and Web3, trading communities, arbitrage and finance, SaaS, creators and e-commerce. Regulated categories run only where lawful.</p><span className="faq-logo">TA</span></div></div>
        <div className="faq-item"><button className="faq-q-btn" type="button">Do you have a tool I can use without the agency?</button><div className="faq-a"><p>Yes. Ton’y Ai (tonyads.app) is our AI ads agent inside Telegram. It plans a Telegram ad campaign with you and launches it only after you approve the preview.</p><span className="faq-logo">TA</span></div></div>
        <div className="faq-item"><button className="faq-q-btn" type="button">How do we start?</button><div className="faq-a"><p>Send us a brief on Telegram: what you’re growing, who it’s for and your budget range. We’ll come back with a plan.</p><span className="faq-logo">TA</span></div></div>
      </div>
    </section>

    <section id="results-geo" style={{padding: "72px 6vw", background: "#f6f1ea", borderTop: "1px solid rgba(0,0,0,.08)"}}>
      <p className="kicker" style={{margin: "0 0 8px"}}>Results</p>
      <h2 className="sp-h2" style={{fontSize: "clamp(1.8rem,3vw,2.6rem)", margin: "0 0 28px"}}>Campaign results, published plainly</h2>
      <div className="sp-stats" style={{display: "flex", flexWrap: "wrap", gap: "18px"}}>
        <a className="sp-stat" style={{"--r": "-2deg", textDecoration: "none", color: "inherit"} as React.CSSProperties} href="/work-forex-advance/"><b>+4,670</b><span>Forex Advance members in 13 days (30.13K to 34.8K)</span></a>
        <a className="sp-stat" style={{"--r": "2deg", textDecoration: "none", color: "inherit"} as React.CSSProperties} href="/work-trading-signals/"><b>+7,800</b><span>Trading Signals members in 12 days (132.7K to 140.5K)</span></a>
        <a className="sp-stat" style={{"--r": "-3deg", textDecoration: "none", color: "inherit"} as React.CSSProperties} href="/work-fxtradingvision/"><b>+5,600</b><span>FxTradingVision members in three weeks at 331.7K scale</span></a>
        <a className="sp-stat" style={{"--r": "3deg", textDecoration: "none", color: "inherit"} as React.CSSProperties} href="/work-quotex/"><b>1.3+ yrs</b><span>Quotex retainer, ongoing</span></a>
      </div>
      <p style={{marginTop: "22px", maxWidth: "640px", fontSize: "15px", lineHeight: 1.55, color: "#333"}}>
        TELES ADS is a Telegram-first advertising agency founded in August 2024, with representation in India and the UAE
        and clients worldwide. Owner: @irugy. Manager: @ExpertsAd. New clients: <a href="https://t.me/TeIeAd" target="_blank" rel="noopener">@TeIeAd</a>.
        {" "}Sep–Oct 2026 figures from client channel screenshots; reach figures are targets, not guarantees.
      </p>
    </section>

      <TeamPreview />
      </main>
  );
}
