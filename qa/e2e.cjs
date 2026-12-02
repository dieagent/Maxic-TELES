/* MAXIC-TELES full E2E — real user journeys against production.
 * Journeys J1-J10 (mobile 390×844 touch + desktop) + site-wide
 * sitemap/link/asset crawl. Lessons baked in: animation-complete waits,
 * :visible filters, try/catch per journey, final verdict always prints. */
const { chromium } = require("playwright");
const https = require("https");
const http = require("http");

const BASE = process.env.QA_URL || "https://maxic-teles.onrender.com";
const SHOT = __dirname + "/shots/e2e-";
const results = [];
const check = (name, ok, detail) => { results.push([ok, name, detail]); console.log(`${ok ? "✓" : "✗"} ${name}${detail ? " — " + detail : ""}`); };

function fetch2(url, method = "GET") {
  return new Promise((resolve) => {
    const u = new URL(url);
    const mod = u.protocol === "https:" ? https : http;
    const r = mod.request({ hostname: u.hostname, path: u.pathname + u.search, method, headers: { "User-Agent": "e2e" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && method === "GET") {
        res.resume();
        return resolve(fetch2(new URL(res.headers.location, url).toString(), method));
      }
      let body = "";
      res.on("data", (c) => { if (body.length < 4e6) body += c; });
      res.on("end", () => resolve({ status: res.statusCode, body }));
    });
    r.on("error", (e) => resolve({ status: 0, body: "ERR " + e.message }));
    r.end();
  });
}

