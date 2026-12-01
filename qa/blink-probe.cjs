/* Frame-by-frame blink/stuck detector while scrolling down→up→down */
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ args: ["--no-sandbox"] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const urls = process.argv[2] ? [process.argv[2]] : ["http://127.0.0.1:4000/"];
  for (const url of urls) {
    await p.goto(url, { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(3000); // loader done
    // inject per-frame sampler
    await p.evaluate(() => {
      window.__frames = [];
      const sels = [".hero-pills .pill", ".project-mask", ".sec-title", ".sp-stat", ".faq-item", ".plan", ".rel-card", ".post-card", ".about-text", ".rule", ".cs-shot", ".sp-quote", ".sp-h2", ".posts .post-card"];
      const els = () => sels.flatMap(s => [...document.querySelectorAll(s)]).slice(0, 60);
      let last = 0;
      const tick = () => {
        const now = performance.now();
        if (now - last > 8) {
          last = now;
          const row = { t: Math.round(now), y: Math.round(scrollY), els: [] };
          for (const el of els()) {
            const cs = getComputedStyle(el), r = el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > innerHeight) continue;
            row.els.push({ c: (el.className || "").toString().split(" ")[0].slice(0, 12), o: +(+cs.opacity).toFixed(2), t: r.top > innerHeight ? ">" + Math.round(r.top - innerHeight) : Math.round(r.top), y: Math.round(+cs.transform.split(",")[5]) || 0 });
          }
          if (window.__frames.length < 6000) window.__frames.push(row);
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    const scroll = async (dir) => {
      await p.evaluate(async (d) => {
        const step = Math.round(innerHeight * 0.7);
        if (d > 0) { for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 220)); } }
        else { for (let y = document.body.scrollHeight; y > 0; y -= step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 220)); } }
      }, dir);
      await p.waitForTimeout(500);
    };
    await scroll(1); await scroll(-1); await scroll(1);
    const report = await p.evaluate(() => {
      const F = window.__frames;
      const blinks = new Map();  // class -> count of opacity toggles while visible
      const jumps = new Map();   // class -> biggest top discontinuity between frames while visible (stuck/jump)
      for (let i = 1; i < F.length; i++) {
        const a = F[i - 1], bF = F[i];
        if (bF.t - a.t > 120) continue; // gap (scroll step), skip
        const A = new Map(a.els.map(e => [e.c, e])), B = new Map(bF.els.map(e => [e.c, e]));
        for (const [c, eb] of B) {
          const ea = A.get(c); if (!ea) continue;
          if ((ea.o <= 0.15 && eb.o >= 0.7) || (ea.o >= 0.7 && eb.o <= 0.15)) blinks.set(c, (blinks.get(c) || 0) + 1);
          const dt = Math.abs(eb.t - ea.t);
          if (Math.abs(bF.y - a.y) < 40 && dt > 120 && Math.abs(bF.y - a.y) >= 0) jumps.set(c, Math.max(jumps.get(c) || 0, dt));
        }
      }
      return { frames: F.length, blinks: [...blinks.entries()], jumps: [...jumps.entries()].filter(x => x[1] > 140).slice(0, 8) };
    });
    console.log("== " + url.replace("http://127.0.0.1:4000", "") + " ==");
    console.log("frames sampled:", report.frames);
    console.log("BLINKS (opacity toggles):", JSON.stringify(report.blinks));
    console.log("JUMPS (>140px while scroll idle):", JSON.stringify(report.jumps));
  }
  await b.close();
})();
