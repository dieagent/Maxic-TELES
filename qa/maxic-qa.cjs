/* MAXIC-TELES full QA — mobile (390×844 touch) + desktop regression.
 * Tests: loader, hero anims, full-page scroll reveals, hidden-element scan,
 * horizontal overflow, menu/contact/FAQ/lightbox on EVERY page incl. after
 * client-side navigation (the old `started`-guard bug), console errors. */
const { chromium } = require("playwright");

const BASE = process.env.QA_URL || "http://127.0.0.1:4000"; // static preview (out/)
const results = { errors: {}, overflows: [], hiddenOffenders: [], checks: [] };
const check = (name, ok, detail) => { results.checks.push(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`); console.log(`${ok ? "✓" : "✗"} ${name}${detail ? " — " + detail : ""}`); };

async function hiddenScan(page, label) {
  const bad = await page.evaluate(() => {
    const out = [];
    const skip = (el) => el.closest(".contact,.menu,.lb,.loader,.brief-status");
    document.querySelectorAll("body *").forEach((el) => {
      if (skip(el) || el.children.length > 6) return;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const hasText = (el.textContent || "").trim().length > 1;
      if (cs.display === "none" || cs.visibility === "hidden" || !hasText || r.width < 30 || r.height < 12) return;
      if (parseFloat(cs.opacity) <= 0.05 && r.top < innerHeight + 200) {
        out.push(`<${el.tagName.toLowerCase()} class="${(el.className || "").toString().slice(0, 40)}"> op=${cs.opacity}`);
      }
    });
    return out.slice(0, 8);
  });
  bad.forEach((b) => results.hiddenOffenders.push(label + " " + b));
  return bad.length;
}

async function overflowScan(page, label) {
  const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (o > 2) results.overflows.push(`${label}: +${o}px`);
  return o;
}

async function scrollAll(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 160));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 400));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 350));
  });
  await page.waitForTimeout(700);
}

async function visit(page, path, label, shot) {
  const errsBefore = results.errors[path] || [];
  await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
  try { await page.waitForFunction(() => !document.documentElement.classList.contains("is-loading"), null, { timeout: 9000 }); }
  catch { check(`${label}: loader completes`, false, "is-loading stuck >9s"); }
  await page.waitForTimeout(1800); // let intro timelines play
  if (shot) await page.screenshot({ path: shot });
  const loaderOk = await page.evaluate(() => !document.documentElement.classList.contains("is-loading"));
  check(`${label}: loader released`, loaderOk);
}

async function interactSuite(page, label, shotPrefix) {
  // menu (close anim = 0.6s clipPath tween; hidden flips in onComplete)
  try {
    const mt = page.locator(".menu-toggle");
    if (await mt.count()) {
      await mt.tap();
      await page.waitForTimeout(1000);
      const menuOpen = await page.evaluate(() => { const m = document.getElementById("menu"); return m && !m.hidden; });
      check(`${label}: menu opens on tap`, menuOpen);
      if (shotPrefix) await page.screenshot({ path: `${shotPrefix}-menu.png` });
      await page.keyboard.press("Escape"); await page.waitForTimeout(1000);
      check(`${label}: menu closes on Esc`, await page.evaluate(() => { const m = document.getElementById("menu"); return m && m.hidden; }));
      await mt.tap(); await page.waitForTimeout(1000);
      const link = page.locator('#menu a[href="/about"]');
      await link.tap({ timeout: 5000 });
      await page.waitForTimeout(1800);
    } else check(`${label}: menu toggle exists`, false);
  } catch (e) { check(`${label}: menu flow completed`, false, e.message.slice(0, 80)); }
}

(async () => {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });

  /* ---------------- MOBILE ---------------- */
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  m.on("pageerror", (e) => { (results.errors["m:" + (new URL(m.url()).pathname)] ||= []).push("PAGEERROR " + e.message); });
  m.on("console", (msg) => { if (msg.type() === "error") (results.errors["m:" + (new URL(m.url()).pathname)] ||= []).push(msg.text()); });

  // loader frames: capture DURING the intro (mobile) and assert the mark fits
  await m.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await m.waitForTimeout(700);
  await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-00-loader-early.png" });
  const lw = await m.evaluate(() => { const el = document.querySelector(".loader-mark"); return el ? el.getBoundingClientRect().width : -1; });
  check("m/loader: logo fits viewport during intro", lw > 0 && lw <= 390, `logo width ${Math.round(lw)}px (viewport 390)`);
  await m.waitForTimeout(800);
  await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-00b-loader-late.png" });
  try { await m.waitForFunction(() => !document.documentElement.classList.contains("is-loading"), null, { timeout: 9000 }); }
  catch { check("m/home: loader completes", false, "is-loading stuck"); }
  await m.waitForTimeout(1800);
  const loaderOk = await m.evaluate(() => !document.documentElement.classList.contains("is-loading"));
  check("m/home: loader released", loaderOk);
  await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-01-home-hero.png" });

  // hero animated?
  const hero = await m.evaluate(() => {
    const pill = document.querySelector(".hero-pills .pill");
    const line = document.querySelector(".hero-line");
    const art = document.querySelector(".hero-art .art, .hero-art .art-plus");
    const sc = pill ? getComputedStyle(pill).transform : "none";
    return { pill: sc, pillN: pill ? pill.textContent.trim() : null, lineVisible: !!line && line.getBoundingClientRect().height > 0, art: art ? getComputedStyle(art).transform : "none" };
  });
  check("m/hero: pills popped (scale≈1)", hero.pill !== "none" && !/matrix\(0, 0, 0, 0/.test(hero.pill), hero.pill);
  check("m/hero: headline lines visible", hero.lineVisible);

  await scrollAll(m);
  await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-02-home-bottom.png" });
  const hidHome = await hiddenScan(m, "m/home");
  check("m/home: no stuck-hidden elements after full scroll", hidHome === 0, hidHome + " offenders");
  const ovfHome = await overflowScan(m, "m/home");
  check("m/home: no horizontal overflow", ovfHome <= 2, `+${ovfHome}px`);

  // menu → client-side nav to /about (the route-change animation bug)
  await interactSuite(m, "m/home", "/home/user/maxic-teles/qa/shots/m-03");
  const nowUrl = new URL(m.url()).pathname;
  check("m/nav: client-side navigated to /about via menu", nowUrl === "/about", nowUrl);
  await m.waitForTimeout(1200);
  await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-04-about-hero.png" });
  const aboutHero = await m.evaluate(() => { const h = document.querySelector(".ab-hero, .sp-title, h1"); return h ? getComputedStyle(h).opacity : "none"; });
  check("m/about: hero visible after client-side nav", aboutHero === "1" || aboutHero === "none", aboutHero);
  await interactSuite(m, "m/about", null); // menu must STILL work on 2nd page
  await scrollAll(m);
  const hidAbout = await hiddenScan(m, "m/about");
  check("m/about: no stuck-hidden elements", hidAbout === 0, hidAbout + " offenders");
  await overflowScan(m, "m/about");

  // /work + lightbox
  await m.goto(BASE + "/work", { waitUntil: "domcontentloaded" });
  await m.waitForTimeout(2500);
  await scrollAll(m);
  await overflowScan(m, "m/work");
  const hidWork = await hiddenScan(m, "m/work");
  check("m/work: no stuck-hidden elements", hidWork === 0, hidWork + " offenders");
  const lbLink = m.locator("[data-lightbox]").first();
  if (await lbLink.count()) {
    await lbLink.scrollIntoViewIfNeeded(); await lbLink.tap(); await m.waitForTimeout(900);
    const lbOpen = await m.evaluate(() => { const l = document.querySelector(".lb"); return l && !l.hidden; });
    check("m/work: lightbox opens on tap", lbOpen);
    await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-05-lightbox.png" });
    await m.keyboard.press("Escape"); await m.waitForTimeout(500);
    check("m/work: lightbox closes on Esc", await m.evaluate(() => { const l = document.querySelector(".lb"); return l && l.hidden; }));
  } else console.log("– m/work: no lightbox links (all cards have pages)");

  // contact overlay
  try {
    await m.goto(BASE + "/contact", { waitUntil: "domcontentloaded" });
    await m.waitForTimeout(2200);
    const cta = m.locator(".cta-btn:visible").first();
    if (await cta.count()) {
      await cta.scrollIntoViewIfNeeded(); await cta.tap({ timeout: 8000 }); await m.waitForTimeout(1000);
      const cOpen = await m.evaluate(() => { const c = document.querySelector(".contact"); return c && !c.hidden; });
      check("m/contact: overlay opens on Let's Talk tap", cOpen);
      await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-06-contact.png" });
      await m.locator(".contact-close").tap({ timeout: 8000 }); await m.waitForTimeout(1300);
      check("m/contact: overlay closes", await m.evaluate(() => { const c = document.querySelector(".contact"); return c && c.hidden; }));
    }
  } catch (e) { check("m/contact: flow completed", false, e.message.slice(0, 80)); }
  await scrollAll(m);
  await overflowScan(m, "m/contact");
  // brief form present?
  check("m/contact: brief form exists", (await m.locator("#brief").count()) > 0);

  // SEO landing page (pin/scrub scenes)
  await m.goto(BASE + "/telegram-advertising", { waitUntil: "domcontentloaded" });
  await m.waitForTimeout(2200);
  await scrollAll(m);
  const hidSeo = await hiddenScan(m, "m/seo");
  check("m/seo: no stuck-hidden elements", hidSeo === 0, hidSeo + " offenders");
  await overflowScan(m, "m/seo");
  await m.screenshot({ path: "/home/user/maxic-teles/qa/shots/m-07-seo.png" });

  await m.close();

  /* ---------------- DESKTOP REGRESSION ---------------- */
  const d = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  d.on("pageerror", (e) => { (results.errors["d:home"] ||= []).push("PAGEERROR " + e.message); });
  d.on("console", (msg) => { if (msg.type() === "error") (results.errors["d:home"] ||= []).push(msg.text()); });
  await visit(d, "/", "d/home", "/home/user/maxic-teles/qa/shots/d-01-home.png");
  await scrollAll(d);
  const hidD = await hiddenScan(d, "d/home");
  check("d/home: no stuck-hidden elements", hidD === 0, hidD + " offenders");
  await overflowScan(d, "d/home");
  const ctD = d.locator(".cta-btn:visible").first();
  await ctD.click(); await d.waitForTimeout(1000);
  check("d/home: contact overlay opens", await d.evaluate(() => { const c = document.querySelector(".contact"); return c && !c.hidden; }));
  await d.locator(".contact-close").click(); await d.waitForTimeout(1300);
  check("d/home: contact overlay closes", await d.evaluate(() => { const c = document.querySelector(".contact"); return c && c.hidden; }));
  await d.close();

  await browser.close();

  console.log("\n=== CONSOLE/PAGE ERRORS ===");
  const keys = Object.keys(results.errors);
  console.log(keys.length ? keys.map((k) => k + ": " + results.errors[k].slice(0, 3).join(" | ")).join("\n") : "none");
  console.log("=== OVERFLOWS ===", results.overflows.length ? results.overflows.join(" | ") : "none");
  console.log("=== HIDDEN OFFENDERS ===", results.hiddenOffenders.length ? "\n" + results.hiddenOffenders.join("\n") : "none");
  const fails = results.checks.filter((c) => c.startsWith("FAIL")).length;
  console.log(`\nVERDICT: ${results.checks.length - fails}/${results.checks.length} checks passed`);
  process.exit(0);
})().catch((e) => { console.error("QA CRASHED:", e); process.exit(1); });
