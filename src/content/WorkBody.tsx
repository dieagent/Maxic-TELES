import React from "react";
import site from "@/data/site.json";
import ProjectCard from "@/components/ProjectCard";

export default function WorkBody() {
  return (
    <main id="main" className="page-work">
    <section className="ab-hero work-hero" id="top">
      <h1 className="ab-title" aria-label="A few channels we helped grow">
        <span className="ab-line ab-line--1" aria-hidden="true">A few channels</span>
        <span className="ab-line ab-line--2" aria-hidden="true">we helped grow</span>
      </h1>
      <span className="pill pill--ink ab-pill" style={{"--r": "4deg", "left": "60%", "top": "21%"}}>real screenshots</span>
      <span className="pill pill--ink ab-pill" style={{"--r": "-6deg", "left": "5%", "top": "43%"}}>Telegram Ads</span>
      <svg className="ab-swirl" viewBox="0 0 400 700" aria-hidden="true"><path d="M420 40 C 240 40, 120 150, 140 300 C 160 450, 360 470, 380 330 C 400 190, 230 160, 160 290 C 90 420, 180 600, 420 640" /></svg>
      <svg className="ab-art" viewBox="0 0 900 560" aria-hidden="true">
        <g className="aa"><circle cx="420" cy="300" r="200" fill="var(--orange)" /></g>
        <g className="aa aa-bubble"><g transform="translate(230 70) rotate(-8)">
          <rect width="260" height="470" rx="40" fill="var(--ink)" /><rect x="14" y="16" width="232" height="438" rx="30" fill="var(--cream)" />
          <rect x="40" y="60" width="120" height="14" rx="7" fill="var(--ink)" /><rect x="40" y="84" width="80" height="10" rx="5" fill="#bbb" />
          <path d="M44 380 L100 320 L140 345 L210 250" fill="none" stroke="var(--orange)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M175 250 H210 V285" fill="none" stroke="var(--orange)" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="40" y="130" width="180" height="70" rx="18" fill="var(--pink)" stroke="var(--ink)" strokeWidth="5" />
        </g></g>
        <g className="aa aa-plane"><g transform="translate(560 60) rotate(-10)">
          <path d="M0 150 L290 0 L190 270 L132 196 Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="9" strokeLinejoin="round" />
          <path d="M132 196 L290 0 L100 170 Z" fill="var(--ink)" /><path d="M132 196 L120 262 L165 225" fill="var(--ink)" />
        </g></g>
        <g className="aa aa-burst"><path d="M90 250 L200 285 L90 320 Z" fill="var(--orange)" /><path d="M130 140 L225 225 L115 205 Z" fill="var(--orange)" /></g>
        <g className="aa aa-blob"><g transform="translate(600 380) rotate(8)"><rect width="200" height="80" rx="40" fill="var(--ink)" /><text x="100" y="52" textAnchor="middle" style={{"fontFamily": "var(--f-display)", "fontWeight": "800", "fontSize": "40px", "fill": "#fff"}}>+18K</text></g></g>
      </svg>
      <p className="ab-intro">Forex, binary, crypto and signal channels we’ve run campaigns for. Before and after, straight from the channels.</p>
    </section>

    <section className="work work--page" id="work">
      <div className="sec-head">
        <p className="kicker">All work</p>
        <h2 className="sec-title dual" data-split>Before,<br />after, proof</h2>
      </div>
      <div className="projects">{site.clients.map((c) => <ProjectCard key={c.slug} slug={c.slug} />)}      </div>
    </section>

    <section className="cs-info work-how" id="how">
      <div className="cs-side"><p className="kicker">The method</p><p className="cs-when">No padding, no guarantees</p></div>
      <div className="cs-body">
        <h2 className="cs-h">Behind the before and after</h2>
        <p className="cs-p">Every campaign here runs the same honest loop: a destination worth visiting, ads written to filter rather than flatter, placements and platform campaigns aimed at the niche, and a report that shows what the spend actually bought. Package scope is fixed, so the math at the end is simple — spend divided by real, verified joins.</p>
        <p className="cs-p">The screenshots are unedited and each case study opens the books: packages used, days run, cost per added member. If that's the kind of advertising you want for your channel, the pricing guide explains the mechanics, or send a brief and we'll come back with a plan.</p>
        <p className="cs-p">Past campaigns don't guarantee future ones — niche, offer and budget move every result. What we promise is process: clean creative, vetted placements and numbers you can check.</p>
      </div>
    </section>
  </main>
  );
}
