"""Builds /assets (optimised original Blue Aid media) and data.json (original Blue Aid content)."""
import json, os, re, html, subprocess, shutil

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SRC = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(ROOT, "assets")
os.chdir(SRC)
P = json.load(open("products_raw.json"))


def dims(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                          "stream=width,height", "-of", "csv=p=0", path], capture_output=True, text=True).stdout
    w, h = out.strip().split("\n")[0].split(",")[:2]
    return int(w), int(h)


def conv(raw, rel, widths, q=80):
    """Encode an original image to WebP at its native width plus smaller variants. Returns image record."""
    src = os.path.join(SRC, "raw", raw)
    w0, h0 = dims(src)
    out = []
    for i, w in enumerate(widths):
        w = min(w, w0)
        if any(o[1] == w for o in out):
            continue
        name = f"{rel}.webp" if i == 0 else f"{rel}-{w}.webp"
        dest = os.path.join(ASSETS, name)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        if not os.path.exists(dest):
            args = ["cwebp", "-quiet", "-q", str(q), "-alpha_q", "90", "-m", "6", "-sharp_yuv"]
            if w < w0:
                args += ["-resize", str(w), "0"]
            subprocess.run(args + [src, "-o", dest], check=True)
        out.append(("/assets/" + name, w))
    h = round(h0 * out[0][1] / w0)
    # Compact record: [base path without .webp, width, height, [smaller variant widths]]
    return ["/assets/" + rel, out[0][1], h, sorted(w for _, w in out[1:])]


def rawname(p):
    return p.replace("/", "__").replace(" ", "_")


def txt(s):
    s = re.sub(r"<br\s*/?>", " ", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s).replace("\xa0", " ")
    return re.sub(r"\s+", " ", s).strip()


def sentences(s, n=2, limit=330):
    parts = re.split(r"(?<=[.!?])\s+", s.strip())
    out = ""
    for p in parts[:n]:
        if out and len(out) + len(p) > limit:
            break
        out = (out + " " + p).strip()
    return out


# ---------------------------------------------------------------- brand & general media
os.makedirs(ASSETS, exist_ok=True)
os.makedirs(os.path.join(ASSETS, "brand"), exist_ok=True)
shutil.copy(os.path.join(SRC, "raw", "logo__logo.png"), os.path.join(ASSETS, "brand", "blue-aid-logo.png"))

M = {}
M["logo"] = conv("logo__logo.png", "brand/blue-aid-logo-badge", [384, 192], q=92)
M["certs"] = conv("logo__Logos.png", "brand/registrations-and-certifications", [1920, 960], q=88)
M["pumphouse"] = conv("section-admin__images__99995pool-pump-house.webp", "images/pool-pump-plumbing-installation", [1500, 960, 640])
M["range"] = conv("section-admin__images__18994swimming-pool-products.jpg", "images/swimming-pool-equipment-range", [2000, 1200, 720])
M["underwater"] = conv("banner__inner_banner.png", "images/underwater-swimmer-banner", [1920, 960])
M["poolbg"] = conv("logo__pool-bg.png", "images/pool-water-surface", [1023, 640])
M["filter"] = conv("logo__Filter.png", "images/fibreglass-sand-filter-with-multiport-valve", [1080, 640], q=86)
M["ladder"] = conv("img__a1.jpg", "images/pool-ladder-in-clear-water", [600, 400])
M["palm"] = conv("img__a2.jpg", "images/palm-lined-pool-with-robotic-cleaner", [1000, 640])
M["ring"] = conv("img__a3.jpg", "images/pool-with-swimming-ring", [1000, 640])
M["relax"] = conv("img__a4.jpg", "images/relaxing-in-swimming-pool", [600, 400])
M["garden"] = conv("images__resource__benefit-1.png", "images/garden-pool-with-steps", [344])
M["waterfall"] = conv("images__resource__benefit-4.png", "images/landscaped-pool-with-waterfall", [270])
M["slide"] = conv("images__resource__choose-1.png", "images/free-form-pool-with-slide", [370])
M["family"] = conv("images__resource__choose-2.png", "images/family-time-in-swimming-pool", [370])
M["equipments"] = conv("admin-bl__uploads__1776625427_Swimming_Pool_Equipments.jpg", "images/swimming-pool-equipments", [1080, 540])
M["ico_equipment"] = conv("images__resource__pool-equipment.png", "icons/quality-pool-equipment", [160], q=90)
M["ico_construction"] = conv("images__resource__pool-construction.png", "icons/quality-pool-construction", [160], q=90)
M["ico_maintenance"] = conv("images__resource__pool-maintenance.png", "icons/quality-pool-maintenance", [160], q=90)

