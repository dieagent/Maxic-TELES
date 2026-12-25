#!/usr/bin/env bash
# Verified working production deploy for telesads.org — Vercel project `teles-maxic`.
# Documented 2026-12-15 after the source port (commits 13122d1 and later).
#
# WHY PREBUILT (not `vercel deploy` straight from source):
#   1. This Vercel account has no GitHub Login Connection yet, so `vercel git
#      connect` fails with 400 and the project cannot be Git-linked by API/CLI
#      (project PATCH returns 403 for the deploy token). Once the owner connects
#      GitHub once in the Vercel dashboard (Account → Login Connections, then
#      Project Settings → Git), pushes to `main` can deploy directly — the build
#      itself is proven to pass (see .github/workflows/build.yml and the
#      `vercel build` step below).
#   2. A plain `vercel deploy` of this repo runs WITHOUT framework detection on
#      this project and serves the static export with broken routes (all pages
#      404). The prebuilt pipeline (`vercel build` + `--prebuilt`) emits the
#      Build Output API v3 routes that serve the trailing-slash export correctly.
#   3. Fonts are self-hosted (public/fonts/ + @font-face in globals.css) because
#      next/font's build-time Google Fonts fetch fails on the Vercel builder
#      ("TypeError: Cannot read properties of null"). Do not reintroduce
#      next/font.
#
# Requires: VERCEL_TOKEN in the environment (deploy scope), Node 18.18+, curl.
set -euo pipefail
cd "$(dirname "$0")/.."

: "${VERCEL_TOKEN:?Set VERCEL_TOKEN to a Vercel token for the teles-maxic project}"

echo "==> 1/5 install"
npm ci --include=dev

echo "==> 2/5 next build (static export to out/, validates the source)"
npx next build

echo "==> 3/5 vercel build (Build Output API v3: framework detection + routes)"
npx vercel build --prod --token "$VERCEL_TOKEN"

echo "==> 4/5 deploy prebuilt output to production"
npx vercel deploy --prebuilt --prod --yes --token "$VERCEL_TOKEN"

echo "==> 5/5 smoke test"
fail=0
for p in "" about/ work/ case-studies/ telegram-ads-cpm/ best-telegram-ads-agencies/ ai/summary.json .well-known/ai.txt rss.xml robots.txt; do
  code=$(curl -s -o /dev/null -w '%{http_code}' -A "Mozilla/5.0 Chrome/126" "https://telesads.com/$p")
  echo "  $code /$p"
  [ "$code" != "200" ] && fail=1
done
if [ "$fail" = "0" ]; then echo "OK — production healthy"; else echo "SMOKE TEST FAILED — roll back in the Vercel dashboard (previous deployment)"; exit 1; fi

echo "==> 6/6 IndexNow ping (changed URLs in the deployed commit)"
node scripts/indexnow.mjs --changed-in-last-commit || echo "IndexNow ping failed (non-fatal)"
