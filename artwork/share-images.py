"""Makes one share image per page in the look of the site. Run: python3 artwork/share-images.py (needs Playwright and Chrome)."""
import base64, html, json, pathlib, re, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/assets/og'
DATA = ROOT / 'src/data'
uri = lambda p, t: f'data:{t};base64,' + base64.b64encode((ROOT / p).read_bytes()).decode()
BRIC = uri('public/fonts/6f186b99b056d3e3-s.p.woff2', 'font/woff2')
INTER = uri('public/fonts/103fc5fac08dcb15-s.p.woff2', 'font/woff2')
LOGO = re.search(r'<svg className="[^"]*logo-svg".*?</svg>', (ROOT / 'artwork/logo.svg.txt').read_text(), re.S)[0]
LOGO = re.sub(r'className="[^"]*"', '', LOGO)
TONY = uri('public/brand/tony/tony-circle-640.png', 'image/png')

MEGA = '''<g transform="translate(70 70) rotate(-14 150 150)"><path d="M300 60 q40 60 0 120M330 30 q62 90 0 180" class="l"/><path d="M75 185 L84 285 L128 278 L120 198" fill="#fff" class="s"/><path d="M0 75 L215 0 L215 242 L0 167Z" fill="var(--a)" class="s"/><ellipse cx="215" cy="121" rx="36" ry="121" fill="#fff" class="s"/><ellipse cx="215" cy="121" rx="17" ry="68" fill="#F9E2E1" class="s"/><rect x="-40" y="68" width="48" height="106" rx="14" fill="#0C0C0D"/></g>'''
PHONE = '''<g transform="translate(110 5) rotate(7 110 200)"><rect width="220" height="400" rx="38" fill="#0C0C0D"/><rect x="13" y="15" width="194" height="370" rx="27" fill="#fff"/><circle cx="50" cy="66" r="18" fill="#FF5C00"/><rect x="80" y="55" width="92" height="10" rx="5" fill="#0C0C0D"/><rect x="80" y="73" width="56" height="8" rx="4" fill="#cfcfcf"/><rect x="28" y="108" width="130" height="44" rx="16" fill="#F9E2E1" class="t"/><rect x="60" y="168" width="130" height="58" rx="16" fill="#FF5C00" class="t"/><rect x="28" y="242" width="112" height="40" rx="16" fill="#F9E2E1" class="t"/><rect x="28" y="318" width="164" height="46" rx="23" fill="#0C0C0D"/><text x="110" y="348" text-anchor="middle" fill="#fff" class="b" font-size="21">JOIN</text></g>'''
PLANE = '''<path d="M20 330 C120 400 210 330 150 250 C110 190 190 160 240 200" fill="none" stroke="#0C0C0D" stroke-width="5" stroke-dasharray="14 12"/><g transform="translate(110 30) rotate(-8 140 120)"><path d="M0 140 L290 0 L190 250 L134 178Z" fill="#fff" class="s"/><path d="M134 178 L290 0 L104 160Z" fill="var(--a)" class="s"/><path d="M134 178 L122 246 L166 212" fill="var(--a)" class="s"/></g>'''
BARS = '''<g transform="translate(40 40)"><rect x="0" y="220" width="66" height="120" rx="12" fill="#fff" class="s"/><rect x="86" y="160" width="66" height="180" rx="12" fill="#F9E2E1" class="s"/><rect x="172" y="90" width="66" height="250" rx="12" fill="#fff" class="s"/><rect x="258" y="10" width="66" height="330" rx="12" fill="var(--a)" class="s"/><path d="M10 170 L110 105 L195 40 L280 -28" class="l"/></g>'''
COIN = '''<g transform="translate(40 40)"><ellipse cx="160" cy="290" rx="135" ry="42" fill="#fff" class="s"/><path d="M25 240v50M295 240v50" class="l"/><ellipse cx="160" cy="240" rx="135" ry="42" fill="#F9E2E1" class="s"/><path d="M25 190v50M295 190v50" class="l"/><ellipse cx="160" cy="190" rx="135" ry="42" fill="var(--a)" class="s"/><circle cx="170" cy="75" r="72" fill="#fff" class="s"/><text x="170" y="103" text-anchor="middle" class="b" font-size="80">$</text></g>'''
CANDLE = '''<g transform="translate(40 30)"><path d="M45 100v210M135 40v230M225 90v190M310 -10v220" class="l"/><rect x="15" y="150" width="60" height="110" rx="10" fill="#fff" class="s"/><rect x="105" y="85" width="60" height="130" rx="10" fill="var(--a)" class="s"/><rect x="195" y="130" width="60" height="100" rx="10" fill="#fff" class="s"/><rect x="280" y="30" width="60" height="130" rx="10" fill="var(--a)" class="s"/></g>'''
CHECK = '''<g transform="translate(60 10) rotate(5 140 180)"><rect width="270" height="350" rx="26" fill="#fff" class="s"/><rect x="85" y="-18" width="100" height="42" rx="14" fill="var(--a)" class="s"/>''' + ''.join(f'<rect x="32" y="{70+i*66}" width="38" height="38" rx="10" fill="{c}" class="t"/><path d="M41 {90+i*66} l8 9 14 -18" class="k"/><rect x="88" y="{82+i*66}" width="{w}" height="12" rx="6" fill="#0C0C0D"/>' for i,(c,w) in enumerate([('#F9E2E1',145),('var(--a)',110),('#F9E2E1',135),('var(--a)',90)])) + '</g>'
CHAT = '''<g transform="translate(30 40)"><path d="M40 0h230a34 34 0 0 1 34 34v90a34 34 0 0 1-34 34H110l-50 44v-44H40a34 34 0 0 1-34-34V34A34 34 0 0 1 40 0Z" fill="#fff" class="s"/><circle cx="95" cy="80" r="13"/><circle cx="155" cy="80" r="13" fill="#FF5C00"/><circle cx="215" cy="80" r="13"/><path d="M130 190h180a30 30 0 0 1 30 30v60a30 30 0 0 1-30 30h-10v38l-44-38H130a30 30 0 0 1-30-30v-60a30 30 0 0 1 30-30Z" fill="var(--a)" class="s"/></g>'''
BOT = '''<g transform="translate(50 20)"><path d="M150 50V10" class="l"/><circle cx="150" cy="6" r="15" fill="var(--a)" class="s"/><rect x="20" y="50" width="260" height="190" rx="46" fill="#fff" class="s"/><rect x="52" y="86" width="196" height="100" rx="34" fill="#0C0C0D"/><circle cx="108" cy="136" r="17" fill="#FF5C00"/><circle cx="192" cy="136" r="17" fill="#FF5C00"/><path d="M118 212q32 18 64 0" class="l"/><rect x="70" y="262" width="160" height="92" rx="30" fill="var(--a)" class="s"/></g>'''
SHIELD = '''<g transform="translate(60 10)"><path d="M140 0 L280 48 V170 C280 262 214 320 140 350 C66 320 0 262 0 170 V48Z" fill="#fff" class="s"/><path d="M140 40 L242 75 V168 C242 236 196 280 140 305Z" fill="var(--a)"/><path d="M82 172 l44 46 78 -92" fill="none" stroke="#0C0C0D" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/></g>'''
GLOBE = '''<g transform="translate(45 25)"><circle cx="160" cy="165" r="150" fill="#fff" class="s"/><ellipse cx="160" cy="165" rx="66" ry="150" class="l"/><path d="M10 165h300M34 85h252M34 245h252" class="l"/><path d="M230 0 c42 0 70 30 70 66 c0 48 -70 112 -70 112 s-70 -64 -70 -112 c0 -36 28 -66 70 -66Z" fill="var(--a)" class="s"/><circle cx="230" cy="66" r="23" fill="#fff" class="s"/></g>'''
FRAME = '''<g transform="translate(30 40)"><rect x="60" y="50" width="280" height="210" rx="22" fill="var(--a)" class="s" transform="rotate(8 200 150)"/><rect width="290" height="220" rx="22" fill="#fff" class="s"/><path d="M20 190 L105 95 L160 155 L200 115 L270 190Z" fill="#F9E2E1" class="t"/><circle cx="215" cy="62" r="24" fill="#FF5C00" class="t"/></g>'''
TON = f'<image href="{TONY}" x="30" y="10" width="350" height="350"/>'
BA = lambda a, b: f'''<g transform="translate(10 30)"><g transform="rotate(-5 110 100)"><rect width="230" height="130" rx="24" fill="#fff" class="s"/><text x="24" y="44" class="i" font-size="23">Before</text><text x="24" y="102" class="b" font-size="54">{a}</text></g><g transform="translate(105 165) rotate(4 120 80)"><rect width="260" height="150" rx="24" fill="#0C0C0D"/><text x="26" y="50" class="i" font-size="25" fill="#fff">After</text><text x="26" y="116" class="b" font-size="66" fill="#FF8A47">{b}</text></g></g>'''

