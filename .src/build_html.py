#!/usr/bin/env python3
"""Assemble the single-file site: index.html (+ vercel.json, robots.txt, sitemap.xml, .vercelignore)."""
import json, re, html, datetime, pathlib

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent
APP = HERE / "app"
D = json.loads((HERE / "data.json").read_text())
SITE = "https://blueaid.in"
TODAY = datetime.date.today().isoformat()
esc = lambda s: html.escape(str(s), quote=True)

M, CATS, P, SV, BL = D["media"], D["cats"], D["prods"], D["services"], D["blogs"]
CAT = {c["slug"]: c for c in CATS}

# ------------------------------------------------------------------ extras
src = (HERE / "p2" / "contact-us.html").read_text(errors="ignore")
D["mapSrc"] = html.unescape(re.search(r'src="(https://www\.google\.com/maps/embed[^"]+)"', src).group(1))

OVERVIEW = {"pool-filters": "swimming-pool-filters", "pool-pumps": "swimming-pool-pumps", "pool-lights": "swimming-pool-lights",
            "pool-chemicals": "swimming-pool-chemicals", "pool-gratings": "swimming-pool-gratings",
            "pool-cleaning": "swimming-pool-cleaning-equipments", "pool-ladders": "swimming-pool-ladders",
            "pool-fittings": "swimming-pool-fittings", "pool-heaters": "swimming-pool-heaters"}
CN = "/services/swimming-pool-construction"
alias = {"/about-us": "/about", "/contact-us": "/contact", "/blog-list": "/blogs", "/blog": "/blogs", "/careers": "/career",
         "/home": "/", "/services": CN, "/service": CN, "/swimming-pool-construction": CN, "/category/pool-construction": CN,
         "/category/pool-equipments": "/products", "/swimming-pool": "/products", "/category": "/products",
         "/why-choose": "/why-choose-us", "/about-us/why-choose-us": "/why-choose-us", "/blogs/index": "/blogs"}
for c in CATS:
    alias["/category/" + c["legacy"].lower()] = "/products/" + c["slug"]
    alias["/category/" + c["slug"]] = "/products/" + c["slug"]
    alias["/swimming-pool/" + c["slug"]] = "/products/" + c["slug"]
for route, ov in OVERVIEW.items():
    alias["/swimming-pool/" + ov] = "/products/" + route
for p in P.values():
    full = f"/products/{p['cat']}/{p['slug']}"
    alias["/swimming-pool/" + p["legacy"].lower()] = full
    alias["/swimming-pool/" + p["slug"]] = full
    if p["slug"] not in CAT:
        alias["/products/" + p["slug"]] = full
SVC_OLD = {"plan-design": ["pool-planning-and-designing", "plan-design", "pool-plan-design"],
           "excavation": ["pool-excavation-work", "swimming-pool-excavation", "excavation"],
           "concreting": ["poolconcretingwork", "pool-concreting-work", "concreting"],
           "civil-work": ["poolcivilwork", "swimming-pool-civil-work", "civil-work"],
           "waterproofing": ["pool-waterproofing", "waterproofing", "swimming-pool-waterproofing"],
           "filling-testing": ["pool-filling-testing", "swimming-pool-filling-testing", "filling-testing"],
           "tiling-work": ["pooltilingwork", "pool-tiling-work", "tiling-work"],
           "final-touches": ["pool-final-touches", "final-touches"]}
for s in SV:
    alias["/" + s["legacy"].lower()] = "/services/" + s["slug"]
    for old in SVC_OLD.get(s["slug"], []):
        alias["/service/" + old] = "/services/" + s["slug"]
alias["/service/swimming-pool-construction-services"] = CN
alias["/service/swimming-pool-construction"] = CN
D["alias"] = alias

# ------------------------------------------------------------------ markup
ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'
CHEV = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5"/></svg>'
PLUS = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg>'
FB = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z"/></svg>'
IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>'
YT = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z"/></svg>'

def small(rec):
    return f"{rec[0]}-{rec[3][0]}.webp" if rec[3] else f"{rec[0]}.webp"