# ---------------------------------------------------------------- construction stages
STAGES = [
    ("plan-design", "Plan & Design", "service/pool-planning-and-designing", "1763670324_1.png"),
    ("excavation", "Swimming Pool Excavation", "service/pool-excavation-work", "1763670381_2.png"),
    ("concreting", "Concreting", "service/pool-concreting-work", "1763670657_3.png"),
    ("civil-work", "Swimming Pool Civil Work", "service/swimming-pool-civil-work", "1763670701_4.png"),
    ("waterproofing", "Waterproofing", "service/waterproofing", "1763670530_5.png"),
    ("filling-testing", "Swimming Pool Filling & Testing", "service/swimming-pool-filling-testing", "1763670583_8.png"),
    ("tiling-work", "Tiling Work", "service/pool-tiling-work", "1763670555_6.png"),
    ("final-touches", "Final Touches", "service/pool-final-touches", "1763670570_7.png"),
]
stage_img = {s[0]: conv("admin-bl__uploads__" + s[3], f"construction/swimming-pool-{s[0]}", [1080, 640]) for s in STAGES}

# ---------------------------------------------------------------- products
CATS = [
    # route, name, legacy, overview product slug, products, metaTitle
    ("pool-filters", "Swimming Pool Filters", "pool-filters", "swimming-pool-filters",
     ["top-mount-sand-filter", "cartridge-filter", "vertical-deep-sand-filter", "filter-multiport-valve",
      "filtration-media-crystal", "filtration-media---sand", "pool-pipeless-filter"],
     "Swimming Pool Filters & Filtration System | Blue Aid Pool & Spa"),
    ("pool-pumps", "Swimming Pool Pumps", "pool-pump", "swimming-pool-pumps",
     ["tb-series-pump", "motor-pump-series", "pool-motor-pump", "commercial-series-pump"],
     "Swimming Pool Water Pumps – Energy Efficient & Durable | Blue Aid"),
    ("pool-lights", "Swimming Pool Lights", "pool-lights", "swimming-pool-lights",
     ["underwater-led-light", "abs-pool-led-light"],
     "Swimming Pool Lights – Underwater LED Lights | Blue Aid Pool & Spa"),
    ("pool-chemicals", "Swimming Pool Chemicals", "pool-chemicals", "swimming-pool-chemicals",
     ["tcca-90-granular", "tcca-90-tablets", "alum", "floating-dispenser", "swimming-pool-soda-ash", "copper-sulphate"],
     "Swimming Pool Chemicals | Blue Aid Pool & Spa"),
    ("pool-gratings", "Swimming Pool Gratings", "pool-gratings", "swimming-pool-gratings",
     ["single-pin-colorful-grating", "single-pin-gratings", "two-pin-gratings", "three-pin-gratings"],
     "Swimming Pool Overflow Gratings | Blue Aid Pool & Spa"),
    ("pool-cleaning", "Pool Cleaning", "pool-cleaning", "swimming-pool-cleaning-equipments",
     ["8-wheel-pool-suction-head", "pool-suction-head", "pool-cleaning-brush", "pool-algae-brush-10",
      "algae-brush-with-alu-handle", "pool-poly-bristle-brush", "triangular-vacuum-head", "vaccum-head-with-brush",
      "aluminium-vaccum-head", "ss-vaccum-head", "pool-deep-leaf-net", "pool-leaf-cleaning-net",
      "pool-vaccum-hose-pipe", "pool-telescopic-pole", "robotic-pool-cleaner", "pool-basic-ph-test-kit"],
     "Swimming Pool Cleaning Products & Equipment | Blue Aid Pool & Spa"),
    ("spa-pumps", "Spa Pumps", "spa-pumps", None,
     ["pool-pump-wlp-series", "pool-pump-whilrlpool"],
     "Swimming Pool Spa Pumps – WLP Series, Whirlpool & More | Blue Aid"),
    ("pool-ladders", "Swimming Pool Ladders", "pool-ladders", "swimming-pool-ladders",
     ["tf-series-ss-ladder", "camel-shape-ss-ladder", "a-shape-ss-ladder", "pool-side-ss-handrails",
      "pool-safety-handails", "pool-ss-ladder-step"],
     "Swimming Pool Ladders – Pool Side Ladders & Safety Rails | Blue Aid"),
    ("pool-fittings", "Pool Fittings", "pool-fittings", "swimming-pool-fittings",
     ["eye-ball-nozzle", "floor-intel-grill-type", "single-hole-jet", "suction-inlet", "standard-skimmer",
      "wide-mouth-skimmer", "circular-main-drain", "square-main-drain", "floor-return-inlet", "pool-main-drain-cover"],
     "Swimming Pool Fittings & Accessories | Blue Aid Pool & Spa"),
    ("pool-competition", "Pool Competition", "pool-competition", None,
     ["racing-lane", "starting-block", "lane-storage-reel", "anchor-cup", "lifeguard-chair", "acrylic-water-decent"],
     "Pool Competition Equipment – Racing Lanes & Starting Blocks | Blue Aid"),
    ("pool-heaters", "Pool Heaters", "pool-heaters", "swimming-pool-heaters",
     ["220V-commercial-heat-pump", "220V-pool-heating-pump"],
     "Pool Heaters & Heating Pumps | Blue Aid Pool & Spa"),
    ("pool-water-decents", "Pool Water Decents", "pool-water-decents", None,
     ["water-decent-rectangular-size--1ft-to-8ft", "stylish-shaped-water-decent", "square-shape-water-decent",
      "dolphine-water-decent"],
     "Swimming Pool Water Decents | Blue Aid Pool & Spa"),
    ("counter-current", "Counter Current", "counter-current", None,
     ["counter-current-system", "swim-jet"],
     "Counter Current Systems & Swim Jets for Pools | Blue Aid Pool & Spa"),
    ("pool-covers", "Swimming Pool Covers", "pool-covers", None,
     ["swimming-pool-bubble-cover", "pool-cover-by-blueaid"],
     "Swimming Pool Covers – Bubble & Quality Covers | Blue Aid Pool & Spa"),
    ("pool-furniture", "Pool Furniture", "pool-furniture", None,
     ["twlx-0573", "twlx-0574", "twlx-0575"],
     "Swimming Pool Furniture – Poolside Loungers | Blue Aid Pool & Spa"),
    ("life-saving-equipment", "Pool Life Saving Equipments", "pool-life-saving-equipments", None,
     ["basic-life-jacket", "life-jacket-for-kids", "life-jacket-for-adults", "shepheard-hook", "lifebuoy-ring",
      "-lifebuoy-ring", "swimming-ring", "swimming-googles"],
     "Pool Life Saving Equipments – Life Jackets, Lifebuoy Rings | Blue Aid"),
]

