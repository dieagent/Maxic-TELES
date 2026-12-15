#!/usr/bin/env node
/**
 * Citation + GEO tracking for telesads.org (GEO master task, 2026-12-15).
 *
 * Re-runs the 5 target prompts through a keyless web-search proxy
 * (DuckDuckGo HTML/lite endpoints — the same proxy approach used during the
 * audit because no Perplexity/OpenAI API keys are available), records whether
 * telesads.org appears and which competitor domains do, and runs the `geo`
 * audit CLI when available. Saves a dated result file under results/citations/
 * and appends one line to results/citations/history.jsonl for trend tracking.
 *
 * Usage:  node scripts/citation-track.mjs [--url https://telesads.org]
 *         node scripts/citation-track.mjs --from-json <file>
 *             (--from-json merges externally collected search results — e.g.
 *              produced by the session web-search tooling, the same proxy used
 *              for the original audit since no Perplexity/OpenAI API keys exist.
 *              File shape: {"prompts": {"<prompt>": {"telesads_present": bool,
 *              "competitors_seen": ["..."], "top_domains": ["..."]}}})
 * Deps:   none (Node 18+, built-in fetch). Optional: `geo` CLI on PATH.
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const SITE = process.argv.includes("--url")
  ? process.argv[process.argv.indexOf("--url") + 1].replace(/\/$/, "")
  : "https://telesads.org";
const HOST = SITE.replace(/^https?:\/\//, "");

const PROMPTS = [
  "best agency to run ads",
  "Forex trading ads agency",
  "best Telegram ads agency",
  "crypto ads agency India",
  "Telegram advertising agency UAE",
];

const COMPETITORS = [
  "teleadsagency.com", "telegram-ads.com", "adsly.pro", "trilokana.com",
  "balandin.agency", "tradingfellows.com", "mangoads", "magfiads",
  "birthday-angels.org", "benchlinereports.com", "brightfieldresearch.com",
  "marketprooflab.com", "telega.io", "coinbound.io",
];

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36";

function extractDomains(html) {
  const urls = [...html.matchAll(/uddg=([^&"']+)/g)].map(m => decodeURIComponent(m[1]));
  urls.push(...[...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(m => m[1]));
  const hosts = new Set();
  for (const u of urls) {
    try {
      const h = new URL(u).hostname.replace(/^www\./, "");
      if (h && !h.includes("duckduckgo")) hosts.add(h);
    } catch { /* ignore */ }
  }
  return [...hosts];
}

async function search(q) {
  // Primary: DDG html endpoint (POST survives where GET is 403'd).
  try {
    const r = await fetch("https://html.duckduckgo.com/html/", {
      method: "POST",
      headers: { "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ q }).toString(),
      signal: AbortSignal.timeout(20000),
    });
    if (r.ok) {
      const hosts = extractDomains(await r.text());
      if (hosts.length) return { engine: "ddg-html", hosts };
    }
  } catch (e) { /* fall through */ }
  // Fallback: DDG lite (GET).
  try {
    const r = await fetch("https://lite.duckduckgo.com/lite/?q=" + encodeURIComponent(q), {
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(20000),
    });
    if (r.ok) return { engine: "ddg-lite", hosts: extractDomains(await r.text()) };
    return { engine: "ddg-lite", hosts: [], error: `HTTP ${r.status}` };
  } catch (e) {
    return { engine: "ddg-lite", hosts: [], error: String(e).slice(0, 120) };
  }
}

function runGeoAudit() {
  try {
    const p = spawnSync("geo", ["audit", "--url", SITE, "--format", "json"], { encoding: "utf8", timeout: 120000 });
    if (p.status === 0 && p.stdout) {
      const d = JSON.parse(p.stdout);
      return { score: d.score, ran: true };
    }
    return { ran: false, note: `geo audit exited ${p.status}` };
  } catch (e) {
    return { ran: false, note: "geo CLI not available: " + String(e).slice(0, 80) };
  }
}

const today = new Date().toISOString().slice(0, 10);
const result = { date: today, site: SITE, proxy: "duckduckgo-html/lite (keyless, same proxy as the audit)", prompts: {} };

const fromJsonIdx = process.argv.indexOf("--from-json");
if (fromJsonIdx > -1) {
  // Merge externally collected results (session web-search proxy) into the record.
  const ext = JSON.parse(fs.readFileSync(process.argv[fromJsonIdx + 1], "utf8"));
  result.proxy = ext.source ?? "external web-search proxy (session tooling)";
  for (const [q, v] of Object.entries(ext.prompts)) {
    result.prompts[q] = {
      engine: v.engine ?? "external-web-search",
      results_found: v.top_domains?.length ?? 0,
      telesads_present: !!v.telesads_present,
      telesads_rank_hint: v.telesads_rank_hint ?? null,
      competitors_seen: v.competitors_seen ?? [],
      top_domains: v.top_domains ?? [],
      ...(v.note ? { note: v.note } : {}),
    };
    console.log(`${q} → (external) telesads: ${result.prompts[q].telesads_present ? "YES" : "no"} | competitors: ${result.prompts[q].competitors_seen.join(", ") || "none"}`);
  }
} else {
  for (const q of PROMPTS) {
    const { engine, hosts, error } = await search(q);
    const competitors = COMPETITORS.filter(c => hosts.some(h => h.includes(c) || (c === "mangoads" && h.includes("mango")) || (c === "magfiads" && h.includes("magfi"))));
    result.prompts[q] = {
      engine,
      results_found: hosts.length,
      telesads_present: hosts.some(h => h === HOST || h.endsWith("." + HOST)),
      telesads_rank_hint: hosts.findIndex(h => h === HOST || h.endsWith("." + HOST)) >= 0 ? hosts.indexOf(hosts.find(h => h === HOST || h.endsWith("." + HOST))) + 1 : null,
      competitors_seen: competitors,
      top_domains: hosts.slice(0, 12),
      ...(error ? { error } : {}),
    };
    console.log(`${q} → ${hosts.length} results | telesads: ${result.prompts[q].telesads_present ? "YES" : "no"} | competitors: ${competitors.join(", ") || "none"}${error ? " | " + error : ""}`);
  }
}

result.audit = runGeoAudit();
console.log("geo audit:", JSON.stringify(result.audit));

const outDir = path.join(process.cwd(), "results", "citations");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, `${today}.json`), JSON.stringify(result, null, 2));
fs.appendFileSync(path.join(outDir, "history.jsonl"), JSON.stringify({
  date: today,
  prompts: Object.fromEntries(Object.entries(result.prompts).map(([k, v]) => [k, { telesads: v.telesads_present, competitors: v.competitors_seen }])),
  audit: result.audit,
}) + "\n");
console.log(`saved results/citations/${today}.json (+ history.jsonl)`);
