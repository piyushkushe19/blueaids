import re, json, glob, html, os

def txt(s):
    s = re.sub(r"<br\s*/?>", " ", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s).replace("\xa0", " ")
    return re.sub(r"\s+", " ", s).strip()

out = {}
for f in sorted(glob.glob("p2/swimming-pool__*.html")):
    slug = os.path.basename(f)[len("swimming-pool__"):-5]
    raw = open(f, encoding="utf-8", errors="ignore").read()
    raw = re.sub(r"https?://web\.archive\.org/web/\d+[a-z_]*/", "", raw)
    t = re.search(r"<title>(.*?)</title>", raw, re.S)
    d = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', raw, re.I)
    h1 = re.search(r"<h1[^>]*>(.*?)</h1>", raw, re.S)
    img = re.search(r'<img src="([^"]+)" alt="([^"]*)" class="img-fluid mixer-img"', raw)
    m = re.search(r"<!-- Title \+ Description -->(.*?)(<footer|<!-- Footer|class=\"main-footer)", raw, re.S)
    body = m.group(1) if m else ""
    body = re.split(r"<style", body)[0] + "".join(re.findall(r"</style>(.*?)(?=<style|$)", body, re.S))
    blocks = []
    for bm in re.finditer(r"<(h2|h3|h4|p|li)[^>]*>(.*?)</\1>", body, re.S):
        tag, inner = bm.group(1), txt(bm.group(2))
        if not inner: continue
        if tag == "li":
            sm = re.match(r"<strong>(.*?)</strong>(.*)", bm.group(2).strip(), re.S)
            if sm and txt(sm.group(2)):
                blocks.append(["li", txt(sm.group(1)).rstrip(":- ").strip(), txt(sm.group(2))])
            else:
                blocks.append(["li", "", inner])
        else:
            blocks.append([tag, inner])
    tables = []
    for tm in re.finditer(r"<table.*?</table>", body, re.S):
        rows = []
        for rm in re.finditer(r"<tr.*?</tr>", tm.group(0), re.S):
            cells = [txt(c) for c in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", rm.group(0), re.S)]
            if any(cells): rows.append(cells)
        if rows: tables.append(rows)
    out[slug] = {
        "title": txt(t.group(1)) if t else "",
        "desc": html.unescape(d.group(1)) if d else "",
        "h1": txt(h1.group(1)) if h1 else "",
        "img": img.group(1) if img else "",
        "alt": html.unescape(img.group(2)) if img else "",
        "blocks": blocks,
        "tables": tables,
    }
json.dump(out, open("products_raw.json", "w"), indent=1, ensure_ascii=False)
print(len(out), "products;", sum(1 for v in out.values() if v["img"]), "with images;", sum(1 for v in out.values() if v["tables"]), "with tables")
for k, v in out.items():
    print(f"{k:45s} | {v['h1'][:40]:40s} | {v['img']} | blocks={len(v['blocks'])}")
