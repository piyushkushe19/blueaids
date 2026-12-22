(function () {
'use strict';

/* ------------------------------------------------------------------ data */
const D = JSON.parse(document.getElementById('ba-data').textContent);
const M = D.media, CATS = D.cats, P = D.prods, SV = D.services, BL = D.blogs;
const CAT = Object.fromEntries(CATS.map(c => [c.slug, c]));
const SVC = Object.fromEntries(SV.map(s => [s.slug, s]));
const BLOG = Object.fromEntries(BL.map(b => [b.slug, b]));

const SITE = 'https://blueaid.in';
const BRAND = 'Blue Aid Pool & Spa';
/* Set to a real form-handling URL (Formspree, Web3Forms, own API…) to POST enquiries instead of opening the visitor's email app. */
const FORM_ENDPOINT = '';
const EMAIL = 'laxmi_enterprises2000@yahoo.com';
const WA = '919355999139';
const PHONES = ['+91-9257040036', '+91 9355999062', '+91 9355999139', '+91 9355999424', '+91 9355999068'];
const VIDEO = { lg: '/assets/video/hero-1280.mp4', sm: '/assets/video/hero-854.mp4', origin: 'https://blueaid.in/banner/Banner.mp4' };
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

const root = document.getElementById('app');
const html = document.documentElement;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const G = () => !RM && !!window.gsap && !!window.ScrollTrigger;
const isMob = () => innerWidth <= 900;

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const pad2 = n => String(n).padStart(2, '0');
const sent = (t, n = 1) => { const m = String(t).match(/[^.!?]+[.!?]+(?=\s|$)/g); return m ? m.slice(0, n).join(' ').replace(/\s+/g, ' ').trim() : t; };
const trunc = (t, n) => t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)).replace(/[,;:]$/, '') + '…';
const fmtDate = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const telHref = p => 'tel:' + p.replace(/[^\d+]/g, '');

const ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const WAI = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3a8.2 8.2 0 1 1 6.9 3.8Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>';

/* ---------------------------------------------------------------- images */
function img(rec, alt, o = {}) {
  if (!rec) return '';
  const [b, w, h, ws] = rec;
  const set = ws && ws.length ? ws.map(x => `${b}-${x}.webp ${x}w`).concat(`${b}.webp ${w}w`).join(', ') : '';
  const sizes = o.sizes || '(max-width: 900px) 100vw, 50vw';
  return `<img src="${b}.webp"${set ? ` srcset="${set}" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${esc(alt)}"${o.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''}${o.attr || ''}>`;
}
const small = rec => rec[3] && rec[3].length ? `${rec[0]}-${rec[3][0]}.webp` : `${rec[0]}.webp`;
const abs = rec => SITE + rec[0] + '.webp';

/* ------------------------------------------------------------- text split */
function splitWords(el) {
  if (!el || el.dataset.split) return $$('.wi', el);
  el.dataset.split = '1';
  const out = [];
  const walk = node => {
    Array.from(node.childNodes).forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.className = 'wi'; i.textContent = p;
          w.appendChild(i); frag.appendChild(w); out.push(i);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  return out;
}
function splitChars(el, text) {
  text = text == null ? el.textContent : text;
  const words = text.trim().split(/\s+/).map(w => `<span style="display:inline-block;white-space:nowrap">${Array.from(w).map(c => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');
  el.innerHTML = `<span class="sr">${esc(text)}</span><span aria-hidden="true">${words}</span>`;
  return $$('.ch', el);
}

/* ------------------------------------------------------------- utilities */
const ALT = {
  pumphouse: 'Swimming pool pump and plumbing installation by Blue Aid',
  range: 'Blue Aid range of swimming pool equipment',
  underwater: 'Swimmer under clear blue pool water',
  poolbg: 'Clear swimming pool water surface',
  filter: 'Fibreglass sand filter with multiport valve',
  ladder: 'Stainless steel pool ladder in clear water',
  palm: 'Palm-lined swimming pool with a robotic pool cleaner',
  ring: 'Swimming pool with a swimming ring',
  relax: 'Relaxing in a swimming pool',
  garden: 'Garden swimming pool with steps',
  waterfall: 'Landscaped swimming pool with waterfall',
  slide: 'Free-form swimming pool with slide',
  family: 'Family time in a swimming pool',
  equipments: 'Swimming pool equipments by Blue Aid',
};
const catImgAlt = c => `${c.name} by Blue Aid Pool & Spa`;
const prodHref = p => `/products/${p.cat}/${p.slug}`;

function crumbs(list, light) {
  return `<nav aria-label="Breadcrumb"><ol class="crumbs">${list.map(([n, h], i) => i < list.length - 1
    ? `<li><a href="${h}">${esc(n)}</a></li>` : `<li aria-current="page">${esc(n)}</li>`).join('')}</ol></nav>`;
}
function crumbLD(list) {
  return { '@type': 'BreadcrumbList', itemListElement: list.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + (h === '/' ? '/' : h) })) };
}
function ctaBand(title) {
  return `<section class="cta-band" aria-label="Enquiry"><div class="wrap">
    <div><p class="eyebrow">Ask us anything</p><h2 class="h-l" style="margin-top:20px">${esc(title || 'Let’s plan your swimming pool.')}</h2>
    <p class="lead" style="margin-top:20px;max-width:56ch;color:rgba(255,255,255,.78)">We are here to assist you regarding complete swimming pool services, including equipment and construction work.</p></div>
    <div style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn btn--aqua magnetic" href="/contact">Enquire Now ${ARR}</a><a class="btn btn--ghost" href="${telHref(PHONES[0])}">Call ${esc(PHONES[0])}</a></div>
  </div></section>`;
}

/* --------------------------------------------------------------- caustics */
const CAUSTIC_FS = `precision mediump float;
uniform float t;uniform vec2 r;uniform vec2 m;uniform vec3 tint;uniform float k;
void main(){
  vec2 uv=gl_FragCoord.xy/r; float a=r.x/r.y; uv.x*=a; vec2 mm=vec2(m.x*a,m.y);
  float d=distance(uv,mm); uv+=(uv-mm)*0.09*exp(-d*5.0);
  float time=t*.35+23.0; vec2 p=mod(uv*6.28318*1.15,6.28318)-250.0; vec2 i=p; float c=1.0; float inten=.005;
  for(int n=0;n<5;n++){ float tt=time*(1.0-(3.5/float(n+1)));
    i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1.0/length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten))); }
  c/=5.0; c=1.17-pow(c,1.4); float v=clamp(pow(abs(c),8.0),0.0,1.0);
  v*=k*(1.0+0.9*exp(-d*6.0));
  gl_FragColor=vec4(tint*v,1.0);
}`;
function caustics(canvas, host, o = {}) {
  if (!canvas) return () => {};
  let gl = null;
  try { gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power' }); } catch (e) {}
  if (!gl) { canvas.style.display = 'none'; return () => {}; }
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, CAUSTIC_FS));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { canvas.style.display = 'none'; return () => {}; }
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n);
  const ut = U('t'), ur = U('r'), um = U('m'), uk = U('k');
  gl.uniform3fv(U('tint'), o.tint || [0.55, 0.92, 1.0]);
  gl.uniform1f(uk, o.k || 1);
  const scale = o.scale || 0.5;
  let raf = 0, vis = false, mx = .5, my = .55, tx = .5, ty = .55;
  const t0 = performance.now() - Math.random() * 9000;
  const size = () => {
    const w = Math.max(1, (canvas.clientWidth * scale) | 0), h = Math.max(1, (canvas.clientHeight * scale) | 0);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(ur, w, h);
  };
  const frame = now => {
    size(); mx += (tx - mx) * .06; my += (ty - my) * .06;
    gl.uniform1f(ut, (now - t0) / 1000); gl.uniform2f(um, mx, my);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (vis && !RM) raf = requestAnimationFrame(frame);
  };
  const io = new IntersectionObserver(([e]) => {
    vis = e.isIntersecting; cancelAnimationFrame(raf);
    if (vis) raf = requestAnimationFrame(frame);
  });
  io.observe(canvas);
  const move = e => { const b = canvas.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = 1 - (e.clientY - b.top) / b.height; };
  if (FINE && host) host.addEventListener('pointermove', move, { passive: true });
  return () => {
    cancelAnimationFrame(raf); io.disconnect();
    if (host) host.removeEventListener('pointermove', move);
    const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext();
  };
}

/* ======================================================================
   VIEWS
   ====================================================================== */

/* ---------------------------------------------------------------- home */
const TESTI = [
  { q: 'Last month I purchased swimming pool lights and a heater from them. Heavy-duty, quality products.', n: 'Dr. Pooja Sharma', bg: M.poolbg },
  { q: 'The best quality swimming pool construction services I got from Blue Aid. Thanks to Laxmi Kant Sir.', n: 'Ankita Singh', bg: SVC['final-touches'].img },
  { q: 'I purchased complete swimming pool equipment from Blue Aid. Loved their services!', n: 'Arun Kumar', bg: M.equipments },
];
const FAQS = [
  ['How often should I clean or backwash my pool filter?', 'Pool filters should be cleaned or backwashed once a week, or whenever the pressure gauge rises 8–10 psi above normal. Regular cleaning ensures proper filtration and crystal-clear water.'],
  ['How long should I run my pool pump daily?', 'Ideally, run your pool pump for 8–12 hours daily to ensure proper circulation and filtration. This keeps the water clean, balanced, and algae-free.'],
  ['What is the benefit of installing spa pumps?', 'Spa pumps enhance water circulation and create relaxing hydrotherapy jets, improving comfort, relaxation, and efficient heating in spa systems.'],
];
const WHY = [
  ['Trusted Expertise', 'Our experienced professionals ensure reliability and quality in every service we provide.'],
  ['Commitment to Quality', 'We focus on maintaining the highest standards in all aspects of our operations.'],
  ['Innovative Solutions', 'We adopt modern technologies and creative methods to exceed client expectations.'],
  ['Experienced & Skilled Team', 'Our expert technicians ensure precision in every pool build and installation.'],
  ['Premium Quality Materials', 'We use durable, high-performance materials for long-lasting swimming pool solutions.'],
  ['Customer Satisfaction', 'We focus on excellence, timely delivery, and complete client satisfaction.'],
];
const QUALITY = [
  ['Quality Pool Equipment', 'We supply world-class pool filters, pumps, fittings, and accessories ensuring efficient performance and crystal-clear water.', M.ico_equipment],
  ['Quality Pool Construction', 'From civil work to finishing, our pools are built with precision, strength, and elegant design using premium materials.', M.ico_construction],
  ['Quality Pool Maintenance', 'Our expert team ensures long-term care through professional cleaning, water balancing, and equipment servicing.', M.ico_maintenance],
];
const STATEMENT = 'We have acquired expertise in not only meeting our clients’ requirements with quality products and services but also assuming full responsibility for their maintenance and services.';
const KNOWN = [
  'We are a leading swimming pool equipment manufacturer and swimming pool construction company dedicated to providing high-quality, innovative swimming pool equipment and professional pool construction services in Gurgaon, Haryana.',
  'From designing and building custom swimming pools to supplying durable and advanced pool equipment, we deliver complete solutions for residential, commercial, and luxury projects.',
  'With a strong commitment to excellence, quality craftsmanship, and customer satisfaction, we have established ourselves as a trusted name in the swimming pool industry.',
];
const SHADES = ['#EAF8FA', '#E3F1F6', '#E8F4F1', '#ECF1F6', '#E1EEF3', '#EFF6F7', '#E5F0F4', '#E9F5F5'];

function exploreInfo(i) {
  const c = CATS[i];
  const items = c.products.slice(0, 5).map(s => P[s]).filter(Boolean);
  return `<p class="explore__count"><b>${pad2(i + 1)}</b> / ${CATS.length}</p>
    <h3>${esc(c.name)}</h3>
    <p class="explore__intro">${esc(trunc(sent(c.intro[0], 2), 240))}</p>
    <div class="explore__chips">${items.map(p => `<a href="${prodHref(p)}">${esc(p.name)}</a>`).join('')}</div>
    <div class="explore__btns"><a class="btn btn--navy" href="/products/${c.slug}">View ${c.products.length} products ${ARR}</a></div>`;
}

function spotData() {
  const mp = P['filter-multiport-valve'], md = P['filtration-media-sand'];
  return [
    { x: 53.5, y: 14.5, t: 'Pressure Gauge', d: 'Pool filters should be cleaned or backwashed once a week, or whenever the pressure gauge rises 8–10 psi above normal.', h: '/products/pool-filters', l: 'Swimming pool filters' },
    { x: 27, y: 38, t: 'Multiport Valve', d: mp ? sent(mp.intro[0], 1) : '', h: mp ? prodHref(mp) : '/products/pool-filters', l: 'Filter multiport valve' },
    { x: 71, y: 48, t: 'Filter Tank', d: sent(CAT['pool-filters'].intro[0], 1), h: '/products/pool-filters/top-mount-sand-filter', l: 'Top mount sand filter' },
    { x: 60, y: 66, t: 'Filtration Media', d: md ? sent(md.intro[0], 1) : '', h: md ? prodHref(md) : '/products/pool-filters', l: 'Filtration media' },
  ];
}

function buildStaticHTML() {
  return `<div class="build__static"><div class="wrap">${SV.map((s, i) => `
    <article class="cn-stage"><span class="cn-stage__n">${pad2(i + 1)}</span>
      <div class="cn-stage__img">${img(s.img, `Swimming pool ${s.name.toLowerCase()} stage`, { sizes: '(max-width:900px) 100vw, 40vw' })}</div>
      <div class="cn-stage__t"><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p><a class="link aqua" href="/services/${s.slug}">Explore stage ${ARR}</a></div>
    </article>`).join('')}</div></div>`;
}

function homeHTML() {
  const sd = spotData();
  const gal = ['ring', 'ladder', 'slide', 'family', 'garden', 'relax', 'waterfall'];
  const pillars = [
    [M.equipments, ALT.equipments, 'Manufacturers', 'We manufacture high-quality swimming pool equipment, including pool filters, fittings, and accessories that ensure crystal-clear, hygienic water for every pool.', '/products/pool-filters', 'Pool filters'],
    [M.range, ALT.range, 'Suppliers', 'As a trusted supplier, we provide a complete range of energy-efficient swimming pool products like pool pumps, pool filters, and accessories for residential and commercial projects.', '/products/pool-pumps', 'Pool pumps'],
    [P['robotic-pool-cleaner'].img, 'Robotic pool cleaner', 'Importers', 'We import premium-grade swimming pool and spa equipment from global brands, ensuring durability, performance, and long-term reliability.', '/products', 'All products'],
  ];
  const mosaic = [[SVC['civil-work'].img, 'Swimming pool civil work', 'Construction'], [M.range, ALT.range, 'Equipment'], [M.palm, ALT.palm, 'Maintenance']];
  return `
<section class="hero" aria-label="Introduction">
  <div class="hero__media">
    ${img(M.pumphouse, ALT.pumphouse, { eager: true, sizes: '100vw', cls: 'hero__poster' })}
    <video class="hero__video" muted loop playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>
    <canvas class="caustics" aria-hidden="true"></canvas>
    <div class="hero__sheen" aria-hidden="true"></div>
    <div class="hero__shade" aria-hidden="true"></div>
  </div>
  <div class="hero__content"><div class="wrap">
    <div>
      <p class="eyebrow hero__eyebrow">Manufacturers • Suppliers • Importers of Swimming Pool Equipment</p>
      <h1 class="hero__h"><span class="ln">Complete Swimming</span> <span class="ln">Pool Solutions.</span> <span class="ln l2">Engineered for</span> <span class="ln l2">Excellence.</span></h1>
      <p class="hero__sub">Blue Aid Pool &amp; Spa offers complete swimming pool solutions — premium swimming pool products, swimming pool equipment and end-to-end pool construction.</p>
      <div class="hero__ctas"><a class="btn btn--aqua btn--shine" href="/products">Explore Products ${ARR}</a><a class="btn btn--ghost btn--trace" href="/contact"><span class="trace" aria-hidden="true"></span>Start Your Pool Project</a></div>
    </div>
    <div class="hero__aside">
      <p><b>Gurugram</b>Haryana</p><p><b>Bengaluru</b>Karnataka</p>
      <a class="scroll-ind" href="#pillars"><span>Scroll</span><i></i></a>
    </div>
  </div></div>
</section>

<div class="stack">
<section class="pillars" id="pillars" aria-labelledby="pl-h"><div class="wrap pillars__in">
  <div class="pillars__head">
    <div><p class="eyebrow">Who we are</p><h2 id="pl-h" class="pillars__h">Manufacturers, suppliers &amp; importers of swimming pool equipment.</h2></div>
    <p class="pillars__lead">${esc(KNOWN[1])}</p>
  </div>
  <div class="pillars__cards">${pillars.map(([r, a, t, d, h, l], i) => `
    <a class="pillars__card" href="${h}">
      <div class="pillars__img">${img(r, a, { sizes: '(max-width:900px) 100vw, 30vw' })}<span class="pillars__n" aria-hidden="true">${pad2(i + 1)}</span></div>
      <div class="pillars__body"><h3>${t}</h3><p>${esc(d)}</p><span class="pillars__go">${l} ${ARR}</span></div>
      <i class="pillars__bar" aria-hidden="true"></i>
    </a>`).join('')}
  </div>
</div><div class="pillars__dim" aria-hidden="true"></div></section>

