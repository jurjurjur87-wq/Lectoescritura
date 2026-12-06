"use strict";
/* =========================================================
   GEOMETRÍA 3.º a 6.º
   3.º y 4.º: triángulos, cuadriláteros, ángulos, rectas, perímetro, área y coordenadas
   5.º y 6.º: transportador, áreas, círculo, poliedros, desarrollos, escala y ejes cartesianos
   ========================================================= */
(() => {
  const G = GEO, E = G.EXT, { rnd, rint, rpick, rshuf } = G;
  const f1 = n => Math.round(n * 10) / 10;
  const nf = n => (Math.round(n * 100) / 100).toLocaleString("es-ES", { maximumFractionDigits: 2 });
  const deg = d => d * Math.PI / 180;
  const sv = (body, vb = "0 0 100 100", cls = "g-big") => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
  const INK = "#3B3355", RED = "#E53935", FILL = "#BBDEFB";
  const ask = t => `<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">${t}</span>`;
  const acc = t => t === 1 ? 100 : Math.max(0, 100 - 50 * (t - 1));
  // Pantalla de elección (la misma de toda la app)
  function choose(it, ctx, title, { fig = "", q, sayQ, opts, ok, label = x => `<span class="g-num">${esc(String(x))}</span>`, emo = false, wide = false }) {
    choiceScreen(ctx, { title, prompt: fig + ask(q), options: opts.map(o => ({ html: label(o), ok: o === ok })), emo, wide,
      onSay: () => say(sayQ || q), record: (t, ms) => record("geo", ctx.lvl, it.key, t, acc(t), ms, it.act) });
  }
  const nameLabel = st => x => `<span class="g-name" style="font-family:${fontOf(st).css}">${x.split(" ").map(w => txt(st, w)).join("<br>")}</span>`;
  // Opciones numéricas: la buena y dos distractores distintos (positivos)
  function numOpts(ok, cands) {
    const seen = new Set([ok]); const out = [];
    for (const c of [...cands, ok + 1, ok - 1, ok + 2, ok + 3]) { const v = Math.round(c * 100) / 100; if (v > 0 && !seen.has(v)) { seen.add(v); out.push(v); } if (out.length === 2) break; }
    return rshuf([ok, ...out]);
  }
  const fitPts = (pts, size = 76, cx = 50, cy = 50) => G.fit(pts, size).map(([x, y]) => [f1(x - 50 + cx), f1(y - 50 + cy)]);
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const poly = (pts, fill = FILL, extra = "") => `<polygon points="${G.ptsStr(pts)}" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" ${extra}/>`;
  // Rayitas de lados iguales
  function ticks(p, q, k) {
    if (!k) return ""; const L = dist(p, q), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-u[1], u[0]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    return Array.from({ length: k }, (_, j) => { const o = (j - (k - 1) / 2) * 3.2; const c = [m[0] + u[0] * o, m[1] + u[1] * o];
      return `<line x1="${f1(c[0] - n[0] * 4)}" y1="${f1(c[1] - n[1] * 4)}" x2="${f1(c[0] + n[0] * 4)}" y2="${f1(c[1] + n[1] * 4)}" stroke="${RED}" stroke-width="2"/>`; }).join("");
  }
  // Marca de ángulo en V entre las direcciones a P y a Q (cuadradito si es recto)
  function angMark(V, P, Q, r = 9, color = RED) {
    const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]), a2 = Math.atan2(Q[1] - V[1], Q[0] - V[0]);
    let d = a2 - a1; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
    if (Math.abs(Math.abs(d) - Math.PI / 2) < .03) { const u = [Math.cos(a1) * r * .85, Math.sin(a1) * r * .85], w = [Math.cos(a2) * r * .85, Math.sin(a2) * r * .85];
      return `<polyline points="${f1(V[0] + u[0])},${f1(V[1] + u[1])} ${f1(V[0] + u[0] + w[0])},${f1(V[1] + u[1] + w[1])} ${f1(V[0] + w[0])},${f1(V[1] + w[1])}" fill="none" stroke="${color}" stroke-width="2"/>`; }
    if (Math.abs(Math.abs(d) - Math.PI) < .03) d = Math.PI;   // llano: medio círculo
    const s = [V[0] + Math.cos(a1) * r, V[1] + Math.sin(a1) * r], e = [V[0] + Math.cos(a1 + d) * r, V[1] + Math.sin(a1 + d) * r];
    return `<path d="M${f1(s[0])},${f1(s[1])} A${r},${r} 0 0 ${d > 0 ? 1 : 0} ${f1(e[0])},${f1(e[1])}" fill="none" stroke="${color}" stroke-width="2.2"/>`;
  }
  const angleAt = (V, P, Q) => { const a = [P[0] - V[0], P[1] - V[1]], b = [Q[0] - V[0], Q[1] - V[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180 / Math.PI; };

  /* ================= 3.º y 4.º ================= */
  // Triángulos según sus lados o sus ángulos
  function triangle(kind) {
    let p;
    if (kind === "equilátero") p = G.regular(3);
    else if (kind === "isósceles") { const h = rpick([rnd(.9, 1.45), rnd(2.1, 2.8)]); p = [[-1, 0], [1, 0], [0, -h]]; }
    else if (kind === "escaleno") { for (let t = 0; t < 200; t++) { p = [[-1, 0], [1, 0], [rnd(-.5, 1.3), -rnd(.8, 1.7)]]; const L = [dist(p[0], p[1]), dist(p[1], p[2]), dist(p[2], p[0])].sort((a, b) => a - b);
      const A = [angleAt(p[0], p[1], p[2]), angleAt(p[1], p[2], p[0]), angleAt(p[2], p[0], p[1])]; if (L[1] / L[0] > 1.18 && L[2] / L[1] > 1.18 && Math.min(...A) > 24 && Math.max(...A) < 84) break; } }
    else if (kind === "rectángulo") { const r = rnd(.6, 1.6); p = [[0, 0], [r, 0], [0, -1]]; }
    else if (kind === "obtusángulo") { const th = deg(rnd(112, 140)), L = rnd(.7, 1.1); p = [[0, 0], [1.6, 0], [L * Math.cos(th), -L * Math.sin(th)]]; }
    else { const al = rnd(52, 76), be = rnd(52, 76), ga = 180 - al - be; const b = Math.sin(deg(be)) / Math.sin(deg(ga)); p = [[0, 0], [1, 0], [b * Math.cos(deg(al)), -b * Math.sin(deg(al))]]; }
    return fitPts(G.rot(p, rnd(0, 360)), 70);
  }
  const TRI_SIDES = ["equilátero", "isósceles", "escaleno"], TRI_ANG = ["acutángulo", "rectángulo", "obtusángulo"];
  E.triangulos = {
    make: (i) => { const by = i % 2 ? "ángulos" : "lados"; const kind = rpick(by === "lados" ? TRI_SIDES : TRI_ANG); return { by, kind, key: `triángulo ${kind}` }; },
    show: (it, ctx, title, st) => {
      const p = triangle(it.kind); let marks = "";
      if (it.by === "lados") {
        const L = [0, 1, 2].map(i => dist(p[i], p[(i + 1) % 3])); const k = [1, 1, 1];
        if (it.kind === "isósceles") { const iB = L.findIndex((x, i) => L.filter(y => Math.abs(y - x) / x < .03).length === 1); k[iB] = 2; }
        if (it.kind === "escaleno") { const ord = [0, 1, 2].sort((a, b) => L[a] - L[b]); ord.forEach((s, j) => k[s] = j + 1); }
        marks = [0, 1, 2].map(i => ticks(p[i], p[(i + 1) % 3], k[i])).join("");
      } else {
        const A = [0, 1, 2].map(i => angleAt(p[i], p[(i + 1) % 3], p[(i + 2) % 3])); const m = A.indexOf(Math.max(...A));
        marks = angMark(p[m], p[(m + 1) % 3], p[(m + 2) % 3], 10);
      }
      const q = `¿Qué triángulo es según sus ${it.by}?`;
      choose(it, ctx, title, { fig: sv(poly(p) + marks), q, sayQ: q + (it.by === "lados" ? " Las rayitas iguales marcan lados iguales." : ""),
        opts: rshuf(it.by === "lados" ? TRI_SIDES : TRI_ANG), ok: it.kind, label: nameLabel(st), wide: true });
    }
  };
  // Cuadriláteros
  function quad(kind) {
    let p;
    if (kind === "cuadrado") p = [[0, 0], [1, 0], [1, 1], [0, 1]];
    else if (kind === "rectángulo") { const r = rnd(1.6, 2.2); p = [[0, 0], [r, 0], [r, 1], [0, 1]]; }
    else if (kind === "rombo") { const r = rnd(1.5, 2); p = [[0, -1], [r, 0], [0, 1], [-r, 0]]; }
    else if (kind === "romboide") { const r = rnd(1.6, 2), s = rnd(.5, .8); p = [[0, 0], [r, 0], [r + s, -1], [s, -1]]; }
    else { const B = rnd(1.8, 2.3), b = rnd(.8, 1.3), o = rnd(-.2, B - b + .2); p = [[0, 0], [B, 0], [o + b, -1], [o, -1]]; }
    return fitPts(G.rot(p, rnd(-25, 25)), 72);
  }
  const QUADS = ["cuadrado", "rectángulo", "rombo", "romboide", "trapecio"];
  E.cuadrilateros = {
    make: (i) => { const kind = QUADS[(i + rint(0, 4)) % 5]; return { kind, key: "cuadrilátero " + kind }; },
    show: (it, ctx, title, st) => {
      const others = rshuf(QUADS.filter(k => k !== it.kind)).slice(0, 2);
      choose(it, ctx, title, { fig: sv(poly(quad(it.kind), "#C8E6C9")), q: "¿Qué cuadrilátero es?", opts: rshuf([it.kind, ...others]), ok: it.kind, label: nameLabel(st), wide: true });
    }
  };
  // Ángulos: agudo, recto, obtuso, llano
  const ANGS = ["agudo", "recto", "obtuso", "llano"];
  E.angulos = {
    make: (i) => { const kind = rpick(i % 4 === 3 ? ANGS : ANGS.slice(0, 3)); return { kind, key: "ángulo " + kind }; },
    show: (it, ctx, title, st) => {
      const th = { agudo: rnd(25, 75), recto: 90, obtuso: rnd(108, 160), llano: 180 }[it.kind];
      const r0 = rnd(0, 360); const V = [0, 0], P = [1, 0], Q = [Math.cos(deg(th)), -Math.sin(deg(th))];
      const [v, p, q] = fitPts(G.rot([V, P, Q], r0), 70);
      const ray = (a, b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      const fig = sv(ray(v, p) + ray(v, q) + angMark(v, p, q, 12, RED) + `<circle cx="${v[0]}" cy="${v[1]}" r="2.6" fill="${INK}"/>`);
      const others = rshuf(ANGS.filter(k => k !== it.kind)).slice(0, 2);
      choose(it, ctx, title, { fig, q: "¿Qué ángulo es?", opts: rshuf([it.kind, ...others]), ok: it.kind, label: nameLabel(st), wide: true });
    }
  };
  // Rectas: paralelas, perpendiculares, secantes oblicuas
  const RECTS = ["paralelas", "perpendiculares", "secantes oblicuas"];
  E.rectas = {
    make: (i) => { const kind = RECTS[(i + rint(0, 2)) % 3]; return { kind, key: "rectas " + kind }; },
    show: (it, ctx, title, st) => {
      const phi = rnd(0, 180); const line = (cx, cy, a, c) => { const u = [Math.cos(deg(a)), Math.sin(deg(a))];
        return `<line x1="${f1(cx - u[0] * 70)}" y1="${f1(cy - u[1] * 70)}" x2="${f1(cx + u[0] * 70)}" y2="${f1(cy + u[1] * 70)}" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>`; };
      let body;
      if (it.kind === "paralelas") { const d = rnd(16, 24), n = [-Math.sin(deg(phi)) * d, Math.cos(deg(phi)) * d]; body = line(50 + n[0], 50 + n[1], phi, "#1E88E5") + line(50 - n[0], 50 - n[1], phi, "#43A047"); }
      else { const dlt = it.kind === "perpendiculares" ? 90 : rpick([rnd(28, 60), rnd(120, 152)]); const cx = rnd(40, 60), cy = rnd(40, 60); body = line(cx, cy, phi, "#1E88E5") + line(cx, cy, phi + dlt, "#43A047"); }
      choose(it, ctx, title, { fig: sv(`<rect x="2" y="2" width="96" height="96" rx="6" fill="#fff" stroke="#E4DEF0"/>${body}`), q: "¿Cómo son estas rectas?", opts: rshuf(RECTS), ok: it.kind, label: nameLabel(st), wide: true });
    }
  };
  // Figura de cuadritos (sin huecos) para perímetro y área
  function polyomino(size, cols = 8, rows = 6) {
    for (let t = 0; t < 300; t++) {
      const set = new Set([`${rint(2, rows - 3)},${rint(2, cols - 3)}`]);
      while (set.size < size) { const [r, c] = rpick([...set]).split(",").map(Number); const [dr, dc] = rpick([[1, 0], [-1, 0], [0, 1], [0, -1]]); const nr = r + dr, nc = c + dc; if (nr >= 0 && nc >= 0 && nr < rows && nc < cols) set.add(nr + "," + nc); }
      // sin huecos: todo lo vacío debe llegar al borde
      const seen = new Set(), q = []; for (let r = -1; r <= rows; r++) for (let c = -1; c <= cols; c++) if (r < 0 || c < 0 || r === rows || c === cols) { seen.add(r + "," + c); q.push([r, c]); }
      while (q.length) { const [r, c] = q.pop(); for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (r + dr) + "," + (c + dc); if (r + dr < -1 || c + dc < -1 || r + dr > rows || c + dc > cols || seen.has(k) || set.has(k)) continue; seen.add(k); q.push([r + dr, c + dc]); } }
      if (seen.size + set.size === (rows + 2) * (cols + 2)) {
        let per = 0; set.forEach(k => { const [r, c] = k.split(",").map(Number); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { if (!set.has((r + dr) + "," + (c + dc))) per++; }); });
        return { cells: [...set].sort(), area: set.size, per, cols, rows };
      }
    }
  }
  function gridFig(pm, color) {
    const s = 12, W = pm.cols * s, H = pm.rows * s;
    const lines = Array.from({ length: pm.cols + 1 }, (_, i) => `<line x1="${i * s}" y1="0" x2="${i * s}" y2="${H}"/>`).join("") + Array.from({ length: pm.rows + 1 }, (_, i) => `<line x1="0" y1="${i * s}" x2="${W}" y2="${i * s}"/>`).join("");
    const cells = pm.cells.map(k => { const [r, c] = k.split(",").map(Number); return `<rect x="${c * s}" y="${r * s}" width="${s}" height="${s}" fill="${color}"/>`; }).join("");
    return sv(`<rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>${cells}<g stroke="#9C94B5" stroke-width=".7">${lines}</g>`, `-2 -2 ${W + 4} ${H + 4}`, "g-wide");
  }
  E.perimetro = {
    make: (i, n) => { const pm = polyomino(rint(4, i < n / 2 ? 7 : 10)); return { pm, key: "perímetro " + pm.cells.join(".") }; },
    show: (it, ctx, title) => {
      const pm = it.pm; const leg = `<div class="g-legend"><span class="g-unit"></span> lado del cuadradito = 1 cm</div>`;
      choose(it, ctx, title, { fig: `<div class="g-col">${gridFig(pm, "#FFCC80")}${leg}</div>`, q: "¿Cuánto mide su perímetro?", sayQ: "¿Cuánto mide el perímetro de la figura? Cuenta los lados de alrededor. Cada lado del cuadradito mide un centímetro.",
        opts: numOpts(pm.per, [pm.area, pm.per + 2, pm.per - 2]), ok: pm.per, label: x => `<span class="g-num">${x} cm</span>` });
    }
  };
  E.area = {
    make: (i, n) => { const pm = polyomino(rint(4, i < n / 2 ? 8 : 12)); return { pm, key: "área " + pm.cells.join(".") }; },
    show: (it, ctx, title) => {
      const pm = it.pm; const leg = `<div class="g-legend"><span class="g-unit"></span> 1 cuadradito = 1 cm²</div>`;
      choose(it, ctx, title, { fig: `<div class="g-col">${gridFig(pm, "#90CAF9")}${leg}</div>`, q: "¿Cuál es su área?", sayQ: "¿Cuál es el área de la figura? Cuenta los cuadraditos. Cada cuadradito es un centímetro cuadrado.",
        opts: numOpts(pm.area, [pm.per, pm.area + 2, pm.area - 1]), ok: pm.area, label: x => `<span class="g-num">${x} cm²</span>` });
    }
  };
  // Coordenadas en cuadrícula (como en «hundir la flota»)
  const COORD_OBJ = [{ e: "🚢", n: "el barco" }, { e: "🐙", n: "el pulpo" }, { e: "⭐", n: "la estrella" }, { e: "🏝️", n: "la isla" }, { e: "🐳", n: "la ballena" }, { e: "⚓", n: "el ancla" }];
  const LET = "ABCDEF";
  E.coordenadas = {
    make: () => { const objs = rshuf(COORD_OBJ).slice(0, 4), cells = []; while (cells.length < 4) { const c = [rint(0, 5), rint(0, 4)]; if (!cells.some(x => x[0] === c[0] && x[1] === c[1])) cells.push(c); }
      const mode = rpick(["dónde", "qué"]); const t = rint(0, 3); return { objs, cells, mode, t, key: `coordenadas ${mode} ${objs[t].n} ${LET[cells[t][0]]}${cells[t][1] + 1}` }; },
    show: (it, ctx, title) => {
      const s = 14, ox = 12, oy = 12; const lab = c => LET[c[0]] + (c[1] + 1);
      let body = `<rect x="${ox}" y="${oy}" width="${6 * s}" height="${5 * s}" fill="#E3F2FD"/>`;
      for (let i = 0; i <= 6; i++) body += `<line x1="${ox + i * s}" y1="${oy}" x2="${ox + i * s}" y2="${oy + 5 * s}" stroke="#90A4AE" stroke-width=".8"/>`;
      for (let j = 0; j <= 5; j++) body += `<line x1="${ox}" y1="${oy + j * s}" x2="${ox + 6 * s}" y2="${oy + j * s}" stroke="#90A4AE" stroke-width=".8"/>`;
      for (let i = 0; i < 6; i++) body += `<text x="${ox + i * s + s / 2}" y="${oy - 3}" font-size="8" font-weight="700" text-anchor="middle" fill="${INK}">${LET[i]}</text>`;
      for (let j = 0; j < 5; j++) body += `<text x="${ox - 4}" y="${oy + j * s + s / 2 + 3}" font-size="8" font-weight="700" text-anchor="end" fill="${INK}">${j + 1}</text>`;
      it.objs.forEach((o, k) => { const [c, r] = it.cells[k]; body += `<text x="${ox + c * s + s / 2}" y="${oy + r * s + s / 2 + 4}" font-size="10" text-anchor="middle">${o.e}</text>`; });
      const fig = sv(body, `0 0 ${ox + 6 * s + 4} ${oy + 5 * s + 4}`, "g-wide g-tall");
      const tc = it.cells[it.t];
      if (it.mode === "dónde") {
        const near = [[tc[0], (tc[1] + 1) % 5], [(tc[0] + 1) % 6, tc[1]], [tc[0] === 0 ? 1 : tc[0] - 1, tc[1]], [tc[0], tc[1] === 0 ? 1 : tc[1] - 1]].map(lab).filter(x => x !== lab(tc));
        const opts = rshuf([lab(tc), ...rshuf([...new Set(near)]).slice(0, 2)]);
        choose(it, ctx, title, { fig, q: `¿En qué casilla está ${it.objs[it.t].n}?`, opts, ok: lab(tc) });
      } else {
        const opts = rshuf([it.t, ...rshuf([0, 1, 2, 3].filter(x => x !== it.t)).slice(0, 2)]);
        choose(it, ctx, title, { fig, q: `¿Qué hay en la casilla ${lab(tc)}?`, opts, ok: it.t, emo: true, wide: false, label: k => `<span class="in-opt emoji">${it.objs[k].e}</span><span hidden data-word="${it.objs[k].n}"></span>` });
      }
    }
  };

  /* ================= 5.º y 6.º ================= */
  // Medir ángulos con el transportador
  E.transportador = {
    make: (i) => { let a; do { a = rint(2, 16) * 10; } while (a === 90 && Math.random() < .7); return { a, key: "transportador " + a }; },
    show: (it, ctx, title) => {
      const cx = 100, cy = 104, R = 90, a = it.a, P = d => [f1(cx + Math.cos(deg(d)) * R), f1(cy - Math.sin(deg(d)) * R)];
      let b = `<path d="M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z" fill="#FFF8E1" stroke="#C9A64A" stroke-width="1.5"/>`;
      for (let d = 0; d <= 180; d += 5) { const l = d % 10 ? 4 : 8, c = Math.cos(deg(d)), s = Math.sin(deg(d));
        b += `<line x1="${f1(cx + c * R)}" y1="${f1(cy - s * R)}" x2="${f1(cx + c * (R - l))}" y2="${f1(cy - s * (R - l))}" stroke="#8D6E1F" stroke-width="${d % 10 ? .6 : 1}"/>`;
        if (d % 10 === 0) { b += `<text x="${f1(cx + c * (R - 14))}" y="${f1(cy - s * (R - 14) + 2)}" font-size="6" text-anchor="middle" fill="#5D4500">${d}</text>`;
          b += `<text x="${f1(cx + c * (R - 24))}" y="${f1(cy - s * (R - 24) + 2)}" font-size="4.6" text-anchor="middle" fill="#B0904A">${180 - d}</text>`; } }
      const [px, py] = P(0), [qx, qy] = P(a);
      b += `<line x1="${cx}" y1="${cy}" x2="${f1(cx + R + 6)}" y2="${cy}" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>`;
      b += `<line x1="${cx}" y1="${cy}" x2="${f1(cx + Math.cos(deg(a)) * (R + 6))}" y2="${f1(cy - Math.sin(deg(a)) * (R + 6))}" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>`;
      b += angMark([cx, cy], [px, py], [qx, qy], 16, "#1E88E5") + `<circle cx="${cx}" cy="${cy}" r="2.4" fill="${INK}"/>`;
      const opts = numOpts(a, [180 - a, a + 10, a - 10].filter(x => x !== a));
      choose(it, ctx, title, { fig: sv(b, "0 0 200 112", "g-wide g-xl"), q: "¿Cuánto mide el ángulo?", sayQ: "¿Cuánto mide el ángulo? Empieza a contar desde el cero.", opts, ok: a, label: x => `<span class="g-num">${x}°</span>` });
    }
  };
  // Áreas de figuras con sus medidas
  const AREA_KINDS = ["rectángulo", "cuadrado", "triángulo", "romboide", "rombo", "trapecio"];
  E.areas = {
    make: (i) => { const kind = AREA_KINDS[(i + rint(0, 5)) % 6]; let d;
      if (kind === "rectángulo") { const b = rint(4, 12); let h; do { h = rint(2, 9); } while (h === b); d = { b, h }; }
      else if (kind === "cuadrado") d = { l: rint(3, 12) };
      else if (kind === "triángulo") { let b, h; do { b = rint(4, 12); h = rint(3, 10); } while ((b * h) % 2); d = { b, h, o: rnd(.15, .85) }; }
      else if (kind === "romboide") d = { b: rint(5, 12), h: rint(3, 8), s: rnd(.25, .45) };
      else if (kind === "rombo") { let D, dd; do { D = rint(6, 14); dd = rint(3, 10); } while ((D * dd) % 2 || dd >= D); d = { D, d: dd }; }
      else { let B, b, h; do { B = rint(7, 14); b = rint(3, B - 2); h = rint(3, 8); } while (((B + b) * h) % 2); d = { B, b, h, o: rnd(.1, .9) }; }
      return { kind, d, key: "área " + kind + " " + Object.values(d).map(v => Math.round(v * 10)).join("x") }; },
    show: (it, ctx, title, st) => {
      const { kind, d } = it; let ok, cands, shape, labels = "", sayM, pts;
      const T = (x, y, t, anchor = "middle") => `<text x="${f1(x)}" y="${f1(y)}" font-size="7" font-weight="700" text-anchor="${anchor}" fill="${INK}">${t}</text>`;
      const dash = (a, b) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 2.5"/>`;
      const W = 92, H = 64, x0 = 14, y0 = 82;   // la figura cabe en W×H con la base en y0
      if (kind === "rectángulo" || kind === "cuadrado") {
        const b = d.b || d.l, h = d.h || d.l, k = Math.min(W / b, H / h); pts = [[x0, y0], [x0 + b * k, y0], [x0 + b * k, y0 - h * k], [x0, y0 - h * k]];
        labels = T(x0 + b * k / 2, y0 + 9, b + " cm") + (kind === "rectángulo" ? T(x0 + b * k + 3, y0 - h * k / 2 + 2, h + " cm", "start") : "");
        ok = b * h; cands = kind === "cuadrado" ? [4 * b, 2 * b] : [2 * (b + h), b + h];
        sayM = kind === "cuadrado" ? `El lado mide ${b} centímetros.` : `La base mide ${b} centímetros y la altura ${h} centímetros.`;
      } else if (kind === "triángulo") {
        const k = Math.min(W / d.b, H / d.h), ax = x0 + d.b * k * d.o; pts = [[x0, y0], [x0 + d.b * k, y0], [ax, y0 - d.h * k]];
        labels = T(x0 + d.b * k / 2, y0 + 9, d.b + " cm") + dash([ax, y0 - d.h * k], [ax, y0]) + T(ax + 3, y0 - d.h * k / 2, d.h + " cm", "start");
        ok = d.b * d.h / 2; cands = [d.b * d.h, d.b + d.h]; sayM = `La base mide ${d.b} centímetros y la altura ${d.h} centímetros.`;
      } else if (kind === "romboide") {
        const k = Math.min(W / (d.b * (1 + d.s)), H / d.h), sx = d.b * d.s * k; pts = [[x0, y0], [x0 + d.b * k, y0], [x0 + d.b * k + sx, y0 - d.h * k], [x0 + sx, y0 - d.h * k]];
        labels = T(x0 + d.b * k / 2, y0 + 9, d.b + " cm") + dash([x0 + sx, y0 - d.h * k], [x0 + sx, y0]) + T(x0 + sx + 3, y0 - d.h * k / 2, d.h + " cm", "start");
        ok = d.b * d.h; cands = [d.b * d.h / 2, 2 * (d.b + d.h)]; sayM = `La base mide ${d.b} centímetros y la altura ${d.h} centímetros.`;
      } else if (kind === "rombo") {
        const k = Math.min(W / d.D, (H + 6) / d.d), cx = x0 + d.D * k / 2, cy = 52; pts = [[cx - d.D * k / 2, cy], [cx, cy - d.d * k / 2], [cx + d.D * k / 2, cy], [cx, cy + d.d * k / 2]];
        labels = dash(pts[0], pts[2]) + dash(pts[1], pts[3]) + T(cx - d.D * k / 4, cy - 2, d.D + " cm") + T(cx + 3, cy - d.d * k / 4, d.d + " cm", "start");
        ok = d.D * d.d / 2; cands = [d.D * d.d, d.D + d.d]; sayM = `La diagonal mayor mide ${d.D} centímetros y la menor ${d.d} centímetros.`;
      } else {
        const k = Math.min(W / d.B, H / d.h), bx = x0 + (d.B - d.b) * k * d.o; pts = [[x0, y0], [x0 + d.B * k, y0], [bx + d.b * k, y0 - d.h * k], [bx, y0 - d.h * k]];
        labels = T(x0 + d.B * k / 2, y0 + 9, d.B + " cm") + T(bx + d.b * k / 2, y0 - d.h * k - 3, d.b + " cm") + dash([bx + d.b * k / 2, y0 - d.h * k], [bx + d.b * k / 2, y0]) + T(bx + d.b * k / 2 + 3, y0 - d.h * k / 2 + 2, d.h + " cm", "start");
        ok = (d.B + d.b) * d.h / 2; cands = [(d.B + d.b) * d.h, d.B * d.h]; sayM = `La base mayor mide ${d.B} centímetros, la base menor ${d.b} y la altura ${d.h} centímetros.`;
      }
      shape = poly(pts, "#E1BEE7");
      const fig = sv(shape + labels, "0 0 120 96", "g-wide");
      choose(it, ctx, title, { fig, q: `Área del ${kind}`, sayQ: `Calcula el área del ${kind}. ${sayM}`, opts: numOpts(ok, cands), ok, label: x => `<span class="g-num">${nf(x)} cm²</span>` });
    }
  };
  // Circunferencia y círculo: partes, radio y diámetro, longitud
  const PARTS = ["centro", "radio", "diámetro", "cuerda", "arco"];
  E.circulo = {
    make: (i) => { const mode = ["partes", "medidas", "partes", "longitud"][i % 4]; const part = rpick(PARTS), r = rint(2, 12), from = rpick(["radio", "diámetro"]);
      return { mode, part, r, from, key: mode === "partes" ? "círculo " + part : mode === "medidas" ? `círculo ${from} ${r}` : "longitud " + r }; },
    show: (it, ctx, title, st) => {
      const cx = 50, cy = 50, R = 38, P = a => [f1(cx + Math.cos(deg(a)) * R), f1(cy + Math.sin(deg(a)) * R)];
      const base = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#FFFDE7" stroke="${INK}" stroke-width="2.5"/>`;
      const ln = (a, b, w = 3.2) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${RED}" stroke-width="${w}" stroke-linecap="round"/>`;
      const dot = (c = INK, r = 2.2) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}"/>`;
      if (it.mode === "partes") {
        const a = rnd(0, 360); let m;
        if (it.part === "centro") m = dot(RED, 4);
        else if (it.part === "radio") m = dot() + ln([cx, cy], P(a));
        else if (it.part === "diámetro") m = dot() + ln(P(a), P(a + 180));
        else if (it.part === "cuerda") m = dot() + ln(P(a), P(a + rnd(70, 130)));
        else { const s = P(a), e = P(a + 80); m = dot() + `<path d="M${s[0]},${s[1]} A${R},${R} 0 0 1 ${e[0]},${e[1]}" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`; }
        const others = rshuf(PARTS.filter(p => p !== it.part)).slice(0, 2);
        return choose(it, ctx, title, { fig: sv(base + m), q: "¿Cómo se llama lo que está en rojo?", opts: rshuf([it.part, ...others]), ok: it.part, label: nameLabel(st), wide: true });
      }
      if (it.mode === "medidas") {
        const isR = it.from === "radio", v = isR ? it.r : it.r * 2, ok = isR ? it.r * 2 : it.r, a = rnd(200, 340);
        const m = dot() + (isR ? ln([cx, cy], P(a)) : ln(P(a), P(a + 180))) + `<text x="50" y="97" font-size="8" font-weight="700" text-anchor="middle" fill="${INK}">${isR ? "radio" : "diámetro"} = ${v} cm</text>`;
        const want = isR ? "diámetro" : "radio";
        return choose(it, ctx, title, { fig: sv(base + m, "0 0 100 100"), q: `El ${it.from} mide ${v} cm. ¿Cuánto mide el ${want}?`, opts: numOpts(ok, isR ? [it.r / 2 % 1 ? it.r + 2 : it.r / 2, it.r * 4] : [it.r * 4, it.r * 2 + 2]), ok, label: x => `<span class="g-num">${nf(x)} cm</span>` });
      }
      const L = 2 * 3.14 * it.r, a = rnd(200, 340);
      const m = dot() + ln([cx, cy], P(a)) + `<text x="50" y="97" font-size="8" font-weight="700" text-anchor="middle" fill="${INK}">r = ${it.r} cm · π = 3,14</text>`;
      const opts = numOpts(Math.round(L * 100) / 100, [3.14 * it.r, 3.14 * it.r * it.r, 2 * it.r].map(x => Math.round(x * 100) / 100));
      choose(it, ctx, title, { fig: sv(base + m), q: "¿Cuánto mide la longitud de la circunferencia?", sayQ: `El radio mide ${it.r} centímetros. ¿Cuánto mide la longitud de la circunferencia? Usa pi igual a tres coma catorce.`,
        opts, ok: Math.round(L * 100) / 100, label: x => `<span class="g-num">${nf(x)} cm</span>` });
    }
  };
  // Poliedros: caras, vértices y aristas
  const POLYS = [
    { n: "cubo", art: "el", t: "prisma", k: 4, cube: true }, { n: "prisma triangular", art: "el", t: "prisma", k: 3 }, { n: "prisma pentagonal", art: "el", t: "prisma", k: 5 },
    { n: "prisma hexagonal", art: "el", t: "prisma", k: 6 }, { n: "pirámide triangular", art: "la", t: "pirámide", k: 3 }, { n: "pirámide cuadrangular", art: "la", t: "pirámide", k: 4 },
    { n: "pirámide pentagonal", art: "la", t: "pirámide", k: 5 }, { n: "pirámide hexagonal", art: "la", t: "pirámide", k: 6 }
  ];
  const counts = b => b.t === "prisma" ? { caras: b.k + 2, vértices: 2 * b.k, aristas: 3 * b.k } : { caras: b.k + 1, vértices: b.k + 1, aristas: 2 * b.k };
  function hull(pts) {
    const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = []; for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  function polySVG(b) {
    const cx = 50, cy = 80, k = b.k, t0 = b.cube ? Math.PI / 4 : Math.PI / 2 + Math.PI / k * .5 + .25;
    const rx = b.cube ? 27 : 30, ry = b.cube ? 10 : 10, Hh = b.cube ? 40 : 50;
    const base = Array.from({ length: k }, (_, i) => { const t = t0 + i * 2 * Math.PI / k; return { x: f1(cx + Math.cos(t) * rx), y: f1(cy + Math.sin(t) * ry), back: Math.sin(t) < -.05 }; });
    const xs = base.map(p => p.x), xmin = Math.min(...xs), xmax = Math.max(...xs);
    const sil = p => p.x === xmin || p.x === xmax;
    const edges = [];
    for (let i = 0; i < k; i++) { const a = base[i], c = base[(i + 1) % k]; const my = (a.y + c.y) / 2; edges.push([a, c, my < cy - .5]); }
    let top = [], apex = null;
    if (b.t === "prisma") { top = base.map(p => ({ x: p.x, y: f1(p.y - Hh) })); for (let i = 0; i < k; i++) { edges.push([top[i], top[(i + 1) % k], false]); edges.push([base[i], top[i], base[i].back && !sil(base[i])]); } }
    else { apex = { x: cx, y: cy - 62 }; base.forEach(p => edges.push([p, apex, p.back && !sil(p)])); }
    const all = [...base, ...top, ...(apex ? [apex] : [])].map(p => [p.x, p.y]);
    const fill = `<polygon points="${G.ptsStr(hull(all))}" fill="#D1C4E9" fill-opacity=".55"/>`;
    const es = edges.sort((a, b) => a[2] - b[2] ? (a[2] ? -1 : 1) : 0).map(([a, c, h]) => `<line x1="${a.x}" y1="${a.y}" x2="${c.x}" y2="${c.y}" stroke="${INK}" stroke-width="${h ? 1.4 : 2.4}" ${h ? 'stroke-dasharray="3 2.5" opacity=".7"' : ""} stroke-linecap="round"/>`).join("");
    return sv(fill + es, "0 0 100 100");
  }
  E.poliedros = {
    make: (i) => { const b = rpick(POLYS), what = ["caras", "vértices", "aristas"][(i + rint(0, 2)) % 3]; return { b, what, key: `${b.n} ${what}` }; },
    show: (it, ctx, title, st) => {
      const c = counts(it.b), ok = c[it.what];
      const other = Object.values(c).filter(v => v !== ok);
      choose(it, ctx, title, { fig: polySVG(it.b) + `<span class="g-word g-wrap" style="font-family:${fontOf(st).css}">${it.b.n.split(" ").map(w => txt(st, w)).join(" ")}</span>`,
        q: `¿Cuántas ${it.what} tiene ${it.b.art} ${it.b.n}?`, sayQ: `¿Cuántas ${it.what} tiene ${it.b.art} ${it.b.n}? Las líneas de puntos son las que no se ven.`, opts: numOpts(ok, other), ok });
    }
  };
  // Desarrollos del cubo: se comprueba plegando de verdad (rodando un dado por la red)
  function foldsToCube(cells) {
    const set = new Set(cells.map(c => c.join(","))), opp = f => 5 - f; const start = cells[0];
    const seen = new Map([[start.join(","), { d: 0, n: 1, e: 2 }]]), q = [start];
    while (q.length) { const [r, c] = q.shift(); const s = seen.get(r + "," + c);
      const moves = [[0, 1, { d: s.e, n: s.n, e: opp(s.d) }], [0, -1, { d: opp(s.e), n: s.n, e: s.d }], [-1, 0, { d: s.n, n: opp(s.d), e: s.e }], [1, 0, { d: opp(s.n), n: s.d, e: s.e }]];
      for (const [dr, dc, ns] of moves) { const k = (r + dr) + "," + (c + dc); if (set.has(k) && !seen.has(k)) { seen.set(k, ns); q.push([r + dr, c + dc]); } } }
    return new Set([...seen.values()].map(s => s.d)).size === 6;
  }
  function canon(cells) {
    const forms = []; let cur = cells;
    for (let m = 0; m < 2; m++) { for (let r = 0; r < 4; r++) { cur = cur.map(([a, b]) => [b, -a]); const mr = Math.min(...cur.map(c => c[0])), mc = Math.min(...cur.map(c => c[1]));
      forms.push(cur.map(([a, b]) => [a - mr, b - mc]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map(c => c.join(",")).join(";")); } cur = cur.map(([a, b]) => [a, -b]); }
    return forms.sort()[0];
  }
  function hexomino() {
    for (;;) { const set = new Set(["0,0"]); while (set.size < 6) { const [r, c] = rpick([...set]).split(",").map(Number); const [dr, dc] = rpick([[1, 0], [-1, 0], [0, 1], [0, -1]]); set.add((r + dr) + "," + (c + dc)); }
      const cells = [...set].map(s => s.split(",").map(Number)); const mr = Math.min(...cells.map(c => c[0])), mc = Math.min(...cells.map(c => c[1]));
      const n = cells.map(([a, b]) => [a - mr, b - mc]); if (Math.max(...n.map(c => c[0])) <= 3 && Math.max(...n.map(c => c[1])) <= 4) return n; }
  }
  function netSVG(cells, color) {
    const s = 14, R = Math.max(...cells.map(c => c[0])) + 1, C = Math.max(...cells.map(c => c[1])) + 1;
    return `<svg class="g-svg g-net" viewBox="-2 -2 ${C * s + 4} ${R * s + 4}" aria-hidden="true">${cells.map(([r, c]) => `<rect x="${c * s}" y="${r * s}" width="${s}" height="${s}" fill="${color}" stroke="${INK}" stroke-width="1.4"/>`).join("")}</svg>`;
  }
  E.desarrollos = {
    make: () => { let good; do { good = hexomino(); } while (!foldsToCube(good)); const bad = [], seen = new Set([canon(good)]);
      while (bad.length < 2) { const h = hexomino(), k = canon(h); if (!foldsToCube(h) && !seen.has(k)) { seen.add(k); bad.push(h); } }
      return { good, bad, key: "desarrollo " + canon(good) }; },
    show: (it, ctx, title) => {
      const col = rpick(["#FFCC80", "#A5D6A7", "#90CAF9", "#F48FB1"]); const opts = rshuf([it.good, ...it.bad]);
      choose(it, ctx, title, { fig: sv(`<g transform="translate(0 4)">${G.EXT.desarrollos.cube}</g>`, "0 0 100 100", "g-mid"), q: "¿Con qué desarrollo se puede construir un cubo?", sayQ: "¿Con qué desarrollo se puede construir un cubo? Imagina que lo doblas.",
        opts, ok: it.good, emo: true, wide: false, label: c => netSVG(c, col) });
    },
    cube: `<polygon points="24,40 60,40 60,80 24,80" fill="#FFCC80" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><polygon points="24,40 40,24 76,24 60,40" fill="#FFE0B2" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><polygon points="60,40 76,24 76,64 60,80" fill="#FFB74D" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`
  };
  // Escala en mapas
  const PLACES = [["🏠", "el pueblo"], ["🏖️", "la playa"], ["🏰", "el castillo"], ["⛰️", "la montaña"], ["🌲", "el bosque"], ["⛪", "la ermita"], ["🏫", "el colegio"]];
  const NUMSCALE = [[50000, .5], [100000, 1], [200000, 2], [25000, .25], [500000, 5]];
  E.escala = {
    make: (i) => { const [a, b] = rshuf(PLACES).slice(0, 2), n = rint(2, 8); const numeric = i % 2 === 1;
      const [den, K] = numeric ? rpick(NUMSCALE) : [0, rpick([2, 3, 4, 5, 10])]; return { a, b, n, den, K, key: `escala ${n}x${K}` }; },
    show: (it, ctx, title) => {
      const u = Math.min(20, 160 / it.n), x0 = 100 - it.n * u / 2, y = 52, x1 = x0 + it.n * u;
      let b = `<rect x="2" y="2" width="196" height="96" rx="6" fill="#F1F8E9" stroke="#C5E1A5"/>`;
      b += `<path d="M${x0},${y} C${x0 + it.n * u * .3},${y - 26} ${x1 - it.n * u * .3},${y + 22} ${x1},${y}" fill="none" stroke="#BCAAA4" stroke-width="3" stroke-dasharray="4 3"/>`;
      b += `<text x="${x0}" y="${y - 8}" font-size="16" text-anchor="middle">${it.a[0]}</text><text x="${x1}" y="${y - 8}" font-size="16" text-anchor="middle">${it.b[0]}</text>`;
      b += `<line x1="${x0}" y1="${y + 14}" x2="${x1}" y2="${y + 14}" stroke="${RED}" stroke-width="2"/>`;
      b += `<rect x="${x0 - 4}" y="${y + 18}" width="${it.n * u + 8}" height="16" fill="#FFF59D" stroke="#C9A64A" stroke-width="1"/>`;
      for (let i = 0; i <= it.n; i++) b += `<line x1="${x0 + i * u}" y1="${y + 18}" x2="${x0 + i * u}" y2="${y + 24}" stroke="#5D4500" stroke-width="1"/><text x="${x0 + i * u}" y="${y + 31}" font-size="6" text-anchor="middle" fill="#5D4500">${i}</text>`;
      b += `<text x="${x1 + 8}" y="${y + 31}" font-size="6" fill="#5D4500">cm</text>`;
      const scaleTxt = it.den ? `Escala 1 : ${it.den.toLocaleString("es-ES")}` : `Escala: 1 cm → ${it.K} km`;
      b += `<text x="10" y="16" font-size="9" font-weight="700" fill="${INK}">${scaleTxt}</text>`;
      const ok = Math.round(it.n * it.K * 100) / 100;
      const opts = numOpts(ok, [ok * 10, it.n, ok + it.K, it.den ? ok / 10 : it.n + it.K]);
      const q = `¿Qué distancia real hay entre ${it.a[1]} y ${it.b[1]}?`;
      const sayScale = it.den ? `La escala es uno a ${it.den.toLocaleString("es-ES")}.` : `En la escala, un centímetro son ${it.K} kilómetros.`;
      choose(it, ctx, title, { fig: sv(b, "0 0 200 100", "g-wide"), q, sayQ: `${sayScale} En el mapa hay ${it.n} centímetros. ${q}`, opts, ok, label: x => `<span class="g-num">${nf(x)} km</span>` });
    }
  };
  // Coordenadas cartesianas (primer cuadrante)
  E.cartesianas = {
    make: (i) => { let x, y; do { x = rint(1, 8); y = rint(1, 8); } while (x === y); const mode = i % 2 ? "busca" : "lee"; return { x, y, mode, key: `cartesianas ${mode} ${x},${y}` }; },
    show: (it, ctx, title) => {
      const O = [14, 100], s = 10, X = v => O[0] + v * s, Y = v => O[1] - v * s;
      let b = "";
      for (let i = 0; i <= 8; i++) b += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(8.4)}" stroke="#E0DAEE" stroke-width=".7"/><line x1="${X(0)}" y1="${Y(i)}" x2="${X(8.4)}" y2="${Y(i)}" stroke="#E0DAEE" stroke-width=".7"/>`;
      b += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(8.8)}" y2="${Y(0)}" stroke="${INK}" stroke-width="1.6"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(8.8)}" stroke="${INK}" stroke-width="1.6"/>`;
      for (let i = 1; i <= 8; i++) b += `<text x="${X(i)}" y="${Y(0) + 7}" font-size="5.5" text-anchor="middle" fill="${INK}">${i}</text><text x="${X(0) - 3}" y="${Y(i) + 2}" font-size="5.5" text-anchor="end" fill="${INK}">${i}</text>`;
      b += `<text x="${X(0) - 3}" y="${Y(0) + 7}" font-size="5.5" text-anchor="end" fill="${INK}">0</text><text x="${X(8.9)}" y="${Y(0) + 2}" font-size="6" font-weight="700" fill="${INK}">X</text><text x="${X(0)}" y="${Y(9.1)}" font-size="6" font-weight="700" text-anchor="middle" fill="${INK}">Y</text>`;
      const pt = (x, y, l, c) => `<circle cx="${X(x)}" cy="${Y(y)}" r="2.6" fill="${c}"/><text x="${X(x) + 3}" y="${Y(y) - 3}" font-size="7" font-weight="700" fill="${c}">${l}</text>`;
      const fmt = ([x, y]) => `(${x}, ${y})`;
      if (it.mode === "lee") {
        b += pt(it.x, it.y, "P", RED);
        const ok = fmt([it.x, it.y]); const c = [[it.y, it.x], [it.x, it.y + 1 > 8 ? it.y - 1 : it.y + 1], [it.x + 1 > 8 ? it.x - 1 : it.x + 1, it.y]].map(fmt).filter(v => v !== ok);
        return choose(it, ctx, title, { fig: sv(b, "0 0 112 110", "g-wide g-tall"), q: "¿Cuáles son las coordenadas del punto P?", sayQ: "¿Cuáles son las coordenadas del punto P? Primero el eje horizontal y después el vertical.", opts: rshuf([ok, ...[...new Set(c)].slice(0, 2)]), ok });
      }
      // busca: tres puntos; uno es la trampa con las coordenadas al revés
      const ps = [[it.x, it.y], [it.y, it.x]]; while (ps.length < 3) { const p = [rint(1, 8), rint(1, 8)]; if (!ps.some(q => q[0] === p[0] && q[1] === p[1])) ps.push(p); }
      const L = rshuf(["A", "B", "C"]); const COLS = ["#1E88E5", "#43A047", "#8E24AA"];
      ps.forEach((p, i) => b += pt(p[0], p[1], L[i], COLS[i]));
      choose(it, ctx, title, { fig: sv(b, "0 0 112 110", "g-wide g-tall"), q: `¿Qué punto está en ${fmt([it.x, it.y])}?`, sayQ: `¿Qué punto está en ${it.x}, ${it.y}? Primero el eje horizontal y después el vertical.`, opts: ["A", "B", "C"], ok: L[0] });
    }
  };
})();
