"use strict";
/* =========================================================
   TANGRAM
   Las figuras están en una cuadrícula donde el triángulo pequeño tiene catetos de 1
   (así todas las piezas quedan en puntos enteros). Comprobadas sin solapes y con todas
   las piezas tocándose por un lado.
   Infantil: huecos de cada pieza marcados y piezas ya giradas.
   1.º y 2.º: silueta con las líneas de dentro; hay que girar las piezas (tocándolas).
   3.º y 4.º: solo la silueta.
   5.º y 6.º: solo la silueta, piezas giradas de 45 en 45 grados y el romboide quizá dado la vuelta.
   ========================================================= */
const TANGRAM_FIGS = {"cuadrado2":{"n":"el cuadrado","lvl":1,"p":[[[0,0],[2,0],[0,2]],[[2,0],[2,2],[0,2]]]},"casita":{"n":"la casita","lvl":1,"p":[[[0,1],[2,1],[0,3]],[[2,1],[2,3],[0,3]],[[0,1],[2,1],[1,0]]]},"pez4":{"n":"el pez","lvl":1,"p":[[[0,2],[2,0],[2,2]],[[0,2],[2,2],[2,4]],[[2,1],[2,2],[3,1]],[[2,2],[2,3],[3,3]]]},"barco4":{"n":"el barco","lvl":1,"p":[[[1,0],[1,2],[3,2]],[[0,2],[1,2],[1,3]],[[1,2],[2,2],[2,3],[1,3]],[[2,2],[3,2],[2,3]]]},"cuadrado":{"n":"el cuadrado","lvl":2,"p":[[[0,0],[2,-2],[2,0]],[[0,0],[2,0],[2,2]],[[3,-1],[4,0],[3,1]],[[2,0],[2,-1],[3,0]],[[2,2],[2,1],[3,1]],[[2,0],[3,0],[3,1],[2,1]],[[2,-1],[2,-2],[3,-1],[3,0]]]},"casa":{"n":"la casa","lvl":2,"p":[[[0,2],[2,2],[0,4]],[[2,2],[2,4],[0,4]],[[-1,2],[0,1],[1,1],[0,2]],[[0,2],[1,1],[2,2]],[[1,1],[2,1],[2,2]],[[2,1],[3,2],[2,2]],[[1,0],[2,0],[2,1],[1,1]]]},"barco":{"n":"el barco","lvl":2,"p":[[[-1,2],[1,0],[1,2]],[[1,0],[3,2],[1,2]],[[0,2],[1,2],[1,3],[0,3]],[[-1,2],[0,2],[0,3]],[[1,2],[3,2],[2,3]],[[1,2],[2,3],[1,3]],[[1,-1],[1,0],[2,1],[2,0]]]},"cohete":{"n":"el cohete","lvl":2,"p":[[[0,1],[2,1],[1,0]],[[0,1],[2,1],[0,3]],[[2,1],[2,3],[0,3]],[[-1,3],[0,2],[0,3]],[[2,2],[2,3],[3,3]],[[0,3],[1,3],[1,4],[0,4]],[[1,3],[2,3],[3,4],[2,4]]]},"tortuga":{"n":"la tortuga","lvl":2,"p":[[[0,2],[2,0],[2,2]],[[2,0],[4,2],[2,2]],[[3,1],[4,1],[5,2],[4,2]],[[0,2],[1,2],[1,3]],[[3,2],[4,2],[3,3]],[[1,2],[2,2],[2,3],[1,3]],[[0,2],[1,1],[0,0]]]},"pez":{"n":"el pez","lvl":2,"p":[[[0,2],[2,0],[2,2]],[[0,2],[2,2],[2,4]],[[2,1],[2,2],[3,1]],[[3,1],[3,3],[2,2]],[[2,2],[2,3],[3,3]],[[3,1],[4,0],[4,1],[3,2]],[[3,2],[4,2],[4,3],[3,3]]]}};
(() => {
  const G = GEO, { rint, rpick, rshuf } = G;
  const BASE = { L: [[0, 0], [2, 0], [0, 2]], M: [[0, 0], [2, 0], [1, 1]], S: [[0, 0], [1, 0], [0, 1]], Q: [[0, 0], [1, 0], [1, 1], [0, 1]], P: [[0, 0], [1, 0], [2, 1], [1, 1]] };
  const center = pts => [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length];
  const centered = pts => { const c = center(pts); return pts.map(p => [p[0] - c[0], p[1] - c[1]]); };
  const CBASE = Object.fromEntries(Object.entries(BASE).map(([k, v]) => [k, centered(v)]));
  const area = p => Math.abs(p.reduce((a, q, i) => { const r = p[(i + 1) % p.length]; return a + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
  function kindOf(p) { const a = Math.round(area(p) * 100) / 100; if (p.length === 3) return { 2: "L", 1: "M", .5: "S" }[a];
    const s = p.map((q, i) => Math.hypot(q[0] - p[(i + 1) % 4][0], q[1] - p[(i + 1) % 4][1])); return Math.max(...s) - Math.min(...s) < .01 ? "Q" : "P"; }
  // Forma de una pieza (centrada en 0,0) girada rot·45° y quizá volteada
  function shape(kind, rot, flip) { const a = rot * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
    return CBASE[kind].map(([x, y]) => { if (flip) x = -x; return [x * c - y * s, x * s + y * c]; }); }
  const same = (A, B) => A.length === B.length && B.every(b => A.some(a => Math.abs(a[0] - b[0]) < .12 && Math.abs(a[1] - b[1]) < .12));
  function orientFor(kind, slotPts) { const target = centered(slotPts);
    for (const flip of [false, true]) for (let r = 0; r < 8; r++) if (same(shape(kind, r, flip), target)) return { rot: r, flip }; return { rot: 0, flip: false }; }
  const COLORS = ["#E53935", "#1E88E5", "#43A047", "#FBC02D", "#FB8C00", "#8E24AA", "#00ACC1"];
  const ORDER = { L: 0, M: 2, S: 3, Q: 5, P: 6 };

  G.EXT.tangram = {
    len: 3,
    make: (i, n, lvl) => { const pool = Object.keys(TANGRAM_FIGS).filter(k => (TANGRAM_FIGS[k].lvl === 1) === (lvl === 1)); const f = rpick(pool); return { fig: f, key: "tangram " + f }; },
    show: (it, ctx, title, st) => tangramScreen(it, ctx, title, st)
  };

  function tangramScreen(it, ctx, title, st) {
    applyLook();
    const lvl = ctx.lvl, F = TANGRAM_FIGS[it.fig];
    // huecos de la figura
    const used = {}; const slots = F.p.map(p => { const kind = kindOf(p); const n = used[kind] = (used[kind] || 0) + 1;
      return { kind, pts: p, c: center(p), col: COLORS[ORDER[kind] + (kind === "L" || kind === "S" ? n - 1 : 0)], filled: false }; });
    const xs = F.p.flat().map(p => p[0]), ys = F.p.flat().map(p => p[1]);
    const fx0 = Math.min(...xs), fy0 = Math.min(...ys), fw = Math.max(...xs) - fx0, fh = Math.max(...ys) - fy0;
    // piezas: una por hueco, con su giro inicial según el nivel
    const pieces = rshuf(slots.map((s, i) => { const o = orientFor(s.kind, s.pts); let rot = o.rot, flip = o.flip;
      if (lvl === 2 || lvl === 3) rot = (o.rot + 2 * rint(1, 3)) % 8;
      else if (lvl >= 4) { rot = rint(0, 7); if (s.kind === "P" && Math.random() < .5) flip = !flip; if (rot === o.rot && flip === o.flip) rot = (rot + 3) % 8; }
      return { i, kind: s.kind, col: s.col, rot, flip, x: 0, y: 0, placed: false }; }));
    // disposición: figura a la izquierda (o arriba en pantallas altas) y bandeja de piezas al lado (o debajo)
    const land = innerWidth > innerHeight * 1.05;
    const PAD = 1, GAP = .7; let ox = PAD - fx0, oy = PAD - fy0;
    const trayX = land ? fw + PAD * 2 + 1 : PAD, trayY = land ? PAD : fh + PAD * 2 + 1, TW = land ? Math.max(7, fh * 1.25) : Math.max(fw, 8.5);
    let cx = 0, cy = 0, rowH = 0;
    pieces.forEach(p => { const sh = shape(p.kind, p.rot, p.flip); const w = Math.max(...sh.map(q => q[0])) - Math.min(...sh.map(q => q[0])), hh = Math.max(...sh.map(q => q[1])) - Math.min(...sh.map(q => q[1]));
      if (cx > 0 && cx + w > TW) { cx = 0; cy += rowH + GAP; rowH = 0; }
      p.x = trayX + cx + w / 2 - ox; p.y = trayY + cy + hh / 2 - oy; p.home = [p.x, p.y]; cx += w + GAP; rowH = Math.max(rowH, hh); });
    const W = land ? trayX + TW + PAD : Math.max(fw + PAD * 2, trayX + TW + PAD), H = land ? Math.max(fh + PAD * 2, trayY + cy + rowH + PAD) : trayY + cy + rowH + PAD;
    // la figura, centrada en su zona
    const dx = land ? 0 : (W - fw - 2 * PAD) / 2, dy = land ? (H - fh - 2 * PAD) / 2 : 0;
    ox += dx; oy += dy; pieces.forEach(p => { p.x -= dx; p.y -= dy; });
    const U = 10, T = v => (v * U).toFixed(2);
    const ptsAttr = (pts, dx, dy) => pts.map(p => T(p[0] + dx + ox) + "," + T(p[1] + dy + oy)).join(" ");
    const silh = lvl === 1 ? slots.map(s => `<polygon points="${ptsAttr(s.pts, 0, 0)}" fill="${s.col}" fill-opacity=".22" stroke="${s.col}" stroke-width="1.6" stroke-dasharray="3 2" stroke-linejoin="round"/>`).join("")
      : slots.map(s => `<polygon points="${ptsAttr(s.pts, 0, 0)}" fill="#5E5874" stroke="${lvl === 2 ? "#fff" : "#5E5874"}" stroke-width="${lvl === 2 ? 1.4 : .8}" stroke-linejoin="round"/>`).join("");
    const say0 = `Forma ${F.n} con las piezas. Arrástralas hasta su sitio.` + (lvl > 1 ? " Toca una pieza para girarla." : "") + (lvl >= 4 ? " El botón de voltear da la vuelta al romboide." : "");
    h(`${actHeader(ctx, title)}
    <div class="main act-main">
      ${dots(ctx.idx, ctx.n)}
      <div class="prompt tg-prompt">${`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">Forma ${esc(F.n)}${lvl > 1 ? " · toca una pieza para girarla" : ""}</span>`}</div>
      <div class="tg-wrap"><svg class="tg" data-tg viewBox="0 0 ${T(W)} ${T(H)}">${silh}<g data-pieces></g></svg></div>
      <div class="row okbar">${lvl >= 4 ? `<button class="btn big-btn" data-flip>↔️ Voltear el romboide</button>` : ""}<button class="btn big-btn" data-hint>💡 Pista</button></div>
    </div>`);
    bindBack(backToArea);
    const svg = app.querySelector("[data-tg]"), layer = svg.querySelector("[data-pieces]");
    const t0 = performance.now(); let hints = 0, done = false, warned = false, touched = false;
    app.querySelector("[data-say]").onclick = () => say(say0);
    setTimeout(() => announce(title), 350);
    const NS = "http://www.w3.org/2000/svg";
    pieces.forEach(p => { const el = document.createElementNS(NS, "polygon"); el.setAttribute("class", "tg-piece"); el.setAttribute("fill", p.col); el.setAttribute("data-i", p.i); p.el = el; layer.appendChild(el); draw(p); bind(p); });
    function draw(p) { p.el.setAttribute("points", ptsAttr(shape(p.kind, p.rot, p.flip), p.x, p.y)); }
    const toSvg = e => { const m = svg.getScreenCTM().inverse(); return [(e.clientX * m.a + e.clientY * m.c + m.e) / U - ox, (e.clientX * m.b + e.clientY * m.d + m.f) / U - oy]; };
    let sel = null;
    // Arrastrar: se escucha en la ventana mientras dura el gesto (subir la pieza al frente no corta el arrastre)
    function bind(p) {
      p.el.addEventListener("pointerdown", e => { if (p.placed || done || e.button > 0) return; e.preventDefault();
        layer.appendChild(p.el); select(p); if (!touched) { touched = true; if (S.pending) S.pending.touched = true; }
        const id = e.pointerId, [x0, y0] = toSvg(e), off = [p.x - x0, p.y - y0], start = [e.clientX, e.clientY], tDown = Date.now(); let moved = 0;
        const move = ev => { if (ev.pointerId !== id) return; ev.preventDefault(); moved = Math.max(moved, Math.hypot(ev.clientX - start[0], ev.clientY - start[1]));
          const [x, y] = toSvg(ev); p.x = Math.min(W - ox - .3, Math.max(-ox + .3, x + off[0])); p.y = Math.min(H - oy - .3, Math.max(-oy + .3, y + off[1])); draw(p); };
        const up = ev => { if (ev.pointerId !== id) return; removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
          if (!app.contains(svg) || done) return;
          if (moved < 8 && Date.now() - tDown < 600 && lvl > 1) { p.rot = (p.rot + 1) % 8; draw(p); }
          snap(p); };
        addEventListener("pointermove", move, { passive: false }); addEventListener("pointerup", up); addEventListener("pointercancel", up);
      });
    }
    function select(p) { sel = p; pieces.forEach(q => q.el.classList.toggle("sel", q === p)); }
    function snap(p) {
      const sh = shape(p.kind, p.rot, p.flip), R = lvl === 1 ? 1.5 : 1;
      let near = null;
      for (const s of slots) { if (s.filled || s.kind !== p.kind) continue; const d = Math.hypot(p.x - s.c[0], p.y - s.c[1]); if (d > R) continue;
        if (same(sh.map(q => [q[0] + s.c[0], q[1] + s.c[1]]), s.pts)) return place(p, s); near = s; }
      if (near && !warned) { warned = true; say(p.kind === "P" && lvl >= 4 ? "Casi. Gírala o dale la vuelta." : "Casi. Toca la pieza para girarla."); }
    }
    function place(p, s) {
      p.x = s.c[0]; p.y = s.c[1]; p.placed = true; s.filled = true; draw(p); p.el.classList.add("placed"); p.el.classList.remove("sel");
      layer.insertBefore(p.el, layer.firstChild);
      if (slots.every(x => x.filled)) finish();
    }
    function finish() {
      done = true; const tries = 1 + hints;
      record("geo", lvl, it.key, tries, Math.max(0, 100 - 25 * hints), performance.now() - t0, it.act);
      svg.classList.add("done"); celebrate(); setTimeout(() => say(`¡Muy bien! Has formado ${F.n}.`), 300);
      setTimeout(() => ctx.done(hints === 0), 2200);
    }
    // Pista: coloca una pieza (cuenta como un intento)
    app.querySelector("[data-hint]").onclick = () => { if (done) return;
      const s = rpick(slots.filter(x => !x.filled)); const p = pieces.find(q => !q.placed && q.kind === s.kind);
      const o = orientFor(p.kind, s.pts); p.rot = o.rot; p.flip = o.flip; hints++; if (S.pending) { S.pending.tries++; S.pending.touched = true; }
      p.el.classList.add("hinted"); place(p, s); };
    const fb = app.querySelector("[data-flip]");
    if (fb) fb.onclick = () => { const p = pieces.find(q => q.kind === "P"); if (!p || p.placed || done) return; p.flip = !p.flip; draw(p); select(p); snap(p); };
  }
})();