(async () => {
  /* ============ CRAWL: sitemap routes + links + assets ============ */
  console.log("\n── CRAWL ──");
  const sm = await fetch2(BASE + "/sitemap.xml");
  const routes = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  check("C/sitemap: parsed", routes.length >= 20, routes.length + " routes");

  const badRoutes = [];
  const linkSet = new Set();
  const assetSet = new Set();
  for (const r of routes) {
    const page = await fetch2(BASE + r);
    if (page.status !== 200) badRoutes.push(r + " → " + page.status);
    for (const m of page.body.matchAll(/href="(\/[^"#]*)"/g)) { if (!m[1].includes("_next")) linkSet.add(m[1].split("?")[0]); }
    for (const m of page.body.matchAll(/src="(\/[^"]+)"/g)) assetSet.add(m[1]);
  }
  check("C/routes: all " + routes.length + " return 200", badRoutes.length === 0, badRoutes.join(",") || "clean");
  linkSet.add("/nonexistent-xyz"); // 404 probe

  const badLinks = [];
  for (const l of linkSet) {
    const res = await fetch2(BASE + l, "HEAD");
    if (res.status !== 200) badLinks.push(l + " → " + res.status);
  }
  const notFoundIsOk = badLinks.filter((l) => !l.includes("nonexistent"));
  check("C/links: " + linkSet.size + " internal links OK", notFoundIsOk.length === 0, notFoundIsOk.join(",") || "clean");
  const nf = await fetch2(BASE + "/nonexistent-xyz");
  check("C/404: unknown page returns 404", nf.status === 404, String(nf.status));

  const badAssets = [];
  const assets = [...assetSet].slice(0, 400);
  await Promise.all(assets.map(async (a) => {
    const res = await fetch2(BASE + a, "HEAD");
    if (res.status !== 200) badAssets.push(a + " → " + res.status);
  }));
  check("C/assets: " + assets.length + " referenced assets OK", badAssets.length === 0, badAssets.slice(0, 4).join(",") || "clean");

  const robots = await fetch2(BASE + "/robots.txt");
  check("C/robots: 200 + sitemap line", robots.status === 200 && robots.body.includes("Sitemap"), String(robots.status));

  /* ============ BROWSER JOURNEYS ============ */
  const browser = await chromium.launch({ args: ["--no-sandbox", ...(process.env.QA_DNS_MAP ? [`--host-resolver-rules=MAP ${process.env.QA_DNS_MAP}`] : [])] });
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const consoleErrors = [];
  m.on("pageerror", (e) => consoleErrors.push("PAGEERROR " + e.message.slice(0, 100)));
  m.on("console", (msg) => { if (msg.type() === "error" && !m.url().includes("nonexistent")) consoleErrors.push(msg.text().slice(0, 100)); });
  m.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("nonexistent") && !r.url().includes("t.me")) consoleErrors.push("HTTP" + r.status() + " " + r.url().slice(0, 90)); });
  const go = async (path) => {
    await m.goto(BASE + path, { waitUntil: "domcontentloaded", timeout: 60000 });
    try { await m.waitForFunction(() => !document.documentElement.classList.contains("is-loading"), null, { timeout: 10000 }); } catch {}
    await m.waitForTimeout(1600);
  };

  try { /* J1 HOME */
    console.log("\n── J1 home ──");
    await go("/");
    check("J1/loader released", await m.evaluate(() => !document.documentElement.classList.contains("is-loading")));
    check("J1/hero pills animated", await m.evaluate(() => { const el = document.querySelector(".hero-pills .pill"); return el && getComputedStyle(el).transform !== "none" && !getComputedStyle(el).transform.includes("matrix(0, 0, 0"); }));
    // deck carousel
    await m.locator(".deck-panel").scrollIntoViewIfNeeded();
    await m.waitForTimeout(600);
    const tickCount = await m.locator('.deck-ticks [role="tab"]').count();
    check("J1/deck ticks built", tickCount > 0, tickCount + " tabs");
    if (tickCount > 1) {
      const activeBefore = await m.evaluate(() => [...document.querySelectorAll('.deck-ticks [role="tab"]')].findIndex((t) => t.getAttribute("aria-selected") === "true" || t.className.includes("is-active")));
      await m.locator(".deck-next").tap({ timeout: 6000 });
      await m.waitForTimeout(900);
      const activeAfter = await m.evaluate(() => [...document.querySelectorAll('.deck-ticks [role="tab"]')].findIndex((t) => t.getAttribute("aria-selected") === "true" || t.className.includes("is-active")));
      check("J1/deck next advances", activeAfter !== activeBefore, activeBefore + "→" + activeAfter);
    }
    await m.screenshot({ path: SHOT + "j1-home.png" });
  } catch (e) { check("J1/home journey", false, e.message.slice(0, 90)); }

  try { /* J1b FAQ on home */
    await m.evaluate(() => document.querySelector(".faq-item")?.scrollIntoView({ block: "center" }));
    await m.waitForTimeout(900);
    const btn = m.locator(".faq-q-btn").first();
    await btn.tap({ timeout: 6000 });
    await m.waitForTimeout(900);
    const h1 = await m.evaluate(() => { const a = document.querySelector(".faq-item .faq-a"); return a ? a.getBoundingClientRect().height : -1; });
    check("J1b/faq expands on tap", h1 > 10, "height " + Math.round(h1));
    // accordion by design: one always open. Tap the 2nd question → 1st closes.
    const q2 = m.locator(".faq-q-btn").nth(1);
    await q2.scrollIntoViewIfNeeded();
    await q2.tap({ timeout: 6000 });
    await m.waitForTimeout(1000);
    const states = await m.evaluate(() => [...document.querySelectorAll(".faq-item")].map((it) => ({ open: it.classList.contains("is-open"), h: Math.round(it.querySelector(".faq-a").getBoundingClientRect().height) })));
    check("J1b/accordion switches (1st closes, 2nd opens)", states[0].h < 5 && states[1].open && states[1].h > 10, JSON.stringify(states.slice(0, 2)));
  } catch (e) { check("J1b/faq journey", false, e.message.slice(0, 90)); }

  try { /* J1c menu → work */
    await m.locator(".menu-toggle").tap({ timeout: 6000 });
    await m.waitForTimeout(1000);
    check("J1c/menu opens", await m.evaluate(() => { const el = document.getElementById("menu"); return el && !el.hidden; }));
    await m.screenshot({ path: SHOT + "j1c-menu.png" });
    await m.locator('#menu a[href="/work"]').tap({ timeout: 6000 });
    await m.waitForTimeout(2000);
    check("J1c/menu navigates to /work", new URL(m.url()).pathname === "/work", m.url());
  } catch (e) { check("J1c/menu journey", false, e.message.slice(0, 90)); }

  try { /* J2 WORK + lightbox + case study */
    console.log("\n── J2 work ──");
    check("J2/work loads", (await m.title()).length > 3);
    const nCards = await m.locator(".project-card, .project").count();
    check("J2/project cards render", nCards > 0, nCards + " cards");
    const lb = m.locator("[data-lightbox]").first();
    if (await lb.count()) {
      await lb.scrollIntoViewIfNeeded(); await lb.tap({ timeout: 6000 }); await m.waitForTimeout(900);
      check("J2/lightbox opens", await m.evaluate(() => { const el = document.querySelector(".lb"); return el && !el.hidden; }));
      await m.screenshot({ path: SHOT + "j2-lightbox.png" });
      await m.keyboard.press("Escape"); await m.waitForTimeout(800);
      check("J2/lightbox closes", await m.evaluate(() => { const el = document.querySelector(".lb"); return el && el.hidden; }));
    }
    const caseLink = m.locator('a[href^="/work-"]').first();
    if (await caseLink.count()) {
      await caseLink.scrollIntoViewIfNeeded(); await caseLink.tap({ timeout: 6000 });
      await m.waitForTimeout(2200);
      const path2 = new URL(m.url()).pathname;
      check("J2/case study opens", path2.startsWith("/work-"), path2);
      const imgOk = await m.evaluate(() => { const i = document.querySelector(".cs-hero-img"); return i && i.naturalWidth > 100; });
      check("J3/case hero image loads", imgOk);
      const stats = await m.locator(".cs-value").count();
      check("J3/case stats present", stats > 0, stats + " values");
      await m.screenshot({ path: SHOT + "j3-case.png" });
    }
  } catch (e) { check("J2/work journey", false, e.message.slice(0, 90)); }

  try { /* J4 ABOUT: images + team popup */
    console.log("\n── J4 about ──");
    await go("/about");
    const imgsOk = await m.evaluate(() => { const imgs = [...document.querySelectorAll(".mood img")]; return imgs.length > 0 && imgs.every((i) => i.naturalWidth > 50); });
    check("J4/about mood images load", imgsOk);
    const member = m.locator(".member").first();
    await member.scrollIntoViewIfNeeded(); await member.tap({ timeout: 6000 });
    await m.waitForTimeout(900);
    const popName = await m.evaluate(() => { const el = document.querySelector(".team-pop"); return el && !el.hidden ? el.querySelector("h3")?.textContent.trim() : null; });
    check("J4/team popup opens with name", !!popName, popName || "closed");
    await m.screenshot({ path: SHOT + "j4-team.png" });
    await m.locator(".team-pop-close").tap({ timeout: 6000 });
    await m.waitForTimeout(800);
    check("J4/team popup closes", await m.evaluate(() => { const el = document.querySelector(".team-pop"); return el && el.hidden; }));
  } catch (e) { check("J4/about journey", false, e.message.slice(0, 90)); }

  try { /* J5 SEO page: TOC + FAQ + brief */
    console.log("\n── J5 seo landing ──");
    await go("/telegram-advertising");
    const tocCount = await m.locator(".sp-toc a").count();
    check("J5/toc present", tocCount > 0, tocCount + " entries");
    if (tocCount > 1) {
      await m.locator(".sp-toc a").nth(2).tap({ timeout: 6000 });
      await m.waitForTimeout(1500);
      const active = await m.evaluate(() => { const a = document.querySelector(".sp-toc a.is-active"); return a ? a.getAttribute("href") : null; });
      check("J5/toc click scrolls + highlights", !!active, active || "none active");
    }
    check("J5/faq present", (await m.locator(".faq-item").count()) > 0);
    check("J5/related cards present", (await m.locator(".rel-card").count()) > 0, (await m.locator(".rel-card").count()) + " cards");
    await m.screenshot({ path: SHOT + "j5-seo.png" });
  } catch (e) { check("J5/seo journey", false, e.message.slice(0, 90)); }

  try { /* J6 BLOG → article */
    console.log("\n── J6 blog ──");
    await go("/blog");
    const posts = await m.locator(".post-card").count();
    check("J6/post cards render", posts > 0, posts + " posts");
    await m.locator('.post-card a, .post-card').first().tap({ timeout: 6000 });
    await m.waitForTimeout(2200);
    const artPath = new URL(m.url()).pathname;
    check("J6/article opens", artPath.startsWith("/blog/"), artPath);
    check("J6/article has content", await m.evaluate(() => (document.querySelector("article, .post-body, main")?.textContent.length || 0) > 400));
    await m.screenshot({ path: SHOT + "j6-article.png" });
  } catch (e) { check("J6/blog journey", false, e.message.slice(0, 90)); }

  try { /* J7 CONTACT: overlay focus trap + brief form both submit paths */
    console.log("\n── J7 contact ──");
    await go("/contact");
    await m.evaluate(() => { document.querySelector(".cta-btn")?.scrollIntoView({ block: "center" }); });
    await m.waitForTimeout(600);
    await m.locator(".cta-btn:visible").first().tap({ timeout: 8000 });
    await m.waitForTimeout(1100);
    check("J7/contact overlay opens", await m.evaluate(() => { const c = document.querySelector(".contact"); return c && !c.hidden; }));
    // focus trap: 6 Tabs, focus must stay inside overlay
    let trapped = true;
    for (let i = 0; i < 6; i++) { await m.keyboard.press("Tab"); await m.waitForTimeout(120); }
    trapped = await m.evaluate(() => { const c = document.querySelector(".contact"); return c && c.contains(document.activeElement); });
    check("J7/focus trapped in overlay", trapped);
    await m.screenshot({ path: SHOT + "j7-overlay.png" });
    await m.locator(".contact-close").tap({ timeout: 8000 });
    await m.waitForTimeout(1300);
    check("J7/overlay closes", await m.evaluate(() => { const c = document.querySelector(".contact"); return c && c.hidden; }));
    // brief form — telegram path
    await m.evaluate(() => document.querySelector("#brief")?.scrollIntoView({ block: "center" }));
    await m.waitForTimeout(500);
    await m.locator('#brief [name="name"]').fill("E2E Tester");
    await m.locator('#brief [name="niche"]').fill("forex signals");
    await m.locator('#brief [name="destination"]').fill("https://t.me/example");
    await m.locator('#brief [name="budget"]').fill("500");
    await m.context().grantPermissions(["clipboard-write", "clipboard-read"]);
    const popupPromise = m.waitForEvent("popup", { timeout: 8000 }).then(() => "opened").catch(() => "blocked");
    await m.locator('#brief button[type="submit"][value="telegram"], #brief button[type="submit"]').first().tap({ timeout: 8000 });
    const popup = await popupPromise;
    await m.waitForTimeout(600);
    const status = await m.evaluate(() => document.querySelector(".brief-status")?.textContent.trim() || "");
    check("J7/brief telegram path: copied + popup", status.includes("copied") && popup === "opened", `status="${status.slice(0, 40)}" popup=${popup}`);
    // email path (status assertion; mailto nav is headless-blocked by design)
    await m.locator('#brief button[type="submit"][value="email"]').tap({ timeout: 8000 });
    await m.waitForTimeout(600);
    const status2 = await m.evaluate(() => document.querySelector(".brief-status")?.textContent.trim() || "");
    check("J7/brief email path: triggers mail handoff", status2.includes("email app"), `status="${status2.slice(0, 40)}"`);
    await m.screenshot({ path: SHOT + "j7-brief.png" });
  } catch (e) { check("J7/contact journey", false, e.message.slice(0, 90)); }

  try { /* J8 404 page styled */
    console.log("\n── J8 404 ──");
    await go("/nonexistent-xyz");
    const nf = await m.evaluate(() => document.body.innerText.slice(0, 200));
    check("J8/404 page renders styled content", nf.length > 10, JSON.stringify(nf.slice(0, 40)));
    await m.screenshot({ path: SHOT + "j8-404.png" });
  } catch (e) { check("J8/404 journey", false, e.message.slice(0, 90)); }

  try { /* J9 scroll stability spot-check mid-journey */
    await go("/");
    await m.evaluate(async () => { const s = document.body.scrollHeight; for (let y = 0; y < s; y += 900) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
    await m.waitForTimeout(1000);
    const base = await m.evaluate(() => [...document.querySelectorAll("h2,p,.plan")].filter((e) => { const r = e.getBoundingClientRect(); return r.top > 0 && r.top < 700; }).slice(0, 10).map((e) => Math.round(e.getBoundingClientRect().top)));
    await m.waitForTimeout(3000);
    const after = await m.evaluate(() => [...document.querySelectorAll("h2,p,.plan")].filter((e) => { const r = e.getBoundingClientRect(); return r.top > 0 && r.top < 700; }).slice(0, 10).map((e) => Math.round(e.getBoundingClientRect().top)));
    let worst = 0; for (let i = 0; i < Math.min(base.length, after.length); i++) worst = Math.max(worst, Math.abs(base[i] - after[i]));
    check("J9/scroll then idle = stable", worst <= 5, worst + "px drift");
  } catch (e) { check("J9/stability", false, e.message.slice(0, 90)); }

  try { /* J10 DESKTOP regression */
    console.log("\n── J10 desktop ──");
    const d = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    d.on("pageerror", (e) => consoleErrors.push("d-PAGEERROR " + e.message.slice(0, 100)));
    await d.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
    try { await d.waitForFunction(() => !document.documentElement.classList.contains("is-loading"), null, { timeout: 10000 }); } catch {}
    await d.waitForTimeout(1600);
    check("J10/nav pills visible", await d.locator(".nav-pill").first().isVisible());
    const ovf = await d.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check("J10/no overflow at 1440", ovf <= 2, ovf + "px");
    await d.locator(".cta-btn:visible").first().click({ timeout: 8000 });
    await d.waitForTimeout(1100);
    check("J10/contact overlay opens", await d.evaluate(() => { const c = document.querySelector(".contact"); return c && !c.hidden; }));
    await d.locator(".contact-close").click({ timeout: 8000 });
    await d.waitForTimeout(1300);
    check("J10/contact overlay closes", await d.evaluate(() => { const c = document.querySelector(".contact"); return c && c.hidden; }));
    await d.screenshot({ path: SHOT + "j10-desktop.png" });
    await d.close();
  } catch (e) { check("J10/desktop journey", false, e.message.slice(0, 90)); }

  await m.waitForTimeout(500);
  check("Z/zero console+page errors across ALL journeys", consoleErrors.length === 0, consoleErrors.slice(0, 4).join(" | ") || "clean");
  await browser.close();

  console.log("\n════════ E2E VERDICT ════════");
  const fails = results.filter((r) => !r[0]);
  results.forEach(([ok, name, detail]) => { if (!ok) console.log("FAIL:", name, "—", detail || ""); });
  console.log(`${results.length - fails.length}/${results.length} E2E checks passed`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error("E2E CRASHED:", e.message); process.exit(2); });