LOGO = M["logo"]
logo_img = lambda w, cls="": (f'<img src="{LOGO[0]}-192.webp" srcset="{LOGO[0]}-192.webp 192w, {LOGO[0]}.webp 384w" '
                             f'sizes="{w}px" width="{w}" height="{round(w * LOGO[2] / LOGO[1])}" alt="Blue Aid logo" decoding="async"{cls}>')
PHONES = ["+91-9257040036", "+91 9355999062", "+91 9355999139", "+91 9355999424", "+91 9355999068"]
tel = lambda p: "tel:" + re.sub(r"[^\d+]", "", p)
EMAIL = "laxmi_enterprises2000@yahoo.com"
SOC = [("Facebook", "https://www.facebook.com/blueaidpoolequipmentofficial", FB),
       ("Instagram", "https://www.instagram.com/blueaidpoolspa4/", IG),
       ("YouTube", "https://www.youtube.com/@BlueAidPoolEquipment", YT)]

mega_links = "".join(
    f'<a href="/products/{c["slug"]}" data-img="{small(c["img"])}" data-name="{esc(c["name"])}" style="--i:{i + 1}"><small>{i + 1:02d}</small>{esc(c["name"])}</a>'
    for i, c in enumerate(CATS))
svc_links = "".join(f'<a href="/services/{s["slug"]}" style="--i:{i + 1}">{esc(s["name"])}<small>{i + 1:02d}</small></a>' for i, s in enumerate(SV))
fin = next(s for s in SV if s["slug"] == "final-touches")

header = f'''<header class="hdr"><div class="wrap hdr__in">
  <a class="brand" href="/" aria-label="Blue Aid Pool &amp; Spa — home">{logo_img(52)}<span class="brand__t"><b>Blue Aid</b><small>Pool &amp; Spa</small></span></a>
  <nav class="nav" aria-label="Main"><ul>
    <li class="nav__i"><a class="nav__l" href="/"><span>Home</span></a></li>
    <li class="nav__i has-dd" data-sec="about"><button class="nav__l" type="button" aria-expanded="false" aria-controls="dd-about"><span>About Us</span>{CHEV}</button>
      <div class="dd" id="dd-about"><a href="/about" style="--i:0">About Company<small>01</small></a><a href="/why-choose-us" style="--i:1">Why Choose Us<small>02</small></a></div></li>
    <li class="nav__i has-dd" data-sec="products"><button class="nav__l" type="button" aria-expanded="false" aria-controls="dd-products"><span>Swimming Pool</span>{CHEV}</button>
      <div class="mega" id="dd-products" data-lenis-prevent><div class="mega__in">
        <div class="mega__cols"><div class="mega__head"><p>Swimming pool equipment</p><a class="link" href="/products" style="--i:0;border:0">All products {ARR}</a></div>{mega_links}</div>
        <figure class="mega__prev"><img class="is-on" src="{small(CATS[0]["img"])}" alt="{esc(CATS[0]["name"])}" width="540" height="675" loading="lazy" decoding="async"><img alt="" width="540" height="675" decoding="async"><figcaption>{esc(CATS[0]["name"])}</figcaption></figure>
      </div></div></li>
    <li class="nav__i has-dd" data-sec="services"><button class="nav__l" type="button" aria-expanded="false" aria-controls="dd-svc"><span>Services</span>{CHEV}</button>
      <div class="dd dd--svc" id="dd-svc"><a class="dd__feat" href="{CN}"><img src="{small(fin["img"])}" alt="" width="640" height="474" loading="lazy" decoding="async"><span>Swimming Pool Construction</span></a><div>{svc_links}</div></div></li>
    <li class="nav__i"><a class="nav__l" href="/career"><span>Career</span></a></li>
    <li class="nav__i"><a class="nav__l" href="/blogs"><span>Blogs</span></a></li>
    <li class="nav__i"><a class="nav__l" href="/contact"><span>Contact</span></a></li>
  </ul></nav>
  <div class="hdr__cta"><a class="btn btn--aqua magnetic" href="/contact">Enquiry {ARR}</a></div>
  <button class="burger" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Open menu"><i></i><i></i><i></i></button>
</div></header>'''

def sub(id_, items):
    return f'<div class="drawer__sub" id="{id_}"><div><ul>' + "".join(f'<li><a href="{h}">{esc(n)}</a></li>' for n, h in items) + '</ul></div></div>'

