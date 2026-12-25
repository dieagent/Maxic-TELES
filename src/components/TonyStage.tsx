"use client";

import { useEffect, useRef } from "react";
import TonyMascot from "./TonyMascot";

/**
 * The purple Ton'y band on /tony-ai/: the live mascot, two buttons, and a short example of a conversation.
 * The example plays once, when it scrolls into view. Without JavaScript or with reduced motion everything is simply there.
 */
export default function TonyStage() {
  const demo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = demo.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-waiting");
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.replace("is-waiting", "is-playing");
      seen.disconnect();
    }, { threshold: 0.3 });
    seen.observe(el);
    return () => { seen.disconnect(); el.classList.remove("is-waiting", "is-playing"); };
  }, []);

  return (
    <section className="tony-stage" aria-label="Ton'y Ai">
      <div className="tony-stage-in">
        <div className="tony-stage-left">
          <TonyMascot shape="star" live className="tony-stage-mascot" label="Ton'y Ai mascot, a white star with two eyes" />
          <p className="tony-stage-name">Ton&apos;y Ai</p>
          <p className="tony-stage-line">Tell Ton&apos;y what you want to promote. Nothing launches until you say yes.</p>
          <div className="tony-stage-actions">
            <a className="tony-btn" href="https://t.me/TonyadAi" target="_blank" rel="noopener">Open in Telegram</a>
            <a className="tony-btn tony-btn--ghost" href="https://tonyads.app/" target="_blank" rel="noopener">Visit tonyads.app</a>
          </div>
        </div>
        <div className="tony-demo" ref={demo}>
          <p className="tony-demo-note">Example conversation</p>
          <p className="tony-msg tony-msg--me tony-step-1">I want more readers for my cooking channel.</p>
          <div className="tony-row tony-step-2">
            <TonyMascot className="tony-row-face" />
            <p className="tony-msg">I read your channel. Here is a plan for people who follow food channels.</p>
          </div>
          <div className="tony-card tony-step-3">
            <p className="tony-card-title">Your campaign</p>
            <dl>
              <div><dt>Audience</dt><dd>Food and recipe channels</dd></div>
              <div><dt>Ad text</dt><dd>3 versions to choose from</dd></div>
              <div><dt>Budget</dt><dd>You set it</dd></div>
            </dl>
            <p className="tony-card-ok"><span>Approve</span></p>
          </div>
          <p className="tony-msg tony-msg--done tony-step-4">Approved by you. Now it goes to Telegram for review.</p>
        </div>
      </div>
    </section>
  );
}
