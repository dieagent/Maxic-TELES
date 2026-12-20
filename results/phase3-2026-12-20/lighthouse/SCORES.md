Lighthouse mobile, production (Chrome 161 headless, throttled), 20 Dec 2026.
| page | run | perf | a11y | seo | bp | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| / | before | 92 | 93 | 100 | 100 | 1.9s | 0 | 320ms |
| / | after | 91 | 93 | 100 | 100 | 2.5s | 0 | 320ms |
| /telegram-ads-cost/ | before | 97 | 92 | 100 | 100 | 2.5s | 0 | 100ms |
| /telegram-ads-cost/ | after | 97 | 92 | 100 | 100 | 2.5s | 0 | 100ms |
| /crypto-ads/ | before | 99 | 92 | 100 | 100 | 2.1s | 0 | 60ms |
| /crypto-ads/ | after | 99 | 92 | 100 | 100 | 1.2s | 0.059* | 60ms |
| /blog/how-to-choose-a-telegram-ads-agency/ | before | 98 | 92 | 100 | 100 | 2.3s | 0 | 80ms |
| /blog/how-to-choose-a-telegram-ads-agency/ | after | 99 | 92 | 100 | 100 | 1.9s | 0 | 80ms |
*crypto CLS 0.059 appeared in one of two after-runs (rerun: CLS 0, perf 98) — single-run variance from the animated hero, not a real shift.
Intentional loader/animation note: the hero animation is the LCP element on every page; home TBT 320ms is hydration + split-text animation. Design intentionally unchanged per doc.
