# TELES ADS website (Next.js)

The TELES ADS site as a Next.js 15 app (App Router, TypeScript, React 19). Every page is pre-rendered to static HTML at build time, so it's fast and fully crawlable by search engines and AI assistants.

## Security & QA

- Security headers set in `next.config.mjs`: HSTS (2y, preload), CSP
  (`default-src 'self'`, inline allowed only where Next hydration/GSAP styles
  require it, `frame-ancestors 'none'`), X-Frame-Options DENY, nosniff,
  Referrer-Policy, Permissions-Policy, COOP. No cookies, no external origins.
- Attack-tested (all clean): reflected/reflected-encoded XSS probes (static
  HTML never echoes query strings), path traversal (5 encodings), sensitive-file
  enumeration (.env/.git/package.json/config → 404), HTTP method abuse (405),
  CRLF injection, 16KB URLs, 9KB headers, null bytes, 30-request concurrency.
- `qa/maxic-qa.cjs`: 23 checks — loader release, hero/scroll animations, menu,
  contact overlay, lightbox, brief form, no stuck-hidden elements after full
  scroll on every page, no horizontal overflow, **client-side route-change
  animation integrity** (mobile 390×844 touch + desktop 1440).
- Accessibility: GSAP SplitText runs with `aria:"off"` + visually-hidden clean
  copy + `aria-hidden` split words (the plugin's default `aria-label` on `<p>`
  is spec-prohibited). Known accepted flags: color-contrast on mid-animation
  SplitText characters (pale→orange→ink sweep is the design), LCP ≈ loader
  length (the intro is intentional).

## Hosting: 100% static (Render static site)

