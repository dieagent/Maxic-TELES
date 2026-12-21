"use client";

import { useEffect } from "react";

/**
 * Phase 6 — AI-referral tracking (telesads.org).
 * Classifies the visit referrer against the AI platforms named in the master
 * plan, then (1) fires a Vercel Web Analytics custom event "AI referral" and
 * (2) pings the first-party counter (teles-reflog) that feeds the weekly
 * report in results/. Stores no PII — only the AI source host + page path.
 * Runs once per pageview; no cookies; reduced-motion irrelevant (no visuals).
 */

const AI_SOURCES = [
  "chatgpt.com",
  "chat.openai.com",
  "perplexity.ai",
  "copilot.microsoft.com",
  "gemini.google.com",
  "claude.ai",
];

const REFLOG = "https://teles-reflog.vercel.app/api/ai-referral";

function classify(referrer: string): string | null {
  try {
    const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
    for (const src of AI_SOURCES) {
      if (host === src || host.endsWith("." + src)) return src;
    }
  } catch {}
  return null;
}

export default function AiReferralTracker() {
  useEffect(() => {
    if (typeof document === "undefined") return;
    const src = classify(document.referrer);
    if (!src) return;

    import("@vercel/analytics")
      .then(({ track }) => {
        track("AI referral", { source: src });
      })
      .catch(() => {});

    try {
      fetch(`${REFLOG}?src=${encodeURIComponent(src)}&path=${encodeURIComponent(location.pathname)}`, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
      }).catch(() => {});
    } catch {}
  }, []);

  return null;
}