<section class="story on-dark" aria-labelledby="st-h"><div class="wrap">
  <div class="story__top">
    <div class="story__intro"><p class="eyebrow">About Blue Aid</p>
      <h2 id="st-h" class="story__h">Quality you can trust, every time.</h2>
      <p class="lead">${esc(STATEMENT)}</p>
      <p><a class="btn btn--ghost" href="/about">About the company ${ARR}</a></p></div>
    <div class="story__mosaic">${mosaic.map(([r, a, c], i) => `<figure class="story__fig" data-m="${i}">${img(r, a, { sizes: i ? '(max-width:900px) 50vw, 22vw' : '(max-width:900px) 100vw, 30vw' })}<figcaption>${c}</figcaption></figure>`).join('')}</div>
  </div>
  <div class="story__cards">${QUALITY.map((q, i) => `
    <article class="story__card" data-m="${[1, 0, 2][i]}"><i class="story__line" aria-hidden="true"></i>
      <div class="story__ico">${img(q[2], '', { cls: 'ico', attr: ' aria-hidden="true"' })}</div>
      <span class="num">${pad2(i + 1)} / 03</span><h3>${esc(q[0])}</h3><p>${esc(q[1])}</p></article>`).join('')}
  </div>
</div></section>
</div>

<section class="known" aria-labelledby="kn-h"><div class="wrap">
  <div class="known__top">
    <div><p class="eyebrow">What we are known for</p><h2 id="kn-h" class="known__h">Get complete swimming pool construction &amp; equipment solutions.</h2></div>
    <div class="known__txt"><p>${esc(KNOWN[0])}</p><p>${esc(KNOWN[2])}</p></div>
  </div>
  <div class="known__band">
    <div class="known__media">${img(M.underwater, ALT.underwater, { sizes: '100vw' })}</div>
    <div class="known__tiles"><i class="known__line" aria-hidden="true"></i>
      <a class="known__tile" href="/products"><span class="num">01</span><h3>Full Range of <span>Swimming Pool Equipment</span></h3><span class="known__go">Explore Products ${ARR}</span></a>
      <a class="known__tile" href="/services/swimming-pool-construction"><span class="num">02</span><h3>Swimming Pool <span>Construction Services</span></h3><span class="known__go">Construction ${ARR}</span></a>
    </div>
  </div>
</div></section>

<section class="build on-dark" aria-labelledby="bd-h"><div class="build__pin">
  <div class="build__grid" aria-hidden="true"></div>
  <div class="build__fallback" aria-hidden="true">${SV.map((s, i) => img(s.img, '', { cls: i ? '' : 'is-on', sizes: '100vw' })).join('')}</div>
  <canvas class="build__canvas" aria-hidden="true"></canvas>
  <div class="build__labels" aria-hidden="true"><span data-l="len">Length</span><span data-l="wid">Width</span><span data-l="dep">Depth</span></div>
  <div class="build__head"><p class="eyebrow">Swimming Pool Construction</p><h2 id="bd-h">From plan &amp; design to final touches, in eight stages.</h2></div>
  <div class="build__photo" aria-hidden="true">${SV.map((s, i) => img(s.img, '', { cls: i ? '' : 'is-on', sizes: '260px' })).join('')}<span>Site photo</span></div>
  ${['is-left', 'is-right'].map((side, k) => `<div class="build__panel ${side}">${SV.map((s, i) => i % 2 === k ? `
    <article class="build__step${i === 0 ? ' is-on' : ''}" data-i="${i}"><span class="num">${pad2(i + 1)} / 08</span><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p><a class="link aqua" href="/services/${s.slug}">Explore stage ${ARR}</a></article>` : '').join('')}</div>`).join('')}
  <div class="build__tl" aria-hidden="true"><div class="build__bar"><i></i></div><ol class="build__ticks">${SV.map((s, i) => `<li${i === 0 ? ' class="is-on"' : ''}>${esc(s.name)}</li>`).join('')}</ol></div>
  ${buildStaticHTML()}
</div></section>

<section class="explore sec" aria-labelledby="ex-h"><div class="wrap">
  <div class="explore__head"><div><p class="eyebrow">Product universe</p><h2 id="ex-h" class="h-l" style="margin-top:20px">Sixteen categories of swimming pool equipment.</h2></div>
    <a class="btn btn--navy magnetic" href="/products">All products ${ARR}</a></div>
  <div class="explore__ui">
    <div class="explore__list" role="tablist" aria-label="Product categories" data-lenis-prevent>
      ${CATS.map((c, i) => `<button type="button" role="tab" id="ex-t${i}" aria-controls="ex-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><small>${pad2(i + 1)}</small>${esc(c.name)}</button>`).join('')}
    </div>
    <div class="explore__stage"><div class="explore__prog" aria-hidden="true"><i style="transform:scaleY(${1 / CATS.length})"></i></div><div class="explore__depth" aria-hidden="true"></div>
      <span class="explore__big" aria-hidden="true"><b>01</b></span>
      <div class="explore__img">${img(CATS[0].img, catImgAlt(CATS[0]), { sizes: '(max-width:900px) 90vw, 520px' })}</div>
      <div class="explore__glare" aria-hidden="true"></div><i class="explore__scan" aria-hidden="true"></i></div>
    <div class="explore__info" id="ex-panel" role="tabpanel" aria-live="polite">${exploreInfo(0)}</div>
  </div>
</div></section>

<section class="spot sec on-dark" aria-labelledby="sp-h"><div class="wrap spot__grid">
  <svg class="spot__svg" aria-hidden="true"></svg>
  <div class="spot__intro"><p class="eyebrow">Product spotlight</p>
    <h2 id="sp-h" class="h-m">Inside a fibreglass sand filter.</h2>
    <p class="lead">The filter is the heart of every swimming pool circulation system. Explore its key parts.</p>
    <div class="spot__labels">${sd.map((h, i) => `<button type="button" class="spot__lab${i ? '' : ' is-on'}" data-i="${i}"><b>${pad2(i + 1)}</b><span>${esc(h.t)}</span></button>`).join('')}</div>
  </div>
  <div class="spot__stage">
    <div class="spot__light" aria-hidden="true"></div><div class="spot__floor" aria-hidden="true"></div>
    <div class="spot__card">${img(M.filter, ALT.filter, { sizes: '(max-width:900px) 90vw, 40vw' })}
      ${sd.map((h, i) => `<button type="button" class="spot__hs${i ? '' : ' is-on'}" data-i="${i}" style="left:${h.x}%;top:${h.y}%" aria-label="${esc(h.t)}"><span class="spot__tip${h.x > 60 ? ' is-l' : ''}" aria-hidden="true">${esc(h.t)}</span></button>`).join('')}
    </div>
  </div>
  <div class="spot__detail" aria-live="polite"></div>
</div></section>

<section class="why on-dark" aria-labelledby="wy-h"><div class="wrap">
  <div class="why__head">
    <div><p class="eyebrow">Why choose us</p>
      <h2 id="wy-h" class="why__title"><span>Expertise.</span> <span>Commitment.</span> <span class="aqua">Innovation.</span></h2></div>
    <div class="why__aside"><p class="lead">We combine expertise, commitment, and innovation to deliver superior solutions.</p>
      <a class="link aqua" href="/why-choose-us">Why choose Blue Aid ${ARR}</a></div>
  </div>
  <div class="why__grid">${WHY.map((w, i) => `<article class="why__card"><span class="why__n">${pad2(i + 1)}</span><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></article>`).join('')}</div>
</div></section>

<section class="gal" aria-labelledby="gl-h"><div class="wrap">
  <div class="gal__head">
    <h2 id="gl-h" class="gal__t"><span class="g1">The art &amp;</span> <span class="g2 aqua thin">engineering of water.</span></h2>
    <p class="gal__note">Water, light and form — the spaces every Blue Aid product and pool is made for.</p>
  </div>
  <div class="gal__grid">${gal.map((k, i) => `<figure class="gal__fig gal__fig--${i + 1}">${img(M[k], ALT[k], { sizes: i === 0 || i > 4 ? '(max-width:900px) 100vw, 50vw' : '(max-width:900px) 50vw, 25vw' })}<figcaption>${esc(ALT[k])}</figcaption></figure>`).join('')}</div>
</div></section>

<section class="voices on-dark" aria-labelledby="vc-h"><div class="wrap">
  <div class="voices__head"><p class="eyebrow">In their words</p><h2 id="vc-h" class="voices__h">What our customers say.</h2></div>
  <div class="voices__cards">${TESTI.map(t => `
    <figure class="vcard">
      <div class="vcard__img">${img(t.bg, '', { sizes: '(max-width:900px) 84vw, 30vw', attr: ' aria-hidden="true"' })}<span class="vcard__q" aria-hidden="true">“</span></div>
      <blockquote>${esc(t.q)}</blockquote>
      <figcaption><span class="vcard__av" aria-hidden="true">${esc(t.n.replace(/^Dr\.\s*/, '').split(/\s+/).map(s => s[0]).join('').slice(0, 2))}</span>${esc(t.n)}</figcaption>
    </figure>`).join('')}
  </div>
</div></section>

<section class="faq sec" aria-labelledby="fq-h"><div class="wrap faq__grid">
  <div><p class="eyebrow">FAQ</p><h2 id="fq-h" class="h-l" style="margin:22px 0 24px">Frequently asked questions.</h2>
    <p class="lead">Find quick and reliable answers to the most common questions about pool maintenance, cleaning, and equipment care.</p></div>
  <div class="faq__list">${FAQS.map((f, i) => `<div class="faq__item">
    <h3><button class="faq__q" type="button" aria-expanded="false" aria-controls="faq-a${i}" id="faq-q${i}"><span class="num">${pad2(i + 1)}</span><span class="t">${esc(f[0])}</span><span class="faq__ic" aria-hidden="true"></span></button></h3>
    <div class="faq__a" id="faq-a${i}" role="region" aria-labelledby="faq-q${i}"><div><p>${esc(f[1])}</p></div></div></div>`).join('')}</div>
</div></section>

<section class="contact on-dark" id="enquiry" aria-labelledby="ct-h">
  <canvas class="caustics" aria-hidden="true"></canvas>
  <div class="wrap">
    <p class="eyebrow">Enquiry</p>
    <h2 id="ct-h" class="contact__title" style="margin-top:18px"><span class="ct1" style="display:block">Let’s Build Something</span><span class="ct2 aqua" style="display:block">Extraordinary.</span></h2>
    <div class="contact__grid">${contactInfo()}${formHTML({ id: 'hf' })}</div>
  </div>
</section>`;
}

function contactInfo() {
  return `<div class="cinfo">
    <div class="cinfo__b"><h3>Gurugram Branch</h3><p>Office No. 31, BM Plaza, Chakkarpur, near Sai Mandir, behind Sahara Mall, Sector 28, Gurugram, Haryana – 122002</p></div>
    <div class="cinfo__b"><h3>Bengaluru Branch</h3><p>Survey No. 11/1, Site No. 5 &amp; 6, Main Road, Chikkabanavara, Bengaluru, Karnataka – 560090</p></div>
    <div class="cinfo__b"><h3>Phone</h3><div class="cinfo__phones">${PHONES.map(p => `<a href="${telHref(p)}">${esc(p)}</a>`).join('')}</div></div>
    <div class="cinfo__b"><h3>Email</h3><a href="mailto:${EMAIL}">${EMAIL}</a></div>
    <div class="cinfo__b"><h3>Hours</h3><p>Weekdays 09:00 – 18:00 · Sunday closed</p></div>
  </div>`;
}

function formHTML(o) {
  const id = o.id, career = o.career;
  return `<form class="form" novalidate data-kind="${career ? 'career' : 'enquiry'}">
    <div class="field"><label for="${id}-n">Full name *</label><input id="${id}-n" name="name" autocomplete="name" required><i></i><span class="err" aria-live="polite"></span></div>
    <div class="field"><label for="${id}-p">Phone *</label><input id="${id}-p" name="phone" type="tel" inputmode="tel" autocomplete="tel" required><i></i><span class="err" aria-live="polite"></span></div>
    <div class="field"><label for="${id}-e">Email</label><input id="${id}-e" name="email" type="email" autocomplete="email"><i></i><span class="err" aria-live="polite"></span></div>
    ${career
      ? `<div class="field"><label for="${id}-r">Role you’re interested in</label><input id="${id}-r" name="topic"><i></i></div>`
      : `<div class="field"><label for="${id}-r">Requirement</label><select id="${id}-r" name="topic"><option>Swimming Pool Equipment</option><option>Swimming Pool Construction</option><option>Pool Maintenance &amp; Servicing</option><option>Other</option></select><i></i></div>`}
    <div class="field field--full"><label for="${id}-c">City</label><input id="${id}-c" name="city" autocomplete="address-level2"><i></i></div>
    <div class="field field--full"><label for="${id}-m">${career ? 'About you (experience, skills)' : 'Message'}</label><textarea id="${id}-m" name="message" rows="4">${esc(o.msg || '')}</textarea><i></i></div>
    <p class="form__note">${FORM_ENDPOINT ? 'Your details are sent securely to the Blue Aid team.' : `Sending opens your email app with this message addressed to ${EMAIL}. Prefer chat? Send it on WhatsApp instead.`}</p>
    <div class="form__foot"><button class="liquid" type="submit"><span>${career ? 'Send Application' : 'Send Enquiry'}</span>${ARR}</button>
      <button class="btn ${o.light ? 'btn--line' : 'btn--ghost'}" type="button" data-wa>${WAI} WhatsApp</button></div>
    <p class="form__status" role="status"></p>
  </form>`;
}

function bindForm(form, api) {
  if (!form) return;
  const kind = form.dataset.kind;
  const st = $('.form__status', form);
  const status = h => { st.innerHTML = h; st.classList.add('is-on'); };
  const val = n => (form.elements[n] ? form.elements[n].value.trim() : '');
  const err = (n, m) => { const f = form.elements[n]; if (!f) return; const e = f.parentNode.querySelector('.err'); if (e) e.textContent = m || ''; f.setAttribute('aria-invalid', m ? 'true' : 'false'); };
  const validate = () => {
    let ok = true;
    ['name', 'phone', 'email'].forEach(n => err(n, ''));
    if (val('name').length < 2) { err('name', 'Please enter your name.'); ok = false; }
    if (val('phone').replace(/\D/g, '').length < 10) { err('phone', 'Please enter a valid phone number.'); ok = false; }
    if (val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email'))) { err('email', 'Please check the email address.'); ok = false; }
    if (!ok) { const bad = form.querySelector('[aria-invalid="true"]'); bad && bad.focus(); }
    return ok;
  };
  const text = () => [
    kind === 'career' ? 'Job application — Blue Aid' : 'Enquiry — Blue Aid Pool & Spa',
    `Name: ${val('name')}`, `Phone: ${val('phone')}`, val('email') && `Email: ${val('email')}`,
    val('topic') && `${kind === 'career' ? 'Role' : 'Requirement'}: ${val('topic')}`, val('city') && `City: ${val('city')}`,
    val('message') && `\n${val('message')}`,
  ].filter(Boolean).join('\n');
  const liquid = $('.liquid', form);
  api.on(liquid, 'pointermove', e => { const b = liquid.getBoundingClientRect(); liquid.style.setProperty('--x', (e.clientX - b.left) + 'px'); liquid.style.setProperty('--y', (e.clientY - b.top) + 'px'); });
  api.on(form, 'submit', async e => {
    e.preventDefault();
    if (!validate()) return;
    if (FORM_ENDPOINT) {
      status('Sending…');
      try {
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ kind, name: val('name'), phone: val('phone'), email: val('email'), topic: val('topic'), city: val('city'), message: val('message'), page: location.href }) });
        if (!res.ok) throw new Error(res.status);
        status('Thank you — your message has been sent to the Blue Aid team.');
        form.reset();
      } catch (x) {
        status(`Sorry, your message could not be sent right now. Please email <a href="mailto:${EMAIL}">${EMAIL}</a> or call <a href="${telHref(PHONES[0])}">${PHONES[0]}</a>.`);
      }
      return;
    }
    const subject = kind === 'career' ? `Job application — ${val('name')}` : `Enquiry — ${val('topic') || 'Swimming pool'} — ${val('name')}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text())}`;
    status(`Your email app should now open with this message ready — press <b>send</b> there to deliver it. Nothing opened? Email <a href="mailto:${EMAIL}">${EMAIL}</a> or use WhatsApp.`);
  });
  api.on($('[data-wa]', form), 'click', () => {
    if (!validate()) return;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text())}`, '_blank', 'noopener');
    status('WhatsApp has opened in a new tab with your message ready — press <b>send</b> there to deliver it.');
  });
}