ART = dict(zip('''telegram-advertising telegram-channel-promotion telegram-bot-development trading-ads forex-ads crypto-ads binary-trading-ads quotex-ads pocket-option-ads
telegram-ads-cost telegram-ads-cost-india telegram-ads-vs-facebook-google-ads how-to-advertise-on-telegram services sectors privacy-policy telegram-ads-review telegram-ads-cpm
telegram-advertising-agency-india telegram-advertising-agency-uae best-telegram-ads-agencies telegram-ads-faq tony-ai meta-instagram-advertising automation-ai creative-studio creators-brands
telegram-ads-agency-comparison telegram-ads-vs-channel-placements how-to-vet-a-telegram-channel-before-buying-a-placement advertising-trading-channels-without-breaking-compliance
why-your-telegram-channel-loses-members-after-a-campaign telegram-vs-facebook-ads-for-trading how-to-choose-a-telegram-ads-agency telegram-ads-agency-or-ai-agent
home about work contact blog case-studies'''.split(), [MEGA, PHONE, BOT, CANDLE, CANDLE, COIN, SHIELD, PLANE, PHONE, COIN, COIN, BARS, PLANE, MEGA, GLOBE, SHIELD, CHECK, BARS,
    GLOBE, GLOBE, CHECK, CHAT, TON, FRAME, BOT, FRAME, MEGA, CHECK, BARS, CHECK, SHIELD, PHONE, CANDLE, CHAT, TON, PLANE, MEGA, BARS, CHAT, PLANE, PHONE]))