drawer = f'''<div class="drawer" id="drawer" data-lenis-prevent>
  <ul class="drawer__list">
    <li style="--i:0"><a class="drawer__row" href="/">Home</a></li>
    <li style="--i:1"><button class="drawer__row" type="button" aria-expanded="false" aria-controls="dr-about">About Us {PLUS}</button>{sub("dr-about", [("About Company", "/about"), ("Why Choose Us", "/why-choose-us")])}</li>
    <li style="--i:2"><button class="drawer__row" type="button" aria-expanded="false" aria-controls="dr-pool">Swimming Pool {PLUS}</button>{sub("dr-pool", [("All products", "/products")] + [(c["name"], "/products/" + c["slug"]) for c in CATS])}</li>
    <li style="--i:3"><button class="drawer__row" type="button" aria-expanded="false" aria-controls="dr-svc">Services {PLUS}</button>{sub("dr-svc", [("Swimming Pool Construction", CN)] + [(s["name"], "/services/" + s["slug"]) for s in SV])}</li>
    <li style="--i:4"><a class="drawer__row" href="/career">Career</a></li>
    <li style="--i:5"><a class="drawer__row" href="/blogs">Blogs</a></li>
    <li style="--i:6"><a class="drawer__row" href="/contact">Contact</a></li>
  </ul>
  <div class="drawer__foot"><a class="btn btn--aqua" href="/contact">Send an Enquiry {ARR}</a>
    <p><a href="{tel(PHONES[0])}">{PHONES[0]}</a> · <a href="mailto:{EMAIL}">{EMAIL}</a></p></div>
</div>'''

STATEMENT = "We have acquired expertise in not only meeting our clients’ requirements with quality products and services but also assuming full responsibility for their maintenance and services."
footer = f'''<footer class="ftr"><div class="ftr__line" aria-hidden="true"></div><div class="ftr__in"><div class="wrap">
  <div class="ftr__top">
    <div class="ftr__brand"><a class="brand" href="/" aria-label="Blue Aid Pool &amp; Spa — home">{logo_img(84)}<span class="brand__t"><b>Blue Aid</b><small>Pool &amp; Spa</small></span></a>
      <p>{esc(STATEMENT)}</p><p class="eyebrow">Manufacturers • Suppliers • Importers</p>
      <div class="ftr__social">{"".join(f'<a href="{u}" target="_blank" rel="noopener" aria-label="Blue Aid on {n}">{i}</a>' for n, u, i in SOC)}</div></div>
    <div class="ftr__col"><h2>Company</h2><ul>{"".join(f'<li><a href="{h}">{n}</a></li>' for n, h in [("Home", "/"), ("About Company", "/about"), ("Why Choose Us", "/why-choose-us"), ("Swimming Pool Construction", CN), ("Career", "/career"), ("Blogs", "/blogs"), ("Contact", "/contact")])}</ul></div>
    <div class="ftr__col"><h2>Swimming Pool</h2><ul>{"".join(f'<li><a href="/products/{c["slug"]}">{esc(c["name"])}</a></li>' for c in CATS[:9])}<li><a href="/products">All products →</a></li></ul></div>
    <div class="ftr__col"><h2>Contact</h2><ul>
      <li><a href="/contact">Gurugram — Office No. 31, BM Plaza, Chakkarpur, Gurugram 122002</a></li>
      <li><a href="/contact">Bengaluru — Chikkabanavara, Bengaluru 560090</a></li>
      {"".join(f'<li><a href="{tel(p)}">{p}</a></li>' for p in PHONES[:3])}
      <li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li style="color:rgba(255,255,255,.5);font-size:.9rem">Weekdays 09:00 – 18:00 · Sunday closed</li></ul></div>
  </div>
  <div class="ftr__certs"><p>Registrations &amp; certifications</p><img src="{M["certs"][0]}.webp" srcset="{M["certs"][0]}-960.webp 960w, {M["certs"][0]}.webp 1920w" sizes="(max-width:1180px) 100vw, 1100px" width="{M["certs"][1]}" height="{M["certs"][2]}" alt="Blue Aid registrations and certifications: DPIIT, MSME, ISO 9001:2015, Make in India, Swachh Bharat" loading="lazy" decoding="async"></div>
  <div class="ftr__big" aria-hidden="true">Blue Aid</div>
  <div class="ftr__bot"><p>© <span data-year>{datetime.date.today().year}</span> Blue Aid. All rights reserved.</p><p>Swimming Pool Equipment Manufacturers &amp; Suppliers</p></div>
</div></div></footer>'''

