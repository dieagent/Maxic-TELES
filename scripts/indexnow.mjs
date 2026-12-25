#!/usr/bin/env node
/**
 * Phase 3 (Master Build 20 Dec 2026): post-deploy IndexNow ping.
 *
 * The 32-char file public/9254c50849a16de58fe50d050bb18626.txt is an IndexNow
 * key file (filename == content == key, the documented IndexNow format), so we
 * submit changed URLs to the shared IndexNow endpoint after each deploy.
 *
 * Usage:
 *   node scripts/indexnow.mjs "/tony-ai/" "/telegram-ads-cpm/"   # explicit paths
 *   node scripts/indexnow.mjs --changed-in-last-commit          # git-driven
 *   node scripts/indexnow.mjs --all                             # every sitemap URL
 */
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const HOST = "telesads.org";
const KEY = "9254c50849a16de58fe50d050bb18626";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const dates = JSON.parse(readFileSync("src/data/dates.json", "utf8"));

let paths = [];
const arg = process.argv[2];
if (!arg || arg === "--all") {
  paths = Object.keys(dates);
} else if (arg === "--changed-in-last-commit") {
  const diff = execSync("git diff HEAD~1 HEAD -- src/data/dates.json || true", {
    encoding: "utf8",
  });
  const set = new Set();
  for (const m of diff.matchAll(/^[+-]\s*"(\/[^"]+)":\s*"[0-9-]+"/gm)) set.add(m[1]);
  paths = [...set];
  if (!paths.length) {
    console.log("IndexNow: no page dates changed in the last commit — nothing to ping");
    process.exit(0);
  }
} else {
  paths = process.argv.slice(2).map((p) => (p.endsWith("/") ? p : p + "/"));
}

const urlList = paths.map((p) => `https://telesads.org${p}`);
const body = { host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList };

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});
console.log(`IndexNow: sent ${urlList.length} URL(s) -> HTTP ${res.status}`);
if (res.status === 200 || res.status === 202) console.log("IndexNow OK");
else {
  console.log("IndexNow response:", (await res.text()).slice(0, 200));
  process.exitCode = 1;
}