# Category intros for categories without an overview page, sourced from original Blue Aid copy.
MANUAL_INTRO = {
    "spa-pumps": "Spa pumps enhance water circulation and create relaxing hydrotherapy jets, improving comfort, relaxation, and efficient heating in spa systems. Our range includes the WLP Series pool pump and the Whirlpool pump, designed to create dynamic, powerful water currents.",
    "pool-competition": "Equipment for competitive swimming, professional training and lap swimming — from racing lanes that keep swimmers on a straight, clear path to starting blocks, lane storage reels, anchor cups and raised lifeguard chairs.",
    "pool-water-decents": "Water decents bring a calming water feature to your poolside, garden or patio — available in rectangular sizes from 1 ft to 8 ft, as well as stylish, square and dolphin-shaped designs.",
    "counter-current": "A counter current system creates a continuous, adjustable water current within the pool, allowing swimmers to swim against the flow without moving forward through the entire pool.",
    "pool-covers": "Swimming pool covers protect your pool, maintain water hygiene and extend the life of your swimming pool system, offering safety, cleanliness and energy efficiency.",
    "pool-furniture": "Swimming pool furniture refers to outdoor furnishings designed to enhance comfort, functionality and style in poolside areas, made to withstand sun, water and pool chemicals.",
    "life-saving-equipment": "Pool safety is essential. Life jackets, lifebuoy rings, shepherd hooks, swimming rings and goggles help prevent accidents and support quick rescue during emergencies.",
}

