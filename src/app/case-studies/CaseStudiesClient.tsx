"use client";

import { useEffect } from "react";

/**
 * Case-studies interactions. The markup itself is server-rendered once in
 * page.tsx (single copy in the HTML — no client-prop serialization); this
 * component only wires filters, the screenshot viewer and GSAP motion
 * (self-hosted /assets/vendor/) onto the rendered DOM.
 */
export default function CaseStudiesClient() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".tcs-page");
    if (!page) return;
    const $$ = (s: string, c?: Element) => Array.prototype.slice.call((c || page).querySelectorAll(s));

    /* ---- filters ---- */
    const cases = $$(".tcs-case") as HTMLElement[];
    const filters = $$(".tcs-filter") as HTMLElement[];
    const count = page.querySelector<HTMLElement>(".tcs-count");
    const empty = page.querySelector<HTMLElement>(".tcs-empty");
    const apply = (cat: string) => {
      let shown = 0;
      cases.forEach((c) => { const on = cat === "all" || c.dataset.cat === cat; c.hidden = !on; if (on) shown++; });
      filters.forEach((f) => { const on = f.dataset.filter === cat; f.classList.toggle("is-on", on); f.setAttribute("aria-pressed", String(on)); });
      if (count) count.textContent = shown + (shown === 1 ? " client" : " clients");
      if (empty) empty.hidden = shown > 0;
      const STw = (window as unknown as { ScrollTrigger?: { refresh(): void } }).ScrollTrigger;
      if (STw) STw.refresh();
    };
    /* A shorter list would leave a visitor far down the page at the footer:
       go back to the first card, right below the header and the filter row. */
    const bar = page.querySelector<HTMLElement>(".tcs-bar-filters");
    const list = page.querySelector<HTMLElement>(".tcs-list");
    const toListTop = () => {
      if (!bar || !list) return;
      const top = Math.round(list.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - (parseFloat(getComputedStyle(bar).top) || 0));
      if (window.scrollY <= top) return;
      // site.js answers when smooth scrolling runs, so a scroll still in motion can't undo the jump
      if (window.dispatchEvent(new CustomEvent("teles:scroll-to", { detail: top, cancelable: true }))) window.scrollTo(0, top);
    };
    filters.forEach((f) => f.addEventListener("click", () => { apply(f.dataset.filter || "all"); toListTop(); }));
    apply("all");

    /* ---- screenshot viewer ---- */
    const lb = page.querySelector<HTMLElement>(".tcs-lb");
    let cleanupLb: (() => void) | null = null;
    if (lb) {
      const lbImg = lb.querySelector("img") as HTMLImageElement;
      const lbClose = lb.querySelector("button") as HTMLButtonElement;
      let last: HTMLElement | null = null;
      const open = (btn: HTMLElement) => { last = btn; lbImg.src = btn.dataset.full || ""; lbImg.alt = btn.querySelector("img")?.alt || ""; lb.hidden = false; lbClose.focus(); };
      const close = () => { lb.hidden = true; lbImg.src = ""; if (last) last.focus(); };
      const opens = $$(".tcs-shot") as HTMLElement[];
      opens.forEach((b) => b.addEventListener("click", () => open(b)));
      lbClose.addEventListener("click", close);
      const lbClick = (e: Event) => { if (e.target === lb) close(); };
      lb.addEventListener("click", lbClick);
      const key = (e: KeyboardEvent) => { if (e.key === "Escape" && !lb.hidden) close(); };
      document.addEventListener("keydown", key);
      cleanupLb = () => {
        opens.forEach((b) => b.replaceWith(b.cloneNode(true)));
        lbClose.removeEventListener("click", close);
        lb.removeEventListener("click", lbClick);
        document.removeEventListener("keydown", key);
      };
    }

    /* ---- motion: self-hosted GSAP, only when allowed ---- */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => cleanupLb?.();
    const w = window as unknown as { gsap?: unknown; ScrollTrigger?: unknown };
    const load = (src: string) => new Promise<void>((res) => {
      const s = document.createElement("script");
      s.src = src; s.async = true;
      s.onload = () => res(); s.onerror = () => res();
      document.head.appendChild(s);
    });
    let cancelled = false;
    Promise.all([load("/assets/vendor/gsap.min.js"), load("/assets/vendor/ScrollTrigger.min.js")]).then(() => {
      if (cancelled) return;
      type GsapLike = { registerPlugin: (...p: unknown[]) => void; from: (t: string | Element[] | Element, v: Record<string, unknown>) => unknown; to: (t: unknown, v: Record<string, unknown>) => unknown };
      type StLike = { refresh: () => void; batch: (t: string, v: Record<string, unknown>) => void };
      const g = w.gsap as GsapLike | undefined;
      const ST = w.ScrollTrigger as StLike | undefined;
      if (!g || !ST) return;
      g.registerPlugin(ST);
      g.from(".tcs-title, .tcs-intro, .tcs-kicker", { y: 50, opacity: 0, duration: 1, ease: "power4.out", stagger: 0.1 });
      g.from(".tcs-stat", { y: 60, scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(2)", stagger: 0.1, delay: 0.3 });
      g.from(".tcs-swirl path", { strokeDasharray: 2400, strokeDashoffset: 2400, duration: 1.6, ease: "power2.inOut" });
      ST.batch(".tcs-case", { start: "top 90%", once: true, onEnter: (els: Element[]) => {
        g.from(els, { y: 90, rotation: (i: number) => (i % 2 ? 2 : -2), opacity: 0, duration: 0.9, ease: "back.out(1.5)", stagger: 0.08 });
      } });
      ($$(".tcs-bar s") as HTMLElement[]).forEach((s) => {
        g.from(s, { scaleX: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: s, start: "top 90%", once: true } });
      });
      ($$("[data-count]") as HTMLElement[]).forEach((el) => {
        const to = +el.dataset.count!; const o = { v: Math.round(to * 0.6) }; const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
        g.to(o, { v: to, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => { el.textContent = fmt(o.v); }, onComplete: () => { el.textContent = fmt(to); } });
      });
      g.from(".tcs-method li", { x: -40, opacity: 0, duration: 0.7, stagger: 0.08, scrollTrigger: { trigger: ".tcs-method", start: "top 80%", once: true } });
      g.from(".tcs-cta h2, .tcs-btn", { y: 60, opacity: 0, duration: 0.9, ease: "back.out(1.6)", stagger: 0.1, scrollTrigger: { trigger: ".tcs-cta", start: "top 80%", once: true } });
    });
    return () => { cancelled = true; cleanupLb?.(); };
  }, []);

  return null;
}
