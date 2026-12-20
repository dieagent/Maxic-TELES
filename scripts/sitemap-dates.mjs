#!/usr/bin/env node
/**
 * Phase 3 (Master Build 20 Dec 2026): generate src/data/dates.json — the real
 * last-changed date per URL, derived from git history.
 *
 * Method:
 *  - pages.json / posts.json / site.json: walk every commit that touched the
 *    file; for each changed line, map it back to the JSON object (slug) that
 *    owns that line using the file version before the commit. The slug's date
 *    is the most recent commit that changed any of its lines.
 *  - fixed routes (/, /about, /work, /contact, /case-studies, /blog): last
 *    commit date of the route's own source files.
 *
 * Output: { "/path/": "YYYY-MM-DD", ... }  (trailing-slash paths, matches canonicals)
 */
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const sh = (cmd, quiet = false) => execSync(cmd, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, ...(quiet ? { stdio: ["ignore", "pipe", "ignore"] } : {}) });

const DATA = {
  "src/data/pages.json": (slug) => `/${slug}/`,
  "src/data/posts.json": (slug) => `/blog/${slug}/`,
  "src/data/site.json": (slug) => `/work-${slug}/`,
};

// slug ownership boundaries for a JSON file version: lines starting a top-level object's "slug"
function slugBounds(text) {
  const lines = text.split("\n");
  const marks = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\s*"slug":\s*"([^"]+)"/);
    if (m) marks.push({ line: i, slug: m[1] });
  }
  return marks;
}
function structuralOnly(text, lineNo) {
  // true when the old-file line at lineNo is pure JSON structure ("{", "}", "]", "[", ",")
  const l = (text.split("\n")[lineNo] || "").trim();
  return l === "" || /^[\]\[}{,]+$/.test(l);
}
function slugAt(marks, line) {
  let cur = null;
  for (const m of marks) {
    if (m.line <= line) cur = m.slug;
    else break;
  }
  return cur;
}

const result = {};

for (const [file, toPath] of Object.entries(DATA)) {
  const commits = sh(`git log --format="%H %cs" -- ${file}`, true).trim().split("\n").filter(Boolean);
  const dates = {}; // slug -> latest cs date
  for (const row of commits) {
    const [hash, cs] = row.split(" ");
    const EMPTY_TREE = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
    let oldText = "";
    try {
      oldText = sh(`git show ${hash}^:${file}`, true);
    } catch {
      /* file created in this commit */
    }
    let newText = "";
    try {
      newText = sh(`git show ${hash}:${file}`, true);
    } catch {
      continue;
    }
    const oldMarks = slugBounds(oldText);
    const newMarks = slugBounds(newText);
    const oldRoot = oldText ? `${hash}^` : EMPTY_TREE;
    let diff = "";
    try {
      diff = sh(`git diff ${oldRoot} ${hash} --unified=0 -- ${file}`, true);
    } catch {
      continue;
    }
    const bump = (slug) => {
      if (slug && (dates[slug] === undefined || cs > dates[slug])) dates[slug] = cs;
    };
    for (const m of diff.matchAll(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm)) {
      const oStart = parseInt(m[1], 10), oCount = m[2] === undefined ? 1 : parseInt(m[2], 10);
      const nStart = parseInt(m[3], 10), nCount = m[4] === undefined ? 1 : parseInt(m[4], 10);
      for (let l = oStart; l < oStart + Math.max(oCount, 0); l++) {
        if (!structuralOnly(oldText, l - 1)) bump(slugAt(oldMarks, l - 1));
      }
      // added lines: only credit slugs whose own "slug" line lies inside the added range
      for (const mk of newMarks) {
        if (mk.line >= nStart - 1 && mk.line <= nStart + Math.max(nCount, 0) - 1) bump(mk.slug);
      }
    }
  }
  // slugs added whole in a commit get caught via oldMarks miss; ensure every current slug has a date
  const current = JSON.parse(readFileSync(file, "utf8"));
  const slugs = file.endsWith("site.json") ? current.cases.map((c) => c.slug) : current.map((p) => p.slug);
  for (const s of slugs) {
    if (!dates[s]) {
      // never matched a hunk (added in the first commit) -> date of first commit touching the file
      dates[s] = commits[commits.length - 1].split(" ")[1];
    }
    const path = toPath(s);
    if (result[path] === undefined || dates[s] > result[path]) result[path] = dates[s];
  }
}

// fixed routes: last commit date of their own sources
const ROUTES = {
  "/": ["src/app/page.tsx", "src/content/HomeBody.tsx", "src/data/site.json"],
  "/about/": ["src/app/about/page.tsx"],
  "/work/": ["src/app/work/page.tsx", "src/data/site.json"],
  "/contact/": ["src/app/contact/page.tsx", "src/components/ContactOverlay.tsx"],
  "/case-studies/": ["src/app/case-studies/page.tsx", "src/data/site.json"],
  "/blog/": ["src/app/blog/page.tsx", "src/data/posts.json"],
};
for (const [path, files] of Object.entries(ROUTES)) {
  let newest = "";
  for (const f of files) {
    try {
      const d = sh(`git log -1 --format=%cs -- ${f}`, true).trim();
      if (d > newest) newest = d;
    } catch {}
  }
  result[path] = newest;
}

writeFileSync("src/data/dates.json", JSON.stringify(result, null, 1) + "\n");
const vals = Object.values(result);
console.log(`dates.json written: ${Object.keys(result).length} paths`);
console.log(`unique dates: ${new Set(vals).size} | range ${vals.sort().join(" .. ")}`);