NAME_FIX = {
    "pool-suction-head": "Pool Suction Head",
    "8-wheel-pool-suction-head": "8 Wheel Pool Suction Head",
    "-lifebuoy-ring": "Lifebuoy Ring (Orange)",
    "lifebuoy-ring": "Lifebuoy Ring (White & Blue)",
    "pool-algae-brush-10": "Pool Algae Brush 10\"",
    "algae-brush-with-alu-handle": "Algae Brush with Aluminium Handle",
    "pool-poly-bristle-brush": "Pool Poly Bristle Brush",
    "vaccum-head-with-brush": "Vacuum Head with Brush",
    "aluminium-vaccum-head": "Aluminium Vacuum Head",
    "ss-vaccum-head": "SS Vacuum Head",
    "pool-deep-leaf-net": "Pool Deep Leaf Net",
    "pool-vaccum-hose-pipe": "Pool Vacuum Hose Pipe",
    "pool-telescopic-pole": "Pool Telescopic Pole",
    "motor-pump-series": "Motor Pump Series",
    "filtration-media---sand": "Filtration Media – Sand",
    "filtration-media-crystal": "Filtration Media – Crystal",
    "pool-pump-whilrlpool": "Pool Pump Whirlpool",
    "floor-intel-grill-type": "Floor Inlet Grill Type",
    "swimming-googles": "Swimming Goggles",
    "dolphine-water-decent": "Dolphin Water Decent",
    "quality-cover": "Swimming Pool Quality Cover",
    "pool-cover-by-blueaid": "Swimming Pool Cover",
    "swim-jet": "Swim Jet",
}
PROD_ROUTE = {"-lifebuoy-ring": "lifebuoy-ring-orange", "filtration-media---sand": "filtration-media-sand",
              "pool-safety-handails": "pool-safety-handrails", "pool-pump-whilrlpool": "pool-pump-whirlpool",
              "vaccum-head-with-brush": "vacuum-head-with-brush", "aluminium-vaccum-head": "aluminium-vacuum-head",
              "ss-vaccum-head": "ss-vacuum-head", "pool-vaccum-hose-pipe": "pool-vacuum-hose-pipe",
              "shepheard-hook": "shepherd-hook", "swimming-googles": "swimming-goggles",
              "floor-intel-grill-type": "floor-inlet-grill-type", "dolphine-water-decent": "dolphin-water-decent",
              "water-decent-rectangular-size--1ft-to-8ft": "rectangular-water-decent-1ft-to-8ft",
              "pool-cover-by-blueaid": "swimming-pool-cover", "220V-commercial-heat-pump": "220v-commercial-heat-pump",
              "220V-pool-heating-pump": "220v-pool-heating-pump"}


def clean_para(name, s):
    s = s.strip()
    for pre in (name, P.get(name, {}).get("h1", "")):
        pass
    return s


def product_record(slug, cat):
    v = P[slug]
    name = NAME_FIX.get(slug, v["h1"].strip())
    paras = []
    for b in v["blocks"]:
        if b[0] == "p" and len(b[1]) > 60 and not b[1].startswith(("📞", "Upgrade your", "Contact Blue Aid")):
            t = b[1]
            if re.match(r"^[A-Z][^.:]{2,60}:\s", t) and t.count(":") >= 2:
                continue
            # Some source paragraphs repeat the product name as a prefix ("Filtration media - sand Filtration Media - Sand is…")
            h1 = v["h1"].strip()
            if t.lower().startswith(h1.lower() + " ") and t[len(h1) + 1:len(h1) + 2].isupper():
                t = t[len(h1) + 1:]
            paras.append(t)
        if len(paras) == 2:
            break
    feats, apps, in_apps, heading = [], [], False, ""
    for b in v["blocks"]:
        if b[0] in ("h2", "h3", "h4"):
            heading = b[1].lower()
            in_apps = any(k in heading for k in ("applica", "ideal for", "used in", "suitable for", "where"))
            continue
        if b[0] == "li":
            label, text = (b[1], b[2]) if len(b) == 3 else ("", b[1])
            if not label:
                lm = re.match(r"^([A-Z][^.:]{2,60}):\s*(\S.*)$", text)
                if lm:
                    label, text = lm.group(1).strip(), lm.group(2).strip()
            if in_apps:
                item = label or text
                if len(item) <= 70 and item not in apps and len(apps) < 6:
                    apps.append(item.rstrip(".:"))
            elif len(feats) < 6 and (label or len(text) > 12):
                feats.append([label, sentences(text, 1, 200)] if label else ["", sentences(text, 1, 200)])
    if not paras and v["desc"]:
        paras = [v["desc"]]
    intro = [sentences(paras[0], 3, 520)] + ([sentences(paras[1], 2, 380)] if len(paras) > 1 else [])
    img = conv(rawname(v["img"]), f"products/{PROD_ROUTE.get(slug, slug).lower()}", [1080, 540], q=80)
    rec = {
        "slug": PROD_ROUTE.get(slug, slug).lower(), "legacy": slug, "name": name, "cat": cat,
        "title": v["title"] or f"{name} | Blue Aid Pool & Spa", "desc": v["desc"] or sentences(intro[0], 1, 155),
        "img": img, "intro": intro,
    }
    if feats: rec["feats"] = feats
    if apps: rec["apps"] = apps
    if v["tables"]: rec["table"] = v["tables"][0]
    return rec


