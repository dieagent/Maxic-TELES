import React from "react";

export default function ContactOverlay() {
  return (
    <div className="contact" role="dialog" aria-modal="true" aria-labelledby="contact-title" hidden>
    <svg className="contact-wipe" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M-300 450 C 200 0, 600 900, 900 400 S 1500 0, 1900 500" />
    </svg>
    <div className="contact-inner" data-lenis-prevent>
      <div className="contact-top"><span className="contact-logo" role="img" aria-label="TELES ADS"><svg className="logo-svg"><use href="#logo" /></svg></span><button className="contact-close" type="button"><span>Close</span> ✕</button></div>
      <div className="contact-left">
        <h2 id="contact-title" className="contact-title">Let’s grow <br />something</h2>
        <p className="contact-copy">The fastest way to reach us is Telegram. Tell us what you’re growing, who it’s for and your budget range.</p>
      </div>
      <div className="contact-right">
        <p className="contact-h">Talk to the team</p>
        <a className="contact-link" href="https://t.me/TeIeAd" target="_blank" rel="noopener">@TeIeAd</a>
        <p className="contact-h">Email</p>
        <a className="contact-link" href="mailto:work@telesads.com">work@telesads.com</a>
        <div className="contact-pills">
          <a className="pill pill--ink" href="https://t.me/TelesAds" target="_blank" rel="noopener">Channel</a>
          <a className="pill pill--white" href="https://tonyads.app/" target="_blank" rel="noopener">Ton&apos;y Ai</a>
          <a className="pill pill--ink" href="https://t.me/Teles_Feedback" target="_blank" rel="noopener">Feedback</a>
        </div>
      </div>
      <svg className="contact-art" viewBox="0 0 300 200" aria-hidden="true"><g transform="translate(40 20) rotate(-12)"><path d="M0 110 L210 0 L138 192 L96 138 Z" fill="#fff" /><path d="M96 138 L210 0 L74 124 Z" fill="var(--ink)" /><path d="M96 138 L87 188 L120 161" fill="var(--ink)" /></g></svg>
    </div>
  </div>
  );
}
