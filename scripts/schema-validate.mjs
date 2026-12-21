#!/usr/bin/env node
/**
 * Phase 4 (Master Build 20 Dec 2026): local structured-data validator.
 * Checks every built page's JSON-LD for the doc's Phase 4 checks:
 *   1. Organization node identical everywhere (deep equality on the node object)
 *   2. Organization required props: name, url, logo(>=112px), foundingDate, areaServed, slogan; sameAs = real profiles only
 *   3. BreadcrumbList on every inner page (all except "/")
 *   4. Every FAQPage question AND answer text appears verbatim in the page's visible HTML
 *   5. All {@id: ORG_ID} references resolve inside the same graph
 *   6. Article datePublished/dateModified are ISO dates
 *   7. No Review / AggregateRating nodes anywhere
 *   8. Service nodes only on service/niche/market pages
 * Usage: node scripts/schema-validate.mjs  (run after `next build` — reads out/)
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";

const ROOT = "out";
const pages = [];
const walk = (dir, rel = "") => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    const r = rel ? `${rel}/${f}` : f;
    if (statSync(p).isDirectory()) walk(p, r);
    else if (f === "index.html") pages.push(rel);
  }
};
walk(ROOT);

const SERVICE_OK = new Set(["/telegram-advertising/", "/telegram-channel-promotion/", "/telegram-bot-development/", "/trading-ads/", "/forex-ads/", "/crypto-ads/", "/binary-trading-ads/", "/quotex-ads/", "/pocket-option-ads/", "/telegram-advertising-agency-india/", "/telegram-advertising-agency-uae/", "/meta-instagram-advertising/", "/automation-ai/", "/creative-studio/", "/creators-brands/", "/"]);

let orgRef = null;
const problems = [];
let faqCount = 0, checked = 0;

const visibleText = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#x?(27|39);/g, "'").replace(/&#x?(2018|2019);/g, "\u2019")
    .replace(/&#x?(201C|201D);/g, '"').replace(/&#x?(2013|2014);/g, "\u2014")
    .replace(/&#x2026;/g, "\u2026").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ");

for (const dir of pages.sort()) {
  const html = readFileSync(join(ROOT, dir, "index.html"), "utf8");
  const path = (dir === "" ? "/" : "/" + dir + "/");
  if (path === "/404/") continue; // no JSON-LD on the 404 page (correct)
  const text = visibleText(html);
  const graphs = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => { try { return JSON.parse(m[1]); } catch (e) { problems.push([path, "JSON-LD parse error", String(e)]); return null; } })
    .filter(Boolean);
  const nodes = graphs.flatMap((g) => (g["@graph"] ? g["@graph"] : [g]));
  checked++;
  const byId = new Map(nodes.filter((n) => n["@id"]).map((n) => [n["@id"], n]));
  const org = nodes.find((n) => n["@id"] === "https://telesads.org/#organization");
  const types = new Set(nodes.map((n) => n["@type"]));

  if (org) {
    if (!orgRef) orgRef = JSON.stringify(org);
    else if (orgRef !== JSON.stringify(org)) problems.push([path, "Organization node differs between pages", ""]);
    for (const k of ["name", "url", "logo", "foundingDate", "areaServed", "slogan", "description"]) {
      if (!org[k]) problems.push([path, `Organization missing ${k}`, ""]);
    }
    if (org.logo && !(org.logo.width >= 112 && org.logo.height >= 112)) problems.push([path, "logo < 112px", ""]);
    for (const u of org.sameAs ?? []) {
      if (!/^https:\/\/(t\.me|x\.com|www\.instagram\.com|www\.linkedin\.com|www\.youtube\.com|clutch\.co|www\.g2\.com|www\.designrush\.com)/.test(u))
        problems.push([path, "sameAs contains non-profile or unverified URL", u]);
    }
  } else problems.push([path, "NO Organization node in graph", ""]);

  if (path !== "/" && !types.has("BreadcrumbList")) problems.push([path, "inner page missing BreadcrumbList", ""]);

  for (const n of nodes) {
    if (n["@type"] === "FAQPage") {
      faqCount++;
      for (const q of n.mainEntity ?? []) {
        if (!text.includes(q.name)) problems.push([path, "FAQ question NOT visible on page", q.name.slice(0, 60)]);
        const ans = q.acceptedAnswer?.text ?? "";
        if (!text.includes(ans)) problems.push([path, "FAQ answer NOT visible on page", ans.slice(0, 60)]);
      }
    }
    if (n["@type"] === "Review" || n["@type"] === "AggregateRating") problems.push([path, "Review/AggregateRating markup present (not allowed)", ""]);
    if (n["@type"] === "Service" && !SERVICE_OK.has(path)) problems.push([path, "Service node on non-service page", String(n.name).slice(0, 40)]);
    if (n["@type"] === "Article" || n["@type"] === "BlogPosting") {
      for (const k of ["datePublished", "dateModified"]) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(n[k] ?? "")) problems.push([path, `Article ${k} not ISO date`, String(n[k])]);
      }
      if (!n.author) problems.push([path, "Article missing author", ""]);
    }
    for (const ref of JSON.stringify(n).matchAll(/"@id":\s*"(https:\/\/telesads\.org\/#[^"]+)"/g)) {
      if (!byId.has(ref[1])) problems.push([path, `@id reference not in same graph: ${ref[1]}`, ""]);
    }
  }
}

console.log(`Checked ${checked} pages, ${faqCount} FAQPage graphs.`);
if (problems.length) {
  console.log(`PROBLEMS (${problems.length}):`);
  for (const [p, kind, detail] of problems) console.log(`  ${p} — ${kind}${detail ? `: ${detail}` : ""}`);
  process.exit(1);
}
console.log("ALL CHECKS PASS: org identical everywhere, breadcrumbs on all inner pages, every FAQ visible, no Review/AggregateRating, Service only on service pages, ISO dates, all @id refs resolve.");
