"use strict";
/* =========================================================
   GEOMETRÍA: formas, posiciones, series, polígonos, líneas,
   cuerpos, simetría y el robot (recorridos en cuadrícula)
   ========================================================= */
const GEO = (() => {
  const EXT = {};   // actividades de 3.º a 6.º (geometria2.js): { make(i,n) → ejercicio con key, show(it,ctx,title) }
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rint = (a, b) => Math.floor(rnd(a, b + 1));
  const rpick = a => a[Math.floor(Math.random() * a.length)];
  const rshuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const f1 = n => Math.round(n * 10) / 10;
  const COL = ["#E53935", "#1E88E5", "#43A047", "#FBC02D", "#8E24AA", "#FB8C00", "#00ACC1", "#EC407A"];
  const DARK = c => ({ "#FBC02D": "#C49000" }[c] || "#0003");

  /* ---------- Formas planas ---------- */
  const NAMES = { circulo: "círculo", cuadrado: "cuadrado", triangulo: "triángulo", rectangulo: "rectángulo", pentagono: "pentágono", hexagono: "hexágono", octogono: "octógono" };
  const SIDES = { triangulo: 3, cuadrado: 4, rectangulo: 4, pentagono: 5, hexagono: 6, octogono: 8 };
  // Puntos de un polígono regular (o algo irregular) de n lados
  function regular(n, jitter = 0) {
    const a0 = -Math.PI / 2 + (n % 2 ? 0 : Math.PI / n);
    return Array.from({ length: n }, (_, i) => { const a = a0 + i * 2 * Math.PI / n + (jitter ? rnd(-jitter, jitter) * Math.PI / n : 0); const r = jitter ? rnd(.78, 1) : 1; return [Math.cos(a) * r, Math.sin(a) * r]; });
  }
  const rot = (pts, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [x * c - y * s, x * s + y * c]); };
  // Ajusta los puntos a un cuadro de lado «size» centrado en (50,50)
  function fit(pts, size = 80) {
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const w = Math.max(...xs) - Math.min(...xs), hgt = Math.max(...ys) - Math.min(...ys), k = size / Math.max(w, hgt);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    return pts.map(([x, y]) => [f1(50 + (x - cx) * k), f1(50 + (y - cy) * k)]);
  }
  // Puntos de cada forma (variados: tamaño, giro y proporciones)
  function shapePts(kind, o = {}) {
    const size = o.size || 80;
    if (kind === "cuadrado") return fit(rot([[-1, -1], [1, -1], [1, 1], [-1, 1]], o.rot ?? rnd(-12, 12)), size);
    if (kind === "rectangulo") { const r = o.ratio || rnd(1.7, 2.3); return fit(rot([[-r, -1], [r, -1], [r, 1], [-r, 1]], o.rot ?? (rpick([0, 0, 90]) + rnd(-10, 10))), size); }
    if (kind === "triangulo") {
      const v = o.variant || rpick(["equi", "rect", "alto", "esc"]);
      const base = { equi: [[0, -1], [.95, .65], [-.95, .65]], rect: [[-1, -1], [-1, 1], [1, 1]], alto: [[0, -1.4], [.6, .8], [-.6, .8]], esc: [[-.3, -1], [1.1, .8], [-1, .8]] }[v];
      return fit(rot(base, o.rot ?? (rpick([0, 0, 0, 180, 90, -90]) + rnd(-15, 15))), size);
    }
    const n = SIDES[kind] || o.n || 5;
    return fit(rot(regular(n, o.jitter || 0), o.rot ?? rnd(-15, 15)), size);
  }
  const ptsStr = pts => pts.map(p => p.join(",")).join(" ");
  function shapeSVG(kind, o = {}) {
    const fill = o.fill || rpick(COL), size = o.size || 80, cls = o.cls || "g-svg";
    const stroke = o.stroke || DARK(fill), sw = o.sw ?? 3;
    let body;
    if (kind === "circulo") body = `<circle cx="50" cy="50" r="${f1(size / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
    else body = `<polygon points="${ptsStr(o.pts || shapePts(kind, o))}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
  }

  /* ---------- Objetos con forma (Infantil: ¿Qué forma tiene?) ---------- */
  const OBJ = [
    { k: "reloj", art: "el", f: "circulo", svg: `<circle cx="50" cy="50" r="42" fill="#fff" stroke="#5A4A7A" stroke-width="7"/>${[0, 90, 180, 270].map(a => `<line x1="50" y1="14" x2="50" y2="21" stroke="#5A4A7A" stroke-width="4" transform="rotate(${a} 50 50)"/>`).join("")}<line x1="50" y1="50" x2="50" y2="26" stroke="#333" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="68" y2="56" stroke="#E53935" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#333"/>` },
    { k: "moneda", art: "la", f: "circulo", svg: `<circle cx="50" cy="50" r="40" fill="#F4C430" stroke="#C99A16" stroke-width="5"/><circle cx="50" cy="50" r="29" fill="none" stroke="#C99A16" stroke-width="3"/><text x="50" y="62" text-anchor="middle" font-size="34" font-weight="700" fill="#A87C0C" font-family="Andika,sans-serif">1</text>` },
    { k: "galleta", art: "la", f: "circulo", svg: `<circle cx="50" cy="50" r="40" fill="#D9A15B" stroke="#B37A35" stroke-width="4"/>${[[35, 35], [60, 30], [65, 58], [40, 64], [52, 47], [28, 52]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#5D3A1A"/>`).join("")}` },
    { k: "rueda", art: "la", f: "circulo", svg: `<circle cx="50" cy="50" r="42" fill="#333"/><circle cx="50" cy="50" r="24" fill="#BDBDBD"/><circle cx="50" cy="50" r="7" fill="#757575"/>` },
    { k: "plato", art: "el", f: "circulo", svg: `<circle cx="50" cy="50" r="42" fill="#fff" stroke="#9FB8D0" stroke-width="4"/><circle cx="50" cy="50" r="28" fill="none" stroke="#C9D8E6" stroke-width="3"/>` },
    { k: "ventana", art: "la", f: "cuadrado", svg: `<rect x="14" y="14" width="72" height="72" fill="#A9DCF7" stroke="#8B5A2B" stroke-width="7"/><line x1="50" y1="14" x2="50" y2="86" stroke="#8B5A2B" stroke-width="5"/><line x1="14" y1="50" x2="86" y2="50" stroke="#8B5A2B" stroke-width="5"/>` },
    { k: "dado", art: "el", f: "cuadrado", svg: `<rect x="14" y="14" width="72" height="72" rx="10" fill="#fff" stroke="#444" stroke-width="5"/>${[[32, 32], [68, 32], [50, 50], [32, 68], [68, 68]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#333"/>`).join("")}` },
    { k: "cuadro", art: "el", f: "cuadrado", svg: `<rect x="14" y="14" width="72" height="72" fill="#C4E6FF" stroke="#B07A3C" stroke-width="8"/><circle cx="64" cy="36" r="8" fill="#FBC02D"/><path d="M18 82 L42 52 L58 70 L68 60 L82 82 Z" fill="#66BB6A"/>` },
    { k: "azulejo", art: "el", f: "cuadrado", svg: `<rect x="14" y="14" width="72" height="72" fill="#1E6FC4" stroke="#164E8A" stroke-width="4"/><circle cx="50" cy="50" r="12" fill="#fff"/>${[0, 90, 180, 270].map(a => `<circle cx="50" cy="28" r="7" fill="#fff" transform="rotate(${a} 50 50)"/>`).join("")}${[[22, 22], [78, 22], [22, 78], [78, 78]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#FBC02D"/>`).join("")}` },
    { k: "trozo de pizza", art: "el", f: "triangulo", svg: `<polygon points="14,16 86,16 50,88" fill="#F6C453" stroke="#C8862A" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="11" width="76" height="9" rx="4" fill="#C8862A"/>${[[36, 32], [62, 32], [50, 55]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#D84315"/>`).join("")}` },
    { k: "señal", art: "la", f: "triangulo", svg: `<polygon points="50,12 90,84 10,84" fill="#fff" stroke="#E53935" stroke-width="9" stroke-linejoin="round"/><rect x="46" y="38" width="8" height="26" rx="3" fill="#222"/><circle cx="50" cy="72" r="4.5" fill="#222"/>` },
    { k: "queso", art: "el", f: "triangulo", svg: `<polygon points="12,82 88,82 88,22" fill="#FFD54F" stroke="#E0A800" stroke-width="4" stroke-linejoin="round"/>${[[70, 66, 6], [80, 46, 4], [56, 74, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E0A800"/>`).join("")}` },
    { k: "escuadra", art: "la", f: "triangulo", svg: `<polygon points="14,12 14,88 88,88" fill="#81C784" stroke="#388E3C" stroke-width="4" stroke-linejoin="round" fill-opacity=".85"/><polygon points="28,48 28,76 54,76" fill="#fff" stroke="#388E3C" stroke-width="3"/>` },
    { k: "puerta", art: "la", f: "rectangulo", svg: `<rect x="29" y="8" width="42" height="84" rx="2" fill="#A0522D" stroke="#6D3618" stroke-width="4"/><rect x="35" y="16" width="30" height="28" fill="none" stroke="#6D3618" stroke-width="3"/><circle cx="62" cy="54" r="4" fill="#FBC02D"/>` },
    { k: "libro", art: "el", f: "rectangulo", svg: `<rect x="25" y="10" width="50" height="80" rx="3" fill="#E53935" stroke="#9E1F1C" stroke-width="4"/><rect x="25" y="10" width="9" height="80" fill="#9E1F1C"/><rect x="42" y="26" width="25" height="6" rx="3" fill="#fff"/><rect x="42" y="37" width="18" height="5" rx="2.5" fill="#fff" opacity=".8"/>` },
    { k: "sobre", art: "el", f: "rectangulo", svg: `<rect x="8" y="26" width="84" height="48" rx="3" fill="#fff" stroke="#8D7BB8" stroke-width="4"/><polyline points="8,26 50,56 92,26" fill="none" stroke="#8D7BB8" stroke-width="4" stroke-linejoin="round"/>` },
    { k: "chocolatina", art: "la", f: "rectangulo", svg: `<rect x="10" y="27" width="80" height="46" rx="3" fill="#6D4C41" stroke="#3E2723" stroke-width="4"/>${[30, 50, 70].map(x => `<line x1="${x}" y1="27" x2="${x}" y2="73" stroke="#3E2723" stroke-width="3"/>`).join("")}<line x1="10" y1="50" x2="90" y2="50" stroke="#3E2723" stroke-width="3"/>` },
    { k: "móvil", art: "el", f: "rectangulo", svg: `<rect x="29" y="8" width="42" height="84" rx="7" fill="#37474F"/><rect x="33" y="16" width="34" height="62" rx="2" fill="#80DEEA"/><circle cx="50" cy="85" r="3.5" fill="#90A4AE"/>` }
  ];
  const objSVG = (o, cls = "g-svg") => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${o.svg}</svg>`;

  /* ---------- Posiciones (Infantil: ¿Dónde está?) ---------- */
  const WHO = [{ e: "🐱", n: "el gato" }, { e: "🐶", n: "el perro" }, { e: "⚽", n: "la pelota" }, { e: "🧸", n: "el osito" }, { e: "🐰", n: "el conejo" }];
  const REFS = {
    mesa: { de: "de la mesa", rel: ["encima", "debajo", "al lado"] },
    caja: { de: "de la caja", rel: ["dentro", "fuera"] },
    arbol: { de: "del árbol", rel: ["delante", "detrás", "al lado"] }
  };
  function sceneSVG(ref, rel, who) {
    const em = (x, y, s = 30) => `<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${who.e}</text>`;
    let pre = "", base = "", post = "";
    if (ref === "mesa") {
      base = `<rect x="8" y="46" width="74" height="8" rx="2" fill="#A0522D"/><rect x="13" y="54" width="7" height="38" fill="#8B4513"/><rect x="70" y="54" width="7" height="38" fill="#8B4513"/>`;
      post = rel === "encima" ? em(45, 43) : rel === "debajo" ? em(45, 88) : em(103, 90);
    } else if (ref === "caja") {
      pre = `<polygon points="22,50 32,38 90,38 80,50" fill="#A8713C"/>`;
      base = `<rect x="22" y="50" width="58" height="42" fill="#C68B4E" stroke="#8B5A2B" stroke-width="2"/><line x1="22" y1="50" x2="12" y2="40" stroke="#8B5A2B" stroke-width="4"/><line x1="80" y1="50" x2="92" y2="40" stroke="#8B5A2B" stroke-width="4"/>`;
      if (rel === "dentro") pre += em(53, 57, 36); else post = em(103, 92);
    } else {
      base = `<rect x="44" y="44" width="22" height="50" fill="#8B5A2B"/><circle cx="55" cy="32" r="28" fill="#4CAF50"/><circle cx="40" cy="40" r="15" fill="#43A047"/><circle cx="70" cy="40" r="15" fill="#43A047"/>`;
      if (rel === "detrás") pre = em(70, 86, 30); else if (rel === "delante") post = em(55, 94, 32); else post = em(103, 92);
    }
    return `<svg class="g-scene" viewBox="0 0 120 100" aria-hidden="true"><rect x="0" y="93" width="120" height="7" fill="#E8DFC8"/>${pre}${base}${post}</svg>`;
  }

  /* ---------- Series ---------- */
  const PATTERNS = ["AB", "AB", "ABC", "AAB", "ABB", "ABC"];
  function makeSeries() {
    const pat = rpick(PATTERNS); const letters = [...new Set(pat)];
    const mode = rpick(["forma", "color", "las dos"]);
    const kinds = rshuf(["circulo", "cuadrado", "triangulo", "rectangulo"]), cols = rshuf(COL.slice(0, 6));
    const one = { kind: kinds[3], fill: cols[5] };
    const el = letters.map((_, i) => mode === "forma" ? { kind: kinds[i], fill: cols[4] } : mode === "color" ? { kind: one.kind === "rectangulo" ? "circulo" : one.kind, fill: cols[i] } : { kind: kinds[i], fill: cols[i] });
    const len = pat.length === 2 ? 6 : pat.length === 3 ? rpick([6, 7]) : 6;
    const seq = Array.from({ length: len + 1 }, (_, i) => el[letters.indexOf(pat[i % pat.length])]);
    const ans = seq.pop();
    const extra = mode === "color" ? { kind: el[0].kind, fill: cols[3] } : { kind: kinds[3], fill: mode === "forma" ? cols[4] : cols[3] };
    const pool = [...el.filter(x => x !== ans), extra];
    const opts = rshuf([ans, ...rshuf(pool).slice(0, 2)]);
    return { seq, ans, opts, key: "serie:" + pat + ":" + seq.map(x => x.kind[0] + x.fill).join("") };
  }
  const SHAPE_SZ = { circulo: 70, cuadrado: 66, triangulo: 76, rectangulo: 82 };
  const fixedShape = (x, cls) => shapeSVG(x.kind, { fill: x.fill, size: SHAPE_SZ[x.kind], rot: 0, ratio: 1.8, variant: "equi", cls });

  /* ---------- Líneas ---------- */
  const LTYPES = {
    recta: { straight: true, closed: false }, "curva abierta": { straight: false, closed: false }, "curva cerrada": { straight: false, closed: true },
    "poligonal abierta": { straight: true, closed: false, poly: true }, "poligonal cerrada": { straight: true, closed: true, poly: true }
  };
  // Curva suave que pasa por los puntos (Catmull-Rom → Bézier)
  function smooth(pts, closed) {
    const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
    let d = `M${pts[0].join(",")}`;
    for (let i = 1; i < P.length - 2; i++) {
      const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
      const c1 = [f1(p1[0] + (p2[0] - p0[0]) / 6), f1(p1[1] + (p2[1] - p0[1]) / 6)], c2 = [f1(p2[0] - (p3[0] - p1[0]) / 6), f1(p2[1] - (p3[1] - p1[1]) / 6)];
      d += ` C${c1.join(",")} ${c2.join(",")} ${p2.join(",")}`;
    }
    return d + (closed ? "Z" : "");
  }
  function lineSVG(type) {
    let d;
    if (type === "recta") { const a = rnd(-50, 50) * Math.PI / 180, r = 38; d = `M${f1(50 - Math.cos(a) * r)},${f1(50 - Math.sin(a) * r)} L${f1(50 + Math.cos(a) * r)},${f1(50 + Math.sin(a) * r)}`; }
    else if (type === "curva abierta") { const n = rint(4, 5); const pts = Array.from({ length: n }, (_, i) => [f1(12 + i * 76 / (n - 1)), f1(50 + (i % 2 ? 1 : -1) * rnd(14, 26))]); d = smooth(pts, false); }
    else if (type === "curva cerrada") { const pts = fit(regular(rint(5, 7), .55), 74); d = smooth(pts, true); }
    else if (type === "poligonal abierta") { const n = rint(4, 6); d = "M" + Array.from({ length: n }, (_, i) => `${f1(12 + i * 76 / (n - 1))},${f1(50 + (i % 2 ? 1 : -1) * rnd(14, 26))}`).join(" L"); }
    else { d = "M" + fit(rot(regular(rint(4, 6), .35), rnd(0, 40)), 72).map(p => p.join(",")).join(" L") + "Z"; }
    return `<svg class="g-svg" viewBox="0 0 100 100" aria-hidden="true"><path d="${d}" fill="none" stroke="#3B3355" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  const LQ = [
    { q: "recta", say: "Toca la línea recta", ok: t => t === "recta", pool: ["recta", "curva abierta", "curva cerrada"] },
    { q: "curva", say: "Toca la línea curva", ok: t => !LTYPES[t].straight, pool: Object.keys(LTYPES) },
    { q: "cerrada", say: "Toca la línea cerrada", ok: t => LTYPES[t].closed, pool: Object.keys(LTYPES) },
    { q: "abierta", say: "Toca la línea abierta", ok: t => !LTYPES[t].closed, pool: Object.keys(LTYPES) }
  ];
  function makeLines(q) {
    const good = rpick(q.pool.filter(q.ok)), bad = q.pool.filter(t => !q.ok(t));
    const others = rshuf(bad.length >= 2 ? bad : [...bad, ...bad]).slice(0, 2);
    return rshuf([good, ...others]).map(t => ({ t, ok: t === good }));
  }

  /* ---------- Cuerpos geométricos ---------- */
  const BODY_NAMES = { cubo: "cubo", esfera: "esfera", cilindro: "cilindro", cono: "cono", prisma: "prisma", piramide: "pirámide" };
  const BODY_SVG = {
    cubo: `<polygon points="22,38 62,38 62,82 22,82" fill="#64B5F6" stroke="#1565C0" stroke-width="3" stroke-linejoin="round"/><polygon points="22,38 38,22 78,22 62,38" fill="#90CAF9" stroke="#1565C0" stroke-width="3" stroke-linejoin="round"/><polygon points="62,38 78,22 78,66 62,82" fill="#42A5F5" stroke="#1565C0" stroke-width="3" stroke-linejoin="round"/>`,
    esfera: `<defs><radialGradient id="gEsf" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#FFCDD2"/><stop offset="1" stop-color="#E53935"/></radialGradient></defs><circle cx="50" cy="52" r="36" fill="url(#gEsf)" stroke="#B71C1C" stroke-width="3"/><ellipse cx="50" cy="52" rx="36" ry="10" fill="none" stroke="#B71C1C" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>`,
    cilindro: `<path d="M24 26 V76 A26 9 0 0 0 76 76 V26" fill="#81C784" stroke="#2E7D32" stroke-width="3"/><ellipse cx="50" cy="26" rx="26" ry="9" fill="#A5D6A7" stroke="#2E7D32" stroke-width="3"/>`,
    cono: `<path d="M50 12 L22 76 A28 9 0 0 0 78 76 Z" fill="#FFB74D" stroke="#E65100" stroke-width="3" stroke-linejoin="round"/><path d="M22 76 A28 9 0 0 1 78 76" fill="none" stroke="#E65100" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>`,
    prisma: `<polygon points="12,46 66,46 66,82 12,82" fill="#BA68C8" stroke="#6A1B9A" stroke-width="3" stroke-linejoin="round"/><polygon points="12,46 30,30 84,30 66,46" fill="#CE93D8" stroke="#6A1B9A" stroke-width="3" stroke-linejoin="round"/><polygon points="66,46 84,30 84,66 66,82" fill="#AB47BC" stroke="#6A1B9A" stroke-width="3" stroke-linejoin="round"/>`,
    piramide: `<polygon points="50,14 20,74 62,86" fill="#FFF176" stroke="#F9A825" stroke-width="3" stroke-linejoin="round"/><polygon points="50,14 62,86 84,66" fill="#FDD835" stroke="#F9A825" stroke-width="3" stroke-linejoin="round"/>`
  };
  const bodySVG = b => `<svg class="g-svg" viewBox="0 0 100 100" aria-hidden="true">${BODY_SVG[b]}</svg>`;
  const BODY_OBJ = [
    { k: "dado", art: "el", b: "cubo", e: "🎲" }, { k: "cubito de hielo", art: "el", b: "cubo", e: "🧊" }, { k: "regalo", art: "el", b: "cubo", e: "🎁" },
    { k: "pelota", art: "la", b: "esfera", e: "⚽" }, { k: "naranja", art: "la", b: "esfera", e: "🍊" }, { k: "bola del mundo", art: "la", b: "esfera", e: "🌍" }, { k: "balón", art: "el", b: "esfera", e: "🏀" },
    { k: "lata", art: "la", b: "cilindro", e: "🥫" }, { k: "vela", art: "la", b: "cilindro", e: "🕯️" }, { k: "rollo de papel", art: "el", b: "cilindro", e: "🧻" }, { k: "tambor", art: "el", b: "cilindro", e: "🥁" },
    { k: "cucurucho", art: "el", b: "cono", e: "🍦" },
    { k: "cono de tráfico", art: "el", b: "cono", svg: `<path d="M50 10 L26 80 H74 Z" fill="#FF7043" stroke="#BF360C" stroke-width="3" stroke-linejoin="round"/><path d="M41 38 H59 L62 48 H38 Z M35 58 H65 L68 68 H32 Z" fill="#fff"/><rect x="16" y="80" width="68" height="9" rx="3" fill="#455A64"/>` },
    { k: "gorro de fiesta", art: "el", b: "cono", svg: `<path d="M50 10 L24 84 H76 Z" fill="#AB47BC" stroke="#6A1B9A" stroke-width="3" stroke-linejoin="round"/>${[[45, 40], [56, 58], [40, 70], [62, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#FFEB3B"/>`).join("")}<circle cx="50" cy="10" r="7" fill="#FFEB3B"/>` },
    { k: "caja", art: "la", b: "prisma", e: "📦" }, { k: "ladrillo", art: "el", b: "prisma", e: "🧱" }, { k: "brick de zumo", art: "el", b: "prisma", e: "🧃" }
  ];

  /* ---------- Generadores de ejercicios ---------- */
  const BASIC = ["circulo", "cuadrado", "triangulo", "rectangulo"];
  const POLY2 = ["triangulo", "cuadrado", "rectangulo", "pentagono", "hexagono", "circulo"];
  const art = k => ({ circulo: "el", cuadrado: "el", triangulo: "el", rectangulo: "el", pentagono: "el", hexagono: "el", octogono: "el" }[k] || "el");
  function cycle(arr, n) { const out = []; while (out.length < n) { const b = rshuf(arr); if (out.length && b[0] === out[out.length - 1]) b.push(b.shift()); out.push(...b); } return out.slice(0, n); }
  function items(lvl, n, act) {
    const a = act.slice(2), out = [];
    const R = typeof recentList === "function" ? recentList() : [];
    const fresh = (gen, tries = 8) => { let it; for (let t = 0; t < tries; t++) { it = gen(); if (!R.includes(it.key) && !out.some(x => x.key === it.key)) break; }
      // si todo ha salido hace poco, al menos que no se repita dentro de la misma ronda
      for (let t = 0; t < 12 && out.some(x => x.key === it.key); t++) it = gen();
      if (typeof remember === "function") remember(it.key); return it; };
    if (a === "formas") cycle(BASIC, n).forEach(k => out.push({ act, kind: k, key: "forma:" + k }));
    else if (a === "objetos") { const objs = cycle(BASIC, n).map(f => rpick(OBJ.filter(o => o.f === f))); objs.forEach(o => out.push({ act, obj: o, key: "objeto:" + o.k })); }
    else if (a === "posicion") for (let i = 0; i < n; i++) out.push(fresh(() => { const ref = rpick(Object.keys(REFS)), rel = rpick(REFS[ref].rel), who = rpick(WHO); return { act, ref, rel, who, key: `posicion:${rel} ${REFS[ref].de}` }; }));
    else if (a === "serie") for (let i = 0; i < n; i++) { const s = makeSeries(); out.push({ act, s, key: s.key }); }
    else if (a === "lados") for (let i = 0; i < n; i++) out.push(fresh(() => { const sides = rint(3, i < n / 2 ? 6 : 8); const what = rpick(["lados", "vértices"]); return { act, sides, what, irr: Math.random() < .45, key: `${what}:${sides}` }; }));
    else if (a === "poligonos") cycle(POLY2, n).forEach((k, i) => out.push({ act, kind: k, mode: i % 2 ? "nombre" : "forma", key: "poligono:" + k }));
    else if (a === "lineas") cycle(LQ, n).forEach(q => out.push({ act, q, key: "linea:" + q.q }));
    else if (a === "cuerpos") { const bs = cycle(["cubo", "esfera", "cilindro", "cono", "prisma"], n); bs.forEach(b => { const o = rpick(BODY_OBJ.filter(x => x.b === b)); out.push({ act, obj: o, key: "cuerpo:" + o.k }); }); }
    else if (a === "simetria") for (let i = 0; i < n; i++) out.push(fresh(() => { const g = makeSym(i < n / 2 ? 5 : 8); return { act, g, key: "simetria:" + g.cells.join(".") }; }, 4));
    else if (a === "robot") for (let i = 0; i < n; i++) out.push(fresh(() => { const m = makeMaze(i < n / 2 ? [2, 4] : [4, 7]); return { act, m, key: "robot:" + m.start + ">" + m.goal + "/" + m.rocks.join(".") }; }, 4));
    else if (EXT[a]) { const N = EXT[a].len ? Math.min(n, EXT[a].len) : n; for (let i = 0; i < N; i++) out.push(fresh(() => Object.assign({ act }, EXT[a].make(i, N, lvl)))); }
    return out;
  }

  /* ---------- Simetría ---------- */
  const SYM = { rows: 6, half: 4 };
  // Figura en la mitad izquierda, pegada al eje (celdas conectadas)
  function makeSym(size) {
    const { rows, half } = SYM; const set = new Set(); let r = rint(1, rows - 2), c = half - 1; set.add(r + "," + c);
    let guard = 0;
    while (set.size < size && guard++ < 200) {
      const cells = [...set].map(s => s.split(",").map(Number)); const [cr, cc] = rpick(cells);
      const [dr, dc] = rpick([[1, 0], [-1, 0], [0, 1], [0, -1], [0, -1]]); const nr = cr + dr, nc = cc + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < half) set.add(nr + "," + nc);
    }
    const cells = [...set].sort();
    return { cells, fill: rpick(COL.slice(0, 7)) };
  }
  const mirror = s => { const [r, c] = s.split(",").map(Number); return r + "," + (2 * SYM.half - 1 - c); };

  /* ---------- Robot ---------- */
  const MZ = 5;
  const DIRS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
  const ARROW = { up: "⬆️", down: "⬇️", left: "⬅️", right: "➡️" };
  function bfs(start, goal, rocks) {
    const key = p => p.join(","), seen = new Set([key(start)]); let q = [[start, 0]];
    while (q.length) { const [[r, c], d] = q.shift(); if (r === goal[0] && c === goal[1]) return d;
      for (const [dr, dc] of Object.values(DIRS)) { const nr = r + dr, nc = c + dc, k = nr + "," + nc;
        if (nr < 0 || nc < 0 || nr >= MZ || nc >= MZ || seen.has(k) || rocks.includes(k)) continue; seen.add(k); q.push([[nr, nc], d + 1]); } }
    return -1;
  }
  function makeMaze([lo, hi]) {
    for (let t = 0; t < 400; t++) {
      const start = [rint(0, MZ - 1), rint(0, MZ - 1)], goal = [rint(0, MZ - 1), rint(0, MZ - 1)];
      const nRocks = hi > 4 ? rint(2, 4) : rint(0, 2); const rocks = [];
      while (rocks.length < nRocks) { const k = rint(0, MZ - 1) + "," + rint(0, MZ - 1); if (k !== start.join(",") && k !== goal.join(",") && !rocks.includes(k)) rocks.push(k); }
      const d = bfs(start, goal, rocks);
      if (d >= lo && d <= hi) return { start: start.join(","), goal: goal.join(","), rocks, min: d };
    }
    return { start: "0,0", goal: "2,3", rocks: [], min: 5 };
  }

  const icon = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="7,3 12.5,12 1.5,12" fill="#2F80C8"/><circle cx="17" cy="7.5" r="4.5" fill="#E8873D"/><rect x="7" y="14" width="9" height="8" rx="1" fill="#2E9E8F"/></svg>`;
  return { NAMES, SIDES, COL, shapeSVG, shapePts, ptsStr, regular, fit, rot, OBJ, objSVG, WHO, REFS, sceneSVG, fixedShape, LTYPES, LQ, lineSVG, makeLines,
    BODY_NAMES, bodySVG, BODY_OBJ, items, SYM, mirror, MZ, DIRS, ARROW, bfs, icon, art, rshuf, rpick, rnd, rint, EXT };
})();

/* =========================================================
   PANTALLAS DE LAS ACTIVIDADES
   ========================================================= */
const geoAcc = t => t === 1 ? 100 : Math.max(0, 100 - 50 * (t - 1));
const geoRec = (ctx, it) => (tries, ms) => record("geo", ctx.lvl, it.key, tries, geoAcc(tries), ms, it.act);
const geoSpeak = (t) => `<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">${t}</span>`;
function actGeo(it, ctx) {
  const st = student(); const title = actName("geo", ctx.lvl, it.act); const G = GEO;
  const a = it.act.slice(2);
  if (G.EXT[a]) return G.EXT[a].show(it, ctx, title, st);
  if (a === "formas") {
    const others = G.rshuf(["circulo", "cuadrado", "triangulo", "rectangulo"].filter(k => k !== it.kind)).slice(0, 2);
    const cols = G.rshuf(G.COL);
    const opts = G.rshuf([it.kind, ...others]).map((k, i) => ({ html: G.shapeSVG(k, { fill: cols[i], size: G.rint(58, 84) }), label: G.NAMES[k], ok: k === it.kind }));
    const q = `Toca el ${G.NAMES[it.kind]}`;
    return choiceScreen(ctx, { title, prompt: geoSpeak(q), options: opts, emo: true, onSay: () => say(q), record: geoRec(ctx, it) });
  }
  if (a === "objetos") {
    const o = it.obj; const others = G.rshuf(["circulo", "cuadrado", "triangulo", "rectangulo"].filter(k => k !== o.f)).slice(0, 2);
    const cols = G.rshuf(G.COL);
    const opts = G.rshuf([o.f, ...others]).map((k, i) => ({ html: G.shapeSVG(k, { fill: cols[i], size: 74, rot: 0, ratio: 1.8, variant: "equi" }) + `<span hidden data-word="${G.NAMES[k]}"></span>`, label: G.NAMES[k], ok: k === o.f }));
    const q = `¿Qué forma tiene ${o.art} ${o.k}?`;
    return choiceScreen(ctx, { title, prompt: G.objSVG(o, "g-big") + geoSpeak(q), options: opts, emo: true, onSay: () => say(q), record: geoRec(ctx, it) });
  }
  if (a === "posicion") {
    const rels = G.REFS[it.ref].rel; const q = `Toca donde ${it.who.n} está ${it.rel} ${G.REFS[it.ref].de}`;
    const opts = G.rshuf(rels).map(r => ({ html: G.sceneSVG(it.ref, r, it.who), label: `${it.who.n} ${r} ${G.REFS[it.ref].de}`, ok: r === it.rel }));
    return choiceScreen(ctx, { title, prompt: geoSpeak(q), options: opts, emo: true, two: rels.length === 2, onSay: () => say(q), record: geoRec(ctx, it) });
  }
  if (a === "serie") {
    const s = it.s; const q = "¿Qué va después?";
    const row = `<div class="g-series">${s.seq.map(x => G.fixedShape(x, "g-sm")).join("")}<span class="g-next">?</span></div>`;
    const opts = s.opts.map(x => ({ html: G.fixedShape(x), ok: x === s.ans }));
    return choiceScreen(ctx, { title, prompt: row + geoSpeak(q), options: opts, emo: true, onSay: () => say("Mira la serie. " + q), record: geoRec(ctx, it) });
  }
  if (a === "lados") return geoSides(it, ctx, title);
  if (a === "poligonos") {
    const others = G.rshuf(["triangulo", "cuadrado", "rectangulo", "pentagono", "hexagono", "circulo"].filter(k => k !== it.kind)).slice(0, 2);
    const kinds = G.rshuf([it.kind, ...others]);
    if (it.mode === "nombre") {
      const q = "¿Cómo se llama esta figura?";
      const opts = kinds.map(k => ({ html: `<span class="g-name" style="font-family:${fontOf(st).css}">${txt(st, G.NAMES[k])}</span>`, ok: k === it.kind }));
      return choiceScreen(ctx, { title, prompt: G.shapeSVG(it.kind, { cls: "g-big", size: 80 }) + geoSpeak(q), options: opts, wide: true, onSay: () => say(q), record: geoRec(ctx, it) });
    }
    const q = `Toca el ${G.NAMES[it.kind]}`; const cols = G.rshuf(G.COL);
    const opts = kinds.map((k, i) => ({ html: G.shapeSVG(k, { fill: cols[i], size: G.rint(64, 84) }), label: G.NAMES[k], ok: k === it.kind }));
    return choiceScreen(ctx, { title, prompt: `<span class="g-word" style="font-family:${fontOf(st).css}">${txt(st, G.NAMES[it.kind])}</span>` + geoSpeak(q), options: opts, emo: true, onSay: () => say(q), record: geoRec(ctx, it) });
  }
  if (a === "lineas") {
    const opts = G.makeLines(it.q).map(o => ({ html: G.lineSVG(o.t), ok: o.ok }));
    return choiceScreen(ctx, { title, prompt: geoSpeak(it.q.say), options: opts, emo: true, onSay: () => say(it.q.say), record: geoRec(ctx, it) });
  }
  if (a === "cuerpos") {
    const o = it.obj; const others = G.rshuf(Object.keys(G.BODY_NAMES).filter(b => b !== o.b)).slice(0, 2);
    const q = `¿Qué cuerpo geométrico se parece ${o.art === "el" ? "al" : "a la"} ${o.k}?`;
    const opts = G.rshuf([o.b, ...others]).map(b => ({ html: `<span class="g-body">${G.bodySVG(b)}<b>${esc(G.BODY_NAMES[b])}</b><span hidden data-word="${G.BODY_NAMES[b]}"></span></span>`, ok: b === o.b }));
    const pic = o.svg ? `<svg class="g-big" viewBox="0 0 100 100" aria-hidden="true">${o.svg}</svg>` : `<span class="emoji">${o.e}</span>`;
    return choiceScreen(ctx, { title, prompt: pic + geoSpeak(q), options: opts, emo: true, onSay: () => say(q), record: geoRec(ctx, it) });
  }
  if (a === "simetria") return geoSym(it, ctx, title);
  if (a === "robot") return geoRobot(it, ctx, title);
}

/* Lados y vértices: se puede tocar cada lado (o vértice) para contarlo */
function geoSides(it, ctx, title) {
  const G = GEO; const n = it.sides, isV = it.what === "vértices";
  const pts = G.fit(G.rot(G.regular(n, it.irr ? .45 : 0), G.rnd(-20, 20)), 76);
  const fill = G.rpick(G.COL);
  const sides = pts.map((p, i) => { const q = pts[(i + 1) % n]; return `<line class="g-side" data-c="${i}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`; }).join("");
  const verts = pts.map((p, i) => `<circle class="g-vert" data-c="${i}" cx="${p[0]}" cy="${p[1]}" r="5"/>`).join("");
  const fig = `<div class="g-count"><svg class="g-big g-tap" viewBox="-6 -6 112 112"><polygon points="${G.ptsStr(pts)}" fill="${fill}" fill-opacity=".35" stroke="none"/>${isV ? `<polygon points="${G.ptsStr(pts)}" fill="none" stroke="#3B3355" stroke-width="3" stroke-linejoin="round"/>${verts}` : sides}</svg><span class="g-tally" data-tally></span></div>`;
  const q = `¿Cuántos ${it.what} tiene?`;
  const cand = [...new Set([n - 1, n + 1, n + 2, n - 2].filter(x => x >= 3 && x !== n))];
  const opts = G.rshuf([n, ...G.rshuf(cand).slice(0, 2)]).map(x => ({ html: String(x), ok: x === n }));
  choiceScreen(ctx, { title, prompt: fig + geoSpeak(q + (isV ? " Los vértices son las esquinas." : "")), options: opts, onSay: () => say(q + " Toca cada " + (isV ? "esquina" : "lado") + " para contar."), record: geoRec(ctx, it) });
  const tally = app.querySelector("[data-tally]"); const on = new Set();
  app.querySelectorAll(".g-tap [data-c]").forEach(el => el.addEventListener("click", () => {
    const c = el.dataset.c; if (on.has(c)) { on.delete(c); el.classList.remove("on"); } else { on.add(c); el.classList.add("on"); say(String(on.size)); }
    tally.textContent = on.size ? on.size : "";
  }));
}

/* Simetría: pinta la otra mitad */
function geoSym(it, ctx, title) {
  const st = student(); applyLook(); const G = GEO; const { rows, half } = G.SYM, cols = half * 2;
  const want = new Set(it.g.cells.map(G.mirror)); const left = new Set(it.g.cells);
  const q = "Pinta la otra mitad para que quede igual, como en un espejo";
  h(`${actHeader(ctx, title)}
  <div class="main act-main">
    ${dots(ctx.idx, ctx.n)}
    <div class="prompt">${geoSpeak("Pinta la otra mitad, como en un espejo")}</div>
    <div class="g-grid" style="--cols:${cols};--rows:${rows};--fill:${it.g.fill}">${Array.from({ length: rows * cols }, (_, i) => { const r = Math.floor(i / cols), c = i % cols, k = r + "," + c;
      return c < half ? `<span class="g-cell left ${left.has(k) ? "on" : ""} ${c === half - 1 ? "axis-l" : ""}"></span>` : `<button class="g-cell ${c === half ? "axis-r" : ""}" data-k="${k}" aria-label="Casilla"></button>`; }).join("")}</div>
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  let tries = 0, locked = false, hinted = false, touched = false; const t0 = performance.now(); const mine = new Set();
  app.querySelector("[data-say]").onclick = () => say(q);
  setTimeout(() => announce(title), 350);
  app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { if (locked) return; const k = b.dataset.k; touched = true; if (S.pending) S.pending.touched = true;
    b.classList.remove("bad", "miss"); if (mine.has(k)) { mine.delete(k); b.classList.remove("on"); } else { mine.add(k); b.classList.add("on"); } });
  app.querySelector("[data-ok]").onclick = () => {
    if (locked) return; if (!touched) { speak([I("toca")]); return; }
    tries++;
    const extra = [...mine].filter(k => !want.has(k)), miss = [...want].filter(k => !mine.has(k));
    if (!extra.length && !miss.length) {
      locked = true; app.querySelector(".g-grid").classList.add("done");
      record("geo", ctx.lvl, it.key, tries, geoAcc(tries), performance.now() - t0, it.act);
      celebrate(); praise(); setTimeout(() => ctx.done(tries === 1), 1500); return;
    }
    tryAgain();
    // Desde el segundo fallo se marcan los errores: sobran (rojo) y faltan (punteado)
    if (tries >= 2 && !(st.helps && st.helps.pista === false)) {
      extra.forEach(k => app.querySelector(`[data-k="${k}"]`).classList.add("bad"));
      miss.forEach(k => app.querySelector(`[data-k="${k}"]`).classList.add("miss"));
      if (!hinted) { hinted = true; tries++; if (S.pending) S.pending.tries++; setTimeout(() => speak([I("ayuda-geo")]), 900); }
    } else { const g = app.querySelector(".g-grid"); g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake"); }
  };
}

/* El robot: programar el camino con flechas */
function geoRobot(it, ctx, title) {
  const st = student(); applyLook(); const G = GEO, N = G.MZ, m = it.m;
  const q = "Lleva al robot hasta la estrella. Toca las flechas y después Comprobar";
  h(`${actHeader(ctx, title)}
  <div class="main act-main">
    ${dots(ctx.idx, ctx.n)}
    <div class="prompt">${geoSpeak("Lleva al robot hasta la estrella")}</div>
    <div class="g-robot">
      <div class="g-board" style="--n:${N}">${Array.from({ length: N * N }, (_, i) => { const k = Math.floor(i / N) + "," + (i % N);
        return `<span class="g-sq" data-sq="${k}">${m.goal === k ? "<i>⭐</i>" : m.rocks.includes(k) ? "<i>🪨</i>" : ""}</span>`; }).join("")}<span class="g-bot" data-bot><i>🤖</i></span></div>
      <div class="g-panel">
        <div class="g-prog" data-prog><span class="g-ph">Toca las flechas</span></div>
        <div class="g-arrows">
          <span></span><button class="btn g-arr" data-d="up" aria-label="Arriba">⬆️</button><span></span>
          <button class="btn g-arr" data-d="left" aria-label="Izquierda">⬅️</button><button class="btn g-arr g-del" data-del aria-label="Borrar">⌫</button><button class="btn g-arr" data-d="right" aria-label="Derecha">➡️</button>
          <span></span><button class="btn g-arr" data-d="down" aria-label="Abajo">⬇️</button><span></span>
        </div>
      </div>
    </div>
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  const bot = app.querySelector("[data-bot]"), prog = app.querySelector("[data-prog]");
  const place = (r, c) => { bot.style.setProperty("--r", r); bot.style.setProperty("--c", c); };
  const [sr, sc] = m.start.split(",").map(Number); place(sr, sc);
  let tries = 0, locked = false, running = false, hinted = false; const t0 = performance.now(); let P = [];
  const NAME = { up: "arriba", down: "abajo", left: "izquierda", right: "derecha" };
  const draw = () => { prog.innerHTML = P.length ? P.map(d => `<span class="g-step">${G.ARROW[d]}</span>`).join("") : `<span class="g-ph">Toca las flechas</span>`; };
  app.querySelector("[data-say]").onclick = () => say(q);
  setTimeout(() => announce(title), 350);
  app.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { if (locked || running || P.length >= 14) return; P.push(b.dataset.d); if (S.pending) S.pending.touched = true; draw(); say(NAME[b.dataset.d]); });
  app.querySelector("[data-del]").onclick = () => { if (locked || running) return; P.pop(); draw(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  app.querySelector("[data-ok]").onclick = async () => {
    if (locked || running) return; if (!P.length) { speak([I("toca")]); return; }
    running = true; tries++; let r = sr, c = sc, crash = false; const steps = [...prog.querySelectorAll(".g-step")];
    for (let i = 0; i < P.length; i++) {
      const [dr, dc] = G.DIRS[P[i]]; const nr = r + dr, nc = c + dc; steps.forEach((s, j) => s.classList.toggle("now", j === i));
      if (nr < 0 || nc < 0 || nr >= N || nc >= N || m.rocks.includes(nr + "," + nc)) { crash = true; place(r + dr * .3, c + dc * .3); await wait(260); place(r, c); break; }
      r = nr; c = nc; place(r, c); await wait(430);
      if (!S.screenSeq || !document.body.contains(bot)) return;
    }
    steps.forEach(s => s.classList.remove("now"));
    if (!crash && r + "," + c === m.goal) {
      locked = true; record("geo", ctx.lvl, it.key, tries, geoAcc(tries), performance.now() - t0, it.act);
      celebrate(); praise(); setTimeout(() => ctx.done(tries === 1), 1500); return;
    }
    bot.classList.remove("shake"); void bot.offsetWidth; bot.classList.add("shake"); tryAgain();
    await wait(900); place(sr, sc); running = false;
    // Tras dos fallos: se enseña el primer paso de un camino bueno
    if (tries >= 2 && !hinted && !(st.helps && st.helps.pista === false)) {
      hinted = true; tries++; if (S.pending) S.pending.tries++;
      const first = Object.keys(G.DIRS).find(d => { const [dr, dc] = G.DIRS[d]; const nr = sr + dr, nc = sc + dc;
        return nr >= 0 && nc >= 0 && nr < N && nc < N && !m.rocks.includes(nr + "," + nc) && G.bfs([nr, nc], m.goal.split(",").map(Number), m.rocks) === m.min - 1; });
      const [dr, dc] = G.DIRS[first]; const k = (sr + dr) + "," + (sc + dc);
      app.querySelector(`[data-sq="${k}"]`).classList.add("hint"); P = []; draw();
      setTimeout(() => speak([I("ayuda-robot")]), 900);
    }
  };
}
