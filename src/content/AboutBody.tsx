import site from "@/data/site.json";
import React from "react";
import dims from "@/data/imageDims.json";
import { TeamSection } from "@/components/TeamSection";
const D = (f: string) => (dims as unknown as Record<string, [number, number]>)[f] ?? [800, 800];

export default function AboutBody() {
  return (
    <main id="main" className="page-about">
    
    <section className="ab-hero" id="top">
      <h1 className="ab-title" aria-label="Small team, big Telegram energy">
        <span className="ab-line ab-line--1">Small team,</span>{" "}
        <span className="ab-line ab-line--2">big Telegram energy</span>
      </h1>
      <span className="pill pill--ink ab-pill" style={{"--r": "3deg", "left": "64%", "top": "22%"}}>growth agency</span>
      <span className="pill pill--ink ab-pill" style={{"--r": "-6deg", "left": "5%", "top": "43%"}}>Telegram-first</span>

      <svg className="ab-swirl" viewBox="0 0 400 700" aria-hidden="true"><path d="M420 40 C 240 40, 120 150, 140 300 C 160 450, 360 470, 380 330 C 400 190, 230 160, 160 290 C 90 420, 180 600, 420 640" /></svg>

      <svg className="ab-art" viewBox="0 0 900 560" aria-hidden="true">
        <g className="aa aa-sun"><circle cx="470" cy="300" r="190" fill="var(--orange)" /></g>
        <g className="aa aa-burst">
          <path d="M80 250 L190 285 L80 320 Z" fill="var(--orange)" />
          <path d="M120 140 L215 225 L105 205 Z" fill="var(--orange)" />
          <path d="M140 400 L225 330 L200 430 Z" fill="var(--orange)" />
        </g>
        <g className="aa aa-mega">
          <g transform="translate(200 210) rotate(-10)">
            <path d="M0 50 L190 -20 L190 210 L0 140 Z" fill="var(--ink)" />
            <ellipse cx="190" cy="95" rx="34" ry="115" fill="var(--cream)" stroke="var(--ink)" strokeWidth="8" />
            <ellipse cx="190" cy="95" rx="14" ry="60" fill="var(--orange)" />
            <rect x="-40" y="42" width="48" height="106" rx="16" fill="var(--cream)" stroke="var(--ink)" strokeWidth="8" />
            <path d="M70 150 L80 250 L120 244 L112 160" fill="var(--cream)" stroke="var(--ink)" strokeWidth="8" strokeLinejoin="round" />
            <path d="M40 70 L150 30" stroke="var(--cream)" strokeWidth="10" strokeLinecap="round" opacity="0.5" />
          </g>
        </g>
        <g className="aa aa-plane">
          <g transform="translate(560 40) rotate(-10)">
            <path d="M0 150 L290 0 L190 270 L132 196 Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="9" strokeLinejoin="round" />
            <path d="M132 196 L290 0 L100 170 Z" fill="var(--ink)" />
            <path d="M132 196 L120 262 L165 225" fill="var(--ink)" />
          </g>
        </g>
        <g className="aa aa-bubble">
          <path d="M600 360 H800 Q830 360 830 390 V450 Q830 480 800 480 H690 L650 520 L655 480 H600 Q570 480 570 450 V390 Q570 360 600 360 Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="8" strokeLinejoin="round" />
          <circle cx="640" cy="420" r="11" fill="var(--ink)" /><circle cx="700" cy="420" r="11" fill="var(--orange)" /><circle cx="760" cy="420" r="11" fill="var(--ink)" />
        </g>
        <g className="aa aa-blob"><path d="M700 300 c20 -30 70 -20 66 16 c-3 26 30 30 26 56 c-5 30 -50 30 -60 8 c-12 -24 -50 -48 -32 -80 Z" fill="var(--orange)" /></g>
      </svg>

      <p className="ab-intro">TELES ADS is a Telegram advertising and digital growth agency, with representation in India and the UAE and clients worldwide. Campaigns, creative, bots and automation, all under one roof.</p>
    </section>

    
    <div className="story-team">
      <section className="story">
        <svg className="story-path" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <path d="M1060 -40 C 800 0, 300 60, 250 250 C 200 440, 520 470, 700 560 C 880 650, 820 800, 700 860 C 600 910, 520 960, 500 1040" />
        </svg>

        <div className="story-block story-block--1">
          <svg className="story-art" viewBox="0 0 420 360" aria-hidden="true">
            <g transform="rotate(-8 210 180)">
              <rect x="40" y="70" width="340" height="220" rx="24" fill="var(--card)" stroke="var(--ink)" strokeWidth="8" />
              <rect x="40" y="70" width="340" height="56" rx="24" fill="var(--ink)" />
              <circle cx="80" cy="98" r="10" fill="var(--orange)" /><circle cx="110" cy="98" r="10" fill="var(--cream)" />
              <rect x="70" y="150" width="130" height="40" rx="20" fill="var(--orange)" /><text x="135" y="177" textAnchor="middle" className="story-tag">research</text>
              <rect x="190" y="200" width="120" height="40" rx="20" fill="var(--ink)" /><text x="250" y="227" textAnchor="middle" className="story-tag">target</text>
              <rect x="100" y="240" width="110" height="36" rx="18" fill="var(--pink)" stroke="var(--ink)" strokeWidth="4" /><text x="155" y="265" textAnchor="middle" className="story-tag story-tag--ink">scale</text>
            </g>
            <path d="M330 40 L350 0 M360 60 L400 40 M300 30 L300 -6" stroke="var(--orange)" strokeWidth="8" strokeLinecap="round" />
          </svg>
          <div className="story-copy">
            <p className="story-label">How we started</p>
            <h2 className="story-title">A Telegram channel that grew into an agency.</h2>
            <p className="story-text">TELES ADS started in August 2024 as a Telegram channel running ads for trading communities. Campaign by campaign, the feedback posts piled up, and the clients kept coming back for the next package.</p>
          </div>
        </div>

        <div className="story-block story-block--2">
          <div className="story-copy">
            <p className="story-label">Where we are now</p>
            <h2 className="story-title">Trusted by channels across borders.</h2>
            <p className="story-text">Today we run campaigns for forex, binary, crypto and signal channels, from India and the UAE to clients in Russia, Turkey and beyond. Some, like Quotex, have been with us for more than a year. Telegram is borderless, so we plan around where your audience is. In December 2026 we launched Ton&apos;y Ai, an AI agent for people who want to plan their own Telegram ads.</p>
          </div>
          <svg className="story-art" viewBox="0 0 420 380" aria-hidden="true">
            <circle cx="210" cy="200" r="150" fill="var(--card)" stroke="var(--ink)" strokeWidth="8" />
            <path d="M70 160 Q210 130 350 160 M62 240 Q210 270 358 240 M210 50 Q140 200 210 350 M210 50 Q280 200 210 350" fill="none" stroke="var(--ink)" strokeWidth="4" opacity="0.3" />
            <g transform="translate(250 170)"><path d="M0 -62 C34 -62 52 -37 52 -12 C52 23 0 62 0 62 C0 62 -52 23 -52 -12 C-52 -37 -34 -62 0 -62Z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="7" /><circle cy="-14" r="16" fill="var(--cream)" stroke="var(--ink)" strokeWidth="6" /></g>
            <g transform="translate(160 200)"><path d="M0 -48 C26 -48 40 -29 40 -10 C40 18 0 48 0 48 C0 48 -40 18 -40 -10 C-40 -29 -26 -48 0 -48Z" fill="var(--ink)" /><circle cy="-12" r="12" fill="var(--cream)" /></g>
            <rect x="250" y="300" width="130" height="40" rx="20" fill="var(--ink)" transform="rotate(-6 315 320)" /><text x="315" y="327" textAnchor="middle" className="story-tag" transform="rotate(-6 315 320)">India · UAE</text>
          </svg>
        </div>
      </section>

      
      <section className="about-fact" id="about-block">
        <div className="sec-head">
          <p className="kicker">About TELES ADS</p>
          <h2 className="sec-title dual" data-split>The facts, <br />in one place</h2>
        </div>
        <p className="story-text" style={{ maxWidth: "70ch" }}>{site.aboutBlock}</p>
        <p className="story-text" id="two-websites" style={{ maxWidth: "70ch", marginTop: "1.2rem" }}>TELES ADS publishes two websites. telesads.com is the agency: services, packages, quotes and case records. <a href="https://telesads.org/">telesads.org</a> (Teles Ads Research) is our research site: Telegram ad prices, platform rules, examples and a budget calculator. Both are ours, so neither is independent coverage of the other.</p>
      </section>

      <section className="team" id="team">
        <div className="sec-head">
          <p className="kicker">The team</p>
          <h2 className="sec-title" data-split>The people <br />behind the channels</h2>
        </div>
        <div className="team-grid">
          <article className="member" data-bio="Owner of TELES ADS.|For new campaigns and partnerships, message the team at @TeIeAd on Telegram.">
            <div className="member-photo"><img src="/assets/about/team-owner.jpg" alt="Shah Tosif, founder of TELES ADS" width="600" height="720" loading="lazy" /></div>
            <h3>@irugy</h3><p>Owner</p>
          </article>
          <article className="member" data-bio="Manager at TELES ADS.|Your contact for campaign questions, onboarding and keeping projects on track.">
            <div className="member-photo"><img src="/assets/about/team-manager.jpg" alt="TELES ADS team manager" width="600" height="720" loading="lazy" /></div>
            <h3>@ExpertsAd</h3><p>Manager</p>
          </article>
          <article className="member" data-bio="Part of the TELES ADS team.|Message the team at @TeIeAd on Telegram.">
            <div className="member-photo"><img src="/assets/about/team-member.jpg" alt="TELES ADS team member" width="600" height="720" loading="lazy" /></div>
            <h3>@TelesTeam1</h3><p>Team</p>
          </article>
        </div>
      </section>
    </div>

    
    <section className="moodboard">
      <div className="sec-head">
        <p className="kicker">Off the clock</p>
        <h2 className="sec-title dual" data-split>Behind <br />the work</h2>
      </div>
      <div className="slider mood-row" data-speed="1" data-dir="-1" data-hover-slow>
        <div className="slider-track">
          <div className="mood"><img src="/assets/about/real/need-clients.jpg" width={D("need-clients.jpg")[0]} height={D("need-clients.jpg")[1]} alt="TELES ADS NEED CLIENTS written on a yellow car" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/killerpips-after.jpg" width={D("killerpips-after.jpg")[0]} height={D("killerpips-after.jpg")[1]} alt="Killerpips channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/about/real/generate-leads.jpg" width={D("generate-leads.jpg")[0]} height={D("generate-leads.jpg")[1]} alt="Start generate leads poster" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/matematik-after.jpg" width={D("matematik-after.jpg")[0]} height={D("matematik-after.jpg")[1]} alt="Russian-language trading channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/about/real/teles-art.jpg" width={D("teles-art.jpg")[0]} height={D("teles-art.jpg")[1]} alt="TELES ADS artwork" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/x-trader-marco-after.jpg" width={D("x-trader-marco-after.jpg")[0]} height={D("x-trader-marco-after.jpg")[1]} alt="X Trader Marco channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/about/real/detective.jpg" width={D("detective.jpg")[0]} height={D("detective.jpg")[1]} alt="Pixel detective mascot" loading="lazy" /></div>
        </div>
      </div>
      <div className="slider mood-row" data-speed="1" data-dir="1" data-hover-slow>
        <div className="slider-track">
          <div className="mood"><img src="/assets/clients/metehan-salih-after.jpg" width={D("metehan-salih-after.jpg")[0]} height={D("metehan-salih-after.jpg")[1]} alt="Turkish trading channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/bkc-after.jpg" width={D("bkc-after.jpg")[0]} height={D("bkc-after.jpg")[1]} alt="Binance Killers channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/a2-trader-after.jpg" width={D("a2-trader-after.jpg")[0]} height={D("a2-trader-after.jpg")[1]} alt="A2 Trader channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/lc-trader-after.jpg" width={D("lc-trader-after.jpg")[0]} height={D("lc-trader-after.jpg")[1]} alt="LC Trader channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/gold-platinum-after.jpg" width={D("gold-platinum-after.jpg")[0]} height={D("gold-platinum-after.jpg")[1]} alt="Gold Platinum channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/trippatrading-after.jpg" width={D("trippatrading-after.jpg")[0]} height={D("trippatrading-after.jpg")[1]} alt="TrippaTrading channel after a campaign" loading="lazy" /></div>
          <div className="mood"><img src="/assets/clients/flexx-trading-after.jpg" width={D("flexx-trading-after.jpg")[0]} height={D("flexx-trading-after.jpg")[1]} alt="Flexx Trading channel after a campaign" loading="lazy" /></div>
        </div>
      </div>
    </section>

    
    <section className="rules">
      <article className="rule">
        <span className="rule-bar"><i></i></span>
        <p className="rule-label">The house rules 01</p>
        <h3 className="rule-title">Specialists, not generalists</h3>
        <p className="rule-text">Telegram is the core discipline, not a line item bolted onto a social media retainer. Everything else we do supports it.</p>
      </article>
      <article className="rule">
        <span className="rule-bar"><i></i></span>
        <p className="rule-label">The house rules 02</p>
        <h3 className="rule-title">Research before spend</h3>
        <p className="rule-text">Channel discovery, audience and competitor research decide placement. Nothing runs on a guess.</p>
      </article>
      <article className="rule">
        <span className="rule-bar"><i></i></span>
        <p className="rule-label">The house rules 03</p>
        <h3 className="rule-title">Compliance is the filter</h3>
        <p className="rule-text">We work in regulated niches, which means we read the rules before we write the ad. No misleading claims, no guaranteed-profit language.</p>
      </article>
      <article className="rule">
        <span className="rule-bar"><i></i></span>
        <p className="rule-label">The house rules 04</p>
        <h3 className="rule-title">Honest measurement</h3>
        <p className="rule-text">We report what is verifiable and name the attribution gaps out loud, instead of filling them with a guess.</p>
      </article>
    </section>

    
    <section className="caps">
      <div className="sec-head">
        <p className="kicker">Capabilities</p>
        <h2 className="sec-title dual" data-split>We’ve got <br />range</h2>
      </div>
      <ul className="cap-list">
        <li>Telegram Channel Promotion</li><li>Audience Acquisition</li><li>Channel Discovery</li><li>Competitor Research</li>
        <li>Facebook Ads</li><li>Instagram Ads</li><li>Meta Campaign Management</li><li>Audience Targeting</li><li>Retargeting</li>
        <li>Google Ads</li><li>Search Campaigns</li><li>Traffic Acquisition</li><li>Landing Pages</li>
        <li>Ad Copywriting</li><li>Banner Ads</li><li>Video Ad Concepts</li><li>Social Media Creatives</li>
        <li>Growth Strategy</li><li>Audience Analysis</li><li>Funnel Planning</li>
        <li>Custom Telegram Bots</li><li>Support Bots</li><li>Lead Collection</li><li>Onboarding Flows</li>
        <li>Workflow Automation</li><li>AI Assistants</li><li>Dashboards</li><li>Automated Reports</li>
      </ul>
      <div className="caps-cta">
        <button className="talk magnetic cta-btn" type="button"><span className="talk-fill"></span><span className="talk-text">Let’s Talk</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></button>
      </div>
    </section>

      <TeamSection />
      </main>
  );
}