THEMES = [('#F9E2E1', '#FF5C00', '#0C0C0D', '#FF5C00'), ('#F6EEE8', '#0C0C0D', '#FF5C00', '#FF5C00'), ('#FF5C00', '#0C0C0D', '#FFFFFF', '#F6EEE8'), ('#FFE3D2', '#FF5C00', '#0C0C0D', '#FF5C00')]

def items():
    pages, posts, site = (json.loads((DATA / f).read_text()) for f in ('pages.json', 'posts.json', 'site.json'))
    yield 'home', 'Telegram Ads agency for forex, crypto and trading channels', 'Clients worldwide'
    yield 'about', 'Small team, big Telegram energy', 'Since 2024'
    yield 'work', 'A few channels we helped grow', 'Before and after'
    yield 'contact', 'Tell us what you’re growing', 'From $359'
    yield 'blog', 'Field notes from running Telegram campaigns', 'Insights'
    yield 'case-studies', '50 channels, every before and after', 'Case studies'
    for p in pages: yield p['slug'], p['h1'], p['kicker'].split(' · ')[0]
    for p in posts: yield p['slug'], p['h1'], p.get('category') or 'Insights'
    names = {c['slug']: c['name'] for c in site['clients']}
    for c in site['cases']:
        s = c['stats']
        ART['cs-' + c['slug']] = BA(s[0]['value'], s[1]['value']) if s and s[0]['label'] == 'Before' else CHAT
        yield 'cs-' + c['slug'], f"{names[c['slug']]}: {c.get('headline') or 'Telegram growth'}", 'Case study'