/* --- home behaviour ---------------------------------------------------- */
function initHome(api) {
  const R = root, g = G();
  api.add(caustics($('.hero .caustics', R), $('.hero', R), { tint: [0.6, 0.95, 1.0] }));
  api.add(caustics($('.contact .caustics', R), $('.contact', R), { tint: [0.4, 0.82, 0.95], k: 0.9 }));
  startVideo($('.hero__video', R), api);
  bindForm($('.contact form', R), api);

  /* the whole "who we are" section stays put while "about" slides over it, however tall it is */
  const pil = $('.pillars', R);
  const stick = () => { pil.style.top = Math.min(0, innerHeight - pil.offsetHeight) + 'px'; };
  stick(); api.on(window, 'resize', stick);
  if (window.ResizeObserver) { const ro = new ResizeObserver(stick); ro.observe(pil); api.add(() => ro.disconnect()); }

  if (FINE) $$('.pillars__card, .why__card, .vcard', R).forEach(el => api.on(el, 'pointermove', e => {
    const b = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - b.left) + 'px'); el.style.setProperty('--my', (e.clientY - b.top) + 'px');
  }));
  const mosaic = $('.story__mosaic', R);
  $$('.story__card', R).forEach(c => {
    const f = $(`.story__fig[data-m="${c.dataset.m}"]`, R);
    api.on(c, 'pointerenter', () => { mosaic.classList.add('has-hl'); f.classList.add('is-hl'); });
    api.on(c, 'pointerleave', () => { mosaic.classList.remove('has-hl'); f.classList.remove('is-hl'); });
  });

  if (!g) { initBuild(api); initExplore(api); initSpot(api); initFaq(api); return; }

  /* 01 hero — loader-synced mask reveal, word rise, buttons wiped in place, then scroll clip */
  const hero = $('.hero', R), media = $('.hero__media', R);
  const words = splitWords($('.hero__h', R));
  gsap.set(media, { clipPath: 'inset(16% 24% 16% 24%)', scale: 1.22 });
  gsap.set(words, { yPercent: 118, rotate: 5 });
  gsap.set('.hero__eyebrow', { x: -60, autoAlpha: 0 });
  gsap.set('.hero__sub', { x: 60, autoAlpha: 0 });
  gsap.set('.hero__ctas .btn', { clipPath: 'inset(0% 100% 0% 0%)' });
  gsap.set('.hero__aside', { autoAlpha: 0, y: 24 });
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
    .to(media, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.9, ease: 'expo.inOut' })
    .to(words, { yPercent: 0, rotate: 0, duration: 1.3, stagger: .055 }, '-=.95')
    .to('.hero__eyebrow', { x: 0, autoAlpha: 1, duration: 1.2 }, '<.05')
    .to('.hero__sub', { x: 0, autoAlpha: 1, duration: 1.2 }, '<.15')
    .to('.hero__ctas .btn', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, stagger: .14, ease: 'expo.inOut', clearProps: 'clipPath' }, '<.1')
    .to('.hero__aside', { autoAlpha: 1, y: 0, duration: 1 }, '<');
  loaded.then(() => intro.play());
  if (FINE) {
    const qx = gsap.quickTo(media, 'x', { duration: 1.4, ease: 'power3' }), qy = gsap.quickTo(media, 'y', { duration: 1.4, ease: 'power3' });
    api.on(hero, 'pointermove', e => { qx((e.clientX / innerWidth - .5) * -22); qy((e.clientY / innerHeight - .5) * -16); });
  }
  gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
    .fromTo(hero, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(0% 3.5% 9% 3.5% round 28px)', ease: 'none' }, 0)
    .to('.hero__poster, .hero__video', { yPercent: 9, ease: 'none' }, 0)
    .to('.hero__content', { autoAlpha: 0, ease: 'power2.in' }, 0);

  /* 02 who we are — cards hinge up in 3D; the section recedes as "about" covers it */
  const pcTr = { trigger: '.pillars__cards', start: 'top 86%' };
  gsap.fromTo('.pillars__head > *', { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .12, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: pil, start: 'top 78%' } });
  gsap.fromTo('.pillars__card', { rotateX: -34, y: 80, autoAlpha: 0, transformPerspective: 1200, transformOrigin: '50% 100%' }, { rotateX: 0, y: 0, autoAlpha: 1, stagger: .13, duration: 1.4, ease: 'expo.out', scrollTrigger: pcTr });
  gsap.fromTo('.pillars__img img', { scale: 1.3 }, { scale: 1, stagger: .13, duration: 2, ease: 'expo.out', scrollTrigger: { ...pcTr } });
  gsap.set('.pillars__in', { transformOrigin: '50% 15%' });
  gsap.timeline({ scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'top top', scrub: true } })
    .fromTo('.pillars__in', { scale: 1 }, { scale: .9, ease: 'none' }, 0)
    .fromTo('.pillars__dim', { autoAlpha: 0 }, { autoAlpha: .55, ease: 'none' }, 0);

  /* 03 about — blurred word focus, directional mosaic wipes with inner drift, cards with drawn rules */
  const st = $('.story', R);
  gsap.fromTo(splitWords($('.story__h', R)), { autoAlpha: 0, filter: 'blur(12px)', x: 28 }, { autoAlpha: 1, filter: 'blur(0px)', x: 0, stagger: .07, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: st, start: 'top 68%' } });
  gsap.fromTo('.story__intro > :not(h2)', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: st, start: 'top 68%' } });
  const clips = ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 100%)', 'inset(0% 100% 0% 0%)'];
  $$('.story__fig', R).forEach((f, i) => {
    gsap.fromTo(f, { clipPath: clips[i] }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, delay: i * .16, ease: 'expo.inOut', scrollTrigger: { trigger: mosaic, start: 'top 80%' } });
    gsap.fromTo($('img', f), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  const scTr = { trigger: '.story__cards', start: 'top 86%' };
  gsap.fromTo('.story__card', { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .12, duration: 1.2, ease: 'expo.out', scrollTrigger: scTr });
  gsap.fromTo('.story__line', { scaleX: 0 }, { scaleX: 1, stagger: .12, duration: 1.4, delay: .3, ease: 'expo.inOut', scrollTrigger: { ...scTr } });
  gsap.fromTo('.story__ico', { rotate: -120, scale: 0 }, { rotate: 0, scale: 1, stagger: .12, duration: 1.2, delay: .35, ease: 'back.out(1.6)', scrollTrigger: { ...scTr } });

  /* 04 known for — heading wipe, band opens out of an inset frame, tiles surface along an aqua rule */
  const kb = $('.known__band', R);
  gsap.fromTo('.known__h', { clipPath: 'inset(-10% 100% -10% 0%)' }, { clipPath: 'inset(-10% 0% -10% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.known', start: 'top 72%' } });
  gsap.fromTo('.known__txt p', { x: 40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: .12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.known', start: 'top 72%' } });
  gsap.fromTo(kb, { clipPath: 'inset(0% 8% 0% 8% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 20px)', ease: 'none', scrollTrigger: { trigger: kb, start: 'top bottom', end: 'center 55%', scrub: true } });
  gsap.fromTo('.known__media img', { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1, ease: 'none', scrollTrigger: { trigger: kb, start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.timeline({ scrollTrigger: { trigger: kb, start: 'top 62%' } })
    .fromTo('.known__line', { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'expo.inOut' })
    .fromTo('.known__tile', { yPercent: 115 }, { yPercent: 0, stagger: .12, duration: 1.2, ease: 'expo.out' }, '-=.55');

  /* ScrollTriggers must be created in document order so pin spacing is accounted for */
  initBuild(api); initExplore(api); initSpot(api);

  /* 08 why — skewed title rise, centre-out card bloom */
  gsap.fromTo('.why__title > span', { yPercent: 80, skewY: 7, autoAlpha: 0 }, { yPercent: 0, skewY: 0, autoAlpha: 1, stagger: .12, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.why', start: 'top 72%' } });
  gsap.fromTo('.why__aside > *', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.why', start: 'top 72%' } });
  gsap.fromTo('.why__card', { scale: .86, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.1, ease: 'expo.out', stagger: { each: .08, from: 'center' }, scrollTrigger: { trigger: '.why__grid', start: 'top 84%' } });

  /* 09 gallery — tiles unfold inside equal gutters, images drift gently */
  $$('.gal__fig', R).forEach((f, i) => {
    gsap.fromTo(f, { clipPath: 'inset(9% 9% 9% 9% round 16px)', autoAlpha: 0 }, { clipPath: 'inset(0% 0% 0% 0% round 10px)', autoAlpha: 1, duration: 1.3, delay: (i % 3) * .08, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 92%' } });
    gsap.fromTo($('img', f), { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.fromTo('.gal__t .g1', { xPercent: -6 }, { xPercent: 3, ease: 'none', scrollTrigger: { trigger: '.gal', start: 'top bottom', end: 'center top', scrub: true } });
  gsap.fromTo('.gal__t .g2', { xPercent: 6 }, { xPercent: -3, ease: 'none', scrollTrigger: { trigger: '.gal', start: 'top bottom', end: 'center top', scrub: true } });

  initVoices(api); initFaq(api);

  /* 13 contact — 3D character flip */
  const cch = splitChars($('.ct1', R)).concat(splitChars($('.ct2', R)));
  gsap.fromTo(cch, { yPercent: 100, rotateX: -90, autoAlpha: 0, transformPerspective: 600, transformOrigin: '50% 100%' }, { yPercent: 0, rotateX: 0, autoAlpha: 1, stagger: .022, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 65%' } });
  gsap.fromTo('.contact__grid > *', { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .15, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.contact__grid', start: 'top 80%' } });
}

let videoDone; const videoReady = new Promise(r => { videoDone = r; });
function startVideo(v, api) {
  if (!v) return;
  const hero = v.closest('.hero');
  const fallback = () => { hero && hero.classList.add('no-video'); videoDone(); };
  const c = navigator.connection;
  if (RM || (c && (c.saveData || /2g/.test(c.effectiveType || '')))) return fallback();
  const srcs = [innerWidth <= 900 ? VIDEO.sm : VIDEO.lg, VIDEO.origin];
  let si = 0, seen = true, last = -1, still = 0, at = 0;
  const live = () => seen && !document.hidden && v.isConnected;
  const play = () => { if (!live()) return; const p = v.play(); p && p.catch(() => {}); };
  const load = () => { v.src = srcs[si]; v.load(); };
  api.on(v, 'canplay', () => { v.classList.add('is-on'); play(); videoDone(); });
  api.on(v, 'error', () => {
    if (++si < srcs.length) { at = v.currentTime || at; return load(); }
    v.remove(); fallback();
  });
  api.on(v, 'loadedmetadata', () => { if (at) v.currentTime = Math.min(at, v.duration - .5); });
  ['pause', 'stalled', 'waiting', 'suspend'].forEach(t => api.on(v, t, () => { if (live() && v.paused) setTimeout(play, 120); }));
  api.on(v, 'ended', () => { v.currentTime = 0; play(); });
  api.on(document, 'visibilitychange', play);
  const dog = setInterval(() => {
    if (!live() || v.readyState === 0) { still = 0; return; }
    if (v.paused) play();
    if (v.currentTime === last) {
      if (++still === 2) { v.currentTime = Math.min(v.currentTime + .1, (v.duration || 1) - .1); play(); }
      else if (still >= 4) { still = 0; at = v.currentTime; load(); }
    } else still = 0;
    last = v.currentTime;
  }, 1500);
  api.add(() => clearInterval(dog));
  load();
  const io = new IntersectionObserver(([e]) => { if (!v.isConnected) return; seen = e.isIntersecting; seen ? play() : v.pause(); });
  io.observe(v); api.add(() => io.disconnect());
}

/* 06 product explorer */
function initExplore(api) {
  const sec = $('.explore', root); if (!sec) return;
  const list = $('.explore__list', sec), btns = $$('button', list), stage = $('.explore__stage', sec), info = $('.explore__info', sec), prog = $('.explore__prog i', sec);
  const glare = $('.explore__glare', sec), scan = $('.explore__scan', sec), big = $('.explore__big', sec);
  const n = btns.length; let cur = 0, hov;
  function select(i, focus) {
    if (i === cur) return;
    const dir = i > cur ? 1 : -1; cur = i;
    btns.forEach((b, j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    const c = CATS[i];
    sec.style.setProperty('--bg', SHADES[i % SHADES.length]);
    prog.style.transform = `scaleY(${(i + 1) / n})`;
    const old = $$('.explore__img', stage);
    const el = document.createElement('div'); el.className = 'explore__img';
    el.innerHTML = img(c.img, catImgAlt(c), { sizes: '(max-width:900px) 90vw, 520px' });
    stage.insertBefore(el, glare);
    const obs = $$('b', big), nb = document.createElement('b'); nb.textContent = pad2(i + 1);
    big.appendChild(nb);
    if (G()) {
      gsap.fromTo(el, { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', rotateX: dir * -16, z: -140 }, { clipPath: 'inset(0% 0% 0% 0%)', rotateX: 0, z: 0, duration: 1.15, ease: 'expo.out' });
      gsap.fromTo($('img', el), { scale: 1.18 }, { scale: 1, duration: 1.6, ease: 'expo.out' });
      old.forEach(o => gsap.to(o, { rotateX: dir * 12, z: -180, autoAlpha: 0, duration: .9, ease: 'expo.out', onComplete: () => o.remove() }));
      gsap.fromTo(scan, { top: dir > 0 ? '0%' : '100%', autoAlpha: 1 }, { top: dir > 0 ? '100%' : '0%', duration: .9, ease: 'power2.inOut', onComplete: () => gsap.set(scan, { autoAlpha: 0 }) });
      gsap.to(obs, { yPercent: dir * -100, autoAlpha: 0, duration: .6, ease: 'expo.in', overwrite: true, onComplete: () => obs.forEach(o => o.remove()) });
      gsap.fromTo(nb, { yPercent: dir * 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .9, delay: .25, ease: 'expo.out' });
    } else { old.forEach(o => o.remove()); obs.forEach(o => o.remove()); }
    info.innerHTML = exploreInfo(i);
    if (G()) gsap.fromTo(info.children, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .05, duration: .7, ease: 'expo.out' });
    if (focus) btns[i].focus({ preventScroll: true });
  }
  btns.forEach((b, i) => {
    api.on(b, 'click', () => select(i));
    api.on(b, 'pointerenter', e => { if (e.pointerType === 'touch' || isMob()) return; clearTimeout(hov); hov = setTimeout(() => select(i), 50); });
    api.on(b, 'pointerleave', () => clearTimeout(hov));
    api.on(b, 'keydown', e => {
      const k = e.key; let j = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % n;
      if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + n) % n;
      if (k === 'Home') j = 0; if (k === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); select(j, true); }
    });
  });
  api.add(() => clearTimeout(hov));
  if (G()) {
    gsap.fromTo(btns, { x: -24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: .03, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: list, start: 'top 80%' } });
    let live = false;
    gsap.fromTo(stage, { rotateY: 28, rotateX: 6, autoAlpha: 0, transformPerspective: 1400 }, { rotateY: 0, rotateX: 0, autoAlpha: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: stage, start: 'top 80%' }, onComplete: () => { live = true; } });
    gsap.fromTo(big, { xPercent: -30, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 1.6, delay: .3, ease: 'expo.out', scrollTrigger: { trigger: stage, start: 'top 80%' } });
    gsap.fromTo(info.children, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .07, duration: 1, delay: .2, ease: 'expo.out', scrollTrigger: { trigger: stage, start: 'top 80%' } });
    if (FINE) {
      const rx = gsap.quickTo(stage, 'rotateX', { duration: .8, ease: 'power3' }), ry = gsap.quickTo(stage, 'rotateY', { duration: .8, ease: 'power3' });
      api.on(stage, 'pointermove', e => {
        if (!live) return;
        const b = stage.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
        ry((px - .5) * 12); rx((py - .5) * -10);
        stage.style.setProperty('--gx', (px * 100) + '%'); stage.style.setProperty('--gy', (py * 100) + '%');
      });
      api.on(stage, 'pointerleave', () => { if (live) { rx(0); ry(0); } });
    }
  }
}

/* 07 product spotlight */
function initSpot(api) {
  const sec = $('.spot', root); if (!sec) return;
  const sd = spotData();
  const grid = $('.spot__grid', sec), stage = $('.spot__stage', sec), card = $('.spot__card', sec), svg = $('.spot__svg', sec), det = $('.spot__detail', sec);
  const hs = $$('.spot__hs', sec), labs = $$('.spot__lab', sec);
  let cur = 0, ready = !G(), rq = 0;
  const lines = () => {
    cancelAnimationFrame(rq);
    rq = requestAnimationFrame(() => {
      if (innerWidth <= 1180) { svg.innerHTML = ''; return; }
      const g = grid.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${g.width} ${g.height}`);
      svg.innerHTML = hs.map((h, i) => {
        const a = h.getBoundingClientRect(), b = labs[i].getBoundingClientRect();
        const x1 = a.left + a.width / 2 - g.left, y1 = a.top + a.height / 2 - g.top, x2 = b.right - g.left + 6, y2 = b.top + b.height / 2 - g.top;
        const ex = x2 + Math.max(30, (x1 - x2) * .45);
        return `<path class="${i === cur ? 'is-on' : ''}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${ex.toFixed(1)} ${y1.toFixed(1)} L${(ex - 24).toFixed(1)} ${y2.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
      }).join('');
    });
  };
  const set = i => {
    cur = i;
    hs.forEach((h, j) => { h.classList.toggle('is-on', j === i); h.setAttribute('aria-pressed', String(j === i)); });
    labs.forEach((l, j) => { l.classList.toggle('is-on', j === i); l.setAttribute('aria-pressed', String(j === i)); });
    const h = sd[i];
    det.innerHTML = `<span class="num aqua">${pad2(i + 1)} / ${pad2(sd.length)}</span><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p><a class="link" href="${h.h}">${esc(h.l)} ${ARR}</a>`;
    if (G()) gsap.fromTo(det.children, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .06, duration: .6, ease: 'expo.out' });
    $$('path', svg).forEach((p, j) => p.classList.toggle('is-on', j === i));
  };
  [...hs, ...labs].forEach(b => {
    const i = +b.dataset.i;
    api.on(b, 'click', () => set(i));
    api.on(b, 'pointerenter', e => { if (e.pointerType !== 'touch') set(i); });
    api.on(b, 'focus', () => set(i));
  });
  set(0);
  lines();
  api.on(window, 'resize', lines);
  if (G()) {
    gsap.set(svg, { autoAlpha: 0 });
    gsap.fromTo(card, { rotateY: -55, rotateX: 14, scale: .78, autoAlpha: 0, transformPerspective: 1300 }, {
      rotateY: 0, rotateX: 0, scale: 1, autoAlpha: 1, duration: 1.9, ease: 'expo.out',
      scrollTrigger: { trigger: stage, start: 'top 75%' }, onUpdate: lines,
      onComplete: () => { ready = true; lines(); gsap.to(svg, { autoAlpha: 1, duration: .8 }); },
    });
    gsap.fromTo(labs, { x: -30, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: stage, start: 'top 70%' } });
    if (FINE) {
      const rx = gsap.quickTo(card, 'rotateX', { duration: .9, ease: 'power3' }), ry = gsap.quickTo(card, 'rotateY', { duration: .9, ease: 'power3' });
      api.on(stage, 'pointermove', e => { if (!ready) return; const b = stage.getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - .5) * 22); rx(((e.clientY - b.top) / b.height - .5) * -16); lines(); });
      api.on(stage, 'pointerleave', () => { if (!ready) return; rx(0); ry(0); setTimeout(lines, 950); });
    }
  }
  api.add(() => cancelAnimationFrame(rq));
}

/* 10 testimonials — cards fan in from a hand of three, quotes brighten word by word */
function initVoices(api) {
  const sec = $('.voices', root); if (!sec || !G()) return;
  const cards = $$('.vcard', sec), tr = { trigger: $('.voices__cards', sec), start: 'top 85%' };
  gsap.fromTo($$('.voices__head > *', sec), { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 75%' } });
  gsap.fromTo(cards, { y: 120, rotate: i => (i - 1) * 7, autoAlpha: 0, transformOrigin: '50% 130%' }, { y: 0, rotate: 0, autoAlpha: 1, stagger: .12, duration: 1.4, ease: 'expo.out', scrollTrigger: tr });
  cards.forEach((c, i) => gsap.fromTo(splitWords($('blockquote', c)), { autoAlpha: .14 }, { autoAlpha: 1, stagger: .035, duration: .5, delay: .55 + i * .12, ease: 'none', scrollTrigger: { ...tr } }));
}

/* 11 FAQ */
function initFaq(api) {
  const qs = $$('.faq__q', root); if (!qs.length) return;
  let t;
  qs.forEach(b => api.on(b, 'click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    qs.forEach(x => { x.setAttribute('aria-expanded', 'false'); document.getElementById(x.getAttribute('aria-controls')).classList.remove('is-open'); });
    if (!open) { b.setAttribute('aria-expanded', 'true'); document.getElementById(b.getAttribute('aria-controls')).classList.add('is-open'); }
    clearTimeout(t); t = setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 700);
  }));
  api.add(() => clearTimeout(t));
  if (G()) gsap.fromTo('.faq__item', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', stagger: .14, duration: 1.3, ease: 'expo.inOut', scrollTrigger: { trigger: '.faq__list', start: 'top 80%' } });
}

/* 05 — scroll-driven 3D construction */
function initBuild(api) {
  const sec = $('.build', root); if (!sec) return;
  if (!G()) { html.classList.add('no-anim'); return; }
  const pin = $('.build__pin', sec), canvas = $('.build__canvas', sec), fb = $$('.build__fallback img', sec), ph = $$('.build__photo img', sec);
  const steps = $$('.build__step', sec), ticks = $$('.build__ticks li', sec), bar = $('.build__bar i', sec);
  const labels = { len: $('[data-l="len"]', sec), wid: $('[data-l="wid"]', sec), dep: $('[data-l="dep"]', sec) };
  let scene = null, prog = 0, active = 0, dead = false;
  const setStep = i => {
    if (i === active) return;
    const prev = steps.find(s => +s.dataset.i === active), next = steps.find(s => +s.dataset.i === i);
    const down = i > active; active = i;
    if (prev) gsap.to(prev, { y: down ? -30 : 30, autoAlpha: 0, duration: .45, ease: 'power2.in', onComplete: () => prev.classList.remove('is-on') });
    if (next) { next.classList.add('is-on'); gsap.fromTo(next, { y: down ? 40 : -40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, delay: .2, ease: 'expo.out', overwrite: true }); }
    ticks.forEach((t, j) => { t.classList.toggle('is-on', j === i); t.classList.toggle('is-done', j <= i); });
    ph.forEach((p, j) => p.classList.toggle('is-on', j === i));
    fb.forEach((p, j) => p.classList.toggle('is-on', j === i));
  };
  steps.forEach(s => { if (+s.dataset.i) gsap.set(s, { autoAlpha: 0 }); });
  ticks[0].classList.add('is-done');
  gsap.timeline({ scrollTrigger: { trigger: pin, start: 'top top', end: () => '+=' + innerHeight * (isMob() ? 5.5 : 7.5), pin: true, scrub: true, invalidateOnRefresh: true,
    onUpdate: s => { prog = s.progress; bar.style.transform = `scaleX(${prog})`; setStep(Math.min(7, Math.floor(prog * 8 + 0.0001))); scene && scene.set(prog); } } })
    .to({}, { duration: 1 });
  gsap.fromTo('.build__head', { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 60%' } });
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting || scene) return;
    io.disconnect();
    try {
      const s = await createBuildScene(canvas, labels);
      if (dead) { s.destroy(); return; }
      scene = s; scene.set(prog);
      gsap.to('.build__fallback', { autoAlpha: 0, duration: 1 });
    } catch (x) {
      canvas.style.display = 'none';
      Object.values(labels).forEach(l => l && (l.style.display = 'none'));
      $('.build__photo', sec).style.display = 'none';
    }
  }, { rootMargin: '900px 0px' });
  io.observe(sec);
  api.add(() => { dead = true; io.disconnect(); scene && scene.destroy(); });
}

async function createBuildScene(canvas, labels) {
  const T = await import(THREE_URL);
  const test = document.createElement('canvas');
  if (!(test.getContext('webgl2') || test.getContext('webgl'))) throw new Error('no webgl');
  const mob = innerWidth <= 900;
  const r = new T.WebGLRenderer({ canvas, antialias: !mob, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, mob ? 1.25 : 1.75));
  r.setClearColor(0x000000, 0);
  r.localClippingEnabled = true;
  const scene = new T.Scene();
  scene.fog = new T.Fog(0x071D2B, 24, 58);
  const cam = new T.PerspectiveCamera(mob ? 50 : 38, 1, .1, 200);
  scene.add(new T.HemisphereLight(0xcff6ff, 0x0b2230, 1.25));
  const sun = new T.DirectionalLight(0xffffff, 1.7); sun.position.set(9, 18, 7); scene.add(sun);
  const fill = new T.DirectionalLight(0x7fdcea, .5); fill.position.set(-10, 6, -8); scene.add(fill);

  const L = 10, W = 5, DP = 2, hx = L / 2, hz = W / 2, TK = .22, ix = hx - TK, iz = hz - TK, fy = -DP + TK;
  const disposables = [];
  const keep = o => { disposables.push(o); return o; };
  const std = p => keep(new T.MeshStandardMaterial(p));
  const geo = g => keep(g);
  const mTop = std({ color: 0x123a48, roughness: .95 });
  const mEarth = std({ color: 0x5a4431, roughness: 1 });
  const mConc = std({ color: 0xaab7bc, roughness: .92 });
  const mStone = std({ color: 0xdfe8eb, roughness: .7 });
  const mPipe = std({ color: 0xeef5f7, roughness: .45 });
  const mMetal = std({ color: 0xe6eef2, roughness: .22, metalness: .9 });
  const slabMats = [mEarth, mEarth, mTop, mEarth, mEarth, mEarth];
  const E = 34, H = 4;
  const slab = (x1, x2, z1, z2) => { const m = new T.Mesh(geo(new T.BoxGeometry(x2 - x1, H, z2 - z1)), slabMats); m.position.set((x1 + x2) / 2, -H / 2, (z1 + z2) / 2); scene.add(m); };
  slab(-E, -hx, -E, E); slab(hx, E, -E, E); slab(-hx, hx, -E, -hz); slab(-hx, hx, hz, E);
  const pitFloor = new T.Mesh(geo(new T.PlaneGeometry(L, W)), mEarth); pitFloor.rotation.x = -Math.PI / 2; pitFloor.position.y = -DP - .002; scene.add(pitFloor);
  const plug = new T.Mesh(geo(new T.BoxGeometry(L, DP, W)), slabMats); scene.add(plug);

  /* plan: grid, outline, dimensions */
  const grid = new T.GridHelper(44, 44, 0x20BBD0, 0x20BBD0);
  grid.material.transparent = true; grid.material.opacity = 0; grid.position.y = .015; keep(grid.geometry); keep(grid.material); scene.add(grid);
  const outPts = []; const N = 240;
  for (let k = 0; k <= N; k++) {
    const u = k / N * 2 * (L + W); let x, z;
    if (u < L) { x = -hx + u; z = -hz; } else if (u < L + W) { x = hx; z = -hz + (u - L); } else if (u < 2 * L + W) { x = hx - (u - L - W); z = hz; } else { x = -hx; z = hz - (u - 2 * L - W); }
    outPts.push(new T.Vector3(x, .03, z));
  }
  const outline = new T.Line(geo(new T.BufferGeometry().setFromPoints(outPts)), keep(new T.LineBasicMaterial({ color: 0x20BBD0 })));
  scene.add(outline);
  const dimMat = keep(new T.LineBasicMaterial({ color: 0x8fe3ee, transparent: true, opacity: 0 }));
  const seg = (a, b) => [new T.Vector3(...a), new T.Vector3(...b)];
  const dimPts = [].concat(
    seg([-hx, .03, hz + 1.1], [hx, .03, hz + 1.1]), seg([-hx, .03, hz + .8], [-hx, .03, hz + 1.4]), seg([hx, .03, hz + .8], [hx, .03, hz + 1.4]),
    seg([hx + 1.1, .03, -hz], [hx + 1.1, .03, hz]), seg([hx + .8, .03, -hz], [hx + 1.4, .03, -hz]), seg([hx + .8, .03, hz], [hx + 1.4, .03, hz]));
  const dims = new T.LineSegments(geo(new T.BufferGeometry().setFromPoints(dimPts)), dimMat); scene.add(dims);
  const depMat = keep(new T.LineBasicMaterial({ color: 0x8fe3ee, transparent: true, opacity: 0 }));
  const depth = new T.LineSegments(geo(new T.BufferGeometry().setFromPoints([].concat(
    seg([-hx + .35, 0, hz - .35], [-hx + .35, -DP, hz - .35]), seg([-hx + .15, 0, hz - .35], [-hx + .55, 0, hz - .35]), seg([-hx + .15, -DP, hz - .35], [-hx + .55, -DP, hz - .35])))), depMat);
  scene.add(depth);

  /* concreting: rebar then shell */
  const rb = [];
  for (let x = -hx + .3; x <= hx - .3 + 1e-6; x += .5) rb.push(new T.Vector3(x, -DP + .1, -hz + .1), new T.Vector3(x, -DP + .1, hz - .1));
  for (let z = -hz + .3; z <= hz - .3 + 1e-6; z += .5) rb.push(new T.Vector3(-hx + .1, -DP + .1, z), new T.Vector3(hx - .1, -DP + .1, z));
  for (let x = -hx + .3; x <= hx - .3 + 1e-6; x += .5) [-1, 1].forEach(s => rb.push(new T.Vector3(x, -DP + .1, s * (hz - .11)), new T.Vector3(x, 0, s * (hz - .11))));
  for (let z = -hz + .3; z <= hz - .3 + 1e-6; z += .5) [-1, 1].forEach(s => rb.push(new T.Vector3(s * (hx - .11), -DP + .1, z), new T.Vector3(s * (hx - .11), 0, z)));
  for (let y = -DP + .4; y < 0; y += .4) {
    [-1, 1].forEach(s => { rb.push(new T.Vector3(-hx + .1, y, s * (hz - .11)), new T.Vector3(hx - .1, y, s * (hz - .11))); rb.push(new T.Vector3(s * (hx - .11), y, -hz + .1), new T.Vector3(s * (hx - .11), y, hz - .1)); });
  }
  const rebarG = geo(new T.BufferGeometry().setFromPoints(rb));
  const rebar = new T.LineSegments(rebarG, keep(new T.LineBasicMaterial({ color: 0xc7d7dd, transparent: true, opacity: .85 }))); scene.add(rebar);
  const shell = new T.Group(); scene.add(shell);
  const cFloor = new T.Mesh(geo(new T.BoxGeometry(L, TK, W)), mConc); shell.add(cFloor);
  const walls = [
    [new T.BoxGeometry(L, DP, TK), 0, hz - TK / 2], [new T.BoxGeometry(L, DP, TK), 0, -(hz - TK / 2)],
    [new T.BoxGeometry(TK, DP, W - 2 * TK), hx - TK / 2, 0], [new T.BoxGeometry(TK, DP, W - 2 * TK), -(hx - TK / 2), 0],
  ].map(([g, x, z]) => { const m = new T.Mesh(geo(g), mConc); m.position.set(x, 0, z); shell.add(m); return m; });

  /* civil work: coping, steps, nozzles, pipes, plant room */
  const co = hx + .55, ci = ix - .06, cz = hz + .55, czi = iz - .06;
  const coping = [
    [2 * co, cz - czi, 0, (cz + czi) / 2], [2 * co, cz - czi, 0, -(cz + czi) / 2],
    [co - ci, 2 * czi, (co + ci) / 2, 0], [co - ci, 2 * czi, -(co + ci) / 2, 0],
  ].map(([w, d, x, z]) => { const m = new T.Mesh(geo(new T.BoxGeometry(w, .14, d)), mStone); m.position.set(x, .07, z); scene.add(m); return m; });
  const stepsG = [0, 1, 2].map(k => { const w = .5 * (3 - k), h = (DP - TK) * (k + 1) / 4; const m = new T.Mesh(geo(new T.BoxGeometry(w, h, 2.2)), mConc); m.userData = { w, h }; m.position.set(-ix + w / 2, fy + h / 2, 0); scene.add(m); return m; });
  const nozzles = [];
  [-2.5, 0, 2.5].forEach(x => [-1, 1].forEach(s => { const m = new T.Mesh(geo(new T.CylinderGeometry(.09, .09, .08, 14)), mPipe); m.rotation.x = Math.PI / 2; m.position.set(x, -.55, s * (iz - .02)); scene.add(m); nozzles.push(m); }));
  const plant = new T.Mesh(geo(new T.BoxGeometry(1.6, 1.1, 1.3)), std({ color: 0x0d3243, roughness: .6, emissive: 0x20BBD0, emissiveIntensity: 0 }));
  plant.position.set(hx + 2.7, .55, -hz - 1.5); scene.add(plant);
  const pipes = [-1.4, -.4].map((z0, k) => {
    const c = new T.CatmullRomCurve3([new T.Vector3(hx + .6, .1, z0), new T.Vector3(hx + 1.5, .1, z0), new T.Vector3(hx + 2.2, .1, -hz - .5 - k * .3), new T.Vector3(hx + 2.2, .3, -hz - 1.2 + k * .4)]);
    const g = geo(new T.TubeGeometry(c, 60, .07, 8, false)); const m = new T.Mesh(g, mPipe); scene.add(m); return m;
  });

  /* waterproofing membrane (swept with a clipping plane) and mosaic tiles (rising clip) */
  const clipX = new T.Plane(new T.Vector3(-1, 0, 0), -ix - .2);
  const clipY = new T.Plane(new T.Vector3(0, -1, 0), fy - .2);
  const mMem = std({ color: 0x1d6f8c, roughness: .35, metalness: .05, side: T.DoubleSide, clippingPlanes: [clipX] });
  const tc = document.createElement('canvas'); tc.width = tc.height = 256; const x2 = tc.getContext('2d');
  x2.fillStyle = '#cfeff4'; x2.fillRect(0, 0, 256, 256);
  const tones = ['#1aa6c0', '#20BBD0', '#3fc6d8', '#168ea8', '#5fd2e0', '#0f7d98', '#2bb3cb'];
  for (let a = 0; a < 16; a++) for (let b = 0; b < 16; b++) { x2.fillStyle = tones[(a * 7 + b * 13 + ((a * b) % 5)) % tones.length]; x2.fillRect(a * 16 + 1, b * 16 + 1, 14, 14); }
  const tex = keep(new T.CanvasTexture(tc)); tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.colorSpace = T.SRGBColorSpace;
  const tileTex = (rx, ry) => { const t = keep(tex.clone()); t.needsUpdate = true; t.repeat.set(rx, ry); return t; };
  const surf = (w, h, mat, pos, rot) => { const m = new T.Mesh(geo(new T.PlaneGeometry(w, h)), mat); m.position.set(...pos); m.rotation.set(...rot); scene.add(m); return m; };
  const shellSurfaces = (off, matFor) => {
    const dh = -fy, my = fy / 2;
    return [
      surf(2 * ix, 2 * iz, matFor(2 * ix, 2 * iz), [0, fy + off, 0], [-Math.PI / 2, 0, 0]),
      surf(2 * ix, dh, matFor(2 * ix, dh), [0, my, -iz + off], [0, 0, 0]),
      surf(2 * ix, dh, matFor(2 * ix, dh), [0, my, iz - off], [0, Math.PI, 0]),
      surf(2 * iz, dh, matFor(2 * iz, dh), [-ix + off, my, 0], [0, Math.PI / 2, 0]),
      surf(2 * iz, dh, matFor(2 * iz, dh), [ix - off, my, 0], [0, -Math.PI / 2, 0]),
    ];
  };
  const membrane = shellSurfaces(.004, () => mMem);
  const tiles = shellSurfaces(.009, (w, h) => std({ map: tileTex(w / 1.2, h / 1.2), roughness: .3, side: T.DoubleSide, clippingPlanes: [clipY] }));

  /* water */
  const mWater = std({ color: 0x20BBD0, transparent: true, opacity: .5, roughness: .08, metalness: .05, depthWrite: false });
  const water = new T.Mesh(geo(new T.BoxGeometry(2 * ix - .02, 1, 2 * iz - .02)), mWater); scene.add(water);
  const sG = geo(new T.PlaneGeometry(2 * ix - .02, 2 * iz - .02, 48, 24));
  const surface = new T.Mesh(sG, std({ color: 0x7fe6f2, transparent: true, opacity: .6, roughness: .05, metalness: .1, side: T.DoubleSide }));
  surface.rotation.x = -Math.PI / 2; scene.add(surface);
  const sPos = sG.attributes.position; const sBase = Float32Array.from(sPos.array);

  /* final touches: ladder, lights */
  const ladder = new T.Group(); scene.add(ladder);
  [-.3, .3].forEach(dx => {
    const c = new T.CatmullRomCurve3([new T.Vector3(dx, fy + .5, -.12), new T.Vector3(dx, .35, -.12), new T.Vector3(dx, .55, .2), new T.Vector3(dx, .3, .55), new T.Vector3(dx, .02, .62)]);
    ladder.add(new T.Mesh(geo(new T.TubeGeometry(c, 40, .035, 8, false)), mMetal));
  });
  [-.35, -.8, -1.25].forEach(y => { const m = new T.Mesh(geo(new T.CylinderGeometry(.03, .03, .6, 8)), mMetal); m.rotation.z = Math.PI / 2; m.position.set(0, y, -.12); ladder.add(m); });
  ladder.position.set(2.6, 0, iz);
  const lampMat = std({ color: 0xbff8ff, emissive: 0x7ff0ff, emissiveIntensity: 0 });
  const lamps = [-2.8, 0, 2.8].flatMap(x => [-1, 1].map(s => { const m = new T.Mesh(geo(new T.CircleGeometry(.13, 20)), lampMat); m.position.set(x, -.95, s * (iz - .012)); m.rotation.y = s > 0 ? Math.PI : 0; scene.add(m); return m; }));
  const pls = [-2.5, 2.5].map(x => { const l = new T.PointLight(0x5fe6f5, 0, 9, 1.6); l.position.set(x, -1, 0); scene.add(l); return l; });
  const deckFrom = new T.Color(0x123a48), deckTo = new T.Color(0x24505f);

  /* camera path */
  const K = [
    [0, [0, 23, 2.2], [0, 0, 0]], [1.05, [0, 19, 9.5], [0, -.6, 0]], [2.2, [13, 10.5, 13], [0, -1, 0]], [3.4, [-12.5, 8.5, 12], [0, -1, 0]],
    [4.6, [-11, 7.5, -11], [0, -1, 0]], [6, [11.5, 8, -10.5], [0, -1, 0]], [7.15, [12, 6, 10], [0, -.7, 0]], [8, [7.6, 1.9, 7], [0, -.6, 0]],
  ];
  const cp = new T.Vector3(), ct = new T.Vector3(), tmpA = new T.Vector3(), tmpB = new T.Vector3();
  const sm = x => x * x * (3 - 2 * x);
  const sg = (s, a, b) => clamp((s - a) / (b - a), 0, 1);
  let S = 0, far = 1;
  const camAt = s => {
    let k = 0; while (k < K.length - 2 && s > K[k + 1][0]) k++;
    const [s0, p0, t0] = K[k], [s1, p1, t1] = K[k + 1];
    const u = sm(sg(s, s0, s1));
    cp.copy(tmpA.set(...p0)).lerp(tmpB.set(...p1), u).multiplyScalar(far);
    ct.copy(tmpA.set(...t0)).lerp(tmpB.set(...t1), u);
    cam.position.copy(cp); cam.lookAt(ct);
  };
  const levelAt = s => s < 5 ? 0 : s < 5.6 ? sm(sg(s, 5.05, 5.6)) : s < 6 ? 1 : s < 6.22 ? 1 - sm(sg(s, 6, 6.22)) : s < 6.75 ? 0 : s < 7 ? sm(sg(s, 6.75, 7)) : 1;
  let lv = fy;
  function apply(s) {
    S = s;
    grid.material.opacity = .32 * sm(sg(s, 0, .3)) * (1 - sg(s, 1.6, 2.3));
    grid.visible = grid.material.opacity > .001;
    outline.geometry.setDrawRange(0, Math.floor(sm(sg(s, .1, .75)) * (N + 1)));
    outline.visible = s < 2.6;
    dimMat.opacity = sg(s, .5, .9) * (1 - sg(s, 2.4, 3));
    dims.visible = dimMat.opacity > .001;
    depMat.opacity = sg(s, 1.6, 1.9) * (1 - sg(s, 2.4, 2.9));
    depth.visible = depMat.opacity > .001;
    const ex = sm(sg(s, 1.05, 1.9));
    plug.visible = ex < .999; plug.scale.y = Math.max(.001, 1 - ex); plug.position.y = -DP + DP * (1 - ex) / 2;
    const rbk = sg(s, 2.0, 2.45); rebar.visible = rbk > 0 && s < 3.1; rebarG.setDrawRange(0, Math.floor(rbk * rb.length / 2) * 2);
    const fk = sm(sg(s, 2.4, 2.6)); cFloor.visible = fk > 0; cFloor.scale.y = Math.max(.001, fk); cFloor.position.y = -DP + TK * fk / 2;
    const wk = sm(sg(s, 2.5, 2.95)); walls.forEach(m => { m.visible = wk > 0; m.scale.y = Math.max(.001, wk); m.position.y = -DP + DP * wk / 2; });
    coping.forEach((m, k) => { const c = sm(sg(s, 3.0 + k * .1, 3.4 + k * .1)); m.visible = c > 0; m.position.y = .07 + (1 - c) * 3.5; });
    stepsG.forEach((m, k) => { const c = sm(sg(s, 3.3 + k * .08, 3.6 + k * .08)); m.visible = c > 0; m.scale.y = Math.max(.001, c); m.position.y = fy + m.userData.h * c / 2; });
    nozzles.forEach(m => (m.visible = s > 3.45));
    const pk = sm(sg(s, 3.5, 3.95)); pipes.forEach(m => { m.visible = pk > 0; m.geometry.setDrawRange(0, Math.floor(pk * m.geometry.index.count / 3) * 3); });
    const pkk = sm(sg(s, 3.35, 3.6)); plant.visible = pkk > 0; plant.scale.setScalar(Math.max(.001, pkk));
    plant.material.emissiveIntensity = s > 5.5 && s < 6.05 ? .35 + .25 * Math.sin(performance.now() / 160) : (s > 7.3 ? .25 : 0);
    clipX.constant = -ix - .2 + (2 * ix + .4) * sm(sg(s, 4.05, 4.9));
    membrane.forEach(m => (m.visible = s > 4.02));
    clipY.constant = fy - .02 + (-fy + .1) * sm(sg(s, 6.22, 6.75));
    tiles.forEach(m => (m.visible = s > 6.22));
    const l01 = levelAt(s); lv = fy + (-.16 - fy) * l01;
    water.visible = surface.visible = l01 > .002;
    water.scale.y = Math.max(.001, lv - fy); water.position.y = fy + (lv - fy) / 2; surface.position.y = lv;
    const lk = sm(sg(s, 7.05, 7.45)); ladder.visible = lk > 0; ladder.position.y = (1 - lk) * 2.5;
    const lt = sm(sg(s, 7.3, 7.85)); lampMat.emissiveIntensity = lt * 2.4; pls.forEach(p => (p.intensity = lt * 7));
    mTop.color.copy(deckFrom).lerp(deckTo, sm(sg(s, 7.2, 7.9)));
    camAt(s);
  }
  const lp = new T.Vector3();
  const LBL = [['len', [0, .05, hz + 1.5], s => sg(s, .55, .9) * (1 - sg(s, 2.3, 2.9))], ['wid', [hx + 1.7, .05, 0], s => sg(s, .6, .95) * (1 - sg(s, 2.3, 2.9))], ['dep', [-hx + .35, -DP / 2, hz - .35], s => sg(s, 1.65, 1.95) * (1 - sg(s, 2.4, 2.9))]];
  let cw = 1, ch = 1;
  const placeLabels = () => LBL.forEach(([k, p, f]) => {
    const el = labels[k]; if (!el) return;
    const o = f(S); el.style.opacity = o.toFixed(3);
    if (o <= 0) return;
    lp.set(...p).project(cam);
    el.style.transform = `translate(${((lp.x + 1) / 2 * cw).toFixed(1)}px,${((1 - lp.y) / 2 * ch).toFixed(1)}px) translate(-50%,-50%)`;
  });
  const resize = () => {
    cw = canvas.clientWidth || 1; ch = canvas.clientHeight || 1;
    r.setSize(cw, ch, false); cam.aspect = cw / ch; cam.updateProjectionMatrix();
    far = cam.aspect < 1 ? 1.85 : cam.aspect < 1.4 ? 1.25 : 1;
    apply(S);
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  resize();
  let raf = 0, vis = false, t = 0, last = performance.now();
  const loop = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; t += dt;
    if (surface.visible) {
      const a = sPos.array;
      for (let k = 0; k < a.length; k += 3) { const x = sBase[k], y = sBase[k + 1]; a[k + 2] = Math.sin(x * 1.7 + t * 1.9) * .025 + Math.cos(y * 2.3 + t * 1.4) * .02; }
      sPos.needsUpdate = true; sG.computeVertexNormals();
    }
    if (S > 5.5 && S < 6.05) plant.material.emissiveIntensity = .35 + .25 * Math.sin(now / 160);
    r.render(scene, cam); placeLabels();
    if (vis) raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; cancelAnimationFrame(raf); if (vis) { last = performance.now(); raf = requestAnimationFrame(loop); } });
  io.observe(canvas);
  return {
    set(p) { apply(clamp(p, 0, 1) * 8); if (!vis) { r.render(scene, cam); placeLabels(); } },
    destroy() {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      disposables.forEach(d => d.dispose && d.dispose());
      r.dispose(); try { r.forceContextLoss(); } catch (e) {}
    },
  };
}

/* ---------------------------------------------------------------- about */
function aboutHTML() {
  const cr = [['Home', '/'], ['About Us', '/about']];
  return `
<section class="phero"><div class="wrap ab-hero">
  <div>${crumbs(cr)}<p class="eyebrow">About company</p><h1 class="h-xl ab-h" style="margin-top:22px">About Blue Aid Pool &amp; Spa.</h1></div>
  <p class="lead" style="margin:0">${esc(KNOWN[0])}</p>
</div></section>
<section class="ab-strip" aria-label="${esc(ALT.pumphouse)}">${Array.from({ length: 6 }, (_, i) =>
  `<figure style="left:${(i * 100 / 6).toFixed(3)}%;width:${(100 / 6 + .06).toFixed(3)}%"><img src="${M.pumphouse[0]}.webp" ${i ? 'alt="" aria-hidden="true"' : `alt="${esc(ALT.pumphouse)}"`} width="${M.pumphouse[1]}" height="${M.pumphouse[2]}" decoding="async" style="width:600%;max-width:none;height:100%;margin-left:-${i * 100}%;object-fit:cover"></figure>`).join('')}</section>
<section class="sec"><div class="wrap">
  <div class="split" style="margin-bottom:clamp(40px,6vw,90px)"><div style="grid-column:1/span 5"><p class="eyebrow">Quality you can trust every time</p></div>
    <div style="grid-column:6/-1"><p class="lead">${esc(KNOWN[1])} ${esc(KNOWN[2])}</p></div></div>
  <div class="ab-rows">${[['Equipment', QUALITY[0][1]], ['Construction', QUALITY[1][1]], ['Maintenance', QUALITY[2][1]]].map((r, i) => `
    <article class="ab-row"><span class="num">${pad2(i + 1)}</span><h2 style="font-size:clamp(2rem,4.4vw,4.4rem);font-weight:300;letter-spacing:-.045em">${r[0]}</h2><p>${esc(r[1])}</p></article>`).join('')}</div>
</div></section>
<section class="sec dark"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">What we offer</p><h2 class="h-l">Quality pool accessories, construction and civil work.</h2></div>
  <div class="ab-q">${QUALITY.map(q => `<article>${img(q[2], '', { attr: ' aria-hidden="true"' })}<h3>${esc(q[0])}</h3><p>${esc(q[1])}</p></article>`).join('')}</div>
</div></section>
<section class="sec"><div class="wrap ab-media">
  <div class="ab-media__img">${img(M.palm, ALT.palm)}</div>
  <div><p class="eyebrow">We build pools you’ll love forever</p><h2 class="h-l" style="margin-top:20px">${esc(STATEMENT)}</h2>
    <div class="ab-list">${WHY.slice(3).map((w, i) => `<div><b>${pad2(i + 1)}</b><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div>`).join('')}</div>
    <p style="margin-top:34px"><a class="link" href="/why-choose-us">Why choose us ${ARR}</a></p></div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><p class="eyebrow" style="margin-bottom:24px">Registrations &amp; certifications</p>
  <div style="background:#fff;border:1px solid var(--line);padding:clamp(16px,3vw,36px)">${img(M.certs, 'Blue Aid registrations and certifications: DPIIT, MSME, ISO 9001:2015, Make in India, Swachh Bharat', { sizes: '(max-width:1480px) 100vw, 1400px' })}</div></div></section>
${ctaBand()}`;
}
function initAbout(api) {
  if (!G()) return;
  const R = root;
  gsap.fromTo(splitWords($('.ab-h', R)), { yPercent: 110 }, { yPercent: 0, stagger: .06, duration: 1.3, ease: 'expo.out', delay: .2 });
  $$('.ab-strip figure', R).forEach((f, i) => gsap.fromTo(f, { clipPath: i % 2 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.ab-strip', start: `top ${95 - i * 4}%`, end: `top ${45 - i * 4}%`, scrub: true } }));
  gsap.fromTo('.ab-strip img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.ab-strip', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.ab-row', R).forEach(r => gsap.fromTo($('h2', r), { letterSpacing: '0.14em', autoAlpha: .15 }, { letterSpacing: '-0.045em', autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: r, start: 'top 92%', end: 'top 50%', scrub: true } }));
  gsap.fromTo('.ab-q article', { y: 90, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .14, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.ab-q', start: 'top 80%' } });
  gsap.fromTo('.ab-media__img', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', ease: 'none', scrollTrigger: { trigger: '.ab-media', start: 'top 85%', end: 'center center', scrub: true } });
}

/* ------------------------------------------------------------------ why */
function whyHTML() {
  const cr = [['Home', '/'], ['About Us', '/about'], ['Why Choose Us', '/why-choose-us']];
  return `
<section class="phero"><div class="wrap">${crumbs(cr)}<p class="eyebrow">Why choose us</p>
  <h1 class="h-xl wy-h" style="margin-top:22px">Why choose Blue Aid.</h1>
  <p class="lead">We combine expertise, commitment, and innovation to deliver superior solutions.</p></div></section>
<section class="wy-pin" aria-label="Six reasons to choose Blue Aid">
  <div class="wrap"><h2 class="h-m">Six reasons, one standard.</h2><div class="wy-prog" aria-hidden="true"><i></i></div></div>
  <div class="wy-track" style="padding:0 var(--pad)">${WHY.map((w, i) => `<article class="wy-card"><span class="num">${pad2(i + 1)}</span><div style="display:grid;gap:16px"><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div></article>`).join('')}</div>
</section>
<section class="sec"><div class="wrap split" style="align-items:center">
  <div style="grid-column:1/span 6" class="wy-imgs"><figure>${img(M.ring, ALT.ring)}</figure><figure>${img(M.family, ALT.family)}</figure></div>
  <div style="grid-column:8/-1;display:grid;gap:24px"><p class="eyebrow">Our approach</p><h2 class="h-l">${esc('Get complete swimming pool construction & equipment solutions.')}</h2><p class="lead">${esc(STATEMENT)}</p>
    <div style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn btn--navy" href="/products">Explore Products ${ARR}</a><a class="btn btn--line" href="/services/swimming-pool-construction">Construction Services</a></div></div>
</div></section>
${ctaBand()}`;
}
function initWhy(api) {
  if (!G()) { const p = $('.wy-pin', root); p.style.height = 'auto'; p.style.padding = '80px 0'; const t = $('.wy-track', root); t.style.width = 'auto'; t.style.overflowX = 'auto'; return; }
  gsap.fromTo(splitWords($('.wy-h', root)), { yPercent: 110, skewY: 6 }, { yPercent: 0, skewY: 0, stagger: .07, duration: 1.3, ease: 'expo.out', delay: .2 });
  const track = $('.wy-track', root);
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.wy-pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: true, invalidateOnRefresh: true, onUpdate: s => ($('.wy-prog i', root).style.transform = `scaleX(${s.progress})`) } });
  $$('.wy-imgs img', root).forEach((im, i) => gsap.fromTo(im, { yPercent: i ? 12 : -8, scale: 1.15 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.wy-imgs', start: 'top bottom', end: 'bottom top', scrub: true } }));
}

/* ------------------------------------------------------------- products */
function productsHTML() {
  const cr = [['Home', '/'], ['Products', '/products']];
  return `
<section class="phero"><div class="wrap">${crumbs(cr)}<p class="eyebrow">Swimming pool</p>
  <h1 class="h-xl pi-h" style="margin-top:22px">Swimming pool equipment &amp; products.</h1>
  <p class="lead">Manufacturers • Suppliers • Importers of Swimming Pool Equipment — explore our ${CATS.length} categories, from filtration and circulation to safety and poolside furniture.</p></div></section>
<section class="sec" style="padding-top:clamp(50px,6vw,90px)"><div class="wrap">
  <nav class="pidx" aria-label="Product categories">${CATS.map((c, i) => `<a href="/products/${c.slug}" data-img="${small(c.img)}"><span class="num">${pad2(i + 1)}</span><h2>${esc(c.name)}</h2><small>${c.products.length} products</small><span class="pidx__arr" aria-hidden="true">${ARR}</span></a>`).join('')}</nav>
</div></section>
<div class="follow" aria-hidden="true"><img alt="" width="540" height="675"></div>
${ctaBand('Not sure which equipment you need?')}`;
}
function initProducts(api) {
  if (!G()) return;
  gsap.fromTo(splitWords($('.pi-h', root)), { yPercent: 110 }, { yPercent: 0, stagger: .05, duration: 1.2, ease: 'expo.out', delay: .2 });
  const rows = $$('.pidx a', root);
  gsap.set(rows, { x: 90, autoAlpha: 0 });
  ScrollTrigger.batch(rows, { start: 'top 94%', once: true, onEnter: b => gsap.to(b, { x: 0, autoAlpha: 1, stagger: .06, duration: 1.1, ease: 'expo.out' }) });
  if (!FINE) return;
  const f = $('.follow', root), fi = $('img', f);
  gsap.set(f, { xPercent: -50, yPercent: -50 });
  const qx = gsap.quickTo(f, 'x', { duration: .6, ease: 'power3' }), qy = gsap.quickTo(f, 'y', { duration: .6, ease: 'power3' }), qr = gsap.quickTo(f, 'rotate', { duration: .8, ease: 'power3' });
  let lx = 0;
  api.on(window, 'pointermove', e => { qx(e.clientX); qy(e.clientY); qr(clamp((e.clientX - lx) * .4, -10, 10)); lx = e.clientX; });
  rows.forEach(r => { api.on(r, 'mouseenter', () => { fi.src = r.dataset.img; f.classList.add('is-on'); }); api.on(r, 'mouseleave', () => f.classList.remove('is-on')); });
}

/* ------------------------------------------------------------- category */
function catHTML(c) {
  const i = CATS.indexOf(c);
  const cr = [['Home', '/'], ['Products', '/products'], [c.name, '/products/' + c.slug]];
  const rel = [1, 2, 3, 4, 5, 6].map(k => CATS[(i + k) % CATS.length]);
  return `
<section class="phero"><div class="wrap chero">
  <div>${crumbs(cr)}<p class="eyebrow">Category ${pad2(i + 1)} / ${CATS.length}</p>
    <h1 class="h-xl ch-h" style="margin-top:22px">${esc(c.name)}</h1>
    ${c.intro.map(p => `<p class="lead">${esc(p)}</p>`).join('')}
    <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:34px"><a class="btn btn--aqua magnetic" href="/contact?category=${c.slug}">Enquire about ${esc(c.name)} ${ARR}</a><a class="btn btn--ghost" href="#range">View ${c.products.length} products</a></div></div>
  <div class="chero__img">${img(c.img, catImgAlt(c), { eager: true, sizes: '(max-width:900px) 100vw, 40vw' })}<i class="curtain" aria-hidden="true"></i>
    <div class="tech" aria-hidden="true"><i class="tx"></i><i class="ty"></i><b>X 50 · Y 50</b></div></div>
</div></section>
<section class="sec" id="range" aria-labelledby="rg-h"><div class="wrap">
  <div class="sec-head" style="grid-template-columns:1fr auto;align-items:end"><h2 id="rg-h" class="h-l">The ${esc(c.name.toLowerCase())} range.</h2><span class="num">${c.products.length} products</span></div>
  <div class="pgrid">${c.products.map(s => P[s]).filter(Boolean).map(p => `<a class="pcard" href="${prodHref(p)}"><div class="pcard__img">${img(p.img, p.name, { sizes: '(max-width:900px) 50vw, 25vw' })}</div><span>${esc(c.name)}</span><h3>${esc(p.name)}</h3></a>`).join('')}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><p class="eyebrow" style="margin-bottom:24px">Related categories</p>
  <div class="rel">${rel.map(r => `<a href="/products/${r.slug}">${esc(r.name)}</a>`).join('')}<a href="/products">All categories →</a></div></div></section>
${ctaBand(`Looking for ${c.name.toLowerCase()}?`)}`;
}
function initCat(api) {
  const box = $('.chero__img', root), tech = $('.tech', root), tb = $('.tech b', root);
  if (FINE) api.on(box, 'pointermove', e => {
    const b = box.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 100, y = (e.clientY - b.top) / b.height * 100;
    tech.style.setProperty('--tx', x + '%'); tech.style.setProperty('--ty', y + '%'); tb.textContent = `X ${x.toFixed(0)} · Y ${y.toFixed(0)}`;
  });
  if (!G()) return;
  gsap.fromTo(splitWords($('.ch-h', root)), { yPercent: 110 }, { yPercent: 0, stagger: .06, duration: 1.2, ease: 'expo.out', delay: .25 });
  gsap.fromTo('.curtain', { scaleY: 1 }, { scaleY: 0, duration: 1.4, ease: 'expo.inOut', delay: .3 });
  gsap.fromTo('.chero__img img', { scale: 1.35 }, { scale: 1, duration: 2.2, ease: 'expo.out', delay: .4 });
  const cards = $$('.pcard', root);
  gsap.set(cards, { y: 110, rotate: 2.5, autoAlpha: 0 });
  ScrollTrigger.batch(cards, { start: 'top 92%', once: true, onEnter: b => gsap.to(b, { y: 0, rotate: 0, autoAlpha: 1, stagger: .09, duration: 1.2, ease: 'expo.out' }) });
}

/* -------------------------------------------------------------- product */
function prodHTML(c, p) {
  const cr = [['Home', '/'], ['Products', '/products'], [c.name, '/products/' + c.slug], [p.name, prodHref(p)]];
  const others = c.products.filter(s => s !== p.slug).map(s => P[s]).filter(Boolean);
  const wa = `https://wa.me/${WA}?text=${encodeURIComponent(`Hello Blue Aid, I would like to enquire about: ${p.name}`)}`;
  return `
<section class="sec light" style="padding-top:calc(var(--hh) + clamp(30px,4vw,60px))"><div class="wrap">
  ${crumbs(cr)}
  <div class="pd">
    <div class="pd__img">${img(p.img, p.name, { eager: true, sizes: '(max-width:900px) 100vw, 45vw' })}</div>
    <div class="pd__body">
      <div><p class="eyebrow"><a href="/products/${c.slug}">${esc(c.name)}</a></p><h1 class="h-l pd-h" style="margin-top:20px">${esc(p.name)}</h1></div>
      <div class="prose">${p.intro.map(t => `<p>${esc(t)}</p>`).join('')}</div>
      ${p.feats ? `<div><h2 class="h-s" style="margin-bottom:16px">Key features</h2><ul class="pd__feats">${p.feats.map(([l, t]) => l ? `<li><b>${esc(l)}</b><span>${esc(t)}</span></li>` : `<li class="solo"><span>${esc(t)}</span></li>`).join('')}</ul></div>` : ''}
      ${p.apps ? `<div><h2 class="h-s" style="margin-bottom:16px">Applications</h2><ul class="pd__apps">${p.apps.map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>` : ''}
      ${p.table ? `<div style="overflow-x:auto"><h2 class="h-s" style="margin-bottom:16px">Specifications</h2><table class="spec"><thead><tr>${p.table[0].map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${p.table.slice(1).map(r => `<tr>${r.map(d => `<td>${esc(d)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn btn--navy magnetic" href="/contact?product=${p.slug}">Enquire Now ${ARR}</a><a class="btn btn--line" href="${wa}" target="_blank" rel="noopener">${WAI} WhatsApp</a></div>
    </div>
  </div>
</div></section>
${others.length ? `<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head" style="grid-template-columns:1fr auto;align-items:end;margin-bottom:34px"><h2 class="h-m">More ${esc(c.name.toLowerCase())}</h2><a class="link" href="/products/${c.slug}">View category ${ARR}</a></div>
  <div class="hscroll" data-lenis-prevent>${others.map(o => `<a class="pcard" href="${prodHref(o)}"><div class="pcard__img">${img(o.img, o.name, { sizes: '240px' })}</div><h3>${esc(o.name)}</h3></a>`).join('')}</div></div></section>` : ''}
${ctaBand()}`;
}
function initProd(api) {
  const box = $('.pd__img', root), im = $('img', box);
  if (!G()) return;
  gsap.fromTo(box, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: 1.6, ease: 'expo.inOut', delay: .15 });
  gsap.fromTo(splitWords($('.pd-h', root)), { yPercent: 110 }, { yPercent: 0, stagger: .05, duration: 1.1, ease: 'expo.out', delay: .4 });
  gsap.fromTo('.pd__feats li', { x: -40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.pd__feats', start: 'top 85%' } });
  gsap.fromTo('.pd__apps li', { scale: .6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, stagger: .05, duration: .7, ease: 'back.out(2)', scrollTrigger: { trigger: '.pd__apps', start: 'top 90%' } });
  if (FINE) {
    gsap.set(im, { transformPerspective: 900 });
    const rx = gsap.quickTo(im, 'rotateX', { duration: .8, ease: 'power3' }), ry = gsap.quickTo(im, 'rotateY', { duration: .8, ease: 'power3' }), sc = gsap.quickTo(im, 'scale', { duration: .8, ease: 'power3' });
    api.on(box, 'pointermove', e => { const b = box.getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - .5) * 10); rx(((e.clientY - b.top) / b.height - .5) * -10); sc(1.04); });
    api.on(box, 'pointerleave', () => { rx(0); ry(0); sc(1); });
  }
}

/* --------------------------------------------------------- construction */
const CN_INTRO = [
  'A professionally designed swimming pool enhances the beauty, comfort, and value of any residential or commercial property. At Blue Aid Pool & Spa, we specialize in high-quality swimming pool construction services with customized pool design, advanced filtration systems, premium finishing, and complete turnkey solutions.',
  'As a trusted swimming pool builder and swimming pool construction company, we provide complete pool construction services for residential villas, hotels, resorts, clubs, schools, gyms, farmhouses, commercial properties, and luxury spaces. Our expert team manages every stage of swimming pool construction including planning, excavation, RCC structure work, waterproofing, plumbing, filtration system installation, pool tiling, lighting, finishing, and testing.',
  'We focus on combining advanced engineering, premium-quality materials, modern pool technologies, and customized designs to deliver swimming pools that offer long-lasting performance, low maintenance, and luxurious aesthetics.',
];
function constructionHTML() {
  const cr = [['Home', '/'], ['Services', '/services/swimming-pool-construction'], ['Swimming Pool Construction', '/services/swimming-pool-construction']];
  const types = SVC['civil-work'].extra || [];
  return `
<section class="cn-hero"><div class="cn-hero__img">${img(SVC['final-touches'].img, 'Finished swimming pool by Blue Aid', { eager: true, sizes: '100vw' })}</div>
  <div class="wrap">${crumbs(cr.slice(0, 2).concat([cr[2]]))}<p class="eyebrow">Services</p>
    <h1 class="h-xxl cn-h" style="margin-top:22px;max-width:14ch">Swimming pool construction services.</h1></div></section>
<section class="sec"><div class="wrap split">
  <div style="grid-column:1/span 5"><p class="eyebrow">Swimming pool builder &amp; construction company</p></div>
  <div class="prose cn-intro" style="grid-column:6/-1">${CN_INTRO.map(t => `<p>${esc(t)}</p>`).join('')}</div>
</div></section>
<section class="sec" style="padding-top:0" aria-labelledby="cn-st"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">Eight stages</p><h2 id="cn-st" class="h-l">How we build your pool.</h2></div>
  ${SV.map((s, i) => `<article class="cn-stage"><span class="cn-stage__n">${pad2(i + 1)}</span>
    <div class="cn-stage__img">${img(s.img, `Swimming pool ${s.name.toLowerCase()} stage`, { sizes: '(max-width:900px) 100vw, 40vw' })}</div>
    <div class="cn-stage__t"><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p><p>${esc(sent(s.intro[0], 1))}</p><a class="link" href="/services/${s.slug}">Explore ${esc(s.name.toLowerCase())} ${ARR}</a></div></article>`).join('')}
</div></section>
${types.length ? `<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><p class="eyebrow">${esc(SVC['civil-work'].extraTitle)}</p><h2 class="h-l">Pools for every setting.</h2></div>
  <ul class="cn-types">${types.map((t, i) => `<li><small>${pad2(i + 1)}</small>${esc(t)}</li>`).join('')}</ul></div></section>` : ''}
${ctaBand('Start your swimming pool project.')}`;
}
function initConstruction(api) {
  if (!G()) return;
  gsap.fromTo('.cn-hero__img img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cn-hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo(splitWords($('.cn-h', root)), { yPercent: 115, rotate: -3 }, { yPercent: 0, rotate: 0, stagger: .06, duration: 1.3, ease: 'expo.out', delay: .2 });
  $$('.cn-stage', root).forEach((s, i) => {
    gsap.fromTo($('.cn-stage__img', s), { clipPath: i % 2 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: s, start: 'top 90%', end: 'top 45%', scrub: true } });
    gsap.fromTo($$('.cn-stage__t > *', s), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 70%' } });
  });
  gsap.fromTo('.cn-types li', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: { each: .08, grid: 'auto', from: 'start' }, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.cn-types', start: 'top 85%' } });
}

/* ---------------------------------------------------------------- stage */
const STAGE_FX = {
  'plan-design': ['t-blueprint', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }],
  excavation: ['t-earth', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }],
  concreting: ['t-rebar', { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }],
  'civil-work': ['t-shell', { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }],
  waterproofing: ['t-membrane', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }],
  'filling-testing': ['t-water', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }],
  'tiling-work': ['t-tile', null, null],
  'final-touches': ['t-finish', { scale: 1.35, filter: 'brightness(.35)' }, { scale: 1, filter: 'brightness(1)' }],
};
function stageHTML(s) {
  const i = SV.indexOf(s), prev = SV[i - 1], next = SV[i + 1];
  const cr = [['Home', '/'], ['Swimming Pool Construction', '/services/swimming-pool-construction'], [s.name, '/services/' + s.slug]];
  const fx = STAGE_FX[s.slug] || ['', null, null];
  return `
<section class="phero"><div class="wrap st-hero">
  <div>${crumbs(cr)}<p class="eyebrow">Stage ${pad2(i + 1)} of 08</p><h1 class="h-xl st-h" style="margin-top:22px">${esc(s.name)}</h1>
    ${s.intro.map(t => `<p class="lead">${esc(t)}</p>`).join('')}</div>
  <div class="st-frame ${fx[0]}">${img(s.img, `Swimming pool ${s.name.toLowerCase()} stage`, { eager: true, sizes: '(max-width:900px) 100vw, 50vw' })}
    ${G() && s.slug === 'tiling-work' ? `<div class="mosaic" aria-hidden="true">${'<i></i>'.repeat(48)}</div>` : ''}
    ${G() && s.slug === 'filling-testing' ? '<i class="wl" aria-hidden="true"></i>' : ''}</div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="sec-head"><p class="eyebrow">${esc(s.name)}</p><h2 class="h-l">${esc(s.listTitle || 'Key steps')}</h2></div>
  <div class="st-list">${(s.list || []).map((l, k) => `<article><b>${pad2(k + 1)}</b><h3>${esc(l[0])}</h3>${l[1] ? `<p>${esc(l[1])}</p>` : ''}</article>`).join('')}</div>
  ${s.extra && s.extra.length ? `<div style="margin-top:clamp(50px,6vw,90px)"><h2 class="h-m" style="margin-bottom:24px">${esc(s.extraTitle)}</h2><ul class="cn-types">${s.extra.map((t, k) => `<li><small>${pad2(k + 1)}</small>${esc(t)}</li>`).join('')}</ul></div>` : ''}
</div></section>
<nav class="wrap st-nav" aria-label="Construction stages">
  ${prev ? `<a href="/services/${prev.slug}"><small>← Previous stage</small><span>${esc(prev.name)}</span></a>` : `<a href="/services/swimming-pool-construction"><small>← Overview</small><span>Swimming Pool Construction</span></a>`}
  ${next ? `<a href="/services/${next.slug}"><small>Next stage →</small><span>${esc(next.name)}</span></a>` : `<a href="/contact"><small>Next →</small><span>Start your project</span></a>`}
</nav>
${ctaBand()}`;
}
function initStage(api, r) {
  if (!G()) return;
  const s = r.s, fx = STAGE_FX[s.slug];
  gsap.fromTo(splitWords($('.st-h', root)), { yPercent: 110 }, { yPercent: 0, stagger: .06, duration: 1.2, ease: 'expo.out', delay: .2 });
  const fr = $('.st-frame', root), im = $('img', fr);
  if (s.slug === 'tiling-work') gsap.to('.mosaic i', { autoAlpha: 0, scale: .4, duration: .6, ease: 'power2.out', stagger: { each: .025, from: 'random' }, delay: .3 });
  else if (s.slug === 'final-touches') gsap.fromTo(im, fx[1], { ...fx[2], duration: 2.2, ease: 'expo.out', delay: .2 });
  else gsap.fromTo(fr, fx[1], { ...fx[2], duration: 1.6, ease: 'expo.inOut', delay: .25 });
  if (s.slug === 'filling-testing') gsap.fromTo('.wl', { top: '100%' }, { top: '0%', duration: 1.6, ease: 'expo.inOut', delay: .25 });
  gsap.fromTo('.st-list article', { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.st-list', start: 'top 85%' } });
}

/* --------------------------------------------------------------- career */
const CAREER = [
  ['First Checkpoint', 'Share your details and the kind of role you are looking for through the application form below.'],
  ['Connection Call', 'This call acts as a Blue Aid touchpoint — an opportunity to connect and gather important information before moving forward to the formal interview stage.'],
  ['Fit Assessment', 'The formal interview serves as a crucial Blue Aid checkpoint — a moment to pause, evaluate fit, and decide if we move forward together.'],
  ['Opportunity Offer', 'Reaching the offer stage is the final Blue Aid milestone — with clarity gained, we extend an opportunity to the candidate best suited to move forward.'],
];
function careerHTML() {
  const cr = [['Home', '/'], ['Career', '/career']];
  return `
<section class="phero"><div class="wrap">${crumbs(cr)}<p class="eyebrow">Career</p>
  <h1 class="h-xl cr-h" style="margin-top:22px">Apply now for a job in the swimming pool industry.</h1>
  <p class="lead">No openings are listed on this page at the moment. You are welcome to send your details for future opportunities at Blue Aid Pool &amp; Spa.</p></div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><p class="eyebrow">Hiring process</p><h2 class="h-l">Four steps to joining Blue Aid.</h2></div>
  <div class="steps4">${CAREER.map((c, i) => `<article><b>${pad2(i + 1)}</b><h3>${esc(c[0])}</h3><p>${esc(c[1])}</p></article>`).join('')}</div></div></section>
<section class="sec light" style="padding-top:0" aria-labelledby="ap-h"><div class="wrap split">
  <div style="grid-column:1/span 4"><p class="eyebrow">Application</p><h2 id="ap-h" class="h-m" style="margin-top:20px">Send us your details.</h2></div>
  <div style="grid-column:6/-1">${formHTML({ id: 'cf', career: true, light: true })}</div>
</div></section>`;
}
function initCareer(api) {
  bindForm($('form', root), api);
  if (!G()) return;
  gsap.fromTo(splitWords($('.cr-h', root)), { yPercent: 110 }, { yPercent: 0, stagger: .04, duration: 1.2, ease: 'expo.out', delay: .2 });
  gsap.fromTo('.steps4 article', { rotateX: -85, autoAlpha: 0, transformOrigin: '50% 0%', transformPerspective: 900 }, { rotateX: 0, autoAlpha: 1, stagger: .16, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.steps4', start: 'top 80%' } });
}

/* ---------------------------------------------------------------- blogs */
function blogsHTML() {
  const cr = [['Home', '/'], ['Blogs', '/blogs']];
  const posts = BL.slice().sort((a, b) => b.date.localeCompare(a.date)), f = posts[0];
  return `
<section class="phero"><div class="wrap">${crumbs(cr)}<p class="eyebrow">Blogs</p><h1 class="h-xl bl-h" style="margin-top:22px">Blogs &amp; insights.</h1>
  <p class="lead">Guides on swimming pool equipment, construction, safety and care from the Blue Aid team.</p></div></section>
<section class="sec"><div class="wrap">
  <a class="bl-feat" href="/blogs/${f.slug}"><div class="bl-feat__img">${img(f.image, f.short, { sizes: '(max-width:900px) 100vw, 60vw' })}</div>
    <div style="display:grid;gap:18px"><time class="num" datetime="${f.date}">${fmtDate(f.date)}</time><h2 class="h-m">${esc(f.short)}</h2><p class="lead">${esc(trunc(f.excerpt, 220))}</p><span class="link">Read article ${ARR}</span></div></a>
  <div class="bl-grid">${posts.slice(1).map(p => `<a class="bl-card" href="/blogs/${p.slug}"><div class="bl-card__img">${img(p.image, p.short, { sizes: '(max-width:900px) 100vw, 45vw' })}</div><time class="num" datetime="${p.date}">${fmtDate(p.date)}</time><h2>${esc(p.short)}</h2><p>${esc(trunc(p.excerpt, 160))}</p></a>`).join('')}</div>
</div></section>`;
}
function initBlogs(api) {
  if (!G()) return;
  gsap.fromTo(splitWords($('.bl-h', root)), { yPercent: 110 }, { yPercent: 0, stagger: .06, duration: 1.2, ease: 'expo.out', delay: .2 });
  gsap.fromTo('.bl-feat__img img', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.bl-feat', start: 'top bottom', end: 'bottom top', scrub: true } });
  const cards = $$('.bl-card__img', root);
  gsap.set(cards, { clipPath: 'inset(0% 0% 100% 0%)' });
  ScrollTrigger.batch(cards, { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { clipPath: 'inset(0% 0% 0% 0%)', stagger: .15, duration: 1.4, ease: 'expo.inOut' }) });
}
function blogHTML(b) {
  const cr = [['Home', '/'], ['Blogs', '/blogs'], [b.short, '/blogs/' + b.slug]];
  let body = '', ul = false;
  b.blocks.forEach(([t, x]) => {
    if (t === 'li') { if (!ul) { body += '<ul>'; ul = true; } body += `<li>${esc(x)}</li>`; return; }
    if (ul) { body += '</ul>'; ul = false; }
    body += t === 'p' ? `<p>${esc(x)}</p>` : `<${t}>${esc(x)}</${t}>`;
  });
  if (ul) body += '</ul>';
  const rel = (b.related || []).map(h => { const s = h.split('/').pop(); const c = CAT[s]; return c ? [c.name, h] : SVC[s] ? [SVC[s].name, h] : h.includes('construction') ? ['Swimming Pool Construction', h] : null; }).filter(Boolean);
  const more = BL.filter(x => x !== b).slice(0, 3);
  return `
<div class="art-prog" aria-hidden="true"></div>
<article class="sec light" style="padding-top:calc(var(--hh) + clamp(30px,4vw,60px))"><div class="wrap">
  ${crumbs(cr)}
  <header style="max-width:1000px;margin-bottom:clamp(30px,4vw,56px)"><time class="num" datetime="${b.date}">${fmtDate(b.date)}</time><h1 class="h-l ar-h" style="margin-top:18px">${esc(b.title)}</h1></header>
  <div class="art">
    <div><div class="art__img">${img(b.image, b.short, { eager: true, sizes: '(max-width:900px) 100vw, 70vw' })}</div><div class="prose">${body}</div>
      <p style="margin-top:40px"><a class="btn btn--navy" href="/contact">Talk to Blue Aid ${ARR}</a></p></div>
    <aside>${rel.length ? `<div><h2>Related</h2>${rel.map(([n, h]) => `<a href="${h}">${esc(n)}</a>`).join('')}</div>` : ''}
      <div><h2>More blogs</h2>${more.map(m => `<a href="/blogs/${m.slug}">${esc(m.short)}</a>`).join('')}</div></aside>
  </div>
</div></article>`;
}
function initBlog(api) {
  if (!G()) return;
  gsap.fromTo('.art-prog', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.art .prose', start: 'top 60%', end: 'bottom bottom', scrub: true } });
  gsap.fromTo('.art__img', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', delay: .2 });
  $$('.art .prose h2', root).forEach(h => ScrollTrigger.create({ trigger: h, start: 'top 60%', end: 'bottom 40%', toggleClass: 'is-hl' }));
}

/* -------------------------------------------------------------- contact */
function contactHTML() {
  const cr = [['Home', '/'], ['Contact', '/contact']];
  const q = new URLSearchParams(location.search);
  const pr = P[q.get('product') || ''], ca = CAT[q.get('category') || ''];
  const msg = pr ? `I would like to enquire about: ${pr.name}` : ca ? `I would like to enquire about: ${ca.name}` : '';
  return `
<section class="phero"><div class="wrap">${crumbs(cr)}<p class="eyebrow">Contact us</p>
  <h1 class="h-xxl co-h" style="margin-top:22px">Ask us anything.</h1>
  <p class="lead">We are here to assist you regarding complete swimming pool services, including equipment and construction work.</p></div></section>
<section class="sec light"><div class="wrap contact__grid" style="margin-top:0">
  <div style="display:grid;gap:30px;align-content:start">
    <div class="offices">
      <article><p class="eyebrow">Gurugram</p><h2 class="h-s">Gurugram Branch</h2><p>Office No. 31, BM Plaza, Chakkarpur, near Sai Mandir, behind Sahara Mall, Sector 28, Gurugram, Haryana – 122002</p></article>
      <article><p class="eyebrow">Bengaluru</p><h2 class="h-s">Bengaluru Branch</h2><p>Survey No. 11/1, Site No. 5 &amp; 6, Main Road, Chikkabanavara, Bengaluru, Karnataka – 560090</p></article>
    </div>
    <div style="display:grid;gap:10px"><p class="eyebrow">Phone</p><div style="display:flex;flex-wrap:wrap;gap:6px 18px">${PHONES.map(p => `<a class="link" href="${telHref(p)}">${esc(p)}</a>`).join('')}</div></div>
    <div style="display:grid;gap:10px"><p class="eyebrow">Email</p><a class="link" href="mailto:${EMAIL}">${EMAIL}</a></div>
    <div style="display:grid;gap:10px"><p class="eyebrow">Hours</p><p>Weekdays 09:00 – 18:00 · Sunday closed</p></div>
  </div>
  <div>${formHTML({ id: 'cp', light: true, msg })}</div>
</div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div class="map" style="--mbg:url('${small(M.poolbg)}')">
  <button type="button" data-map>Load Google Map — Gurugram office</button></div></div></section>`;
}
function initContact(api) {
  bindForm($('form', root), api);
  const mb = $('[data-map]', root);
  api.on(mb, 'click', () => {
    const f = document.createElement('iframe');
    f.src = D.mapSrc; f.title = 'Blue Aid Gurugram office on Google Maps'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    mb.replaceWith(f);
  });
  if (!G()) return;
  const w = splitWords($('.co-h', root));
  gsap.fromTo(w, { y: i => 80 + i * 40, autoAlpha: 0, rotate: i => (i % 2 ? 6 : -6) }, { y: 0, autoAlpha: 1, rotate: 0, stagger: .1, duration: 1.5, ease: 'expo.out', delay: .2 });
  gsap.fromTo('.offices article', { scale: .94, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, stagger: .12, duration: 1.1, ease: 'expo.out', delay: .4 });
}

/* ------------------------------------------------------------------ 404 */
function nfHTML() {
  return `<section class="nf"><div style="display:grid;gap:26px;justify-items:center"><b aria-hidden="true" class="nf-n">404</b>
    <h1 class="h-l">This page has drained away.</h1><p class="lead" style="max-width:48ch">The page you are looking for doesn’t exist or has moved. Try one of these instead.</p>
    <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center"><a class="btn btn--aqua" href="/">Back to home ${ARR}</a><a class="btn btn--ghost" href="/products">Products</a><a class="btn btn--ghost" href="/contact">Contact</a></div></div></section>`;
}
function initNf() {
  if (!G()) return;
  gsap.fromTo('.nf-n', { yPercent: 40, autoAlpha: 0, letterSpacing: '0.2em' }, { yPercent: 0, autoAlpha: 1, letterSpacing: '-0.07em', duration: 1.8, ease: 'expo.out' });
  gsap.to('.nf-n', { y: -14, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
}

/* ======================================================================
   ROUTES & SEO
   ====================================================================== */
const ORG_ID = SITE + '/#organization';
const LOGO = SITE + '/assets/brand/blue-aid-logo.png';
const VIEWS = {
  home: { html: homeHTML, init: initHome, meta: () => ({
    title: 'Swimming Pool Equipment Manufacturers & Suppliers in India | Blue Aid',
    desc: 'Blue Aid Pool & Spa offers complete swimming pool solutions with premium swimming pool products, swimming pool equipment & end-to-end pool construction.',
    image: abs(M.pumphouse),
    ld: [{ '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: BRAND, publisher: { '@id': ORG_ID } },
      { '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] }) },
  about: { html: aboutHTML, init: initAbout, meta: () => ({ title: 'About Blue Aid Pool & Spa | Swimming Pool Equipment & Construction', desc: sent(KNOWN[0], 1).slice(0, 158), image: abs(M.range), crumbs: [['Home', '/'], ['About Us', '/about']], ld: [{ '@type': 'AboutPage', url: SITE + '/about', name: 'About Blue Aid Pool & Spa', about: { '@id': ORG_ID } }] }) },
  why: { html: whyHTML, init: initWhy, meta: () => ({ title: 'Why Choose Blue Aid | Swimming Pool Equipment & Construction', desc: 'We combine expertise, commitment, and innovation to deliver superior swimming pool equipment and construction solutions — trusted expertise, quality and customer satisfaction.', image: abs(M.ring), crumbs: [['Home', '/'], ['About Us', '/about'], ['Why Choose Us', '/why-choose-us']] }) },
  products: { html: productsHTML, init: initProducts, meta: () => ({ title: 'Swimming Pool Equipment & Products | Blue Aid Pool & Spa', desc: 'Explore swimming pool filters, pumps, lights, chemicals, gratings, cleaning equipment, ladders, fittings, heaters, covers, furniture and life saving equipment from Blue Aid.', image: abs(M.range), crumbs: [['Home', '/'], ['Products', '/products']],
    ld: [{ '@type': 'ItemList', name: 'Swimming pool equipment categories', itemListElement: CATS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: SITE + '/products/' + c.slug })) }] }) },
  cat: { html: r => catHTML(r.c), init: initCat, meta: r => ({ title: r.c.title, desc: r.c.desc, image: abs(r.c.img), crumbs: [['Home', '/'], ['Products', '/products'], [r.c.name, '/products/' + r.c.slug]],
    ld: [{ '@type': 'CollectionPage', name: r.c.name, url: SITE + '/products/' + r.c.slug, mainEntity: { '@type': 'ItemList', itemListElement: r.c.products.map((s, i) => P[s] && ({ '@type': 'ListItem', position: i + 1, name: P[s].name, url: SITE + prodHref(P[s]) })).filter(Boolean) } }] }) },
  prod: { html: r => prodHTML(r.c, r.pr), init: initProd, meta: r => ({ title: r.pr.title, desc: r.pr.desc, image: abs(r.pr.img), type: 'product', crumbs: [['Home', '/'], ['Products', '/products'], [r.c.name, '/products/' + r.c.slug], [r.pr.name, prodHref(r.pr)]],
    ld: [{ '@type': 'Product', name: r.pr.name, description: r.pr.desc, image: abs(r.pr.img), url: SITE + prodHref(r.pr), category: r.c.name, brand: { '@type': 'Brand', name: 'Blue Aid' } }] }) },
  construction: { html: constructionHTML, init: initConstruction, meta: () => ({ title: 'Swimming Pool Construction | Pool Builders | Blue Aid Pool & Spa', desc: 'Looking for reliable swimming pool builders? Blue Aid Pool & Spa delivers complete swimming pool construction, civil work, and manufacturing solutions.', image: abs(SVC['final-touches'].img), crumbs: [['Home', '/'], ['Swimming Pool Construction', '/services/swimming-pool-construction']],
    ld: [{ '@type': 'Service', name: 'Swimming Pool Construction', serviceType: 'Swimming pool construction', description: CN_INTRO[0], provider: { '@id': ORG_ID }, url: SITE + '/services/swimming-pool-construction',
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Swimming pool construction stages', itemListElement: SV.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: SITE + '/services/' + s.slug } })) } }] }) },
  stage: { html: r => stageHTML(r.s), init: initStage, meta: r => ({ title: r.s.title, desc: r.s.desc, image: abs(r.s.img), crumbs: [['Home', '/'], ['Swimming Pool Construction', '/services/swimming-pool-construction'], [r.s.name, '/services/' + r.s.slug]],
    ld: [{ '@type': 'Service', name: r.s.name, serviceType: 'Swimming pool ' + r.s.name.toLowerCase(), description: r.s.desc, provider: { '@id': ORG_ID }, url: SITE + '/services/' + r.s.slug }] }) },
  career: { html: careerHTML, init: initCareer, meta: () => ({ title: 'Apply Now To Get Job In Swimming Pool Industry | Blue Aid', desc: 'Build your career in the swimming pool industry with Blue Aid Pool & Spa. Learn about our four-step hiring process and send us your details.', image: abs(M.pumphouse), crumbs: [['Home', '/'], ['Career', '/career']] }) },
  blogs: { html: blogsHTML, init: initBlogs, meta: () => ({ title: 'Blogs | Swimming Pool Equipment & Construction Insights | Blue Aid', desc: 'Read Blue Aid blogs on swimming pool equipment, pool construction, overflow gratings, pool safety and why quality pool products matter.', image: abs(BL[0].image), crumbs: [['Home', '/'], ['Blogs', '/blogs']],
    ld: [{ '@type': 'Blog', name: 'Blue Aid Blogs', url: SITE + '/blogs', publisher: { '@id': ORG_ID } }] }) },
  blog: { html: r => blogHTML(r.b), init: initBlog, meta: r => ({ title: r.b.title.length > 62 ? r.b.short + ' | Blue Aid' : r.b.title + ' | Blue Aid', desc: r.b.desc, image: abs(r.b.image), type: 'article', crumbs: [['Home', '/'], ['Blogs', '/blogs'], [r.b.short, '/blogs/' + r.b.slug]],
    ld: [{ '@type': 'BlogPosting', headline: r.b.title.slice(0, 110), description: r.b.desc, image: abs(r.b.image), datePublished: r.b.date, dateModified: r.b.date, mainEntityOfPage: SITE + '/blogs/' + r.b.slug, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID } }] }) },
  contact: { html: contactHTML, init: initContact, meta: () => ({ title: 'Contact Blue Aid Pool & Spa | Gurugram & Bengaluru', desc: 'Contact Blue Aid Pool & Spa for swimming pool equipment and construction. Call +91-9257040036 or email laxmi_enterprises2000@yahoo.com. Offices in Gurugram and Bengaluru.', image: abs(M.poolbg), crumbs: [['Home', '/'], ['Contact', '/contact']],
    ld: [{ '@type': 'ContactPage', url: SITE + '/contact', about: { '@id': ORG_ID } }] }) },
  404: { html: nfHTML, init: initNf, meta: () => ({ title: 'Page Not Found | Blue Aid Pool & Spa', desc: 'The page you are looking for could not be found.', robots: 'noindex, follow', nocanon: true }) },
};

function norm(p) {
  try { p = decodeURIComponent(p); } catch (e) {}
  p = p.replace(/\/{2,}/g, '/').replace(/\/index(\.html?|\.php)?$/i, '/');
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p.toLowerCase() || '/';
}
function aliasOf(p) {
  if (D.alias[p]) return D.alias[p];
  let m;
  if ((m = p.match(/^\/blog\/([^/]+)$/))) return BLOG[m[1]] ? '/blogs/' + m[1] : '/blogs';
  if ((m = p.match(/^\/service\/([^/]+)$/))) return '/services/swimming-pool-construction';
  if ((m = p.match(/^\/category\/([^/]+)$/))) return '/products';
  return null;
}
function match(p) {
  if (p === '/') return { v: 'home' };
  const s = p.split('/').filter(Boolean);
  if (s.length === 1 && s[0] === 'about') return { v: 'about' };
  if (s.length === 1 && s[0] === 'why-choose-us') return { v: 'why' };
  if (s[0] === 'products') {
    if (s.length === 1) return { v: 'products' };
    const c = CAT[s[1]];
    if (c && s.length === 2) return { v: 'cat', c };
    if (c && s.length === 3 && P[s[2]] && P[s[2]].cat === c.slug) return { v: 'prod', c, pr: P[s[2]] };
  }
  if (s[0] === 'services' && s.length === 2) {
    if (s[1] === 'swimming-pool-construction') return { v: 'construction' };
    if (SVC[s[1]]) return { v: 'stage', s: SVC[s[1]] };
  }
  if (s.length === 1 && s[0] === 'career') return { v: 'career' };
  if (s[0] === 'blogs') { if (s.length === 1) return { v: 'blogs' }; if (s.length === 2 && BLOG[s[1]]) return { v: 'blog', b: BLOG[s[1]] }; }
  if (s.length === 1 && s[0] === 'contact') return { v: 'contact' };
  return { v: '404' };
}

function setMeta(m, p) {
  const set = (sel, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); const k = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/); el.setAttribute(k[1], k[2]); document.head.appendChild(el); } el.setAttribute(attr, val); };
  const url = SITE + (p === '/' ? '/' : p);
  document.title = m.title;
  set('meta[name="description"]', 'content', m.desc);
  set('meta[name="robots"]', 'content', m.robots || 'index, follow, max-image-preview:large');
  const can = document.head.querySelector('link[rel="canonical"]');
  if (m.nocanon) { can && can.remove(); } else set('link[rel="canonical"]', 'href', url);
  set('meta[property="og:title"]', 'content', m.title);
  set('meta[property="og:description"]', 'content', m.desc);
  set('meta[property="og:url"]', 'content', url);
  set('meta[property="og:type"]', 'content', m.type === 'article' ? 'article' : m.type === 'product' ? 'product' : 'website');
  set('meta[property="og:image"]', 'content', m.image || abs(M.pumphouse));
  set('meta[name="twitter:title"]', 'content', m.title);
  set('meta[name="twitter:description"]', 'content', m.desc);
  set('meta[name="twitter:image"]', 'content', m.image || abs(M.pumphouse));
  const graph = (m.ld || []).slice();
  if (m.crumbs) graph.push(crumbLD(m.crumbs));
  const ld = document.getElementById('ld-page');
  ld.textContent = graph.length ? JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) : '';
}

/* ======================================================================
   PAGE LIFECYCLE, ROUTER
   ====================================================================== */
let page = null, curPath = null, curKey = null, busy = false, pending = null, firstRender = true;
let lenis = null;
let markLoaded; const loaded = new Promise(r => (markLoaded = r));
const POS = (() => { try { return JSON.parse(sessionStorage.getItem('ba-pos') || '{}'); } catch (e) { return {}; } })();
const savePos = () => { if (!curKey) return; POS[curKey] = scrollY; try { sessionStorage.setItem('ba-pos', JSON.stringify(POS)); } catch (e) {} };
const newKey = () => 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

function mount(r) {
  const V = VIEWS[r.v];
  root.innerHTML = V.html(r);
  const ac = new AbortController(), cleanups = [];
  const api = { sig: ac.signal, on: (t, e, f, o) => t && t.addEventListener(e, f, { ...(o || {}), signal: ac.signal }), add: f => typeof f === 'function' && cleanups.push(f) };
  let ctx = null;
  const run = () => {
    try { V.init && V.init(api, r); } catch (e) { console.error(e); }
    try { pageCommon(api); } catch (e) { console.error(e); }
  };
  if (window.gsap) ctx = gsap.context(run, root); else run();
  page = { ac, cleanups, ctx };
}
function unmount() {
  if (!page) return;
  page.ac.abort();
  page.cleanups.forEach(f => { try { f(); } catch (e) {} });
  if (page.ctx) page.ctx.revert();
  if (window.ScrollTrigger) ScrollTrigger.getAll().forEach(t => t.kill());
  html.classList.remove('no-anim');
  page = null;
}
function pageCommon(api) {
  $$('.magnetic', root).forEach(el => magnet(el, api));
  if (!G()) return;
  const f = $('.ftr');
  gsap.fromTo('.ftr__line', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'top 40%', scrub: true } });
  gsap.fromTo('.ftr__in', { yPercent: -18 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.fromTo('.ftr__big', { xPercent: 12 }, { xPercent: -4, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom bottom', scrub: true } });
}
function magnet(el, api) {
  if (!FINE || !G()) return;
  const qx = gsap.quickTo(el, 'x', { duration: .6, ease: 'power3' }), qy = gsap.quickTo(el, 'y', { duration: .6, ease: 'power3' });
  api.on(el, 'pointermove', e => { const b = el.getBoundingClientRect(); qx((e.clientX - b.left - b.width / 2) * .3); qy((e.clientY - b.top - b.height / 2) * .4); });
  api.on(el, 'pointerleave', () => { qx(0); qy(0); });
}

function jump(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  window.scrollTo(0, y);
}
function scrollToHash(h) {
  const el = h && h.length > 1 && document.getElementById(decodeURIComponent(h.slice(1)));
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
}

function veil(dir, label) {
  return new Promise(res => {
    if (!G()) return res();
    const v = $('#veil'), ps = $$('.veil__p', v);
    if (dir === 'in') {
      $('.veil__t', v).innerHTML = label ? `<small>Blue Aid</small>${esc(label)}` : '';
      v.style.pointerEvents = 'auto';
      gsap.set(ps, { y: 0, yPercent: 105 });
      gsap.to(ps, { yPercent: 0, duration: .75, ease: 'expo.inOut', stagger: .09, onComplete: res });
    } else {
      gsap.to(ps.slice().reverse(), { yPercent: -110, duration: .85, ease: 'expo.inOut', stagger: .07, onComplete: () => { v.style.pointerEvents = 'none'; res(); } });
    }
  });
}
const labelFor = r => ({ home: 'Home', about: 'About Us', why: 'Why Choose Us', products: 'Products', cat: r.c && r.c.name, prod: r.pr && r.pr.name, construction: 'Swimming Pool Construction', stage: r.s && r.s.name, career: 'Career', blogs: 'Blogs', blog: r.b && r.b.short, contact: 'Contact', 404: 'Page not found' }[r.v]);

async function render(p, o = {}) {
  if (busy) { pending = [p, o]; return; }
  busy = true;
  const r = match(p);
  closeMenus();
  const animate = !firstRender && !o.instant;
  if (animate) await veil('in', labelFor(r));
  unmount();
  setMeta(VIEWS[r.v].meta(r), p);
  curPath = p;
  setActiveNav(p);
  $('.hdr').classList.toggle('is-solid', r.v === 'prod' || r.v === 'blog');
  jump(0);
  mount(r);
  if (window.ScrollTrigger) ScrollTrigger.refresh();
  if (o.y != null) jump(o.y);
  else if (o.hash) setTimeout(() => scrollToHash(o.hash), animate ? 400 : 60);
  if (!firstRender) { const h1 = $('h1', root); if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); } }
  $('#route-announcer').textContent = document.title;
  firstRender = false;
  if (animate) await veil('out');
  busy = false;
  if (pending) { const [pp, oo] = pending; pending = null; render(pp, oo); }
}

function go(href, o = {}) {
  const u = new URL(href, location.href);
  let p = norm(u.pathname), replace = !!o.replace;
  const a = aliasOf(p); if (a) { p = a; replace = true; }
  if (p === curPath && u.search === location.search && !o.force) {
    if (u.hash) { history.replaceState(history.state, '', p + u.search + u.hash); scrollToHash(u.hash); }
    else { if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); }
    return;
  }
  savePos();
  curKey = newKey();
  history[replace ? 'replaceState' : 'pushState']({ k: curKey }, '', p + u.search + u.hash);
  render(p, { hash: u.hash });
}

document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
  const href = a.getAttribute('href');
  if (!href || /^(mailto:|tel:|javascript:)/i.test(href)) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || /\.(webp|png|jpe?g|svg|xml|txt|pdf|mp4|json)$/i.test(u.pathname)) return;
  e.preventDefault();
  if (u.pathname === location.pathname && u.search === location.search && u.hash) { history.replaceState(history.state, '', u.hash); scrollToHash(u.hash); closeMenus(); return; }
  go(u.pathname + u.search + u.hash);
});
addEventListener('popstate', e => {
  savePos();
  const k = e.state && e.state.k;
  curKey = k || newKey();
  if (!k) history.replaceState({ k: curKey }, '');
  const p = norm(location.pathname);
  if (p === curPath) { if (location.hash) scrollToHash(location.hash); return; }
  render(p, { y: POS[curKey] || 0 });
});

/* ======================================================================
   GLOBAL UI
   ====================================================================== */
const hdr = $('.hdr');
function setActiveNav(p) {
  $$('.nav a[href], .drawer a[href]').forEach(a => {
    const h = a.getAttribute('href');
    if (h === p) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  $$('.nav__i').forEach(it => {
    const sec = it.dataset.sec;
    const on = sec && (sec === 'about' ? p === '/about' || p === '/why-choose-us' : p.startsWith('/' + sec));
    const l = $('.nav__l', it);
    if (l && it.classList.contains('has-dd')) l.classList.toggle('is-current', !!on);
  });
}
/* after a route change the pointer may still rest over the nav; ignore hover until it really moves */
let hoverOK = true, lastPX = -1, lastPY = -1;
document.addEventListener('pointermove', e => {
  if (e.clientX === lastPX && e.clientY === lastPY) return;
  lastPX = e.clientX; lastPY = e.clientY; hoverOK = true;
}, { passive: true });
function closeMenus() {
  hoverOK = false;
  $$('.nav__i.is-open').forEach(it => { it.classList.remove('is-open'); const b = $('.nav__l', it); b && b.setAttribute('aria-expanded', 'false'); });
  hdr.classList.remove('is-open');
  if (document.body.classList.contains('is-drawer')) toggleDrawer(false);
}
function initHeader() {
  let last = scrollY, tick = false;
  const onS = () => {
    tick = false;
    const y = scrollY;
    hdr.classList.toggle('is-scrolled', y > 40);
    const hide = y > last + 4 && y > 500 && !hdr.classList.contains('is-open') && !document.body.classList.contains('is-drawer');
    if (hide) hdr.classList.add('is-hidden'); else if (y < last - 4 || y < 500) hdr.classList.remove('is-hidden');
    last = y;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onS); } }, { passive: true });
  onS();
  hdr.addEventListener('focusin', () => hdr.classList.remove('is-hidden'));

  const items = $$('.nav__i.has-dd');
  items.forEach(it => {
    const btn = $('.nav__l', it); let t, hoverAt = 0;
    const open = () => {
      clearTimeout(t);
      if (!it.classList.contains('is-open')) hoverAt = performance.now();
      items.forEach(o => { if (o !== it) { o.classList.remove('is-open'); $('.nav__l', o).setAttribute('aria-expanded', 'false'); } });
      hdr.style.setProperty('--mega-top', hdr.getBoundingClientRect().bottom + 'px');
      document.documentElement.style.setProperty('--mega-top', hdr.getBoundingClientRect().bottom + 'px');
      it.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); hdr.classList.add('is-open');
    };
    const close = () => { it.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); if (!$('.nav__i.is-open')) hdr.classList.remove('is-open'); };
    if (FINE) { it.addEventListener('mouseenter', () => hoverOK && open()); it.addEventListener('mouseleave', () => { t = setTimeout(close, 160); }); }
    /* a mouse click right after hover-open must not immediately close the panel */
    btn.addEventListener('click', e => (it.classList.contains('is-open') && (e.detail === 0 || performance.now() - hoverAt > 450) ? close() : open()));
    it.addEventListener('keydown', e => {
      if (e.key === 'Escape') { close(); btn.focus(); }
      if (e.key === 'ArrowDown' && document.activeElement === btn) { e.preventDefault(); open(); const f = $('.dd a, .mega a', it); f && f.focus(); }
    });
    it.addEventListener('focusout', e => { if (!it.contains(e.relatedTarget)) close(); });
  });

  /* mega menu preview — double-buffered image reveal */
  const prev = $('.mega__prev');
  if (prev) {
    const imgs = $$('img', prev), cap = $('figcaption', prev); let on = 0;
    $$('.mega a[data-img]').forEach(a => {
      const show = () => {
        const src = a.dataset.img; if (imgs[on].getAttribute('src') === src) return;
        const nx = imgs[1 - on];
        nx.onload = () => { imgs[on].classList.remove('is-on'); nx.classList.add('is-on'); on = 1 - on; cap.textContent = a.dataset.name; };
        nx.alt = a.dataset.name; nx.src = src;
      };
      a.addEventListener('mouseenter', show); a.addEventListener('focus', show);
    });
  }
}
function toggleDrawer(force) {
  const open = force != null ? force : !document.body.classList.contains('is-drawer');
  document.body.classList.toggle('is-drawer', open);
  const b = $('.burger'); b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  root.inert = open; $('.ftr').inert = open;
  $('.drawer').inert = !open;
  if (open) { lenis && lenis.stop(); document.body.classList.add('is-locked'); hdr.classList.remove('is-hidden'); setTimeout(() => { const f = $('.drawer a, .drawer button'); f && f.focus(); }, 300); }
  else { lenis && lenis.start(); document.body.classList.remove('is-locked'); }
}
function initDrawer() {
  const d = $('.drawer'); d.inert = true;
  $('.burger').addEventListener('click', () => toggleDrawer());
  $$('.drawer__row[aria-controls]').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', String(open)); document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-open', open);
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('is-drawer')) { toggleDrawer(false); $('.burger').focus(); }
    if (e.key === 'Tab' && document.body.classList.contains('is-drawer')) {
      const f = [$('.burger')].concat($$('.drawer a, .drawer button').filter(x => x.offsetParent !== null));
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    }
  });
  addEventListener('resize', () => { if (innerWidth > 1180 && document.body.classList.contains('is-drawer')) toggleDrawer(false); });
}
function initCursor() {
  if (!FINE || RM || !window.gsap) return;
  html.classList.add('has-cursor');
  const c = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), lab = $('.cursor__ring span');
  const dx = gsap.quickTo(dot, 'x', { duration: .08 }), dy = gsap.quickTo(dot, 'y', { duration: .08 });
  const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
  gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: innerWidth / 2, y: innerHeight / 2 });
  addEventListener('pointermove', e => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); c.classList.remove('is-hidden'); }, { passive: true });
  html.addEventListener('mouseleave', () => c.classList.add('is-hidden'));
  document.addEventListener('pointerover', e => {
    const v = e.target.closest('.pcard, .feat, .bl-card, .bl-feat, .gal__fig, .explore__stage');
    const l = e.target.closest('a, button, input, select, textarea, label, [role="tab"]');
    c.classList.toggle('is-view', !!v); c.classList.toggle('is-link', !v && !!l);
    lab.textContent = v ? (v.classList.contains('gal__fig') ? 'Look' : 'View') : '';
  });
}
function initLenis() {
  if (RM || !FINE || !window.Lenis || !window.gsap) return;
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
function initLoader() {
  const ld = $('#loader');
  const minT = new Promise(r => setTimeout(r, RM ? 200 : 1300));
  const fonts = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1500))]);
  const heroImg = $('.hero__video', root) ? Promise.race([videoReady, new Promise(r => setTimeout(r, 3500))]) : Promise.resolve();
  Promise.all([minT, fonts, heroImg]).then(() => {
    html.classList.add('is-loaded');
    const done = () => { ld.remove(); markLoaded(); window.ScrollTrigger && ScrollTrigger.refresh(); };
    if (G()) gsap.timeline({ onComplete: done })
      .to('.ld__inner', { y: -40, autoAlpha: 0, duration: .6, ease: 'power3.in' })
      .to(ld, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=.15');
    else { ld.style.transition = 'opacity .4s'; ld.style.opacity = '0'; setTimeout(done, 400); }
  });
}

/* floating back-to-top with scroll-progress ring */
function initToTop() {
  const b = $('.totop'); if (!b) return;
  const bar = $('.totop__bar', b), L = 150.8;
  let on = false, tick = false, going = false;
  const update = () => {
    tick = false;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const y = scrollY, p = Math.min(1, Math.max(0, y / max));
    bar.style.strokeDashoffset = (L * (1 - p)).toFixed(1);
    const show = y > innerHeight * .7;
    if (show !== on) { on = show; b.classList.toggle('is-on', on); b.tabIndex = on ? 0 : -1; b.setAttribute('aria-hidden', String(!on)); }
    if (going && y < 4) { going = false; b.classList.remove('is-go'); }
  };
  const req = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  b.addEventListener('click', () => {
    going = true; b.classList.add('is-go');
    if (lenis) lenis.scrollTo(0, { duration: Math.min(2.2, 0.9 + scrollY / 6000), easing: t => 1 - Math.pow(1 - t, 4) });
    else if (RM) window.scrollTo(0, 0);
    else {
      const y0 = scrollY, d = Math.min(1900, 800 + y0 / 8), t0 = performance.now();
      let stop = false;
      const cancel = () => { stop = true; };
      addEventListener('wheel', cancel, { once: true, passive: true }); addEventListener('touchstart', cancel, { once: true, passive: true });
      const step = t => {
        if (stop) return;
        const k = Math.min(1, (t - t0) / d);
        window.scrollTo(0, y0 * (1 - (1 - Math.pow(1 - k, 4))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    setTimeout(() => { going = false; b.classList.remove('is-go'); b.blur(); }, 2200);
  });
  update();
}

/* layout refresh when content height changes (images, fonts, accordions) */
function initRefresh() {
  if (!window.ScrollTrigger) return;
  let lastH = 0, t;
  const ro = new ResizeObserver(() => {
    const h = document.body.scrollHeight;
    if (Math.abs(h - lastH) < 4) return;
    clearTimeout(t); t = setTimeout(() => { ScrollTrigger.refresh(); lastH = document.body.scrollHeight; }, 250);
  });
  ro.observe(document.body);
  let bp = isMob();
  addEventListener('resize', () => {
    const now = isMob();
    if (now !== bp) { bp = now; clearTimeout(t); t = setTimeout(() => render(curPath, { instant: true, y: scrollY }), 200); }
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ================================================================ boot */
function boot() {
  history.scrollRestoration = 'manual';
  if (window.gsap && window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
  if (RM || !window.gsap) html.classList.add('reduced');
  initLenis(); initHeader(); initDrawer(); initCursor(); initRefresh(); initToTop();
  const keepApi = { on: (t, e, f, o) => t && t.addEventListener(e, f, o), add() {} };
  $$('.hdr .magnetic').forEach(el => magnet(el, keepApi));
  let p = norm(location.pathname);
  const a = aliasOf(p);
  curKey = (history.state && history.state.k) || newKey();
  if (a) { p = a; }
  history.replaceState({ k: curKey }, '', p + location.search + location.hash);
  const y = POS[curKey];
  render(p, { hash: location.hash, y: y || null }).then(initLoader);
  addEventListener('pagehide', savePos);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