cats, prods = [], {}
for route, name, legacy, overview, plist, mtitle in CATS:
    recs = [product_record(s, route) for s in plist]
    for r in recs:
        prods[r["slug"]] = r
    if overview:
        ov = P[overview]
        ps = [b[1] for b in ov["blocks"] if b[0] == "p" and len(b[1]) > 80]
        intro = [sentences(ps[0], 3, 480)] + ([sentences(ps[1], 2, 360)] if len(ps) > 1 else [])
        cimg = conv(rawname(ov["img"]), f"categories/{route}", [1080, 540], q=80)
        mdesc = ov["desc"] or sentences(intro[0], 1, 155)
    else:
        intro = [MANUAL_INTRO[route]]
        cimg = recs[0]["img"]
        mdesc = sentences(MANUAL_INTRO[route], 1, 158)
    cats.append({"slug": route, "name": name, "legacy": legacy, "title": mtitle, "desc": mdesc,
                 "intro": intro, "img": cimg, "products": [r["slug"] for r in recs]})

# ---------------------------------------------------------------- services
SERVICE_TEXT = {
    "plan-design": {
        "intro": ["Planning and designing a swimming pool involves a detailed process to ensure functionality, safety, aesthetics, and compliance with local regulations. This phase includes site evaluation, determining the pool's size, shape, and depth, selecting materials, and integrating essential features such as filtration, lighting, drainage, and safety systems.",
                  "Considerations like landscaping, accessibility, and budget are also addressed. A well-developed design helps prevent costly errors during construction."],
        "listTitle": "Planning Phase",
        "list": [["Site Assessment", "Evaluating soil, slope, space, and access."],
                 ["Purpose Identification", "Residential, commercial, recreational, or competition use."],
                 ["Budgeting", "Estimating cost for construction, materials, and features."],
                 ["Permit and Zoning Compliance", "Ensuring the design complies with local regulations."]],
        "title": "Swimming Pool Plan & Design Services | Blue Aid Pool Construction",
        "desc": "Swimming pool planning and design by Blue Aid: site assessment, pool size, shape and depth, materials, filtration, lighting, drainage and safety systems."},
    "excavation": {
        "intro": ["Excavation for swimming pool construction is a crucial early step that involves digging and removing soil to form the pool's shape and depth as per the approved design. Accurate excavation ensures the pool fits perfectly within the designated area and supports structural integrity.",
                  "This process typically requires heavy machinery like backhoes or excavators and must account for ground conditions, slope, and drainage. Proper planning during excavation helps avoid issues such as soil collapse."],
        "listTitle": "Key Steps in Pool Excavation",
        "list": [["Site Preparation", "Clearing the area of vegetation, debris, and obstacles, then marking the exact dimensions and shape of the pool using stakes or spray paint."],
                 ["Surveying and Layout", "Using tools like laser levels or theodolites to ensure accurate depth, slope, and alignment."],
                 ["Soil Management", "Excavated soil is either reused for landscaping or hauled away. In some cases, soil may need to be stabilised or compacted around the pool walls."]],
        "title": "Swimming Pool Excavation Work | Blue Aid Pool Construction",
        "desc": "Precise swimming pool excavation by Blue Aid — site preparation, surveying and layout, and soil management to form the pool's exact shape and depth."},
    "concreting": {
        "intro": ["Concreting is the process of mixing, placing, compacting, and curing concrete to create a solid, durable structural element. It plays a crucial role in construction projects such as buildings, roads, bridges, and swimming pools.",
                  "The process begins with mixing cement, sand, aggregates, and water in the right proportions. The concrete is then placed into formwork, which gives it shape, and compacted to remove air pockets and ensure uniform strength."],
        "listTitle": "Key Features of Concreting",
        "list": [["Mixing", "Uniform blending of cement, sand, aggregates, and water in the correct ratio for desired strength and workability."],
                 ["Workability", "The ease with which concrete can be mixed, placed, compacted, and finished without segregation or bleeding."],
                 ["Placement", "Proper pouring of concrete into formwork or moulds to match the shape and dimensions of the structure."],
                 ["Compaction", "Eliminates air voids using vibrators or manual tools, ensuring density, strength, and durability."],
                 ["Curing", "Maintaining moisture for a specific period (usually 7–28 days) to allow proper hydration and strength development."]],
        "title": "Swimming Pool Concreting Work | Blue Aid Pool Construction",
        "desc": "Swimming pool concreting by Blue Aid: correct mixing, placement into formwork, compaction and curing for a strong, durable pool structure."},
    "civil-work": {
        "intro": ["Swimming Pool Civil Work is the most important stage in building a durable, safe, and long-lasting swimming pool. It involves structural planning, excavation, reinforcement, and concrete work to create a strong foundation for the pool.",
                  "Professional civil construction ensures that the swimming pool structure remains stable, leak-proof, and resistant to environmental conditions for many years."],
        "listTitle": "Our Swimming Pool Civil Construction Services",
        "list": [["Pool Layout & Structural Planning", "Our experts carefully plan the pool layout, dimensions, and structural design, including site inspection, soil assessment, and detailed design planning."],
                 ["Excavation & Ground Preparation", "Excavation is carried out with precision to create the exact pool shape and depth according to the approved design."],
                 ["Reinforcement & Steel Framework", "High-quality steel reinforcement strengthens the pool structure, helping prevent cracks and withstand water pressure and soil movement."],
                 ["Concrete & Structural Work", "High-grade concrete and professional techniques for pool floor and wall construction create a strong, durable pool shell."],
                 ["Waterproofing & Structural Protection", "Proper waterproofing protects the pool structure from leakage and seepage, preventing structural damage."]],
        "extraTitle": "Types of Swimming Pools We Build",
        "extra": ["Residential Swimming Pools", "Commercial Swimming Pools", "Hotel & Resort Swimming Pools", "Infinity Pools", "Rooftop Swimming Pools", "Luxury Custom Pools"],
        "title": "Swimming Pool Civil Work & Civil Construction | Blue Aid",
        "desc": "Swimming pool civil work by Blue Aid: layout and structural planning, reinforcement, concrete structure and waterproofing for a stable, leak-proof pool."},
    "waterproofing": {
        "intro": ["Waterproofing is the process of making a surface or structure resistant to water penetration. It is a vital part of construction to prevent water damage, leaks, and moisture infiltration in areas exposed to water — including swimming pools.",
                  "Waterproofing enhances the durability and lifespan of structures by protecting them from corrosion, mould growth, and structural weakening."],
        "listTitle": "Key Features of Waterproofing",
        "list": [["Water Resistance", "Prevents water penetration and protects surfaces from moisture damage."],
                 ["Durability", "Increases the lifespan of the structure by preventing corrosion, mould, and deterioration."],
                 ["Flexibility", "Modern waterproofing materials can stretch and move with the structure without cracking."],
                 ["Seamless Protection", "Liquid and sheet systems can provide a continuous, joint-free barrier, reducing leak risks."],
                 ["UV and Weather Resistance", "Many systems resist sunlight, temperature changes, and harsh weather."],
                 ["Chemical Resistance", "Some systems are designed to resist chemicals found in soil or water."]],
        "title": "Swimming Pool Waterproofing | Blue Aid Pool Construction",
        "desc": "Swimming pool waterproofing by Blue Aid — seamless, durable, chemical and weather resistant protection against leaks, seepage and moisture damage."},
    "filling-testing": {
        "intro": ["Filling & Testing is an essential phase in construction projects involving water systems such as swimming pools, pipelines, and plumbing networks. The system is filled with water to check for leaks, assess pressure stability, and evaluate overall functionality.",
                  "In swimming pool construction, this process ensures the structure holds water effectively and that all circulation, filtration, and drainage systems operate correctly."],
        "listTitle": "Key Features of Filling & Testing",
        "list": [["Leak Detection", "Identifies cracks, faulty joints, or weak spots by monitoring water levels or pressure changes."],
                 ["Pressure Testing", "Assesses the system's ability to withstand required water or air pressure without failure."],
                 ["Water Tightness Verification", "Ensures that pools and plumbing systems hold water securely without seepage."],
                 ["System Functionality Check", "Tests pumps, valves, filters, drains, and pipes to confirm proper operation."],
                 ["Flow Rate Testing", "Measures water circulation efficiency to ensure consistent and balanced flow."],
                 ["Safety Assurance", "Confirms the structure is safe for use, avoiding risks of water damage or failure."]],
        "title": "Swimming Pool Filling & Testing | Blue Aid Pool Construction",
        "desc": "Swimming pool filling and testing by Blue Aid: leak detection, pressure testing, water tightness and full circulation, filtration and drainage checks."},
    "tiling-work": {
        "intro": ["Tiling work covers surfaces with tiles made from materials like ceramic, porcelain, marble, granite, or glass. It is an important finishing activity in construction that improves both the visual appeal and functionality of a space.",
                  "Tiles provide a durable, water-resistant, and easy-to-clean surface, making them ideal for swimming pools."],
        "listTitle": "Key Features of Tiling Work",
        "list": [["Durability", "Tiles are long-lasting and resistant to wear, impact, and heavy foot traffic."],
                 ["Water Resistance", "Ideal for wet areas like swimming pools due to their moisture-resistant properties."],
                 ["Aesthetic Appeal", "Available in various colours, patterns, textures, and sizes."],
                 ["Hygienic Surface", "Non-porous tiles prevent the build-up of bacteria, mould, and allergens."],
                 ["Slip Resistance", "Special anti-skid tiles are available for safety in wet or outdoor areas."],
                 ["Precision and Uniformity", "A neat, symmetrical finish with consistent spacing and alignment."]],
        "title": "Swimming Pool Tiling Work | Blue Aid Pool Construction",
        "desc": "Swimming pool tiling by Blue Aid — durable, water-resistant, hygienic and slip-resistant tiled finishes with precise, uniform alignment."},
    "final-touches": {
        "intro": ["Final touches mark the concluding phase of a construction project, focusing on detailed finishing tasks that enhance the overall quality and readiness of the space.",
                  "This includes installing fixtures and fittings, touch-ups, cleaning, and ensuring all systems like plumbing and electrical are fully operational — achieving a polished, professional appearance and functionality across all areas."],
        "listTitle": "Key Features of Final Touches",
        "list": [["Detailed Finishing", "Addresses small imperfections like touch-ups, surface scratches, or misalignments."],
                 ["Cleaning and Polishing", "Thorough cleaning of floors, walls, tiles, and fixtures for a spotless presentation."],
                 ["Installation of Final Fixtures", "Placement of lights, fittings, and accessories."],
                 ["Sealants and Grouting", "Applying silicone or grout to joints, corners, and edges for a clean, water-resistant seal."],
                 ["Functional Testing", "Final checks of electrical outlets, lighting, and plumbing to ensure full operation."],
                 ["Aesthetic Enhancement", "Final decorative elements like trims or accent pieces are added."]],
        "title": "Swimming Pool Final Touches & Handover | Blue Aid Pool Construction",
        "desc": "The final touches of swimming pool construction by Blue Aid: fixtures, sealing and grouting, cleaning, functional testing and finishing details."},
}
# Short stage summaries for the construction sequence — taken from Blue Aid's step-by-step construction article.
STAGE_SUMMARY = {
    "plan-design": "Site inspection, pool type, layout, depth levels and steps, equipment planning, safety and drainage.",
    "excavation": "The pool layout is marked on site, excavated, and the base and sidewalls are levelled.",
    "concreting": "Steel reinforcement, shuttering and formwork, high-strength concrete and proper curing.",
    "civil-work": "Plastering, formation of steps, ledges and edges, and installation of fittings and pipelines.",
    "waterproofing": "Surface preparation, waterproofing coatings or membranes, and joint and corner sealing.",
    "filling-testing": "Controlled filling, monitoring water levels, checking for seepage and pressure-testing pipelines.",
    "tiling-work": "Anti-slip, chemical-resistant pool tiles, adhesive and grout, and precise edge and step detailing.",
    "final-touches": "Lights, ladders and handrails installed, circulation tested, water balanced and handed over.",
}
services = []
for slug, name, legacy, _ in STAGES:
    d = dict(SERVICE_TEXT[slug])
    d.update({"slug": slug, "name": name, "legacy": legacy, "img": stage_img[slug], "summary": STAGE_SUMMARY[slug]})
    services.append(d)

