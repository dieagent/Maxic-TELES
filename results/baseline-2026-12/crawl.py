#!/usr/bin/env python3
"""Phase 1 baseline crawler — telesads.org + telesads.com (2026-12-20).

Crawls every sitemap URL plus every internal link found, plus a seed list of
known routes. Records per URL: status, final URL after redirects, title,
meta description, canonical, robots meta, H1s, JSON-LD types, word count,
internal links out; and links-in counts across the crawl.
"""
import json, re, sys, time
from collections import deque
from urllib.parse import urljoin, urldefrag, urlparse
import requests

UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36"}
TMO = 25
MAXP = 80

def log(m): print(m, flush=True)

def fetch(url, session):
    try:
        r = session.get(url, timeout=TMO, allow_redirects=True)
        return r
    except Exception as e:
        return None

def parse(html, url):
    d = {}
    t = re.search(r"<title[^>]*>(.*?)</title>", html, re.S | re.I)
    d["title"] = t.group(1).strip() if t else None
    m = re.search(r'<meta name="description" content="([^"]*)"', html, re.I)
    d["meta_description"] = m.group(1) if m else None
    m = re.search(r'<link rel="canonical" href="([^"]*)"', html, re.I)
    d["canonical"] = m.group(1) if m else None
    m = re.search(r'<meta name="robots" content="([^"]*)"', html, re.I)
    d["robots_meta"] = m.group(1) if m else None
    d["h1"] = [re.sub("<[^>]+>", "", h).strip() for h in re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.S | re.I)][:3]
    types = []
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            j = json.loads(b)
            if isinstance(j, dict):
                g = j.get("@graph")
                nodes = g if isinstance(g, list) else [j]
            else:
                nodes = j
            for n in nodes:
                if isinstance(n, dict) and n.get("@type"):
                    tt = n["@type"]
                    types.extend(tt if isinstance(tt, list) else [tt])
        except Exception:
            types.append("PARSE_ERROR")
    d["jsonld_types"] = sorted(set(types))
    body = re.sub(r"<script.*?</script>|<style.*?</style>|<!--.*?-->", " ", html, flags=re.S)
    words = re.sub(r"<[^>]+>", " ", body)
    d["word_count"] = len(re.findall(r"[A-Za-z\u00C0-\u024F']{2,}", words))
    hrefs = []
    for a in re.findall(r'href="([^"#]+)"', html):
        full = urljoin(url, a)
        full = urldefrag(full)[0]
        if full.startswith("http"):
            hrefs.append(full)
    return d, hrefs

def crawl(origin, seeds, session):
    seen, queue, results = set(), deque(), {}
    for s in seeds:
        s = urldefrag(s)[0]
        if urlparse(s).netloc == urlparse(origin).netloc and s not in seen:
            seen.add(s); queue.append(s)
    inbound = {}
    ext_links_total = 0
    while queue and len(results) < MAXP:
        url = queue.popleft()
        r = fetch(url, session)
        if r is None:
            results[url] = {"status": None, "error": "fetch failed"}
            continue
        final = r.url
        rec = {"status": r.status_code, "final_url": final,
               "redirects": len(r.history), "history": [h.url for h in r.history]}
        if r.status_code == 200 and "html" in (r.headers.get("content-type") or ""):
            meta, hrefs = parse(r.text, final)
            rec.update(meta)
            outs = []
            for h in hrefs:
                hu = urlparse(h)
                if hu.netloc == urlparse(origin).netloc:
                    outs.append(h)
                    if h not in inbound: inbound[h] = 0
                    inbound[h] += 1
                    if h not in seen and len(seen) < MAXP * 2:
                        seen.add(h); queue.append(h)
                else:
                    ext_links_total += 1
            rec["internal_links_out"] = sorted(set(outs))
            rec["n_internal_out"] = len(set(outs))
            rec["n_external_out"] = len(hrefs) - len(set(outs))
        results[url] = rec
        log(f"  {r.status_code} {url[:70]}")
    for u in results:
        results[u]["links_in"] = inbound.get(u, 0)
    return results

def sitemap_urls(base, session):
    urls = []
    r = fetch(base + "/sitemap.xml", session)
    if r is not None and r.status_code == 200:
        urls = re.findall(r"<loc>([^<]+)</loc>", r.text)
    return urls

def main():
    session = requests.Session(); session.headers.update(UA)
    out = {}
    # telesads.org seeds: sitemap + known data-driven routes
    org = "https://telesads.org"
    org_seeds = set(sitemap_urls(org, session))
    org_seeds |= {org + p for p in ["/", "/about/", "/work/", "/services/", "/sectors/", "/contact/",
        "/blog/", "/case-studies/", "/privacy-policy/", "/telegram-ads-cpm/",
        "/telegram-advertising-agency-india/", "/telegram-advertising-agency-uae/",
        "/best-telegram-ads-agencies/", "/telegram-advertising/", "/telegram-channel-promotion/",
        "/telegram-bot-development/", "/trading-ads/", "/forex-ads/", "/crypto-ads/",
        "/binary-trading-ads/", "/quotex-ads/", "/pocket-option-ads/", "/telegram-ads-cost/",
        "/how-to-advertise-on-telegram/", "/telegram-ads-review/",
        "/work-forex-advance/", "/work-trading-signals/", "/work-fxtradingvision/", "/work-quotex/",
        "/blog/telegram-ads-vs-channel-placements/", "/blog/how-to-vet-a-telegram-channel-before-buying-a-placement/",
        "/blog/advertising-trading-channels-without-breaking-compliance/",
        "/blog/why-your-telegram-channel-loses-members-after-a-campaign/",
        "/blog/telegram-vs-facebook-ads-for-trading/", "/blog/how-to-choose-a-telegram-ads-agency/"]}
    log(f"telesads.org: crawling {len(org_seeds)} seeded URLs")
    out["telesads.org"] = crawl(org, sorted(org_seeds), session)

    com = "https://telesads.com"
    com_seeds = set(sitemap_urls(com, session))
    com_seeds |= {com + p for p in ["/", "/services/", "/sectors/", "/work/", "/blog/", "/contact/", "/about/", "/agent/"]}
    log(f"telesads.com: crawling {len(com_seeds)} seeded URLs")
    out["telesads.com"] = crawl(com, sorted(com_seeds), session)

    for dom, pages in out.items():
        ok = sum(1 for p in pages.values() if p.get("status") == 200)
        log(f"{dom}: {len(pages)} crawled, {ok} x 200")
    json.dump(out, open(sys.argv[1], "w"), indent=1)
    log("saved " + sys.argv[1])

if __name__ == "__main__":
    main()
