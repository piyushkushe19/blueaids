import sys, os, json, urllib.request, urllib.parse, time, concurrent.futures as cf

paths = [l.strip() for l in open(sys.argv[1]) if l.strip()]
os.makedirs("raw", exist_ok=True)

def get(p):
    dest = "raw/" + p.replace("/", "__").replace(" ", "_")
    if os.path.exists(dest) and os.path.getsize(dest) > 500:
        return p, "cached", os.path.getsize(dest)
    src = "https://blueaid.in/" + urllib.parse.quote(p)
    q = "&q=100" if p.lower().endswith((".jpg", ".jpeg", ".webp")) else ""
    url = "https://wsrv.nl/?url=" + urllib.parse.quote(src, safe="") + q
    for i in range(3):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
                ct = r.headers.get("Content-Type", "")
            if ct.startswith("image/") and len(data) > 500:
                open(dest, "wb").write(data)
                return p, ct, len(data)
            return p, "bad " + ct, len(data)
        except Exception as e:
            err = str(e)
            time.sleep(2 + i * 3)
    return p, "ERR " + err, 0

with cf.ThreadPoolExecutor(6) as ex:
    for p, st, n in ex.map(get, paths):
        print(f"{st:14s} {n:9d}  {p}")