def card(i, slug, title, tag):
    bg, head, pill, accent = ('#5B2BE0', '#FFFFFF', '#FFFFFF', '#FF5C00') if slug == 'tony-ai' else THEMES[i % 4]
    ink = '#fff' if slug == 'tony-ai' else '#0C0C0D'
    n = len(title); size = 104 if n < 26 else 88 if n < 42 else 76 if n < 56 else 66
    fg = '#0C0C0D' if pill == '#FFFFFF' else '#fff'
    return f'''<style>@font-face{{font-family:B;src:url({BRIC});font-weight:200 800;font-stretch:75% 100%}}@font-face{{font-family:I;src:url({INTER})}}
*{{box-sizing:border-box;margin:0}}body{{width:1200px;height:630px;background:{bg};position:relative;overflow:hidden;font-family:I;color:{ink};--a:{accent}}}
h1{{position:absolute;left:64px;top:128px;width:700px;height:360px;display:flex;align-items:center;font:800 {size}px/.94 B;font-stretch:75%;text-transform:uppercase;letter-spacing:-.02em;color:{head};text-wrap:balance}}
.logo{{position:absolute;left:64px;top:52px;width:236px;height:36px;color:{ink}}}.logo svg{{width:100%;height:100%}}.logo path{{fill:none;stroke:currentColor;stroke-width:9;stroke-linecap:round;stroke-linejoin:round}}
.url{{position:absolute;right:64px;top:50px;font:600 28px I}}.tag{{position:absolute;left:64px;bottom:54px;background:{pill};color:{fg};border-radius:99px;padding:14px 28px;font:600 28px I;transform:rotate(-2deg)}}
.sw{{position:absolute;right:-70px;bottom:-110px;width:560px;height:560px;opacity:.9}}.art{{position:absolute;right:34px;top:132px;width:400px;height:410px;overflow:visible}}
.s{{stroke:#0C0C0D;stroke-width:6;stroke-linejoin:round}}.t{{stroke:#0C0C0D;stroke-width:3}}.l{{fill:none;stroke:#0C0C0D;stroke-width:6;stroke-linecap:round}}.k{{fill:none;stroke:#0C0C0D;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}}.b{{font-family:B;font-weight:800;font-stretch:75%}}.i{{font-family:I;font-weight:600}}</style>
<svg class="sw" viewBox="0 0 560 560"><path d="M560 40C300 60 120 200 170 330C210 440 420 420 400 300C380 190 200 230 130 360C90 450 180 560 360 580" fill="none" stroke="{'#7F58F0' if slug == 'tony-ai' else '#FF8A47' if bg == '#FF5C00' else '#FFC9AC'}" stroke-width="30" stroke-linecap="round"/></svg>
<div class="logo">{LOGO}</div><div class="url">telesads.com</div><h1><span>{html.escape(title)}</span></h1><div class="tag">{html.escape(tag)}</div><svg class="art" viewBox="0 0 400 410">{ART[slug]}</svg>'''

with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome'); pg = b.new_page(viewport={'width': 1200, 'height': 630})
    for i, (slug, title, tag) in enumerate(items()):
        pg.set_content(card(i, slug, title, tag)); pg.evaluate('document.fonts.ready')
        o = pg.evaluate('(()=>{const h=document.querySelector("h1"),s=h.firstChild.getBoundingClientRect();return s.height>372||h.scrollWidth>705})()')
        if o: print('too big:', slug)
        pg.screenshot(path=str(OUT / f'og-{slug}.jpg'), type='jpeg', quality=88)
    print(i + 1, 'images'); b.close()
