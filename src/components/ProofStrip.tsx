import React from "react";

const FACTS = [
  { big: "1.3+ yrs", small: "running Telegram advertising for Quotex, one campaign after another" },
  { big: "$0.72–$1.00", small: "published cost per added member across case studies — the math is in the open" },
  { big: "100%", small: "of campaigns ship before/after screenshots from the actual channels" },
  { big: "0", small: "guaranteed member counts sold, ever — that language belongs to fake-member sellers" },
];

/** Fact-based proof strip: real client evidence, no invented quotes. */
export default function ProofStrip() {
  return (
    <section className="proof" id="proof">
      <div className="sec-head">
        <p className="kicker">The proof</p>
        <h2 className="sec-title dual" data-split>Facts you <br />can check</h2>
        <p className="proof-sub">We don’t paste invented quotes. Everything here is verifiable: case studies with per-join math, screenshots from the channels, and a public feedback channel you can read yourself.</p>
      </div>
      <div className="proof-grid">
        {FACTS.map((f) => (
          <div className="proof-card" key={f.big}>
            <b>{f.big}</b>
            <span>{f.small}</span>
          </div>
        ))}
      </div>
      <div className="proof-links">
        <a className="talk talk--sm" href="https://t.me/Teles_Feedback" target="_blank" rel="noopener"><span className="talk-fill"></span><span className="talk-text">Read client feedback ↗</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></a>
        <a className="talk talk--sm talk--light" href="/case-studies/"><span className="talk-fill"></span><span className="talk-text">See the case math</span><span className="talk-dot"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" /></svg></span></a>
      </div>
    </section>
  );
}