# ---------------------------------------------------------------- blogs
def article_blocks(path):
    raw = open(path, encoding="utf-8", errors="ignore").read()
    raw = re.sub(r"https?://web\.archive\.org/web/\d+[a-z_]*/", "", raw)
    m = re.search(r'class="col-md-7 ck-content">(.*?)<footer', raw, re.S)
    body = re.sub(r"<style.*?</style>", "", m.group(1), flags=re.S)
    blocks = []
    for bm in re.finditer(r"<(h1|h2|h3|h4|p|li)[^>]*>(.*?)</\1>", body, re.S):
        tag, inner = bm.group(1), txt(bm.group(2))
        if not inner or inner in ("Applications", "Conclusion:"):
            if inner == "Conclusion:":
                blocks.append(["h2", "Conclusion"])
            continue
        if tag in ("h1", "h2"):
            tag = "h2"
        elif tag == "h4":
            tag = "h3"
        blocks.append([tag, inner])
    return blocks


BLOGS = [
    {"slug": "swimming-pool-equipment-manufacturer", "date": "2026-03-18",
     "title": "Swimming Pool Equipment Manufacturer in Uttarakhand | Premium Swimming Pool Products for Premium Pools",
     "short": "Swimming Pool Equipment Manufacturer in Uttarakhand",
     "img": "1773787255_Swimming Pool Equipment Manufacturer Uttarakhand.png", "file": "blogs__swimming-pool-equipment-manufacturer.html",
     "related": ["/products/pool-filters", "/products/pool-pumps", "/products/pool-lights"]},
    {"slug": "benefits-of-blue-aid-swimming-pool-overflow-gratings", "date": "2026-03-08",
     "title": "Swimming Pool Gratings: Importance, Types, and Benefits for Modern Pools",
     "short": "Swimming Pool Gratings: Importance, Types & Benefits",
     "img": "1772923606_Blue Aid Products (22).png", "file": "blogs__benefits-of-blue-aid-swimming-pool-overflow-gratings.html",
     "related": ["/products/pool-gratings", "/services/civil-work"]},
    {"slug": "step-by-step-guide-swimming-pool-construction", "date": "2026-01-14",
     "title": "Swimming Pool Construction: A Step-by-Step Process",
     "short": "Swimming Pool Construction: A Step-by-Step Process",
     "img": "1768340304_Swimming pool Construction.png", "file": "blogs__step-by-step-guide-swimming-pool-construction.html",
     "related": ["/services/swimming-pool-construction", "/services/plan-design", "/services/waterproofing"]},
    {"slug": "pool-safety-essentials-every-pool-owner-must-have", "date": "2026-01-14",
     "title": "Pool Safety Essentials Every Pool Owner Must Have",
     "short": "Pool Safety Essentials Every Pool Owner Must Have",
     "img": "1768338280_Pool Safety Equipments.png", "file": None,
     "related": ["/products/life-saving-equipment", "/products/pool-ladders", "/products/pool-covers"]},
    {"slug": "why-investing-in-high-quality-swimming-pool-products-matters", "date": "2025-11-16",
     "title": "Why Investing in High-Quality Swimming Pool Products Matters",
     "short": "Why Investing in High-Quality Swimming Pool Products Matters",
     "img": "1763291455_p1.png", "file": None,
     "related": ["/products", "/products/pool-filters", "/products/pool-chemicals"]},
]
SAFETY = json.load(open("blog_pool_safety.json"))
for b in BLOGS:
    if b["file"]:
        blocks = article_blocks("p2/" + b["file"])
        if blocks and blocks[0][0] == "h2" and blocks[0][1].strip() == b["title"].strip():
            blocks = blocks[1:]
    elif b["slug"].startswith("pool-safety"):
        blocks = SAFETY
    else:
        blocks = [["p", "Owning a swimming pool is a dream for many families but maintaining it properly requires the right products. Investing in high-quality swimming pool equipment and accessories not only improves the swimming experience but also protects your pool from long-term damage."]]
    b["blocks"] = blocks
    first = next((x[1] for x in blocks if x[0] == "p"), "")
    b["excerpt"] = sentences(first, 1, 200)
    b["desc"] = sentences(first, 1, 158)
    b["image"] = conv(rawname("admin-bl/uploads/" + b["img"]), f"blog/{b['slug']}", [1080, 540], q=80)
    del b["img"], b["file"]

data = {"media": M, "cats": cats, "prods": prods, "services": services, "blogs": BLOGS}
json.dump(data, open("data.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("cats", len(cats), "prods", len(prods), "services", len(services), "blogs", len(BLOGS))
print("data.json bytes", os.path.getsize("data.json"))