noscript = f'''<noscript><div class="ns"><h1>Blue Aid Pool &amp; Spa — Swimming Pool Equipment Manufacturers &amp; Suppliers</h1>
<p>Manufacturers • Suppliers • Importers of Swimming Pool Equipment. Please enable JavaScript for the full experience.</p>
<ul>{"".join(f'<li><a href="/products/{c["slug"]}">{esc(c["name"])}</a></li>' for c in CATS)}<li><a href="{CN}">Swimming Pool Construction</a></li><li><a href="/contact">Contact</a></li></ul>
<p>Call <a href="{tel(PHONES[0])}">{PHONES[0]}</a> · <a href="mailto:{EMAIL}">{EMAIL}</a></p></div></noscript>'''

loader = f'''<div id="loader" aria-hidden="true"><div class="ld__inner">
  <div class="ld__badge"><img src="{LOGO[0]}-192.webp" alt="" width="112" height="114"><div class="ld__fill"><img src="{LOGO[0]}-192.webp" alt="" width="112" height="114"></div></div>
  <p class="ld__txt">The Art &amp; <b>Engineering</b> of Water</p></div></div>'''

veil = '''<div id="veil" aria-hidden="true">
  <div class="veil__p"><svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 60V30C240 0 480 0 720 30s480 30 720 0v30Z"/></svg></div>
  <div class="veil__p"><svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 60V30C240 0 480 0 720 30s480 30 720 0v30Z"/></svg><div class="veil__t"></div></div></div>'''

totop = '<button type="button" class="totop" aria-label="Back to top" aria-hidden="true" tabindex="-1"><svg class="totop__ring" viewBox="0 0 52 52" aria-hidden="true"><circle class="totop__track" cx="26" cy="26" r="24"/><circle class="totop__bar" cx="26" cy="26" r="24"/></svg><span class="totop__ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></svg></span><span class="totop__tip" aria-hidden="true">Top</span></button>'
cursor = '<div class="cursor" aria-hidden="true"><div class="cursor__ring"><span></span></div><div class="cursor__dot"></div></div>'

org = {"@context": "https://schema.org", "@type": "Organization", "@id": SITE + "/#organization", "name": "Blue Aid Pool & Spa",
       "alternateName": "Blue Aid", "url": SITE + "/", "logo": SITE + "/assets/brand/blue-aid-logo.png", "email": EMAIL,
       "telephone": PHONES[0], "slogan": "Manufacturers • Suppliers • Importers of Swimming Pool Equipment",
       "description": "Blue Aid Pool & Spa offers complete swimming pool solutions with premium swimming pool products, swimming pool equipment & end-to-end pool construction.",
       "address": [
           {"@type": "PostalAddress", "streetAddress": "Office No. 31, BM Plaza, Chakkarpur, Sector 28", "addressLocality": "Gurugram", "addressRegion": "Haryana", "postalCode": "122002", "addressCountry": "IN"},
           {"@type": "PostalAddress", "streetAddress": "Survey No. 11/1, Site No. 5 & 6, Main Road, Chikkabanavara", "addressLocality": "Bengaluru", "addressRegion": "Karnataka", "postalCode": "560090", "addressCountry": "IN"}],
       "contactPoint": [{"@type": "ContactPoint", "telephone": p, "contactType": "customer service", "areaServed": "IN"} for p in PHONES[:3]],
       "sameAs": [u for _, u, _ in SOC]}

HOME_T = "Swimming Pool Equipment Manufacturers & Suppliers in India | Blue Aid"
HOME_D = "Blue Aid Pool & Spa offers complete swimming pool solutions with premium swimming pool products, swimming pool equipment & end-to-end pool construction."
OG_IMG = SITE + M["pumphouse"][0] + ".webp"
hero = M["pumphouse"]
hero_srcset = ", ".join([f"{hero[0]}-{w}.webp {w}w" for w in hero[3]] + [f"{hero[0]}.webp {hero[1]}w"])

