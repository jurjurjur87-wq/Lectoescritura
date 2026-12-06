"use strict";
/* =========================================================
   ACTIVIDADES NUEVAS (2.ª tanda)
   Matemáticas: la balanza · fracciones con comida
   Geometría: mosaicos de la Alhambra · el geoplano
   ========================================================= */
(() => {
  const { choose, ownScreen, rint, rpick, rshuf } = NUEVAS._;
  const f1 = n => Math.round(n * 10) / 10;

  /* ================= LA BALANZA ================= */
  // Platillos: cosas = [{t:"box"} caja misteriosa | {t:"w", v} pesa | {t:"e", e} emoji]
  function scaleSVG(L, R, tilt, cls = "n-scale") {
    const th = tilt * Math.PI / 180, cx = 160, cy = 62, arm = 118;
    const end = s => [cx + s * arm * Math.cos(th), cy + s * arm * Math.sin(th)];
    const [lx, ly] = end(-1), [rx, ry] = end(1);
    const pan = (x, y, items) => {
      const py = y + 58, w = items.length > 3 ? 24 : 30, start = x - (Math.min(items.length, 4) * w) / 2 + w / 2;
      const things = items.map((it, i) => { const col = i % 4, row = Math.floor(i / 4), ix = start + col * w, iy = py - 4 - row * 26;
        if (it.t === "box") return `<g><rect x="${f1(ix - 13)}" y="${f1(iy - 26)}" width="26" height="26" rx="3" fill="#C68B4E" stroke="#8B5A2B" stroke-width="2"/><text x="${f1(ix)}" y="${f1(iy - 7)}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">?</text></g>`;
        if (it.t === "w") return `<g><path d="M${f1(ix - 12)} ${f1(iy)} L${f1(ix - 8)} ${f1(iy - 22)} H${f1(ix + 8)} L${f1(ix + 12)} ${f1(iy)} Z" fill="#5E6A75" stroke="#38414A" stroke-width="1.5"/><circle cx="${f1(ix)}" cy="${f1(iy - 25)}" r="3.5" fill="none" stroke="#38414A" stroke-width="2"/><text x="${f1(ix)}" y="${f1(iy - 6)}" text-anchor="middle" font-size="${it.v >= 10 ? 10 : 12}" font-weight="800" fill="#fff">${it.v}</text></g>`;
        return `<text x="${f1(ix)}" y="${f1(iy - 2)}" text-anchor="middle" font-size="${it.big ? 40 : 26}">${it.e}</text>`; }).join("");
      return `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x - 42)}" y2="${f1(py)}" stroke="#8D8D8D" stroke-width="1.5"/><line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x + 42)}" y2="${f1(py)}" stroke="#8D8D8D" stroke-width="1.5"/>
        ${things}<path d="M${f1(x - 50)} ${f1(py)} Q${f1(x)} ${f1(py + 18)} ${f1(x + 50)} ${f1(py)} Z" fill="#E2B93B" stroke="#9C7A14" stroke-width="2"/>`;
    };
    return `<svg class="${cls}" viewBox="0 0 320 210" aria-hidden="true">
      <path d="M128 204 H192 L170 186 H150 Z" fill="#6A55B5"/><rect x="155" y="${cy}" width="10" height="126" rx="4" fill="#6A55B5"/>
      <line x1="${f1(lx)}" y1="${f1(ly)}" x2="${f1(rx)}" y2="${f1(ry)}" stroke="#3B3355" stroke-width="8" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="8" fill="#3B3355"/>${pan(lx, ly, L)}${pan(rx, ry, R)}</svg>`;
  }
  const tiltOf = (l, r) => Math.max(-13, Math.min(13, (r - l) * 2.5));
  const HEAVY = [["el elefante", "🐘", "el ratón", "🐭"], ["la sandía", "🍉", "la cereza", "🍒"], ["la vaca", "🐄", "la gallina", "🐔"], ["el coche", "🚗", "la bici", "🚲"],
    ["la calabaza", "🎃", "la fresa", "🍓"], ["el oso", "🐻", "el pájaro", "🐦"], ["la mochila", "🎒", "el lápiz", "✏️"], ["la piña", "🍍", "la uva", "🍇"]];
  NUEVAS["x-balanza"] = {
    make: (i, n, lvl) => {
      if (lvl === 1) { const p = rpick(HEAVY), side = rpick([0, 1]), more = rpick([true, true, false]); return { mode: "pesa", p, side, more, key: "balanza " + p[1] + more }; }
      const mode = i % 2 ? "equilibra" : "misterio";
      if (mode === "equilibra") { const v = lvl === 2 ? rint(3, 12) : lvl === 3 ? rint(8, 25) : rint(15, 40); const e = rpick(["🍉", "🎃", "🧸", "📦", "🎒", "🪴"]); return { mode, v, e, key: `balanza eq ${e}${v}` }; }
      const k = lvl === 2 ? 1 : lvl === 3 ? rpick([1, 2]) : rint(2, 4), x = rint(2, lvl === 2 ? 9 : 12), a = lvl === 2 ? rpick([0, rint(1, 6)]) : rint(1, 8);
      const right = k * x + a; const parts = right > 10 ? [Math.floor(right / 2), right - Math.floor(right / 2)] : [right];
      return { mode, k, x, a, parts, key: `balanza ${k}x+${a}=${right}` };
    },
    show: (it, ctx, title) => {
      const lvl = ctx.lvl;
      if (it.mode === "pesa") {
        const [hn, he, ln, le] = it.p, L = it.side ? [{ t: "e", e: le, big: true }] : [{ t: "e", e: he, big: true }], R = it.side ? [{ t: "e", e: he, big: true }] : [{ t: "e", e: le, big: true }];
        const tilt = it.side ? 13 : -13, q = it.more ? "¿Qué pesa más?" : "¿Qué pesa menos?", ok = it.more ? he : le;
        return choose(it, ctx, title, { fig: scaleSVG(L, R, tilt), q, opts: rshuf([he, le]), ok, emo: true, two: true, label: e => `<span class="emoji">${e}</span>` });
      }
      if (it.mode === "misterio") {
        const L = [...Array(it.k).fill({ t: "box" }), ...(it.a ? [{ t: "w", v: it.a }] : [])], R = it.parts.map(v => ({ t: "w", v }));
        const q = `La balanza está equilibrada. ¿Cuánto pesa ${it.k > 1 ? "cada caja" : "la caja"}?`, sayQ = q + ` Cada pesa marca sus kilos.`;
        const cand = [...new Set([it.x + 1, it.x - 1, it.x + 2, it.k * it.x + it.a, it.a ? it.x + it.a : it.x * 2].filter(v => v > 0 && v !== it.x))];
        return choose(it, ctx, title, { fig: scaleSVG(L, R, 0) + `<div class="n-kg">Las pesas están en kilos</div>`, q, sayQ, opts: rshuf([it.x, ...rshuf(cand).slice(0, 2)]), ok: it.x, label: v => `<span class="n-num">${v} kg</span>` });
      }
      // equilibrar poniendo pesas
      const weights = lvl === 2 ? [1, 2, 5] : [1, 2, 5, 10]; let put = [];
      const q = `${it.e} pesa ${it.v} kilos. Pon pesas en el otro platillo hasta equilibrar la balanza.`;
      ownScreen(it, ctx, title, { q,
        fig: `<div data-sc>${scaleSVG([{ t: "e", e: it.e, big: true }], [], tiltOf(it.v, 0))}</div><div class="n-kg">${it.e} = ${it.v} kg</div>`,
        body: `<div class="n-weights">${weights.map(w => `<button class="n-wb" data-w="${w}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 36 L11 8 H29 L34 36 Z" fill="#5E6A75" stroke="#38414A" stroke-width="2"/><circle cx="20" cy="5" r="3.5" fill="none" stroke="#38414A" stroke-width="2"/><text x="20" y="29" text-anchor="middle" font-size="${w >= 10 ? 12 : 15}" font-weight="800" fill="#fff">${w}</text></svg><span>${w} kg</span></button>`).join("")}</div>
          <div class="n-put" data-put></div><button class="btn n-clear" data-clear>↩️ Quitar todas</button>`,
        check: () => { const s = put.reduce((a, b) => a + b, 0); return s === it.v ? true : s > it.v ? "Pesa demasiado. Quita alguna pesa." : "Todavía falta peso."; },
        onReady: (root, touch) => {
          const draw = () => { const s = put.reduce((a, b) => a + b, 0);
            app.querySelector("[data-sc]").innerHTML = scaleSVG([{ t: "e", e: it.e, big: true }], put.map(v => ({ t: "w", v })), tiltOf(it.v, s));
            root.querySelector("[data-put]").innerHTML = put.length ? `En el platillo: ${put.join(" + ")} = <b>${s} kg</b>` : "Toca las pesas para ponerlas"; };
          root.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { if (put.length >= 12) return; put.push(+b.dataset.w); touch(); draw(); });
          root.querySelector("[data-clear]").onclick = () => { put = []; draw(); };
          draw();
        } });
    }
  };

  /* ================= FRACCIONES CON COMIDA ================= */
  const DEN = { 2: ["medio", "medios"], 3: ["tercio", "tercios"], 4: ["cuarto", "cuartos"], 5: ["quinto", "quintos"], 6: ["sexto", "sextos"], 7: ["séptimo", "séptimos"], 8: ["octavo", "octavos"], 9: ["noveno", "novenos"], 10: ["décimo", "décimos"], 12: ["doceavo", "doceavos"] };
  const NUMW = ["cero", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"];
  const fsay = (a, b) => a === 1 && b === 2 ? "la mitad" : `${NUMW[a]} ${DEN[b][a === 1 ? 0 : 1]}`;
  const frac = (a, b) => `<span class="n-frac"><b>${a}</b><b>${b}</b></span>`;
  // Pizza en n porciones o tableta de chocolate de f×c onzas; on = porciones coloreadas
  function pizzaSVG(n, on, inter = false) {
    let p = "";
    for (let i = 0; i < n; i++) { const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n, r = 88;
      const x0 = 100 + r * Math.cos(a0), y0 = 100 + r * Math.sin(a0), x1 = 100 + r * Math.cos(a1), y1 = 100 + r * Math.sin(a1), am = (a0 + a1) / 2;
      const sel = on.has(i);
      p += `<g ${inter ? `data-pc="${i}" class="n-piece"` : ""}><path d="M100 100 L${f1(x0)} ${f1(y0)} A${r} ${r} 0 ${n === 1 ? 1 : 0} 1 ${f1(x1)} ${f1(y1)} Z" fill="${sel ? "#F2A93B" : "#FCEBD0"}" stroke="#B9772A" stroke-width="2.5"/>
        ${sel ? `<circle cx="${f1(100 + 52 * Math.cos(am))}" cy="${f1(100 + 52 * Math.sin(am))}" r="${n > 8 ? 5 : 8}" fill="#D84315"/><circle cx="${f1(100 + 30 * Math.cos(am - .15))}" cy="${f1(100 + 30 * Math.sin(am - .15))}" r="${n > 8 ? 3 : 5}" fill="#43A047"/>` : ""}</g>`; }
    return `<svg class="n-food" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="95" fill="#E3B26B"/>${p}</svg>`;
  }
  function chocoSVG(r, c, on, inter = false) {
    const W = 200, cw = W / c, ch = Math.min(cw, 140 / r); let p = "";
    for (let i = 0; i < r * c; i++) { const x = (i % c) * cw, y = Math.floor(i / c) * ch, sel = on.has(i);
      p += `<g ${inter ? `data-pc="${i}" class="n-piece"` : ""}><rect x="${f1(x + 2)}" y="${f1(y + 2)}" width="${f1(cw - 4)}" height="${f1(ch - 4)}" rx="4" fill="${sel ? "#7B4A2E" : "#F1E2D3"}" stroke="#5D3420" stroke-width="2.5"/>${sel ? `<rect x="${f1(x + 8)}" y="${f1(y + 8)}" width="${f1(cw - 16)}" height="${f1(ch - 16)}" rx="3" fill="#8F5A3A"/>` : ""}</g>`; }
    return `<svg class="n-food" viewBox="-2 -2 ${W + 4} ${f1(r * ch + 4)}" aria-hidden="true">${p}</svg>`;
  }
  const GRIDS = { 2: [1, 2], 3: [1, 3], 4: [2, 2], 5: [1, 5], 6: [2, 3], 8: [2, 4], 9: [3, 3], 10: [2, 5], 12: [3, 4] };
  const shape = (kind, n, on, inter) => kind === "pizza" ? pizzaSVG(n, on, inter) : chocoSVG(GRIDS[n][0], GRIDS[n][1], on, inter);
  const someOn = (n, k) => new Set(rshuf([...Array(n).keys()]).slice(0, k));
  NUEVAS["x-fracciones"] = {
    make: (i, n, lvl) => {
      const kind = rpick(["pizza", "choco"]);
      if (lvl <= 2) { const d = rpick([2, 4, 4]), a = d === 2 ? 1 : rpick([1, 1, 2, 3]); return { mode: i % 2 ? "lee" : "colorea", kind, a, b: d, key: `fracción ${a}/${d} ${i % 2}` }; }
      if (lvl === 3) { const d = rpick([2, 3, 4, 5, 6, 8]), a = rint(1, d - 1); return { mode: i % 2 ? "lee" : "colorea", kind, a, b: d, key: `fracción ${a}/${d} ${i % 2}` }; }
      const mode = ["compara", "equivalente", "cantidad", "colorea"][i % 4];
      if (mode === "compara") { const ds = rpick([[2, 4], [3, 6], [4, 8], [2, 3], [3, 4], [4, 6], [2, 8]]); const [b, d] = rshuf(ds); const a = rint(1, b - 1), c = rint(1, d - 1); return { mode, kind, a, b, c, d, key: `compara ${a}/${b} ${c}/${d}` }; }
      if (mode === "equivalente") { const b = rpick([2, 3, 4]), a = rint(1, b - 1), m = rpick([2, 2, 3]); return { mode, kind: "choco", a, b, m, key: `equiv ${a}/${b}x${m}` }; }
      if (mode === "cantidad") { const b = rpick([2, 3, 4, 5]), a = rint(1, b - 1), q = rint(2, 6), tot = b * q; const e = rpick(["🍪", "🍓", "🍬", "🧁"]); return { mode, a, b, tot, e, key: `cantidad ${a}/${b} de ${tot}` }; }
      const d = rpick([6, 8, 9, 10, 12]), a = rint(1, d - 1); return { mode: "colorea", kind: "choco", a, b: d, key: `fracción ${a}/${d} c` };
    },
    show: (it, ctx, title) => {
      const food = it.kind === "pizza" ? "de la pizza" : "de la tableta de chocolate";
      if (it.mode === "lee") {
        const on = someOn(it.b, it.a), ok = `${it.a}/${it.b}`;
        const cand = [...new Set([`${it.b - it.a}/${it.b}`, `${it.a}/${it.b + 1}`, `${it.a}/${it.b - it.a}`, `${it.b}/${it.a}`, `${Math.min(it.a + 1, it.b)}/${it.b}`].filter(x => x !== ok && !x.endsWith("/0") && !x.startsWith("0/")))];
        return choose(it, ctx, title, { fig: shape(it.kind, it.b, on), q: `¿Qué fracción ${food} está coloreada?`, opts: rshuf([ok, ...rshuf(cand).slice(0, 2)]), ok, label: x => frac(...x.split("/")) });
      }
      if (it.mode === "compara") {
        const v1 = it.a / it.b, v2 = it.c / it.d, eq = Math.abs(v1 - v2) < 1e-9;
        const o1 = `${it.a}/${it.b}`, o2 = `${it.c}/${it.d}`, ok = eq ? "iguales" : v1 > v2 ? o1 : o2;
        const fig = `<div class="n-two">${shape(it.kind, it.b, someOn(it.b, it.a))}${shape(it.kind, it.d, someOn(it.d, it.c))}</div>`;
        return choose(it, ctx, title, { fig, q: "¿Qué fracción es mayor?", sayQ: `¿Qué es mayor, ${fsay(it.a, it.b)} o ${fsay(it.c, it.d)}?`, opts: [o1, o2, "iguales"], ok,
          label: x => x === "iguales" ? `<span class="n-num n-small">Son iguales</span>` : frac(...x.split("/")) });
      }
      if (it.mode === "equivalente") {
        const B = it.b * it.m, A = it.a * it.m;
        const fig = `<div class="n-two">${chocoSVG(1, it.b, new Set([...Array(it.a).keys()]))}${chocoSVG(it.m, it.b, new Set([...Array(B).keys()].filter(i => (i % it.b) < it.a)))}</div><div class="n-eq">${frac(it.a, it.b)} = ${frac("?", B)}</div>`;
        const cand = [...new Set([A + 1, A - 1, it.a, A + it.m, B - A].filter(v => v > 0 && v !== A && v < B))];
        return choose(it, ctx, title, { fig, q: `${it.a}/${it.b} es igual que ¿cuántos ${DEN[B] ? DEN[B][1] : "trozos"}?`, sayQ: `${fsay(it.a, it.b)} es lo mismo que ¿cuántos ${DEN[B] ? DEN[B][1] : "trozos de " + B}?`, opts: rshuf([A, ...rshuf(cand).slice(0, 2)]), ok: A });
      }
      if (it.mode === "cantidad") {
        const ok = it.tot / it.b * it.a, q = `Hay ${it.tot} ${it.e}. ¿Cuánto es ${it.a}/${it.b} de ${it.tot}?`;
        const cand = [...new Set([it.tot / it.b, ok + it.tot / it.b, it.tot - ok, ok + 1, ok - 1].filter(v => v > 0 && v !== ok && Number.isInteger(v)))];
        return choose(it, ctx, title, { fig: `<div class="n-many">${Array.from({ length: it.tot }, () => `<span class="emoji">${it.e}</span>`).join("")}</div>`, q, sayQ: `Hay ${it.tot}. ¿Cuánto es ${fsay(it.a, it.b)} de ${it.tot}?`,
          opts: rshuf([ok, ...rshuf(cand).slice(0, 2)]), ok });
      }
      // colorear tocando las porciones
      let on = new Set();
      const q = it.a === 1 && it.b === 2 ? `Colorea la mitad ${food}` : `Colorea ${it.a}/${it.b} ${food}`;
      ownScreen(it, ctx, title, { q, sayQ: `Toca las porciones para colorear ${fsay(it.a, it.b)} ${food}.`, fig: `<div class="n-bigfrac">${frac(it.a, it.b)}</div>`,
        body: `<div data-food>${shape(it.kind, it.b, on, true)}</div><div class="n-put" data-cnt></div>`,
        check: () => on.size === it.a ? true : on.size > it.a ? "Has coloreado de más." : "Te falta colorear alguna porción.",
        onReady: (root, touch) => {
          const draw = () => { root.querySelector("[data-food]").innerHTML = shape(it.kind, it.b, on, true); root.querySelector("[data-cnt]").innerHTML = `Has coloreado ${frac(on.size, it.b)}`;
            root.querySelectorAll("[data-pc]").forEach(g => g.onclick = () => { const i = +g.dataset.pc; on.has(i) ? on.delete(i) : on.add(i); touch(); draw(); }); };
          draw();
        } });
    }
  };

  /* ================= MOSAICOS DE LA ALHAMBRA ================= */
  // Azulejo cuadrado en cuatro triángulos (arriba, derecha, abajo, izquierda) con colores (a, b, c, b): girarlo cambia el dibujo
  const PAL = [["#1E5BA8", "#2E8B57", "#F2C14E"], ["#B23A2E", "#1E5BA8", "#F4EDE0"], ["#2E8B57", "#F2C14E", "#1E5BA8"], ["#1B3A6B", "#C9A227", "#F4EDE0"], ["#7A2E8B", "#2E8B57", "#F2C14E"]];
  const rotT = (t, r) => { let x = [...t]; for (let i = 0; i < r; i++) x = [x[3], x[0], x[1], x[2]]; return x; };
  const mirT = t => [t[0], t[3], t[2], t[1]];
  function tileSVG(t, x, y, s) {
    const c = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], m = [x + s / 2, y + s / 2], P = pts => pts.map(p => p.map(f1).join(",")).join(" ");
    return `<polygon points="${P([c[0], c[1], m])}" fill="${t[0]}"/><polygon points="${P([c[1], c[2], m])}" fill="${t[1]}"/><polygon points="${P([c[2], c[3], m])}" fill="${t[2]}"/><polygon points="${P([c[3], c[0], m])}" fill="${t[3]}"/>
      <polygon points="${P([[m[0], y + s * .3], [x + s * .7, m[1]], [m[0], y + s * .7], [x + s * .3, m[1]]])}" fill="#fff" opacity=".85"/><rect x="${x}" y="${y}" width="${s}" height="${s}" fill="none" stroke="#fff" stroke-width="1.5"/>`;
  }
  GEO.EXT.mosaico = {
    make: (i, n, lvl) => {
      const pal = rpick(PAL), base = [pal[0], pal[1], pal[2], pal[1]];
      const cols = lvl <= 2 ? 4 : 6, rows = lvl <= 2 ? 4 : lvl === 3 ? 4 : 4;
      let grid;
      if (lvl <= 2) { const r0 = rint(0, 3), r1 = (r0 + rpick([1, 2])) % 4; grid = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => (x + y) % 2 ? r1 : r0)); }
      else if (lvl === 3) { const m = [[rint(0, 3), rint(0, 3)], [rint(0, 3), rint(0, 3)]]; grid = Array.from({ length: rows }, (_, y) => Array.from({ length: cols }, (_, x) => m[y % 2][x % 2])); }
      else { const half = Array.from({ length: rows }, () => Array.from({ length: cols / 2 }, () => rint(0, 3))); grid = half.map(row => [...row, ...[...row].reverse().map(r => ({ m: r }))]); }
      // casillas vacías (en 5.º y 6.º, solo en la mitad del espejo)
      const cells = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) if (lvl < 4 || x >= cols / 2) cells.push([x, y]);
      const blanks = rshuf(cells).slice(0, lvl <= 2 ? 3 : lvl === 3 ? 5 : 6);
      return { base, grid, cols, rows, blanks, mirror: lvl >= 4, key: "mosaico " + base.join("") + JSON.stringify(grid).length + blanks.join("") };
    },
    show: (it, ctx, title) => {
      const S = 44, { cols, rows, base } = it;
      const want = (x, y) => { const g = it.grid[y][x]; return typeof g === "object" ? mirT(rotT(base, g.m)) : rotT(base, g); };
      const isBlank = (x, y) => it.blanks.some(b => b[0] === x && b[1] === y);
      const state = new Map(it.blanks.map(b => [b.join(","), -1]));
      const options = [0, 1, 2, 3].map(r => rotT(base, r));
      const same = (a, b) => a.every((v, i) => v === b[i]);
      const q = it.mirror ? "Completa el mosaico: la mitad derecha es el reflejo de la izquierda" : "Completa el mosaico siguiendo el dibujo";
      const draw = () => {
        let g = "";
        for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
          if (isBlank(x, y)) { const st = state.get(x + "," + y); g += st < 0 ? `<g data-cell="${x},${y}" class="n-blank"><rect x="${x * S + 2}" y="${y * S + 2}" width="${S - 4}" height="${S - 4}" rx="4" fill="#F4F1FA" stroke="#9C94B5" stroke-width="2" stroke-dasharray="5 4"/><text x="${x * S + S / 2}" y="${y * S + S / 2 + 6}" text-anchor="middle" font-size="16" fill="#9C94B5">?</text></g>`
            : `<g data-cell="${x},${y}" class="n-blank">${tileSVG(options[st], x * S, y * S, S)}<rect x="${x * S + 1.5}" y="${y * S + 1.5}" width="${S - 3}" height="${S - 3}" fill="none" stroke="#6A55B5" stroke-width="3"/></g>`; }
          else g += tileSVG(want(x, y), x * S, y * S, S);
        }
        const axis = it.mirror ? `<line x1="${cols / 2 * S}" y1="-6" x2="${cols / 2 * S}" y2="${rows * S + 6}" stroke="#E53935" stroke-width="3" stroke-dasharray="7 5"/>` : "";
        return `<svg class="n-mosaic" viewBox="-8 -8 ${cols * S + 16} ${rows * S + 16}" aria-hidden="true"><rect x="-8" y="-8" width="${cols * S + 16}" height="${rows * S + 16}" rx="8" fill="#5B3A1E"/>${g}${axis}</svg>`;
      };
      ownScreen(it, ctx, title, { q, sayQ: q + ". Toca cada casilla vacía para poner el azulejo y vuelve a tocar para girarlo.", split: false,
        body: `<div data-mos>${draw()}</div><div class="n-put">Toca una casilla vacía: cada toque gira el azulejo</div>`,
        check: () => it.blanks.every(([x, y]) => { const st = state.get(x + "," + y); return st >= 0 && same(options[st], want(x, y)); }) ? true : "Fíjate en los azulejos de alrededor.",
        onReady: (root, touch) => {
          const bind = () => root.querySelectorAll("[data-cell]").forEach(g => g.onclick = () => { const k = g.dataset.cell; state.set(k, (state.get(k) + 1) % 4); touch(); root.querySelector("[data-mos]").innerHTML = draw(); bind(); });
          bind();
        } });
    }
  };

  /* ================= EL GEOPLANO ================= */
  const area2 = P => Math.abs(P.reduce((a, p, i) => { const q = P[(i + 1) % P.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0));   // doble del área
  function simplify(P) { let Q = [...P], ch = true;
    while (ch && Q.length > 3) { ch = false; for (let i = 0; i < Q.length; i++) { const a = Q[(i + Q.length - 1) % Q.length], b = Q[i], c = Q[(i + 1) % Q.length];
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) === 0) { Q.splice(i, 1); ch = true; break; } } } return Q; }
  function simple(P) {   // sin lados que se crucen
    const n = P.length, cr = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { if (Math.abs(i - j) <= 1 || (i === 0 && j === n - 1)) continue;
      const a = P[i], b = P[(i + 1) % n], c = P[j], d = P[(j + 1) % n]; if (cr(a, b, c) * cr(a, b, d) < 0 && cr(c, d, a) * cr(c, d, b) < 0) return false; }
    return new Set(P.map(p => p.join(","))).size === n;
  }
  const sides = P => P.map((p, i) => { const q = P[(i + 1) % P.length]; return [q[0] - p[0], q[1] - p[1]]; });
  const len2 = v => v[0] * v[0] + v[1] * v[1], dot = (a, b) => a[0] * b[0] + a[1] * b[1], crs = (a, b) => a[0] * b[1] - a[1] * b[0];
  const rightAngles = V => V.filter((v, i) => dot(v, V[(i + 1) % V.length]) === 0).length;
  const parallelPairs = V => (crs(V[0], V[2]) === 0) + (crs(V[1], V[3]) === 0);
  const perim = V => V.reduce((a, v) => a + Math.sqrt(len2(v)), 0);
  const sq = V => V.length === 4 && rightAngles(V) === 4 && new Set(V.map(len2)).size === 1;
  const rc = V => V.length === 4 && rightAngles(V) === 4;
  const obtuse = V => V.filter((v, i) => dot(v, V[(i + 1) % V.length]) > 0).length;      // ángulos mayores que el recto
  const nf2 = a => String(a).replace(".", ",");
  const TASKS = {
    2: [{ id: "tri", t: "un triángulo", ok: P => P.length === 3 },
        { id: "cuad", t: "un cuadrado", ok: P => sq(sides(P)) },
        { id: "rect", t: "un rectángulo más largo que ancho", ok: P => { const V = sides(P); return rc(V) && new Set(V.map(len2)).size === 2; } },
        { id: "cuatro", t: "una figura de 4 lados que no sea un cuadrado ni un rectángulo", ok: P => P.length === 4 && rightAngles(sides(P)) < 4 },
        { id: "lado", gen: () => { const k = rint(1, 4); return { t: `un cuadrado de lado ${k}`, k }; }, ok: (P, x) => { const V = sides(P); return sq(V) && len2(V[0]) === x.k * x.k; } },
        { id: "rxy", gen: () => { const [l, w] = rpick([[2, 1], [3, 1], [4, 1], [3, 2], [4, 2], [4, 3]]); return { t: `un rectángulo de ${l} de largo y ${w} de ancho`, l, w }; },
          ok: (P, x) => { const V = sides(P); const L = V.map(len2).sort((a, b) => a - b); return rc(V) && L[0] === x.w * x.w && L[3] === x.l * x.l && V.every(v => v[0] === 0 || v[1] === 0); } },
        { id: "penta", t: "una figura de 5 lados", ok: P => P.length === 5 },
        { id: "hexa", t: "una figura de 6 lados", ok: P => P.length === 6 },
        { id: "trigrande", t: "un triángulo grande, que vaya de un borde al otro del geoplano", ok: P => P.length === 3 && Math.max(...P.map(p => p[0])) - Math.min(...P.map(p => p[0])) === 4 }],
    3: [{ id: "per", gen: () => { const p = rpick([6, 8, 10, 12, 14]); return { t: `un rectángulo de perímetro ${p}`, p }; }, ok: (P, x) => { const V = sides(P); return rc(V) && Math.abs(perim(V) - x.p) < 1e-6; } },
        { id: "area", gen: () => { const a = rint(2, 9); return { t: `una figura de área ${a} (${a} cuadraditos)`, a }; }, ok: (P, x) => area2(P) === 2 * x.a },
        { id: "trirect", t: "un triángulo rectángulo", ok: P => P.length === 3 && rightAngles(sides(P)) === 1 },
        { id: "cuad4", gen: () => { const a = rpick([1, 4, 9, 16]); return { t: `un cuadrado de área ${a}`, a }; }, ok: (P, x) => sq(sides(P)) && area2(P) === 2 * x.a },
        { id: "rarea", gen: () => { const a = rpick([6, 8, 10, 12, 15]); return { t: `un rectángulo de área ${a} que no sea un cuadrado`, a }; }, ok: (P, x) => { const V = sides(P); return rc(V) && !sq(V) && area2(P) === 2 * x.a; } },
        { id: "triA", gen: () => { const a = rpick([2, 3, 4, 6, 8]); return { t: `un triángulo de área ${a}`, a }; }, ok: (P, x) => P.length === 3 && area2(P) === 2 * x.a },
        { id: "ele", t: "una figura en forma de L (6 lados, todos con ángulo recto)", ok: P => P.length === 6 && rightAngles(sides(P)) === 6 },
        { id: "iso", t: "un triángulo isósceles (dos lados iguales)", ok: P => { const L = sides(P).map(len2); return P.length === 3 && new Set(L).size === 2; } },
        { id: "penA", gen: () => { const a = rpick([4, 5, 6, 7]); return { t: `una figura de 5 lados de área ${a}`, a }; }, ok: (P, x) => P.length === 5 && area2(P) === 2 * x.a }],
    4: [{ id: "triarea", gen: () => { const a = rpick([1.5, 2.5, 3.5, 4.5, 5, 6, 7.5]); return { t: `un triángulo de área ${nf2(a)}`, a }; }, ok: (P, x) => P.length === 3 && area2(P) === 2 * x.a },
        { id: "romboide", t: "un romboide (lados paralelos dos a dos, sin ángulos rectos)", ok: P => { const V = sides(P); return P.length === 4 && parallelPairs(V) === 2 && rightAngles(V) === 0 && len2(V[0]) !== len2(V[1]); } },
        { id: "trapecio", t: "un trapecio (solo dos lados paralelos)", ok: P => P.length === 4 && parallelPairs(sides(P)) === 1 },
        { id: "inclinado", t: "un cuadrado inclinado (que no tenga lados horizontales)", ok: P => { const V = sides(P); return sq(V) && V.every(v => v[0] !== 0 && v[1] !== 0); } },
        { id: "rombo", t: "un rombo que no sea un cuadrado", ok: P => { const V = sides(P); return P.length === 4 && new Set(V.map(len2)).size === 1 && rightAngles(V) === 0; } },
        { id: "traprect", t: "un trapecio rectángulo (dos lados paralelos y dos ángulos rectos)", ok: P => { const V = sides(P); return P.length === 4 && parallelPairs(V) === 1 && rightAngles(V) === 2; } },
        { id: "obtus", t: "un triángulo obtusángulo (con un ángulo mayor que el recto)", ok: P => P.length === 3 && obtuse(sides(P)) === 1 },
        { id: "acut", t: "un triángulo acutángulo (los tres ángulos menores que el recto)", ok: P => { const V = sides(P); return P.length === 3 && obtuse(V) === 0 && rightAngles(V) === 0; } },
        { id: "ap", gen: () => { const [a, p] = rpick([[3, 8], [4, 10], [6, 10], [5, 12], [8, 12], [12, 14], [10, 14]]); return { t: `un rectángulo de área ${a} y perímetro ${p}`, a, p }; },
          ok: (P, x) => { const V = sides(P); return rc(V) && area2(P) === 2 * x.a && Math.abs(perim(V) - x.p) < 1e-6; } },
        { id: "paraA", gen: () => { const a = rpick([2, 3, 4, 6, 8]); return { t: `un romboide de área ${a}`, a }; }, ok: (P, x) => { const V = sides(P); return P.length === 4 && parallelPairs(V) === 2 && rightAngles(V) === 0 && area2(P) === 2 * x.a; } },
        { id: "sqraro", gen: () => { const a = rpick([2, 5, 8, 10]); return { t: `un cuadrado de área ${a}`, a }; }, ok: (P, x) => sq(sides(P)) && area2(P) === 2 * x.a },
        { id: "hexA", gen: () => { const a = rpick([5, 6, 7, 8, 10]); return { t: `una figura de 6 lados de área ${a}`, a }; }, ok: (P, x) => P.length === 6 && area2(P) === 2 * x.a }]
  };
  // En cada ronda, cada tipo de tarea sale como mucho una vez (en orden aleatorio)
  let ORDER = [];

  GEO.EXT.geoplano = {
    make: (i, n, lvl) => { const L = Math.max(2, lvl); if (i === 0 || ORDER.L !== L) { ORDER = rshuf(TASKS[L]); ORDER.L = L; } const T = ORDER[i % ORDER.length]; const x = T.gen ? T.gen() : { t: T.t }; return { tid: T.id, L, x, key: `geoplano ${T.id} ${x.t}` }; },
    show: (it, ctx, title) => {
      const T = TASKS[it.L].find(t => t.id === it.tid), N = it.L === 2 ? 5 : 6, S = 40, M = 24;
      let pts = [], closed = false;
      const q = `Haz ${it.x.t}`;
      const draw = () => {
        const xy = p => [M + p[0] * S, M + p[1] * S];
        let band = "";
        if (pts.length) { const P = pts.map(xy).map(p => p.join(",")).join(" ");
          band = closed ? `<polygon points="${P}" fill="#F2A93B" fill-opacity=".35" stroke="#E0618A" stroke-width="5" stroke-linejoin="round"/>` : `<polyline points="${P}" fill="none" stroke="#E0618A" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`; }
        let pegs = "";
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [cx, cy] = xy([x, y]), sel = pts.findIndex(p => p[0] === x && p[1] === y);
          pegs += `<g data-peg="${x},${y}" class="n-peg"><circle cx="${cx}" cy="${cy}" r="16" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="${sel === 0 && !closed ? 8 : 6}" fill="${sel === 0 && !closed ? "#E0618A" : sel >= 0 ? "#3B3355" : "#8E87A6"}"/></g>`; }
        return `<svg class="n-geoplano" viewBox="0 0 ${2 * M + (N - 1) * S} ${2 * M + (N - 1) * S}" aria-hidden="true"><rect width="100%" height="100%" rx="14" fill="#F5EBDD"/>${band}${pegs}</svg>`;
      };
      ownScreen(it, ctx, title, { q, sayQ: `${q}. Toca los clavos uno detrás de otro y, para cerrar la goma, vuelve a tocar el primero.`, split: false,
        body: `<div data-geo>${draw()}</div><div class="n-put" data-msg>Toca los clavos para estirar la goma. Para cerrar, toca el primero.</div><button class="btn n-clear" data-clear>↩️ Empezar de nuevo</button>`,
        check: () => { if (!closed) return "Cierra la goma tocando el primer clavo.";
          if (!simple(pts)) return "La goma se cruza. Empieza de nuevo.";
          const P = simplify(pts); return T.ok(P, it.x) ? true : "Esa figura no es la que te piden. Prueba otra vez."; },
        onReady: (root, touch) => {
          const msg = root.querySelector("[data-msg]");
          const bind = () => root.querySelectorAll("[data-peg]").forEach(g => g.onclick = () => { if (closed) return; const p = g.dataset.peg.split(",").map(Number); touch();
            const idx = pts.findIndex(q => q[0] === p[0] && q[1] === p[1]);
            if (idx === 0 && pts.length >= 3) { closed = true; msg.textContent = "Goma cerrada. Pulsa Comprobar."; }
            else if (idx >= 0 && idx === pts.length - 1) pts.pop();   // tocar el último clavo lo quita
            else if (idx < 0) pts.push(p);
            root.querySelector("[data-geo]").innerHTML = draw(); bind(); });
          root.querySelector("[data-clear]").onclick = () => { pts = []; closed = false; msg.textContent = "Toca los clavos para estirar la goma. Para cerrar, toca el primero."; root.querySelector("[data-geo]").innerHTML = draw(); bind(); };
          bind();
        } });
    }
  };
})();
