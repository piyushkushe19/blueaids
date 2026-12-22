import sys, re, html
from html.parser import HTMLParser

SKIP = {"script", "style", "noscript", "svg", "title"}

class P(HTMLParser):
    def __init__(self):
        super().__init__()
        self.out, self.skip, self.imgs = [], 0, []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in SKIP: self.skip += 1
        if tag in ("img", "source", "video"):
            for k in ("src", "data-src", "poster"):
                if a.get(k): self.imgs.append((a.get(k), a.get("alt", "")))
        if tag in ("h1","h2","h3","h4","h5","h6"): self.out.append(f"\n[{tag.upper()}] ")
        if tag in ("p","li","br","div","tr"): self.out.append("\n")
        if tag == "a" and a.get("href") and not self.skip: self.out.append("")
        st = a.get("style", "")
        m = re.search(r"url\(['\"]?([^'\")]+)", st)
        if m: self.imgs.append((m.group(1), "bg"))
    def handle_endtag(self, tag):
        if tag in SKIP and self.skip: self.skip -= 1
    def handle_data(self, d):
        if not self.skip and d.strip(): self.out.append(d.strip() + " ")

def clean(u):
    return re.sub(r"https?://web\.archive\.org/web/\d+[a-z_]*/", "", u)

for f in sys.argv[1:]:
    raw = open(f, encoding="utf-8", errors="ignore").read()
    t = re.search(r"<title>(.*?)</title>", raw, re.S)
    d = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', raw, re.I)
    p = P(); p.feed(raw)
    txt = re.sub(r"\n\s*\n+", "\n", "".join(p.out))
    print("=" * 20, f)
    print("TITLE:", t.group(1).strip() if t else "", "| DESC:", d.group(1) if d else "")
    print(txt.strip())
    print("--- IMAGES:")
    seen = set()
    for u, alt in p.imgs:
        u = clean(u)
        if u not in seen:
            seen.add(u); print("  ", u, "|", alt)