`next.config.mjs` uses `output: "export"` — every page is prerendered HTML
(`out/`), served with no Node server: **no cold starts, ~0.05-0.25s loads**.
robots.txt and sitemap.xml are static files; security headers are configured
on the Render static-site service (API `serviceDetails.headers`). Legacy
`.html` URL redirects were dropped (static host doesn't apply `_redirects`);
old URLs simply 404 now. `/agent` redirects to `/tony-ai/` (vercel.json).

## Scroll stability (user-reported jank, fixed)

Root causes found by frame-by-frame probing and fixed:
1. Lazy images without intrinsic dimensions -> layout shift while scrolling
   (content "jumps/sticks" as images pop in, ScrollTrigger positions stale).
   Every `<img>` now carries measured width/height (generated
   `src/data/imageDims.json` + `D()` helper in CaseStudy/AboutBody), and
   motion/site.js refreshes ScrollTrigger (debounced) on image load as a net.
2. Entrance reveals too heavy on mobile (y:140, 1s, back.out) -> felt like
   late "stuck then jump". Lightened: y:70-80, 0.65-0.7s, power3.out.
3. `scrub: true` on rules bars / case parallax -> snappy 1:1 with flicks;
   now `scrub: 0.4` for smooth two-way motion.

Verified: long-idle drift <=4px on home/about/blog/SEO (3s holds at 3 scroll
positions per page), blink-probe and 24-check QA suite in `qa/`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (what Vercel runs)
npm start        # serve the production build
```

Node 18.18 or newer.

## Deploy on Vercel (current production: telesads.org)

**Current verified method — prebuilt deploy (see `scripts/deploy.sh`):**

```bash
export VERCEL_TOKEN=<token for the teles-maxic project>
bash scripts/deploy.sh
```

That runs: `npm ci` → `next build` (static export to `out/`) → `vercel build --prod`
(Build Output API v3 routes) → `vercel deploy --prebuilt --prod` → smoke test of
telesads.org. Config facts that must not change:

- `next.config.mjs` uses `output: "export"` **and `trailingSlash: true`** (the
  flat-HTML layout 404s on the builder's static serving; the directory layout
  + prebuilt routes is what works).
- Canonicals and sitemap `<loc>`s are trailing-slash URLs to match.
- Fonts live in `public/fonts/` (no `next/font` — see above).

**Git-linked deploys (not yet possible):** the Vercel account has no GitHub
Login Connection, so `vercel git connect` fails (400) and the API/CLI cannot
link the repo (project PATCH → 403 with the deploy token). The account owner
must, once, in the Vercel dashboard: Account Settings → Login Connections →
connect GitHub (user `dieagent`), then Project `teles-maxic` → Settings → Git →
connect `dieagent/Maxic-TELES`. After that, every push to `main` deploys from
source; `.github/workflows/build.yml` already guards the build on every push.

**Rollback:** all deployments are listed in the Vercel dashboard for
`teles-maxic`; promote the previous one if a deploy goes wrong.

**Citation/GEO tracking:** `node scripts/citation-track.mjs` re-runs the 5
target prompts through the keyless search proxy + the `geo` audit and saves a
dated file under `results/citations/`.

## Project structure

```
src/
  app/                    routes (one folder per URL)
    layout.tsx            fonts, loader, logo sprite, skip link
    page.tsx              /
    about/ work/ contact/ blog/       /about, /work, /contact, /blog
    blog/[slug]/          /blog/<article>
    [slug]/               landing pages (/forex-ads …), /services, /sectors, case studies (/work-quotex …)
    not-found.tsx         404
    sitemap.ts robots.ts  /sitemap.xml and /robots.txt, generated from the data
  components/
    Shell.tsx             nav + page + footer + contact overlay + motion
    Nav, Footer, Loader, ContactOverlay, LogoSprite
    SeoPage.tsx           template for landing pages, services, sectors and articles
    CaseStudy.tsx         template for case studies
    ui.tsx                ProjectCard, Plans, Faq, Related, Cta, Talk button, JsonLd …
    Motion.tsx            starts the animation layer in the browser
  content/                page bodies for home, about, work and contact
  data/
    site.json             clients, case studies, packages, home FAQ
    pages.json            landing pages, services, sectors (text, FAQs, related links)
    posts.json            blog articles
  lib/seo.ts              metadata (canonical, Open Graph, Twitter) and JSON-LD builders
  motion/site.js          GSAP + ScrollTrigger + SplitText + DrawSVG + Lenis animations
public/
  assets/                 images, logo, share image, favicon
  llms.txt, llms-full.txt summaries for AI assistants
```

## Editing content

- **Landing page or service text, FAQs:** `src/data/pages.json`
- **Blog articles:** `src/data/posts.json`. To add one, copy an entry, change `slug`, `h1`, `title`, `description`, `date` and `body`. The route, sitemap and JSON-LD update automatically.
- **Packages and prices:** `src/data/site.json` → `packages`. This updates the home page, the pricing guide and the structured data.
- **Clients and case studies:** `src/data/site.json` → `clients` and `cases`. Images go in `public/assets/clients/` and `public/assets/cases/`.
- **Team (About page):** `src/content/AboutBody.tsx`, in the `.team-grid` block. Photos are in `public/assets/about/` (placeholders for now).
- **AI summary:** edit `public/llms.txt` and `public/llms-full.txt` whenever prices, results or contacts change.

## SEO

- Clean URLs, the same as the old site (`/telegram-advertising`, `/forex-ads`, `/blog/…`).
- Every page has a canonical URL, a description, and Open Graph and Twitter cards.
- **Structured data (JSON-LD) on every page:**
  - Organization and WebSite everywhere.
  - ProfessionalService with priced offers on the home page.
  - Service and FAQPage on the landing pages.
  - BlogPosting on articles, Article on case studies.
  - Breadcrumbs throughout.
- **`robots.txt`:** welcomes search engines and AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others).
- **Redirects** in `next.config.mjs`: `/agent` → `/tony-ai/` (in vercel.json), and old `.html` addresses go to their clean URLs.

## Animations

`src/motion/site.js` holds all the motion, started per page by `<Motion page="…" />`. Internal links are normal page loads, so each page starts fresh and the loader is skipped when moving between pages. Hidden start states are set in JavaScript, so content stays visible without JavaScript or with reduced motion turned on.

Fonts: Bricolage Grotesque and Inter Tight, self-hosted as woff2 files in `public/fonts/` with @font-face + CSS variables in `globals.css` (ported from the next/font output). Do NOT reintroduce `next/font`: its build-time Google Fonts fetch fails on the Vercel build machine (TypeError: Cannot read properties of null) and breaks every build.
