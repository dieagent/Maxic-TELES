"use client";

import { useEffect } from "react";

/**
 * Case-studies interactions. The markup itself is server-rendered once in
 * page.tsx (single copy in the HTML — no client-prop serialization); this
 * component only wires filters, the screenshot viewer and motion onto the
 * rendered DOM. Motion uses the site's own GSAP copy and one
 * IntersectionObserver: a scroll trigger per number and bar (about 290 on this
 * page) made phones measure the whole page over and over while it opened.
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
      // the page behind the viewer stays put (site.js holds and releases it)
      const hold = (on: boolean) => window.dispatchEvent(new CustomEvent("teles:hold", { detail: on }));
      const open = (btn: HTMLElement) => { last = btn; lbImg.src = btn.dataset.full || ""; lbImg.alt = btn.querySelector("img")?.alt || ""; lb.hidden = false; hold(true); lbClose.focus({ preventScroll: true }); };
      const close = () => { lb.hidden = true; lbImg.removeAttribute("src"); hold(false); if (last) last.focus({ preventScroll: true }); };
      const opens = $$(".tcs-shot") as HTMLElement[];
      opens.forEach((b) => b.addEventListener("click", () => open(b)));
      lbClose.addEventListener("click", close);
      const lbClick = (e: Event) => { if (e.target === lb) close(); };
      lb.addEventListener("click", lbClick);
      const key = (e: KeyboardEvent) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "Tab") { e.preventDefault(); lbClose.focus(); } };
      document.addEventListener("keydown", key);
      cleanupLb = () => {
        opens.forEach((b) => b.replaceWith(b.cloneNode(true)));
        lbClose.removeEventListener("click", close);
        lb.removeEventListener("click", lbClick);
        document.removeEventListener("keydown", key);
      };
    }

    /* ---- motion: only when allowed ---- */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return () => cleanupLb?.();
    let cancelled = false;
    let io: IntersectionObserver | null = null;
    import("gsap").then(({ gsap: g }) => {
      if (cancelled) return;
      g.from(".tcs-title, .tcs-intro, .tcs-kicker", { y: 50, opacity: 0, duration: 1, ease: "power4.out", stagger: 0.1 });
      g.from(".tcs-stat", { y: 60, scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(2)", stagger: 0.1, delay: 0.3 });
      g.from(".tcs-swirl path", { strokeDasharray: 2400, strokeDashoffset: 2400, duration: 1.6, ease: "power2.inOut" });

      const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
      // The number keeps the room its final value needs, so nothing around it moves while it counts.
      const countUp = (el: HTMLElement, width: number) => {
        el.style.width = width + "px"; el.style.whiteSpace = "nowrap";
        if (getComputedStyle(el).display === "inline") el.style.display = "inline-block";
        const to = +el.dataset.count!; const o = { v: Math.round(to * 0.6) };
        g.to(o, { v: to, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = fmt(o.v); }, onComplete: () => { el.textContent = fmt(to); el.style.width = el.style.whiteSpace = el.style.display = ""; } });
      };
      const method = page.querySelector(".tcs-method");
      const cta = page.querySelector(".tcs-cta");
      // Each element plays once, when it comes into view; cards that arrive together are staggered.
      const seen = new IntersectionObserver((entries) => {
        const cards: Element[] = [];
        const numbers: [HTMLElement, number][] = [];
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          seen.unobserve(el);
          if (el.classList.contains("tcs-case")) cards.push(el);
          else if (el.classList.contains("tcs-bar")) g.fromTo(el.querySelectorAll("s"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.out" });
          else if (el === method) g.from(el.querySelectorAll("li"), { x: -40, opacity: 0, duration: 0.7, stagger: 0.08 });
          else if (el === cta) {
            // the button's own hover transition would chase every step of this animation
            const parts = el.querySelectorAll<HTMLElement>("h2, .tcs-btn");
            g.set(parts, { transition: "none" });
            g.from(parts, { y: 60, opacity: 0, duration: 0.9, ease: "back.out(1.6)", stagger: 0.1, onComplete: () => { g.set(parts, { clearProps: "transition,transform,opacity" }); } });
          }
          else numbers.push([el, parseFloat(getComputedStyle(el).width) || el.offsetWidth]);
        });
        numbers.forEach(([el, width]) => countUp(el, width));
        if (cards.length) g.from(cards, { y: 90, rotation: (i: number) => (i % 2 ? 2 : -2), opacity: 0, duration: 0.9, ease: "back.out(1.5)", stagger: 0.08 });
      }, { rootMargin: "0px 0px -8% 0px" });
      io = seen;
      ($$(".tcs-bar s") as HTMLElement[]).forEach((el) => { el.style.transform = "scaleX(0)"; });
      ($$(".tcs-case, .tcs-bar, [data-count], .tcs-method, .tcs-cta") as HTMLElement[]).forEach((el) => seen.observe(el));
    });
    return () => { cancelled = true; io?.disconnect(); cleanupLb?.(); };
  }, []);

  return null;
}