css = (APP / "style.css").read_text()
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
css = re.sub(r"\n\s*", "\n", css).strip()
js = (APP / "app.js").read_text()
data = json.dumps(D, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
assert "</script" not in js.lower()

page = f'''<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(HOME_T)}</title>
<meta name="description" content="{esc(HOME_D)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{SITE}/">
<meta name="theme-color" content="#071D2B">
<meta name="author" content="Blue Aid Pool &amp; Spa">
<meta property="og:site_name" content="Blue Aid Pool &amp; Spa">
<meta property="og:locale" content="en_IN">
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(HOME_T)}">
<meta property="og:description" content="{esc(HOME_D)}">
<meta property="og:url" content="{SITE}/">
<meta property="og:image" content="{OG_IMG}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(HOME_T)}">
<meta name="twitter:description" content="{esc(HOME_D)}">
<meta name="twitter:image" content="{OG_IMG}">
<link rel="icon" type="image/png" href="/assets/brand/blue-aid-logo.png">
<link rel="apple-touch-icon" href="/assets/brand/blue-aid-logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@300;400;500;600;700&display=swap">
<script>if(location.pathname==='/'||location.pathname===''){{var l=document.createElement('link');l.rel='preload';l.as='image';l.setAttribute('imagesrcset','{hero_srcset}');l.setAttribute('imagesizes','100vw');l.setAttribute('fetchpriority','high');document.head.appendChild(l);}}</script>
<style>{css}</style>
<script type="application/ld+json" id="ld-org">{json.dumps(org, ensure_ascii=False)}</script>
<script type="application/ld+json" id="ld-page"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js" defer></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
</head>
<body>
<a class="skip" href="#app">Skip to content</a>
{loader}
{veil}
{cursor}
{totop}
{header}
{drawer}
<main id="app" tabindex="-1"></main>
{noscript}
{footer}
<div id="route-announcer" aria-live="polite" aria-atomic="true"></div>
<script id="ba-data" type="application/json">{data}</script>
<script>
{js}
</script>
</body>
</html>
'''
(OUT / "index.html").write_text(page)

# ------------------------------------------------------------------ deploy files
(OUT / "vercel.json").write_text(json.dumps({"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]}, indent=2) + "\n")
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
(OUT / ".vercelignore").write_text(".src\n")

urls = [("/", "1.0", "weekly", [M["pumphouse"]]), ("/about", "0.7", "monthly", [M["range"]]), ("/why-choose-us", "0.6", "monthly", []),
        ("/products", "0.9", "weekly", [])]
urls += [(f"/products/{c['slug']}", "0.8", "monthly", [c["img"]]) for c in CATS]
urls += [(f"/products/{p['cat']}/{p['slug']}", "0.7", "monthly", [p["img"]]) for c in CATS for p in (P[s] for s in c["products"])]
urls += [(CN, "0.8", "monthly", [fin["img"]])] + [(f"/services/{s['slug']}", "0.6", "monthly", [s["img"]]) for s in SV]
urls += [("/career", "0.4", "monthly", []), ("/blogs", "0.6", "weekly", [])]
urls += [(f"/blogs/{b['slug']}", "0.6", "yearly", [b["image"]]) for b in BL]
urls += [("/contact", "0.7", "monthly", [])]
blog_date = {f"/blogs/{b['slug']}": b["date"] for b in BL}
rows = []
for u, pr, cf, imgs in urls:
    im = "".join(f"<image:image><image:loc>{SITE}{i[0]}.webp</image:loc></image:image>" for i in imgs)
    rows.append(f"  <url><loc>{SITE}{u}</loc><lastmod>{blog_date.get(u, TODAY)}</lastmod><changefreq>{cf}</changefreq><priority>{pr}</priority>{im}</url>")
(OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
                                 + "\n".join(rows) + "\n</urlset>\n")
print(f"index.html {len(page) / 1024:.0f} KB · {len(urls)} sitemap URLs · {len(alias)} legacy aliases")
