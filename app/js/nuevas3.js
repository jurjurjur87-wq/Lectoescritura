"use strict";
/* =========================================================
   ACTIVIDADES NUEVAS (3.ª tanda)
   Geometría: ¿qué ves desde arriba? · el robot con bucles
   Lectura: el cuento de elegir · el detective de palabras
   ========================================================= */
(() => {
  const { choose, ownScreen, rint, rpick, rshuf, acc, ask } = NUEVAS._;
  const f1 = n => Math.round(n * 10) / 10;

  /* ================= ¿QUÉ VES DESDE ARRIBA? ================= */
  // Construcción de cubos: alturas en una cuadrícula (x hacia la derecha, y hacia el frente)
  function makeBuild(lvl) {
    const W = lvl <= 2 ? 2 : 3, D = lvl <= 2 ? 2 : 3, H = lvl <= 2 ? 2 : 3;
    for (let t = 0; t < 100; t++) {
      const h = Array.from({ length: D }, () => Array.from({ length: W }, () => Math.random() < .2 ? 0 : rint(1, H)));
      const n = h.flat().reduce((a, b) => a + b, 0);
      if (n >= (lvl <= 2 ? 3 : 5) && h.flat().filter(Boolean).length >= 3) return { h, W, D };
    }
    return { h: [[1, 2], [1, 1]], W: 2, D: 2 };
  }
  const views = b => ({
    arriba: b.h.map(r => r.map(v => v > 0 ? 1 : 0)),                                                     // filas: del fondo al frente
    frente: Array.from({ length: b.W }, (_, x) => Math.max(...b.h.map(r => r[x]))),                     // columnas de izquierda a derecha
    lado: Array.from({ length: b.D }, (_, y) => Math.max(...b.h[b.D - 1 - y]))                          // visto desde la derecha: el frente queda a la izquierda
  });
  function isoSVG(b) {
    const S = 26, ox = 60 + b.D * S, oy = 40 + 3 * S;
    const P = (x, y, z) => [ox + (x - y) * S * .87, oy + (x + y) * S * .5 - z * S];
    const poly = (pts, fill) => `<polygon points="${pts.map(p => p.map(f1).join(",")).join(" ")}" fill="${fill}" stroke="#3B3355" stroke-width="1.6" stroke-linejoin="round"/>`;
    let g = "";
    // de atrás hacia delante: primero lo más lejano (x + y pequeño) y de abajo arriba
    const cells = []; b.h.forEach((r, y) => r.forEach((v, x) => { for (let z = 0; z < v; z++) cells.push([x, y, z]); }));
    cells.sort((a, c) => (a[0] + a[1]) - (c[0] + c[1]) || a[2] - c[2]);
    for (const [x, y, z] of cells) {
      g += poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], "#9FD2F5");   // arriba
      g += poly([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], "#4F95D8");   // frente
      g += poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], "#2F6FB0");   // lado derecho
    }
    // flechas: frente y lado
    const fA = P(b.W / 2, b.D + 1.1, 0), lA = P(b.W + 1.1, b.D / 2, 0);
    const lab = (p, t) => `<text x="${f1(p[0])}" y="${f1(p[1] + 14)}" text-anchor="middle" font-size="12" font-weight="800" fill="#E0618A">${t}</text>`;
    const arrow = (p, dx, dy) => `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(p[0] + dx)}" y2="${f1(p[1] + dy)}" stroke="#E0618A" stroke-width="3" marker-end="url(#ah)"/>`;
    const w = 90 + (b.W + b.D) * S * .87 + 60, hgt = oy + (b.W + b.D) * S * .5 + 40;
    return `<svg class="n-iso" viewBox="0 0 ${f1(w)} ${f1(hgt)}" aria-hidden="true"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#E0618A"/></marker></defs>
      ${g}${arrow([fA[0] - 13, fA[1] + 15], 9, -9)}${lab([fA[0] - 22, fA[1] + 14], "frente")}${arrow([lA[0] + 13, lA[1] + 15], -9, -9)}${lab([lA[0] + 24, lA[1] + 14], "lado")}</svg>`;
  }
  // Vista en cuadrícula: de arriba (casillas) o de frente/lado (columnas de alturas)
  function viewSVG(v, kind) {
    const S = 22;
    if (kind === "arriba") { const R = v.length, C = v[0].length;
      return `<svg class="n-view" viewBox="-2 -2 ${C * S + 4} ${R * S + 4}" aria-hidden="true">${v.map((r, y) => r.map((c, x) => `<rect x="${x * S}" y="${y * S}" width="${S}" height="${S}" fill="${c ? "#9FD2F5" : "#fff"}" stroke="${c ? "#3B3355" : "#DDD6EC"}" stroke-width="1.5"/>`).join("")).join("")}</svg>`; }
    const C = v.length, H = Math.max(3, ...v);
    let g = ""; v.forEach((hh, x) => { for (let z = 0; z < hh; z++) g += `<rect x="${x * S}" y="${(H - 1 - z) * S}" width="${S}" height="${S}" fill="${kind === "frente" ? "#4F95D8" : "#2F6FB0"}" stroke="#3B3355" stroke-width="1.5"/>`; });
    return `<svg class="n-view" viewBox="-2 -2 ${C * S + 4} ${H * S + 6}" aria-hidden="true">${g}<line x1="-2" y1="${H * S + 2}" x2="${C * S + 2}" y2="${H * S + 2}" stroke="#3B3355" stroke-width="2"/></svg>`;
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function mutate(v, kind) {
    for (let t = 0; t < 30; t++) { const m = JSON.parse(JSON.stringify(v));
      if (kind === "arriba") { const y = rint(0, m.length - 1), x = rint(0, m[0].length - 1); m[y][x] = 1 - m[y][x]; if (m.flat().some(Boolean)) return m; }
      else { const x = rint(0, m.length - 1); m[x] = Math.max(0, Math.min(3, m[x] + rpick([-1, 1]))); if (m.some(Boolean)) return m; } }
    return v;
  }
  GEO.EXT.vistas = {
    make: (i, n, lvl) => { const b = makeBuild(lvl); const mode = lvl <= 2 ? "cuenta" : lvl === 3 ? rpick(["arriba", "frente", "cuenta"]) : rpick(["arriba", "frente", "lado", "cuenta"]);
      return { b, mode, key: "vistas " + mode + JSON.stringify(b.h) }; },
    show: (it, ctx, title) => {
      const b = it.b, V = views(b);
      if (it.mode === "cuenta") {
        const n = b.h.flat().reduce((a, c) => a + c, 0);
        const cand = [...new Set([n + 1, n - 1, n + 2, n - 2].filter(x => x > 0))];
        return choose(it, ctx, title, { fig: isoSVG(b), q: "¿Cuántos cubos hay?", sayQ: "¿Cuántos cubos hay? Piensa también en los que no se ven, debajo de otros.", opts: rshuf([n, ...rshuf(cand).slice(0, 2)]), ok: n });
      }
      const kind = it.mode, ok = V[kind];
      const others = [];
      const add = v => { if (!others.some(o => same(o, v)) && !same(v, ok)) others.push(v); };
      if (kind !== "arriba") { add(kind === "frente" ? V.lado : V.frente); add([...ok].reverse()); }
      else add(ok.map(r => [...r].reverse()));
      for (let t = 0; t < 10 && others.length < 2; t++) add(mutate(ok, kind));
      const lens = new Set([ok, ...others].map(v => JSON.stringify(v)));
      const opts = rshuf([ok, ...others.filter(o => (kind === "arriba" || o.length === ok.length || true)).slice(0, 2)]);
      const q = kind === "arriba" ? "¿Qué se ve desde arriba?" : kind === "frente" ? "¿Qué se ve de frente?" : "¿Qué se ve desde el lado?";
      return choose(it, ctx, title, { fig: isoSVG(b), q, sayQ: q + (kind === "arriba" ? " Imagina que miras la construcción desde el techo." : " Fíjate en la flecha rosa."), opts, ok, emo: true, label: v => viewSVG(v, kind) });
    }
  };

  /* ================= EL ROBOT CON BUCLES ================= */
  const N = 6, D = GEO.DIRS, ARW = GEO.ARROW;
  const inside = (r, c) => r >= 0 && c >= 0 && r < N && c < N;
  function planPath(lvl) {
    for (let t = 0; t < 400; t++) {
      const start = [rint(0, N - 1), rint(0, N - 1)]; let r = start[0], c = start[1], cells = [start.join(",")], plan;
      if (lvl === 3) { const segs = rint(2, 3), dirs = []; plan = [];
        for (let s = 0; s < segs; s++) { const last = dirs[dirs.length - 1];
          // cada tramo gira: ni la misma dirección ni la contraria
          const d = rpick(Object.keys(D).filter(k => !last || (D[k][0] * D[last][0] + D[k][1] * D[last][1] === 0))); const len = rint(2, 4); dirs.push(d); plan.push({ d, k: len }); }
      } else { const a = rpick(["right", "left"]), v = rpick(["up", "down"]), k = rint(3, 4), x = rint(1, 2), y = rint(1, 1); plan = [{ loop: [{ d: a, k: x }, { d: v, k: y }], k }]; }
      // recorrer el plan
      const steps = []; const expand = p => p.forEach(s => { if (s.loop) for (let i = 0; i < s.k; i++) expand(s.loop); else for (let i = 0; i < s.k; i++) steps.push(s.d); });
      expand(plan); let ok = true;
      for (const d of steps) { r += D[d][0]; c += D[d][1]; if (!inside(r, c) || cells.includes(r + "," + c)) { ok = false; break; } cells.push(r + "," + c); }
      if (!ok) continue;
      // piedras fuera del camino
      const rocks = []; while (rocks.length < (lvl === 3 ? 3 : 4)) { const k = rint(0, N - 1) + "," + rint(0, N - 1); if (!cells.includes(k) && !rocks.includes(k)) rocks.push(k); }
      const blocks = plan.reduce((a, s) => a + (s.loop ? 1 + s.loop.length : 1), 0);
      return { start: start.join(","), goal: cells[cells.length - 1], rocks, limit: blocks + (lvl === 3 ? 1 : 0), plan };
    }
  }
  GEO.EXT.bucles = {
    make: (i, n, lvl) => { const m = planPath(Math.max(3, lvl)); return { m, key: "bucles " + m.start + ">" + m.goal }; },
    show: (it, ctx, title) => {
      const m = it.m, lvl = Math.max(3, ctx.lvl); let prog = [], open = null;   // prog: [{d,k}] o [{loop:[...], k}]
      const q = `Lleva al robot a la estrella con ${m.limit} instrucciones como mucho. Usa las repeticiones.`;
      const count = () => prog.reduce((a, s) => a + (s.loop ? 1 + s.loop.length : 1), 0) + (open ? 1 + open.length : 0);
      const chip = s => s.loop ? `<span class="n-loop">🔁 ${s.loop.map(x => ARW[x.d] + (x.k > 1 ? `×${x.k}` : "")).join(" ")} <b>×${s.k}</b></span>` : `<span class="g-step">${ARW[s.d]}${s.k > 1 ? `<b>×${s.k}</b>` : ""}</span>`;
      const body = `<div class="g-robot n-bucles">
        <div class="g-board" style="--n:${N}" data-board>${Array.from({ length: N * N }, (_, i) => { const k = Math.floor(i / N) + "," + (i % N); return `<span class="g-sq" data-sq="${k}">${m.goal === k ? "<i>⭐</i>" : m.rocks.includes(k) ? "<i>🪨</i>" : ""}</span>`; }).join("")}<span class="g-bot" data-bot><i>🤖</i></span></div>
        <div class="g-panel">
          <div class="g-prog n-prog" data-prog></div><div class="n-put" data-cnt></div>
          <div class="g-arrows"><span></span><button class="btn g-arr" data-d="up" aria-label="Arriba">⬆️</button><span></span>
            <button class="btn g-arr" data-d="left" aria-label="Izquierda">⬅️</button><button class="btn g-arr g-del" data-del aria-label="Borrar">⌫</button><button class="btn g-arr" data-d="right" aria-label="Derecha">➡️</button>
            <span></span><button class="btn g-arr" data-d="down" aria-label="Abajo">⬇️</button><span></span></div>
          <div class="n-reps"><span>Repetir la última:</span>${[2, 3, 4].map(k => `<button class="btn g-arr n-rep" data-rep="${k}">×${k}</button>`).join("")}</div>
          ${lvl >= 4 ? `<div class="n-reps"><button class="btn g-arr n-loopb" data-loop>🔁 Bloque</button>${[2, 3, 4].map(k => `<button class="btn g-arr n-rep" data-lend="${k}" disabled>Fin ×${k}</button>`).join("")}</div>` : ""}
        </div></div>`;
      let sr, sc;
      ownScreen(it, ctx, title, { q, sayQ: q + (lvl >= 4 ? " Con el botón Bloque puedes repetir varias flechas juntas." : " Después de una flecha, toca por dos, por tres o por cuatro para repetirla."), body, split: false,
        check: () => {
          if (open) return "Cierra el bloque con Fin.";
          if (!prog.length) return "Toca las flechas para programar al robot.";
          const steps = []; const ex = p => p.forEach(s => { if (s.loop) for (let i = 0; i < s.k; i++) ex(s.loop); else for (let i = 0; i < s.k; i++) steps.push(s.d); }); ex(prog);
          let r = sr, c = sc; for (const d of steps) { r += D[d][0]; c += D[d][1]; if (!inside(r, c) || m.rocks.includes(r + "," + c)) { run(steps); return "El robot se ha chocado."; } }
          run(steps);
          if (r + "," + c !== m.goal) return "El robot no llega a la estrella.";
          if (count() > m.limit) return `Llega, pero has usado ${count()} instrucciones. Prueba con ${m.limit} o menos.`;
          return true;
        },
        onReady: (root, touch) => {
          [sr, sc] = m.start.split(",").map(Number);
          const bot = root.querySelector("[data-bot]"), place = (r, c) => { bot.style.setProperty("--r", r); bot.style.setProperty("--c", c); }; place(sr, sc);
          const draw = () => { const p = root.querySelector("[data-prog]");
            p.innerHTML = prog.length || open ? prog.map(chip).join("") + (open ? `<span class="n-loop open">🔁 ${open.map(x => ARW[x.d] + (x.k > 1 ? `×${x.k}` : "")).join(" ")} …</span>` : "") : `<span class="g-ph">Toca las flechas</span>`;
            root.querySelector("[data-cnt]").textContent = `Instrucciones: ${count()} de ${m.limit}`;
            root.querySelectorAll("[data-lend]").forEach(b => b.disabled = !open || !open.length); };
          const cur = () => open || prog;
          root.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { cur().push({ d: b.dataset.d, k: 1 }); touch(); draw(); });
          root.querySelectorAll("[data-rep]").forEach(b => b.onclick = () => { const L = cur(), last = L[L.length - 1]; if (!last || last.loop) return; last.k = +b.dataset.rep; draw(); });
          root.querySelector("[data-del]").onclick = () => { if (open && open.length) open.pop(); else if (open) open = null; else prog.pop(); draw(); };
          const lb = root.querySelector("[data-loop]"); if (lb) lb.onclick = () => { if (!open) { open = []; touch(); draw(); } };
          root.querySelectorAll("[data-lend]").forEach(b => b.onclick = () => { if (!open || !open.length) return; prog.push({ loop: open, k: +b.dataset.lend }); open = null; draw(); });
          window.__runRobot = async steps => { let r = sr, c = sc; for (const d of steps) { const nr = r + D[d][0], nc = c + D[d][1]; if (!inside(nr, nc) || m.rocks.includes(nr + "," + nc)) break; r = nr; c = nc; place(r, c); await new Promise(z => setTimeout(z, 260)); } setTimeout(() => place(sr, sc), 900); };
          draw();
        } });
      function run(steps) { if (window.__runRobot) window.__runRobot(steps); }
    }
  };

  /* ================= EL CUENTO DE ELEGIR ================= */
  const STORIES = [
    { t: "El dragón Lolo", p: {
      s: { x: "Lolo es un dragón pequeño. Hoy quiere hacer una excursión.", c: [["🏔️", "Subir a la montaña", "m"], ["🌊", "Ir al río", "r"]] },
      m: { x: "En la montaña hace mucho frío. Lolo ve una cueva oscura y un camino con flores.", c: [["🕳️", "Entrar en la cueva", "e1"], ["🌼", "Seguir el camino de flores", "e2"]], q: ["¿Adónde fue Lolo primero?", "🏔️", ["🏔️", "🌊", "🏖️"]] },
      r: { x: "En el río, Lolo encuentra una barca y un pez que habla.", c: [["🛶", "Subir a la barca", "e3"], ["🐟", "Hablar con el pez", "e4"]], q: ["¿Adónde fue Lolo primero?", "🌊", ["🏔️", "🌊", "🏖️"]] },
      e1: { x: "En la cueva vive un murciélago simpático. Le enseña a Lolo a volar de noche. ¡Qué divertido!", q: ["¿Quién vivía en la cueva?", "🦇", ["🦇", "🐻", "🐸"]] },
      e2: { x: "Al final del camino hay una casita. Una abuela le da a Lolo un chocolate caliente.", q: ["¿Qué le dio la abuela a Lolo?", "🍫", ["🍫", "🍎", "🧀"]] },
      e3: { x: "La barca lleva a Lolo hasta una isla con palmeras. Allí juega con unas tortugas.", q: ["¿Con quién jugó Lolo en la isla?", "🐢", ["🐢", "🐒", "🦀"]] },
      e4: { x: "El pez le cuenta un secreto: en el fondo del río hay un tesoro de conchas de colores.", q: ["¿Qué había en el fondo del río?", "🐚", ["🐚", "🪙", "⚓"]] } } },
    { t: "La bruja Pepa", p: {
      s: { x: "La bruja Pepa ha perdido su escoba. ¿Dónde la buscará?", c: [["🌳", "En el bosque", "m"], ["🏰", "En el castillo", "r"]] },
      m: { x: "En el bosque hay un búho y una ardilla. Los dos dicen que han visto algo.", c: [["🦉", "Preguntar al búho", "e1"], ["🐿️", "Preguntar a la ardilla", "e2"]], q: ["¿Dónde buscó Pepa primero?", "🌳", ["🌳", "🏰", "🏖️"]] },
      r: { x: "El castillo tiene una torre muy alta y una cocina enorme.", c: [["🗼", "Subir a la torre", "e3"], ["🍲", "Entrar en la cocina", "e4"]], q: ["¿Dónde buscó Pepa primero?", "🏰", ["🌳", "🏰", "🏖️"]] },
      e1: { x: "El búho la lleva hasta un árbol. ¡La escoba está colgada de una rama!", q: ["¿Dónde estaba la escoba?", "🌳", ["🌳", "🛏️", "🚪"]] },
      e2: { x: "La ardilla había usado la escoba para barrer las hojas. Se la devuelve muy limpia.", q: ["¿Qué barrió la ardilla?", "🍂", ["🍂", "🍪", "⭐"]] },
      e3: { x: "Desde la torre, Pepa ve su escoba en el tejado. Un gato duerme encima.", q: ["¿Quién dormía sobre la escoba?", "🐈", ["🐈", "🐶", "🐦"]] },
      e4: { x: "El cocinero usaba la escoba para remover la sopa. ¡Qué asco! Pepa se ríe mucho.", q: ["¿Qué removía el cocinero?", "🍲", ["🍲", "🎂", "🥗"]] } } },
    { t: "El robot Tito", p: {
      s: { x: "Tito es un robot que ayuda en el cole. Hoy tiene dos tareas.", c: [["📚", "Ordenar la biblioteca", "m"], ["🌱", "Regar el huerto", "r"]] },
      m: { x: "En la biblioteca hay libros por el suelo y un niño que llora.", c: [["📖", "Recoger los libros", "e1"], ["🧒", "Ayudar al niño", "e2"]], q: ["¿Qué tarea eligió Tito?", "📚", ["📚", "🌱", "🍳"]] },
      r: { x: "En el huerto hay tomates rojos y una oruga muy hambrienta.", c: [["🍅", "Recoger los tomates", "e3"], ["🐛", "Ayudar a la oruga", "e4"]], q: ["¿Qué tarea eligió Tito?", "🌱", ["📚", "🌱", "🍳"]] },
      e1: { x: "Tito coloca los libros por colores. La biblioteca parece un arcoíris.", q: ["¿Cómo colocó Tito los libros?", "🌈", ["🌈", "🔢", "📏"]] },
      e2: { x: "El niño había perdido su mochila. Tito la encuentra detrás de una estantería.", q: ["¿Qué había perdido el niño?", "🎒", ["🎒", "⚽", "🧸"]] },
      e3: { x: "Con los tomates, la cocinera prepara una ensalada para toda la clase.", q: ["¿Qué preparó la cocinera?", "🥗", ["🥗", "🍕", "🍰"]] },
      e4: { x: "Tito le da a la oruga una hoja grande. Unos días después, la oruga es una mariposa.", q: ["¿En qué se convirtió la oruga?", "🦋", ["🦋", "🐝", "🐞"]] } } },
    { t: "La astronauta Sara", p: {
      s: { x: "Sara es astronauta. Su cohete está listo para despegar. ¿Adónde viajará?", c: [["🌙", "A la Luna", "m"], ["🔴", "A Marte", "r"]] },
      m: { x: "En la Luna todo es gris y se salta muy alto. Sara ve un cráter y una bandera.", c: [["🕳️", "Bajar al cráter", "e1"], ["🚩", "Ir hasta la bandera", "e2"]], q: ["¿Adónde viajó Sara?", "🌙", ["🌙", "🔴", "☀️"]] },
      r: { x: "Marte es rojo y hace mucho viento. Sara ve una cueva y un robot explorador.", c: [["⛰️", "Explorar la cueva", "e3"], ["🤖", "Saludar al robot", "e4"]], q: ["¿Adónde viajó Sara?", "🔴", ["🌙", "🔴", "☀️"]] },
      e1: { x: "En el fondo del cráter, Sara encuentra una piedra brillante y la guarda para el museo.", q: ["¿Qué encontró Sara en el cráter?", "💎", ["💎", "🍎", "🧦"]] },
      e2: { x: "Junto a la bandera, Sara mira la Tierra a lo lejos. Parece una canica azul.", q: ["¿A qué se parecía la Tierra?", "🔵", ["🔵", "⚽", "🍊"]] },
      e3: { x: "Dentro de la cueva hay hielo. Sara toma una muestra para estudiarla en la nave.", q: ["¿Qué había dentro de la cueva?", "🧊", ["🧊", "🔥", "🌸"]] },
      e4: { x: "El robot le enseña unas fotos de las montañas de Marte. Se hacen amigos.", q: ["¿Qué le enseñó el robot a Sara?", "📷", ["📷", "🎸", "📺"]] } } }
  ];
  const READ_LVL = {};
  NUEVAS["x-cuento"] = {
    len: 1,
    make: () => { const k = rint(0, STORIES.length - 1); return { s: k, key: "cuento " + k + " " + Date.now() }; },
    show: (it, ctx, title, st) => {
      applyLook(); const S0 = STORIES[it.s], t0 = performance.now(); let tries = 0, path = [];
      // palabra a palabra, para que el texto salte de línea también con la letra escolar
      const fontCss = fontOf(st).css, T = x => `<span class="n-flow">${x.split(" ").map(w => `<span class="n-wd">${txt(st, w)}</span>`).join(" ")}</span>`;
      const page = id => {
        const P = S0.p[id]; path.push(id); const end = !P.c;
        h(`${actHeader(ctx, title)}<div class="main act-main n-act"><div class="n-story">
          <div class="n-stitle">${esc(S0.t)}</div>
          <div class="n-stext" style="font-family:${fontCss}">${T(P.x)}</div>
          <button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button></div>
          ${end ? `<div class="row okbar"><button class="btn primary big-btn" data-go>Seguir ➜</button></div>`
            : `<div class="n-choices">${P.c.map((c, i) => `<button class="opt n-choice" data-c="${i}"><span class="emoji">${c[0]}</span><span style="font-family:${fontCss}">${T(c[1])}</span></button>`).join("")}</div>`}</div>`);
        bindBack(backToArea); if (S.pending) S.pending.touched = true;
        app.querySelector("[data-say]").onclick = () => say(P.x + (end ? "" : " ¿Qué hacemos? " + P.c.map(c => c[1]).join(", o ") + ".")); setTimeout(() => app.querySelector("[data-say]").click(), 400);
        if (end) app.querySelector("[data-go]").onclick = () => quiz();
        else app.querySelectorAll("[data-c]").forEach(b => b.onclick = () => page(P.c[+b.dataset.c][2]));
      };
      const quiz = () => {
        const qs = path.map(id => S0.p[id].q).filter(Boolean); let k = 0;
        const next = () => {
          if (k >= qs.length) { const t = Math.max(1, tries - qs.length + 1); record(ctx.area, ctx.lvl, it.key, t, acc(t), performance.now() - t0, it.act); celebrate(); praise(); setTimeout(() => ctx.done(tries === qs.length), 1500); return; }
          const [qq, ok, opts] = qs[k], o = rshuf(opts);
          h(`${actHeader(ctx, title)}<div class="main act-main n-act"><div class="prompt n-prompt">${ask(`${k + 1}/${qs.length} · ${esc(qq)}`)}</div>
            <div class="options">${o.map((e, i) => `<button class="opt emo" data-op="${i}"><span class="emoji">${e}</span></button>`).join("")}</div></div>`);
          bindBack(backToArea); app.querySelector("[data-say]").onclick = () => say(qq); setTimeout(() => say(qq), 300);
          app.querySelectorAll("[data-op]").forEach(b => b.onclick = () => { tries++; if (o[+b.dataset.op] === ok) { b.classList.add("ok"); praise(); k++; setTimeout(next, 900); } else { b.classList.add("bad"); tryAgain(); setTimeout(() => b.classList.remove("bad"), 700); } });
        };
        next();
      };
      page("s");
    }
  };

  /* ================= EL DETECTIVE DE PALABRAS ================= */
  const STOP = new Set(["el", "la", "los", "las", "un", "una", "unos", "unas", "y", "en", "de", "del", "al", "a", "con", "por", "para", "su", "sus", "es", "son", "muy", "que", "se", "mi", "tu"]);
  const plain = w => w.toLowerCase().replace(/[.,¡!¿?]/g, "");
  function swapWord(w) {
    const base = plain(w), all = WORDS.map(x => x.w).filter(x => x !== base && !x.includes(" "));
    const near = all.filter(x => x[0] === base[0] && Math.abs(x.length - base.length) <= 1);
    const pool = near.length ? near : all.filter(x => Math.abs(x.length - base.length) <= 1);
    return pool.length ? rpick(pool) : null;
  }
  NUEVAS["x-detective"] = {
    make: (i, n, lvl) => {
      const bank = lvl <= 3 ? SHORT_PHRASES : PHRASES;
      for (let t = 0; t < 40; t++) { const ph = rpick(bank).t, words = ph.split(" "); const cand = words.map((w, i) => [w, i]).filter(([w]) => plain(w).length >= 3 && !STOP.has(plain(w)));
        if (!cand.length || words.length < 3) continue; const [w, idx] = rpick(cand); const nw = swapWord(w); if (!nw) continue;
        const shown = [...words]; const punct = w.match(/[.,!?]+$/); shown[idx] = (w[0] === w[0].toUpperCase() ? nw[0].toUpperCase() + nw.slice(1) : nw) + (punct ? punct[0] : "");
        return { ph, shown, idx, key: "detective " + ph + "/" + nw }; }
      return { ph: "El gato come.", shown: ["El", "pato", "come."], idx: 1, key: "detective gato" };
    },
    show: (it, ctx, title, st) => {
      applyLook(); const t0 = performance.now(); let tries = 0, done = false;
      const fontCss = fontOf(st).css;
      h(`${actHeader(ctx, title)}<div class="main act-main n-act">${dots(ctx.idx, ctx.n)}
        <div class="prompt n-prompt">${ask("Escucha la frase. Toca la palabra que está cambiada.")}</div>
        <div class="n-detective"><span class="emoji n-lupa">🕵️</span><div class="n-words">${it.shown.map((w, i) => `<button class="btn n-word" data-w="${i}" style="font-family:${fontCss}">${txt(st, w)}</button>`).join("")}</div></div>
        <div class="row okbar"><button class="btn big-btn" data-again>${ICON.speaker} Oír otra vez</button></div></div>`);
      bindBack(backToArea);
      const hear = () => say(it.ph);
      app.querySelector("[data-say]").onclick = () => { say("Escucha la frase. Toca la palabra que está cambiada."); };
      app.querySelector("[data-again]").onclick = hear; setTimeout(() => announce(title), 300); setTimeout(hear, 1600);
      app.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { if (done) return; tries++; if (S.pending) S.pending.touched = true;
        if (+b.dataset.w === it.idx) { done = true; b.classList.add("ok"); record(ctx.area, ctx.lvl, it.key, tries, acc(tries), performance.now() - t0, it.act); celebrate(); praise(); setTimeout(() => ctx.done(tries === 1), 1500); }
        else { b.classList.add("bad"); tryAgain(); setTimeout(() => b.classList.remove("bad"), 700);
          if (tries === 2) setTimeout(hear, 900); } });
    }
  };
})();
