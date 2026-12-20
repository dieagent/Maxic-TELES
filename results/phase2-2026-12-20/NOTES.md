# Phase 2 notes (20 Dec 2026)

## Applied (telesads.org — commit 005ff51, deployed live)
- /agent/ page created from telesads.com /agent content (same honest beta wording; 4 FAQs visible on page and in schema; og-agent.jpg in house style; footer link "TELES Agent (beta)"; sitemap entry).
- Organization sameAs: removed https://telesads.com (live verified).
- Live QA: /agent/ 200, canonical https://telesads.org/agent/, footer link on home, sitemap 32 URLs.

## Applied (telesads.com — commit a5b975c in dieagent/telesads-website, pushed to main)
- Canonical flip (doc step 7 fallback): metadataBase + all canonicals + sitemap + robots now point at matching telesads.org trailing-slash URLs; OG image label telesads.org.
- BUILD PASSES locally (next build OK; verified built canonicals https://telesads.org/<slug>/).
- Vercel GitHub integration EXISTS (account llm-a7c7): Production deployment for a5b975c reported "completed" within ~1s — no real build ran; live site still serves pre-flip content. Likely an Ignored Build Step / skip setting in that project. => canonical flip NOT live yet.

## Blocked (exact access missing)
- 301 redirects on telesads.com (doc step 4): need access to the Vercel account that owns project telesads-website (vercel.com/llm-a7c7 — likely sahtosiif@gmail.com or aurxclothes@gmail.com login, or a token for that team) to (a) fix/inspect Settings → Git + Ignored Build Step, (b) Redeploy with clear build cache, (c) apply the prepared redirects.
- Ready to apply on access: vercel.redirects.ready.json (23 path 301s + home; catch-all to home recommended via next.config redirects() with regex exclusions for /robots.txt, /sitemap.xml, /_next*, /favicon.ico — vercel.json redirects would also intercept robots.txt).

## MX check (before == after, unchanged)
- 10 mx1.privateemail.com / 10 mx2.privateemail.com (checked via DoH at 17:04 and again after deploy). No DNS records touched.

## Better-content check (doc step 3)
- .org >= .com on all 23 overlapping pages (word counts 65–306 words higher per page on .org); spot-check found no substantive .com-only facts (package prices $359, crypto credibility framing, all FAQs already on .org). Only missing content = the /agent page → migrated.
