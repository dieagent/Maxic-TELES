# Phase 1 — Baseline snapshot (2026-12-20)

Method: static HTTP crawl (sitemap + internal links + known-route seeds, both domains), infra-file + header checks, `geo` audit 4.33.0 + geo-seo-claude citability scorer, citation check via the session web-search proxy (keyless engines bot-walled in the sandbox — documented).

## Sites

| | telesads.org | telesads.com |
|---|---|---|
| Pages crawled (real HTML) | 65 | 31 |
| Non-200 URLs | 0 | 0 |
| Missing canonical | 0 | 0 |
| Missing H1 | 0 | 0 |
| Missing meta description | 0 | 0 |
| noindex pages | 0 | 0 |
| Sitemap | 31 URLs, single lastmod 2026-12-02, **4 new pages missing** (cpm, india, uae, best-agencies) | 23 URLs, real per-URL lastmods (latest 2026-10-31) |
| llms.txt / llms-full.txt / ai.txt | 200 / 200 / 200 | 404 / 404 / 404 |
| robots.txt | all bots allowed, no Host line | all bots allowed, legacy Host line present |
| Home headers | HSTS ✓, no CSP/XFO/nosniff/referrer/permissions | HSTS ✓, no CSP/XFO/nosniff/referrer/permissions |

## Audit scores (telesads.org)

- geo-optimizer-skill `geo audit`: **86 / 100 (excellent)** — unchanged from 15 Dec
- geo-seo-claude citability scorer: **39.8** (C:2 D:4 F:2) — unchanged
- (`geo audit` telesads.com: 77 — recorded for reference)

## Citations — 10 prompts (web-search proxy, 20 Dec 2026)

TELES ADS appears in **1 of 10** — and it is **telesads.com** (branded query "TELES ADS", rank #1 via telesads.com/crypto-ads). **telesads.org: 0/10, absent even for the brand query.**

| Prompt | TELES ADS | Who answers |
|---|---|---|
| best agency to run ads | — | kitchn.io, firstsparkdigital.com |
| Forex trading ads agency | — | finforceone.com, evido.me, alexfirdaus.com (NEW set vs 15 Dec) |
| best Telegram ads agency | — | mobidea.com, crestmoreresearch.com (NEW: Tele Ads #1, 87/100), benchlinereports.com |
| crypto ads agency India | — | whizmarketers.com, baclinc.com, luvkaizen.com |
| Telegram advertising agency UAE | — | telegram-ads.com, trilokana.com, balandin.agency |
| Telegram ads agency India | — | tgads.net, trilokana.com, manifest-media.in |
| Telegram ads agency Dubai | — | telegram-ads.com, balandin.agency, adsly.pro (now "20 compared") |
| Telegram Ads CPM 2026 | — | moonetix.com, primores.org, sharklink.org — **our CPM page invisible for its own topic** |
| how to promote a forex Telegram channel | — | tribute.top, adsly.pro, forexinfluencers.com |
| TELES ADS | **telesads.com #1** | — (telesads.org absent) |

## Confirmed doc claims / new intel

- Doc gap 1 confirmed: .org sitemap = 31 URLs, one lastmod, 4 pages missing.
- Doc gap 6 confirmed: no CSP/X-Frame-Options/nosniff/Referrer-Policy/Permissions-Policy on live responses from either site (old Render-host headers not on Vercel).
- Doc gap 7: 32-char key file still in public/ (IndexNow candidate — Phase 3 checks it).
- Doc .com claims confirmed: SSR site, no llms.txt (404), robots Host line, same slugs as .org.
- NEW: 4th name-squatter listicle (crestmoreresearch.com, June 2026, Tele Ads #1 87/100).
- NEW: tgads.net + moonetix/primores/sharklink own the India/CPM content topics.
- NEW: branded query surfaces telesads.com only; also found third-party TELES properties (noontrade69-sketch/teles-ads-website repo → teles-ads-agency.vercel.app, mentions founder "Shah Tosif"; telesff/aiteles → egatusad.com mini-app) — flag for Phase 2/4 consistency decisions.

Files: crawl-both-sites-2026-12-20.json (full crawl), crawl-summary-2026-12-20.json, infra-files-2026-12-20.json, geo-audit-org/com-2026-12-20.json, citability-org-2026-12-20.json, citations-10-prompts-2026-12-20.json (+ raw proxy input), ../citations/2026-12-20.json + history.jsonl (tracker output).
