/* Runs after "next build". Every page gets a list of the fingerprints of its own inline scripts,
 * and the browser runs no other inline script on that page: code that someone manages to slip into
 * a page stays dead. The site-wide rules are in vercel.json; a page must pass both. */
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const out = path.join(process.cwd(), "out");
const files = fs.readdirSync(out, { recursive: true }).map(String).filter((f) => f.endsWith(".html"));
if (!files.length) throw new Error("csp: no pages in out/");
let n = 0;
for (const f of files) {
  const file = path.join(out, f);
  const html = fs.readFileSync(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs)) continue; // files and plain data
    hashes.add(`'sha256-${createHash("sha256").update(code, "utf8").digest("base64")}'`);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="script-src 'self' ${[...hashes].join(" ")}"/>`;
  const at = html.indexOf("<head>");
  if (at < 0) throw new Error(`csp: no <head> in ${f}`);
  // after charset, which has to be within the first 1024 bytes, and before the first script
  const charset = html.match(/<meta charSet="utf-8"\/>/i);
  const pos = charset ? charset.index + charset[0].length : at + 6;
  if (html.slice(0, pos).includes("<script")) throw new Error(`csp: a script stands before the rule in ${f}`);
  fs.writeFileSync(file, html.slice(0, pos) + meta + html.slice(pos));
  n++;
}
console.log(`csp: ${n} pages, each runs only its own inline scripts`);
