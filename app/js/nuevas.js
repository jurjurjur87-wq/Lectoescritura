"use strict";
/* =========================================================
   ACTIVIDADES NUEVAS (se registran en NUEVAS por su nombre de actividad)
   La tienda · El reloj · Gráficas y la encuesta de la clase
   Cada una: { len?, make(i, n, lvl) → ejercicio con key, show(it, ctx, title, st) }
   ========================================================= */
const NUEVAS = {};
(() => {
  const rnd = (a, b) => a + Math.random() * (b - a), rint = (a, b) => Math.floor(rnd(a, b + 1));
  const rpick = a => a[Math.floor(Math.random() * a.length)];
  const rshuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const acc = t => t === 1 ? 100 : Math.max(0, 100 - 50 * (t - 1));
  const ask = t => `<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">${t}</span>`;
  // Pantalla de elección de la app, con registro
  function choose(it, ctx, title, { fig = "", q, sayQ, opts, ok, label, emo = false, wide = false, two = false }) {
    choiceScreen(ctx, { title, prompt: fig + ask(q), options: opts.map(o => ({ html: label ? label(o) : `<span class="n-num">${esc(String(o))}</span>`, ok: o === ok })), emo, wide, two, four: opts.length === 4,
      onSay: () => say(sayQ || q), record: (t, ms) => record(ctx.area, ctx.lvl, it.key, t, acc(t), ms, it.act) });
    layout(!!fig);
  }
  // En horizontal, si hay dibujo: dibujo y pregunta a la izquierda, respuestas y Comprobar a la derecha (CSS .n-split)
  function layout(split) { const m = app.querySelector(".act-main"); if (!m) return; m.classList.add("n-act"); if (split) m.classList.add("n-split"); }
  // Pantalla propia con botón Comprobar: check() → true (bien) / string (pista) ; devuelve el elemento principal
  function ownScreen(it, ctx, title, { q, sayQ, body, check, onReady, fig = "", split = true }) {
    applyLook();
    h(`${actHeader(ctx, title)}
    <div class="main act-main">
      ${dots(ctx.idx, ctx.n)}
      <div class="prompt n-prompt ${fig?"":"n-only"}">${fig}${ask(q)}</div>
      <div class="n-body">${body}</div>
      ${okBar()}
    </div>`);
    bindBack(backToArea); layout(split);
    let tries = 0, locked = false; const t0 = performance.now();
    app.querySelector("[data-say]").onclick = () => say(sayQ || q);
    setTimeout(() => announce(title), 350);
    const root = app.querySelector(".n-body");
    app.querySelector("[data-ok]").onclick = () => {
      if (locked) return; tries++; const r = check(tries);
      if (r === true) { locked = true; record(ctx.area, ctx.lvl, it.key, tries, acc(tries), performance.now() - t0, it.act); celebrate(); praise(); setTimeout(() => ctx.done(tries === 1), 1500); return; }
      tryAgain(); if (typeof r === "string" && r) setTimeout(() => say(r), 700);
      root.classList.remove("shake"); void root.offsetWidth; root.classList.add("shake");
    };
    const touch = () => { if (S.pending) S.pending.touched = true; };
    if (onReady) onReady(root, touch);
    return root;
  }

  NUEVAS._ = { choose, ownScreen, layout, rint, rpick, rshuf, acc, ask };   // herramientas para nuevas2.js
  /* ================= LA TIENDA ================= */
  const COINS = [1, 2, 5, 10, 20, 50, 100, 200], NOTES = [500, 1000, 2000, 5000];
  const MM = { 1: 16.25, 2: 18.75, 5: 21.25, 10: 19.75, 20: 22.25, 50: 24.25, 100: 23.25, 200: 25.75 };   // tamaño real de cada moneda
  const eur = c => c % 100 === 0 ? `${c / 100} €` : c < 100 ? `${c} cént.` : `${(c / 100).toFixed(2).replace(".", ",")} €`;
  const eurSay = c => { const e = Math.floor(c / 100), ct = c % 100; if (!e) return `${ct} céntimos`; return `${e} ${e === 1 ? "euro" : "euros"}${ct ? ` con ${ct} céntimos` : ""}`; };
  const price = c => c % 100 === 0 ? `${c / 100} €` : `${(c / 100).toFixed(2).replace(".", ",")} €`;
  function moneySVG(v) {
    if (v >= 500) {
      const col = { 500: ["#B9C2BE", "#6F7D78"], 1000: ["#F2A497", "#B4483A"], 2000: ["#9DBBEA", "#3C66AE"], 5000: ["#F6C489", "#C27424"] }[v];
      return `<svg class="n-note" viewBox="0 0 120 64" aria-hidden="true"><rect x="1.5" y="1.5" width="117" height="61" rx="6" fill="${col[0]}" stroke="${col[1]}" stroke-width="2.5"/>
        <path d="M14 52 V26 a12 12 0 0 1 24 0 V52 M44 52 V30 a10 10 0 0 1 20 0 V52" fill="none" stroke="${col[1]}" stroke-width="2.5" opacity=".55"/>
        <circle cx="96" cy="18" r="7" fill="none" stroke="${col[1]}" stroke-width="2" opacity=".6"/>
        <text x="86" y="50" text-anchor="middle" font-size="26" font-weight="800" fill="${col[1]}" font-family="Andika,sans-serif">${v / 100}</text><text x="108" y="50" font-size="15" font-weight="800" fill="${col[1]}" font-family="Andika,sans-serif">€</text></svg>`;
    }
    const cu = "#C8743F", cuD = "#8C4A22", au = "#E2B93B", auD = "#9C7A14", ag = "#D5D9DE", agD = "#8A939C";
    let body;
    if (v <= 5) body = `<circle cx="30" cy="30" r="28" fill="${cu}" stroke="${cuD}" stroke-width="2.5"/>`;
    else if (v <= 50) body = `<circle cx="30" cy="30" r="28" fill="${au}" stroke="${auD}" stroke-width="2.5"/>`;
    else if (v === 100) body = `<circle cx="30" cy="30" r="28" fill="${au}" stroke="${auD}" stroke-width="2.5"/><circle cx="30" cy="30" r="19" fill="${ag}" stroke="${agD}" stroke-width="1.5"/>`;
    else body = `<circle cx="30" cy="30" r="28" fill="${ag}" stroke="${agD}" stroke-width="2.5"/><circle cx="30" cy="30" r="19" fill="${au}" stroke="${auD}" stroke-width="1.5"/>`;
    const dark = v <= 5 ? "#5E2E12" : v <= 50 ? "#6B5208" : "#3E3A2A";
    const n = v >= 100 ? v / 100 : v, u = v >= 100 ? "€" : "cent";
    return `<svg class="n-coin" viewBox="0 0 60 60" style="width:${(MM[v] / 25.75 * 5).toFixed(2)}em" aria-hidden="true">${body}
      <text x="30" y="${u === "€" ? 35 : 33}" text-anchor="middle" font-size="${n >= 10 ? 19 : 22}" font-weight="800" fill="${dark}" font-family="Andika,sans-serif">${n}</text>
      <text x="30" y="${u === "€" ? 48 : 46}" text-anchor="middle" font-size="${u === "€" ? 11 : 9}" font-weight="700" fill="${dark}" font-family="Andika,sans-serif">${u}</text></svg>`;
  }
  const PRODUCTS = [["la manzana", "🍎", 20, 90], ["el pan", "🥖", 50, 150], ["el zumo", "🧃", 60, 200], ["el lápiz", "✏️", 30, 150], ["el cuaderno", "📒", 100, 400],
    ["el osito", "🧸", 500, 1500], ["el balón", "⚽", 600, 2000], ["el helado", "🍦", 100, 350], ["el libro", "📚", 500, 1800], ["las pinturas", "🎨", 200, 900],
    ["la pelota", "🥎", 150, 600], ["el yogur", "🥛", 40, 150], ["el plátano", "🍌", 20, 80], ["la mochila", "🎒", 1000, 3000], ["los cromos", "🃏", 100, 300], ["el coche de juguete", "🚗", 300, 1200]];
  // Precio según el nivel: 1.º y 2.º, euros enteros; 3.º y 4.º, de 10 en 10 céntimos; 5.º y 6.º, de 5 en 5
  function pricedProduct(lvl) {
    for (let t = 0; t < 50; t++) { const [n, e, lo, hi] = rpick(PRODUCTS); let c;
      if (lvl === 2) c = Math.round(rint(Math.max(100, lo), Math.min(2000, Math.max(hi, 300))) / 100) * 100;
      else if (lvl === 3) c = Math.round(rint(lo, hi) / 10) * 10;
      else c = Math.round(rint(lo, hi) / 5) * 5;
      if (c > 0) return { n, e, c }; }
    return { n: "el lápiz", e: "✏️", c: 100 };
  }
  const tag = p => `<div class="n-prod"><span class="emoji">${p.e}</span><span class="n-tag">${price(p.c)}</span></div>`;
  NUEVAS["x-tienda"] = {
    make: (i, n, lvl) => {
      if (lvl === 1) { const v = rpick([50, 100, 200, 500, 1000]); return { mode: "toca", v, key: "tienda toca " + v }; }
      const mode = lvl === 2 ? "paga" : lvl === 3 ? rpick(["paga", "paga", "vuelta"]) : rpick(["lista", "vuelta", "cambio"]);
      if (mode === "paga") { const p = pricedProduct(lvl); return { mode, p, key: "tienda paga " + p.n + p.c }; }
      if (mode === "vuelta") { const p = pricedProduct(lvl); const pay = [500, 1000, 2000, 5000].find(b => b > p.c); return { mode, p, pay, key: "tienda vuelta " + p.c + "/" + pay }; }
      if (mode === "cambio") { const p = pricedProduct(4); const pay = [500, 1000, 2000].find(b => b > p.c) || 5000; return { mode, p, pay, key: "tienda cambio " + p.c }; }
      const items = rshuf(PRODUCTS).slice(0, rint(2, 3)).map(([nm, e, lo, hi]) => ({ n: nm, e, c: Math.round(rint(lo, Math.min(hi, 900)) / 10) * 10 }));
      const tot = items.reduce((a, b) => a + b.c, 0); const pay = [500, 1000, 2000, 5000].find(b => b > tot) || 5000;
      return { mode, items, tot, pay, key: "tienda lista " + items.map(x => x.c).join("+") };
    },
    show: (it, ctx, title) => {
      const lvl = ctx.lvl;
      if (it.mode === "toca") {
        const others = rshuf([50, 100, 200, 500, 1000, 20].filter(v => v !== it.v)).slice(0, 2);
        return choose(it, ctx, title, { q: `Toca ${it.v >= 500 ? "el billete" : "la moneda"} de ${eur(it.v)}`, sayQ: `Toca ${it.v >= 500 ? "el billete" : "la moneda"} de ${eurSay(it.v)}`,
          opts: rshuf([it.v, ...others]), ok: it.v, emo: true, label: v => `<span class="n-money">${moneySVG(v)}</span>` });
      }
      if (it.mode === "vuelta" || it.mode === "lista") {
        const tot = it.mode === "lista" ? it.tot : it.p.c, ok = it.pay - tot;
        const fig = it.mode === "lista" ? `<div class="n-shop">${it.items.map(tag).join("")}</div>` : `<div class="n-shop">${tag(it.p)}<span class="n-arrow">→</span><span class="n-money">${moneySVG(it.pay)}</span></div>`;
        const q = it.mode === "lista" ? `Compras ${it.items.map(x => x.n).join(", ").replace(/, ([^,]*)$/, " y $1")} y pagas con ${eur(it.pay)}. ¿Cuánto te devuelven?` : `Compras ${it.p.n}, que cuesta ${price(it.p.c)}, y pagas con ${eur(it.pay)}. ¿Cuánto te devuelven?`;
        const cand = [...new Set([ok + 10, ok - 10, ok + 100, ok - 100, tot, ok + 50].filter(x => x > 0 && x !== ok))];
        return choose(it, ctx, title, { fig, q, sayQ: q.replace(/[\d,]+ €/g, m => eurSay(Math.round(parseFloat(m.replace(",", ".")) * 100))),
          opts: rshuf([ok, ...rshuf(cand).slice(0, 2)]), ok, label: c => `<span class="n-num">${price(c)}</span>` });
      }
      // pagar o dar la vuelta tocando monedas y billetes
      const give = it.mode === "cambio", target = give ? it.pay - it.p.c : it.p.c;
      const purse = lvl === 2 ? [100, 200, 500, 1000] : lvl === 3 ? [10, 20, 50, 100, 200, 500, 1000] : [5, 10, 20, 50, 100, 200, 500, 1000];
      const showSum = lvl === 2;
      const q = give ? `Eres el tendero. Te compran ${it.p.n} (${price(it.p.c)}) y te pagan con ${eur(it.pay)}. Da la vuelta con las monedas.` : `Paga ${it.p.n}: cuesta ${price(it.p.c)}. Toca las monedas y billetes.`;
      const sayQ = give ? `Eres el tendero. Te compran ${it.p.n}, que cuesta ${eurSay(it.p.c)}, y te pagan con ${eurSay(it.pay)}. Da la vuelta con las monedas.` : `Paga ${it.p.n}. Cuesta ${eurSay(it.p.c)}. Toca las monedas y los billetes para ponerlos en el mostrador.`;
      let given = [], hinted = false;
      const fig = give ? `<div class="n-shop">${tag(it.p)}<span class="n-arrow">←</span><span class="n-money">${moneySVG(it.pay)}</span></div>` : `<div class="n-shop">${tag(it.p)}</div>`;
      const body = `<div class="n-store">
        <div class="n-counter" data-counter><span class="n-ph">${give ? "Pon aquí la vuelta" : "Pon aquí el dinero"}</span></div>
        <div class="n-sum" data-sum ${showSum ? "" : "hidden"}></div>
        <div class="n-purse">${purse.map(v => `<button class="n-pb" data-v="${v}" aria-label="${eurSay(v)}">${moneySVG(v)}</button>`).join("")}</div></div>`;
      ownScreen(it, ctx, title, { q, sayQ, body, fig,
        check: tries => { const s = given.reduce((a, b) => a + b, 0);
          if (s === target) return true;
          if (tries >= 2 && !hinted) { hinted = true; const el = app.querySelector("[data-sum]"); el.hidden = false; }
          return s > target ? (give ? "Has dado de más." : "Te has pasado. Quita alguna moneda.") : (give ? "Falta vuelta." : "Te falta dinero.");
        },
        onReady: (root, touch) => {
          const counter = root.querySelector("[data-counter]"), sum = root.querySelector("[data-sum]");
          const draw = () => { const s = given.reduce((a, b) => a + b, 0);
            counter.innerHTML = given.length ? given.map((v, i) => `<button class="n-cb" data-i="${i}" aria-label="Quitar ${eurSay(v)}">${moneySVG(v)}</button>`).join("") : `<span class="n-ph">${give ? "Pon aquí la vuelta" : "Pon aquí el dinero"}</span>`;
            sum.textContent = `Llevas ${price(s)}`;
            counter.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { given.splice(+b.dataset.i, 1); draw(); }); };
          root.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { if (given.length >= 24) return; given.push(+b.dataset.v); touch(); draw(); say(eurSay(+b.dataset.v)); });
          draw();
        } });
    }
  };

  /* ================= EL RELOJ ================= */
  const HW = ["doce", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"];
  const MW = { 5: "cinco", 10: "diez", 15: "cuarto", 20: "veinte", 25: "veinticinco", 30: "media" };
  function hora(h, m, period = false) {
    let hh = h % 12, mm = m, menos = false;
    if (m > 30) { hh = (h + 1) % 12; mm = 60 - m; menos = true; }
    const w = HW[hh === 0 ? 12 : hh], art = hh === 1 ? "Es la" : "Son las";
    const min = m === 0 ? " en punto" : `${menos ? " menos" : " y"} ${MW[mm] || mm}`;
    let per = "";
    if (period) { const H = m > 30 ? (h + 1) % 24 : h; per = H < 6 ? " de la madrugada" : H < 13 ? " de la mañana" : H < 21 ? " de la tarde" : " de la noche"; }
    return `${art} ${w}${min}${per}`;
  }
  const dig = (h, m) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  function clockSVG(h, m, cls = "n-clock", interactive = false) {
    let t = "";
    for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = big ? 82 : 87;
      t += `<line x1="${(100 + Math.sin(a) * r1).toFixed(1)}" y1="${(100 - Math.cos(a) * r1).toFixed(1)}" x2="${(100 + Math.sin(a) * 92).toFixed(1)}" y2="${(100 - Math.cos(a) * 92).toFixed(1)}" stroke="#3B3355" stroke-width="${big ? 3 : 1.2}"/>`; }
    for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; t += `<text x="${(100 + Math.sin(a) * 68).toFixed(1)}" y="${(100 - Math.cos(a) * 68 + 7).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="800" fill="#3B3355" font-family="Andika,sans-serif">${i}</text>`; }
    const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
    return `<svg class="${cls}" viewBox="0 0 200 200" ${interactive ? 'data-clock style="touch-action:none"' : ""} aria-hidden="true">
      <circle cx="100" cy="100" r="96" fill="#fff" stroke="#6A55B5" stroke-width="6"/>${t}
      <line data-hh x1="100" y1="100" x2="100" y2="52" stroke="#3B3355" stroke-width="8" stroke-linecap="round" transform="rotate(${ha} 100 100)"/>
      <line data-mh x1="100" y1="100" x2="100" y2="24" stroke="#E0618A" stroke-width="5" stroke-linecap="round" transform="rotate(${ma} 100 100)"/>
      <circle cx="100" cy="100" r="6" fill="#3B3355"/></svg>`;
  }
  const ROUTINE = [["levantarse", "⏰", "mañana"], ["desayunar", "🥣", "mañana"], ["ir al cole", "🏫", "mañana"], ["merendar", "🥪", "tarde"], ["jugar en el parque", "🛝", "tarde"],
    ["cenar", "🍲", "noche"], ["dormir", "😴", "noche"], ["bañarse", "🛁", "noche"]];
  NUEVAS["x-reloj"] = {
    make: (i, n, lvl) => {
      if (lvl === 1) { const when = rpick(["mañana", "tarde", "noche"]); return { mode: "rutina", when, key: "reloj rutina " + when + i }; }
      const steps = lvl === 2 ? [0, 30] : lvl === 3 ? [0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
      const h = rint(1, 12), m = rpick(steps);
      const modes = lvl === 2 ? ["lee", "pon"] : lvl === 3 ? ["lee", "pon", "digital"] : ["dura", "pon", "digital"];
      const mode = modes[i % modes.length];
      if (mode === "dura") { const H = rint(8, 19), M = rpick([0, 10, 15, 20, 30, 40, 45]); const dh = rint(0, 2), dm = rpick([15, 20, 30, 35, 45, 50]);
        return { mode, H, M, dh, dm, key: `reloj dura ${H}:${M}+${dh}:${dm}` }; }
      if (mode === "digital") { const H = rpick([h, h + 12 > 23 ? h : h + 12]); return { mode, h: H, m, key: `reloj digital ${H}:${m}` }; }
      return { mode, h, m, key: `reloj ${mode} ${h}:${m}` };
    },
    show: (it, ctx, title) => {
      const lvl = ctx.lvl;
      if (it.mode === "rutina") {
        const good = rpick(ROUTINE.filter(r => r[2] === it.when)), bad = rshuf(ROUTINE.filter(r => r[2] !== it.when)).slice(0, 2);
        const q = `¿Qué hacemos por la ${it.when}?`;
        return choose(it, ctx, title, { q, opts: rshuf([good, ...bad]), ok: good, emo: true, label: r => `<span class="emoji">${r[1]}</span><span hidden data-word="${r[0]}"></span>` });
      }
      if (it.mode === "lee") {
        const ok = hora(it.h, it.m); const alts = new Set();
        const mut = [[it.h, (it.m + 30) % 60], [it.h % 12 + 1, it.m], [it.h === 1 ? 12 : it.h - 1, it.m], [it.m / 5 || 12, it.h * 5 % 60]];
        mut.forEach(([hh, mm]) => { const t = hora(hh, mm); if (t !== ok) alts.add(t); });
        return choose(it, ctx, title, { fig: clockSVG(it.h, it.m, "n-clock"), q: "¿Qué hora es?", opts: rshuf([ok, ...rshuf([...alts]).slice(0, 2)]), ok, wide: true, label: t => `<span class="n-txt">${esc(t)}</span>` });
      }
      if (it.mode === "digital") {
        const q = `¿Qué reloj marca las ${dig(it.h, it.m)}?`, H12 = it.h % 12 || 12;
        const opts = rshuf([[H12, it.m], [H12, (it.m + 30) % 60], [(it.m / 5) || 12, (H12 * 5) % 60]].filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i));
        const ok = opts.find(x => x[0] === H12 && x[1] === it.m);
        return choose(it, ctx, title, { fig: `<span class="n-dig">${dig(it.h, it.m)}</span>`, q, sayQ: `¿Qué reloj marca ${hora(it.h, it.m, true).replace(/^(Es|Son) /, "")}?`, opts, ok, emo: true, label: x => clockSVG(x[0], x[1], "n-clock-sm") });
      }
      if (it.mode === "dura") {
        const end = it.H * 60 + it.M + it.dh * 60 + it.dm, eh = Math.floor(end / 60) % 24, em = end % 60;
        const ok = dig(eh, em), q = `Una película empieza a las ${dig(it.H, it.M)} y dura ${it.dh ? `${it.dh} h ` : ""}${it.dm} min. ¿A qué hora termina?`;
        const cand = [...new Set([dig(eh, (em + 10) % 60), dig((eh + 1) % 24, em), dig(eh, (em + 50) % 60), dig((it.H + it.dh) % 24, it.dm)])].filter(x => x !== ok);
        return choose(it, ctx, title, { q, sayQ: q.replace(/(\d+) h/, "$1 horas").replace(/(\d+) min/, "$1 minutos"), opts: rshuf([ok, ...rshuf(cand).slice(0, 2)]), ok });
      }
      // poner la hora moviendo las agujas
      const step = lvl === 2 ? 30 : 5; let h = rint(1, 12), m = 0; if (h === it.h % 12 && m === it.m) h = h % 12 + 1;
      const q = `Pon el reloj: ${hora(it.h, it.m)}`;
      ownScreen(it, ctx, title, { q, sayQ: q.replace("Pon el reloj:", "Mueve las agujas y pon el reloj en hora:") + ". La aguja larga marca los minutos y la corta, las horas.",
        body: `<div class="n-clockwrap">${clockSVG(h, m, "n-clock n-clock-big", true)}<div class="n-clock-help">Arrastra la aguja <b style="color:#E0618A">larga</b> (minutos) o la <b>corta</b> (horas)</div></div>`,
        check: () => (h % 12) === (it.h % 12) && m === it.m ? true : (m !== it.m ? "Mira bien la aguja larga." : "Mira bien la aguja corta."),
        onReady: (root, touch) => {
          const svg = root.querySelector("[data-clock]"), hh = svg.querySelector("[data-hh]"), mh = svg.querySelector("[data-mh]");
          const draw = () => { hh.setAttribute("transform", `rotate(${((h % 12) + m / 60) * 30} 100 100)`); mh.setAttribute("transform", `rotate(${m * 6} 100 100)`); };
          const pos = e => { const r = svg.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * 200 - 100, y = (e.clientY - r.top) / r.height * 200 - 100; return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, d: Math.hypot(x, y) }; };
          let which = null;
          svg.addEventListener("pointerdown", e => { e.preventDefault(); const p = pos(e);
            // la aguja que esté más cerca del dedo (las dos se pueden coger)
            const angH = ((h % 12) + m / 60) * 30, angM = m * 6, dif = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
            which = p.d < 45 ? "h" : dif(p.a, angM) <= dif(p.a, angH) || p.d > 70 ? "m" : "h"; touch(); svg.setPointerCapture(e.pointerId); move(e); });
          const move = e => { if (!which) return; const p = pos(e);
            if (which === "m") { const nm = (Math.round(p.a / 6 / step) * step) % 60; if (m >= 45 && nm < 15) h = h % 12 + 1; else if (m < 15 && nm >= 45) h = h === 1 ? 12 : h - 1; m = nm; }
            else { let nh = Math.round((p.a / 30) - m / 60); nh = ((nh % 12) + 12) % 12; h = nh === 0 ? 12 : nh; }
            draw(); };
          svg.addEventListener("pointermove", move);
          const up = () => { which = null; }; svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);
        } });
    }
  };

  /* ================= GRÁFICAS Y LA ENCUESTA DE LA CLASE ================= */
  const THEMES = [
    { q: "¿Cuál es tu fruta favorita?", t: "frutas", o: [["manzana", "🍎"], ["plátano", "🍌"], ["naranja", "🍊"], ["fresa", "🍓"]] },
    { q: "¿Qué mascota te gusta más?", t: "mascotas", o: [["perro", "🐶"], ["gato", "🐱"], ["pez", "🐟"], ["conejo", "🐰"]] },
    { q: "¿Cómo vienes al cole?", t: "transporte", o: [["andando", "🚶"], ["autobús", "🚌"], ["coche", "🚗"], ["bici", "🚲"]] },
    { q: "¿Cuál es tu estación favorita?", t: "estaciones", o: [["primavera", "🌸"], ["verano", "☀️"], ["otoño", "🍂"], ["invierno", "⛄"]] },
    { q: "¿Qué deporte te gusta más?", t: "deportes", o: [["fútbol", "⚽"], ["baloncesto", "🏀"], ["natación", "🏊"], ["tenis", "🎾"]] },
    { q: "¿Qué merienda prefieres?", t: "meriendas", o: [["bocadillo", "🥪"], ["fruta", "🍇"], ["yogur", "🥛"], ["galletas", "🍪"]] }
  ];
  // Gráfica de barras (o pictograma en Infantil): data = [[nombre, emoji, valor], …]
  function chart(data, kind, live = false) {
    const max = Math.max(5, ...data.map(d => d[2])), top = kind === "picto" ? max : Math.ceil(max / (max > 10 ? 5 : 1)) * (max > 10 ? 5 : 1), step = top > 20 ? 5 : top > 10 ? 2 : 1;
    if (kind === "picto") return `<div class="n-picto">${data.map(d => `<div class="n-pcol"><div class="n-pstack">${Array.from({ length: d[2] }, () => `<span class="emoji">${d[1]}</span>`).join("")}</div><div class="n-plab"><span class="emoji">${d[1]}</span></div></div>`).join("")}</div>`;
    const grid = Array.from({ length: Math.floor(top / step) + 1 }, (_, i) => i * step);
    return `<div class="n-chart${live ? " live" : ""}" style="--top:${top}">
      <div class="n-axis">${grid.map(v => `<span style="bottom:${v / top * 100}%">${v}</span>`).join("")}</div>
      <div class="n-plot">${grid.map(v => `<i class="n-gl" style="bottom:${v / top * 100}%"></i>`).join("")}
        ${data.map((d, i) => `<div class="n-bar c${i % 4}" data-bar="${i}" style="height:${d[2] / top * 100}%"><b>${d[2] || ""}</b></div>`).join("")}</div>
      <div class="n-labs">${data.map(d => `<span><span class="emoji">${d[1]}</span><small>${esc(d[0])}</small></span>`).join("")}</div></div>`;
  }
  // Preguntas sobre unos datos, según el nivel
  function questions(data, lvl) {
    const vals = data.map(d => d[2]), mx = Math.max(...vals), mn = Math.min(...vals), tot = vals.reduce((a, b) => a + b, 0);
    const out = [], nm = d => `${d[1]} ${d[0]}`;
    if (vals.filter(v => v === mx).length === 1) { const d = data[vals.indexOf(mx)]; out.push({ q: "¿Cuál tiene más votos?", ok: d, opts: data, label: x => `<span class="emoji">${x[1]}</span><span hidden data-word="${x[0]}"></span>`, emo: true }); }
    if (vals.filter(v => v === mn).length === 1 && lvl >= 2) { const d = data[vals.indexOf(mn)]; out.push({ q: "¿Cuál tiene menos votos?", ok: d, opts: data, label: x => `<span class="emoji">${x[1]}</span><span hidden data-word="${x[0]}"></span>`, emo: true }); }
    const k = rpick(data); out.push({ q: `¿Cuántos votos tiene ${nm(k)}?`, sayQ: `¿Cuántos votos tiene ${k[0]}?`, ok: k[2], num: true });
    if (lvl >= 2) { const [a, b] = rshuf(data.filter(d => d[2] !== mn || true)).slice(0, 2); const A = a[2] >= b[2] ? a : b, B = A === a ? b : a;
      if (A[2] !== B[2]) out.push({ q: `¿Cuántos votos más tiene ${nm(A)} que ${nm(B)}?`, sayQ: `¿Cuántos votos más tiene ${A[0]} que ${B[0]}?`, ok: A[2] - B[2], num: true });
      out.push({ q: "¿Cuántos votos hay en total?", ok: tot, num: true }); }
    if (lvl >= 4 && tot % data.length === 0) out.push({ q: "¿Cuál es la media de votos de cada opción?", ok: tot / data.length, num: true });
    return out;
  }
  function numOpts(ok) { const s = new Set(); for (const c of rshuf([ok + 1, ok - 1, ok + 2, ok - 2, ok + 3])) { if (c >= 0 && c !== ok) s.add(c); if (s.size === 2) break; } return rshuf([ok, ...s]); }
  NUEVAS["x-graficas"] = {
    make: (i, n, lvl) => { const th = rpick(THEMES), nc = lvl === 1 ? 3 : 4, max = [0, 5, 10, 20, 30][lvl];
      const data = th.o.slice(0, nc).map(o => [o[0], o[1], rint(lvl === 1 ? 1 : 2, max)]);
      const qs = questions(data, lvl); const qq = qs[i % qs.length];
      return { data, theme: th.t, qq, key: `gráfica ${th.t} ${data.map(d => d[2]).join("-")}` }; },
    show: (it, ctx, title) => {
      const q = it.qq, fig = `<div class="n-chartwrap"><div class="n-ctitle">${esc(THEMES.find(t => t.t === it.theme).q)}</div>${chart(it.data, ctx.lvl === 1 ? "picto" : "bars")}</div>`;
      choose(it, ctx, title, { fig, q: q.q, sayQ: q.sayQ, opts: q.num ? numOpts(q.ok) : rshuf(q.opts), ok: q.ok, emo: !!q.emo, label: q.label });
    }
  };
  // La encuesta de la clase: cada niño toca su respuesta en la pizarra, la gráfica crece y luego se hacen preguntas
  NUEVAS["x-encuesta"] = {
    len: 1,
    make: () => ({ key: "encuesta " + Date.now() }),
    show: (it, ctx, title) => {
      applyLook(); const lvl = ctx.lvl, t0 = performance.now(); let tries = 0;
      const pickTheme = () => {
        h(`${actHeader(ctx, title)}<div class="main act-main"><div class="prompt n-prompt">${ask("Elige la pregunta de la encuesta")}</div>
          <div class="n-themes">${THEMES.map((t, i) => `<button class="btn n-theme" data-th="${i}"><span class="emoji">${t.o.map(o => o[1]).join("")}</span><span>${esc(t.q)}</span></button>`).join("")}</div></div>`);
        bindBack(backToArea); app.querySelector("[data-say]").onclick = () => say("Elige la pregunta de la encuesta.");
        app.querySelectorAll("[data-th]").forEach(b => b.onclick = () => vote(THEMES[+b.dataset.th]));
      };
      const vote = th => {
        const data = th.o.map(o => [o[0], o[1], 0]), log = [];
        h(`${actHeader(ctx, title)}<div class="main act-main"><div class="prompt n-prompt">${ask(th.q + " · Cada uno toca su respuesta")}</div>
          <div class="n-vote"><div class="n-vbtns">${data.map((d, i) => `<button class="btn n-vb c${i}" data-vo="${i}"><span class="emoji">${d[1]}</span><span>${esc(d[0])}</span></button>`).join("")}</div>
          <div class="n-chartwrap" data-ch>${chart(data, "bars", true)}</div></div>
          <div class="row okbar"><button class="btn" data-undo>↩️ Quitar el último voto</button><button class="btn primary big-btn" data-end>✅ Terminar la votación</button></div></div>`);
        bindBack(backToArea); app.querySelector("[data-say]").onclick = () => say(th.q + " Cada uno toca su respuesta.");
        const redraw = () => { app.querySelector("[data-ch]").innerHTML = chart(data, "bars", true); };
        app.querySelectorAll("[data-vo]").forEach(b => b.onclick = () => { const i = +b.dataset.vo; data[i][2]++; log.push(i); if (S.pending) S.pending.touched = true; redraw(); say(data[i][0]); });
        app.querySelector("[data-undo]").onclick = () => { const i = log.pop(); if (i !== undefined) { data[i][2]--; redraw(); } };
        app.querySelector("[data-end]").onclick = () => { if (log.length < 2) { say("Necesitamos al menos dos votos."); return; } ask3(th, data); };
      };
      const ask3 = (th, data) => {
        const qs = rshuf(questions(data, Math.max(lvl, 2))).slice(0, 3); let k = 0;
        const next = () => {
          if (k >= qs.length) { record(ctx.area, lvl, it.key, Math.max(1, tries - qs.length + 1), acc(Math.max(1, tries - qs.length + 1)), performance.now() - t0, it.act); celebrate(); praise(); setTimeout(() => ctx.done(tries === qs.length), 1500); return; }
          const q = qs[k], opts = q.num ? numOpts(q.ok) : rshuf(q.opts);
          h(`${actHeader(ctx, title)}<div class="main act-main n-act n-split n-survey"><div class="prompt n-prompt"><div class="n-chartwrap"><div class="n-ctitle">${esc(th.q)}</div>${chart(data, "bars")}</div></div>
            <div class="n-qa"><div class="n-q">${ask(`${k + 1}/${qs.length} · ${q.q}`)}</div>
            <div class="options${opts.length === 4 ? " four" : ""}">${opts.map((o, i) => `<button class="opt${q.emo ? " emo" : ""}" data-op="${i}">${q.label ? q.label(o) : `<span class="n-num">${o}</span>`}</button>`).join("")}</div></div></div>`);
          bindBack(backToArea); app.querySelector("[data-say]").onclick = () => say(q.sayQ || q.q); setTimeout(() => say(q.sayQ || q.q), 300);
          app.querySelectorAll("[data-op]").forEach(b => b.onclick = () => { tries++; const o = opts[+b.dataset.op];
            if (o === q.ok) { b.classList.add("ok"); praise(); k++; setTimeout(next, 900); } else { b.classList.add("bad"); tryAgain(); setTimeout(() => b.classList.remove("bad"), 700); } });
        };
        next();
      };
      pickTheme();
    }
  };
})();
