/**
 * Phase 6 — weekly AI-referral report for telesads.org.
 * Pulls the counter store (Vercel Edge Config) via the REST API and writes a
 * markdown report to results/. Usage:
 *   AI_REPORT_TOKEN=... AI_REPORT_TEAM=... AI_REPORT_EC=... node scripts/ai-referral-report.mjs
 * Keys are "src|path|YYYY-MM-DD" (see teles-reflog). Report shows totals by
 * source + the last 7 days. Run once a week.
 */
import { writeFileSync, existsSync, readFileSync } from "node:fs";

const TOKEN = process.env.AI_REPORT_TOKEN;
const TEAM = process.env.AI_REPORT_TEAM;
const EC = process.env.AI_REPORT_EC;
if (!TOKEN || !TEAM || !EC) {
  console.error("Set AI_REPORT_TOKEN, AI_REPORT_TEAM, AI_REPORT_EC");
  process.exit(1);
}

const res = await fetch(`https://api.vercel.com/v1/edge-config/${EC}/item/counts?teamId=${TEAM}`, {
  headers: { Authorization: `Bearer ${TOKEN}` },
});
const body = await res.json().catch(() => null);
const counts = (body && body.value) || {};

// aggregate
const bySrc = {};
const bySrcDay = {};
let total = 0;
for (const [k, n] of Object.entries(counts)) {
  const [src, path, day] = k.split("|");
  bySrc[src] = (bySrc[src] ?? 0) + n;
  bySrcDay[src] ??= {};
  bySrcDay[src][day] = (bySrcDay[src][day] ?? 0) + n;
  total += n;
}

const now = new Date();
const iso = now.toISOString().slice(0, 10);
const jan1 = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
const week = Math.ceil(((now - jan1) / 86400000 + jan1.getUTCDay() + 1) / 7);
const file = `ai-referral-report-${now.getUTCFullYear()}-W${String(week).padStart(2, "0")}.md`;

const days = [...Array(7)].map((_, i) => new Date(now - i * 86400000).toISOString().slice(0, 10)).reverse();

let md = `# AI-referral weekly report — telesads.org\n\n- Generated: ${iso} (week ${week})\n- Total tracked visits from AI tools since 20 Dec 2026: **${total}**\n- Sources watched: chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com, claude.ai (+ legacy chat.openai.com)\n- Data: first-party counter (teles-reflog → Edge Config); also visible as the "AI referral" event in Vercel Web Analytics → teles-maxic.\n- Note: counts include one-time verification tests; day keys are UTC.\n\n`;

const order = Object.keys(bySrc).sort((a, b) => bySrc[b] - bySrc[a]);
if (!order.length) {
  md += `**No AI referrals recorded yet.** This is expected in the first days — AI-tool traffic is a slow drip.\n\nNext run: execute this script again in 7 days (see master plan Phase 6).\n`;
} else {
  md += `| Source | Total | ${days.join(" | ")} |\n|---|---|${days.map(() => "---").join("|")}|\n`;
  for (const src of order) {
    md += `| ${src} | ${bySrc[src]} | ${days.map((d) => bySrcDay[src][d] ?? "·").join(" | ")} |\n`;
  }
  md += `\n## Top landing pages\n\n| Path | Visits |\n|---|---|\n`;
  const byPath = {};
  for (const [k, n] of Object.entries(counts)) byPath[k.split("|")[1]] = (byPath[k.split("|")[1]] ?? 0) + n;
  for (const [p, n] of Object.entries(byPath).sort((a, b) => b[1] - a[1]).slice(0, 10)) md += `| ${p} | ${n} |\n`;
}

md += `\n## LEO still needs to click (unchanged)\n\n1. Search Console: verify telesads.org (Domain property, TXT) + telesads.com, submit sitemap.\n2. Bing Webmaster Tools: import from GSC, submit sitemap, open AI Performance report.\n3. Check "AI referral" events under Vercel → teles-maxic → Analytics → Events.\n`;

writeFileSync(`results/${file}`, md);
console.log(`written results/${file}`);
console.log(md);
