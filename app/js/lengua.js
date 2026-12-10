"use strict";
/* =========================================================
   LENGUA: más actividades y niveles para Leer, Escuchar y Escribir (v83)
   Leer: Letras (+3), Sílabas (+2) y nivel nuevo «Textos» (3.º a 6.º)
   Escribir: niveles nuevos «Ortografía» y «Gramática»
   Escuchar: Escenas (+2) y nivel nuevo «Cuentos»
   Cada actividad se registra en NUEVAS (mismo motor que las de nuevas.js)
   ========================================================= */
(() => {
  const { choose, ownScreen, layout, rint, rpick, rshuf, acc, ask } = NUEVAS._;
  const fcss = st => fontOf(st).css;
  // Texto en la letra del alumno, palabra a palabra (para que salte de línea también con la letra escolar)
  const flow = (st, t) => `<span class="n-flow" style="font-family:${fcss(st)}">${String(t).split(" ").map(w => `<span class="n-wd">${txt(st, w)}</span>`).join(" ")}</span>`;
  const word = (st, t) => / /.test(String(t).trim()) ? flow(st, String(t).trim()) : `<span class="lx-w" style="font-family:${fcss(st)}">${txt(st, t)}</span>`;
  const W = w => WORDS.find(x => x.w === w);
  const picOf = (w, e) => { const x = W(w); return pic(w, (x && x.e) || e || ""); };
  const optPic = (w, e) => `${pic(w, (W(w) || {}).e || e || "", "emoji in-opt")}<i class="opt-w" data-word="${esc(w)}" hidden></i>`;
  const strip = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  const cap = s => s.charAt(0).toLocaleUpperCase("es") + s.slice(1);
  const ok = (it, ctx, t0, tries) => { record(ctx.area, ctx.lvl, it.key, tries, acc(tries), performance.now() - t0, it.act); celebrate(); praise(); setTimeout(() => ctx.done(tries === 1), 1500); };

  /* ================= LEER · LETRAS ================= */
  // Mayúscula y minúscula: se ve una y se busca la otra (siempre en letra de imprenta, que es donde cambian)
  NUEVAS["l-mayus"] = {
    make: () => { const st = student(), L = enabledLetters(st).filter(l => l !== "ñ" || true); const l = rpick(L.length >= 3 ? L : LETTERS); const up = Math.random() < .5; return { l, up, key: "mayus " + l + (up ? "↑" : "↓") }; },
    show: (it, ctx, title, st) => {
      const L = enabledLetters(st).length >= 4 ? enabledLetters(st) : LETTERS;
      const near = DATOS_LENGUA.LETRAS_PARECIDAS;
      const others = rshuf([...(near[it.l] || "")].filter(c => c !== it.l).concat(rshuf(L.filter(c => c !== it.l)))).filter((c, i, a) => a.indexOf(c) === i).slice(0, 2);
      const shown = it.up ? it.l.toLocaleUpperCase("es") : it.l;
      const conv = c => it.up ? c : c.toLocaleUpperCase("es");
      const opts = rshuf([it.l, ...others]);
      return choose(it, ctx, title, {
        fig: `<span class="lx-big lx-print">${shown}</span>`,
        q: it.up ? "¿Cuál es su minúscula?" : "¿Cuál es su mayúscula?",
        sayQ: `Esta es la ${LETTER_NAMES[it.l] || it.l} ${it.up ? "mayúscula" : "minúscula"}. ¿Cuál es su ${it.up ? "minúscula" : "mayúscula"}?`,
        opts, ok: it.l, label: c => `<span class="lx-print lx-opt">${conv(c)}</span>`
      });
    }
  };
  // La letra distinta: tres iguales y una que se parece
  const LOOK = DATOS_LENGUA.LOOK;
  NUEVAS["l-distinta"] = {
    make: () => { const st = student(); const L = (enabledLetters(st).length >= 3 ? enabledLetters(st) : LETTERS).filter(l => LOOK[l]); const l = rpick(L); return { l, d: LOOK[l], key: "distinta " + l }; },
    show: (it, ctx, title, st) => {
      const pos = rint(0, 3); const opts = [0, 1, 2, 3];
      return choose(it, ctx, title, {
        q: "Toca la letra que es distinta", opts, ok: pos,
        label: i => `<span class="lx-opt" style="font-family:${fcss(st)}">${txt(st, i === pos ? it.d : it.l)}</span>`
      });
    }
  };
  // Letras que se confunden: se oye una letra y se elige entre las que se parecen
  const MIX = DATOS_LENGUA.MIX;
  NUEVAS["l-parecidas"] = {
    make: () => { const g = rpick(MIX); const l = rpick(g); return { g, l, key: "parecidas " + l }; },
    show: (it, ctx, title, st) => {
      const w = wordOf(LETTER_WORD[it.l]);
      const opts = rshuf(it.g).slice(0, 4); if (!opts.includes(it.l)) opts[0] = it.l;
      return choose(it, ctx, title, {
        fig: w && st.helps.picto ? picOf(w.w, w.e) : "",
        q: "Escucha y toca la letra", sayQ: `Toca la ${LETTER_NAMES[it.l] || it.l}${w ? ", de " + w.w : ""}`,
        opts: rshuf(opts), ok: it.l, four: true, label: c => `<span class="lx-opt" style="font-family:${fcss(st)}">${txt(st, c)}</span>`
      });
    }
  };

  /* ================= LEER · SÍLABAS ================= */
  const TRAB = () => WORDS.filter(x => x.s.length > 1 && /^[bcdfgpt][lr][aeiou]$/.test(strip(x.s[0])));
  NUEVAS["l-trabadas"] = {
    make: () => { const w = rpick(TRAB()); return { w, key: "trabada " + w.w }; },
    show: (it, ctx, title, st) => {
      const s = it.w.s[0], c1 = s[0], c2 = s[1], v = s.slice(2);
      const swap = c1 + v + c2;                                        // pla → pal
      const other = c1 + (c2 === "l" ? "r" : "l") + v;                 // pla → pra
      const simple = c1 + v;                                          // pla → pa
      const opts = rshuf([s, ...rshuf([swap, other, simple]).slice(0, 2)]);
      return choose(it, ctx, title, {
        fig: picOf(it.w.w, it.w.e), q: "¿Cómo empieza esta palabra?", sayQ: `${it.w.w}. ¿Cómo empieza?`,
        opts, ok: s, label: x => `<span class="lx-opt" style="font-family:${fcss(st)}">${txt(st, x)}</span>`
      });
    }
  };
  NUEVAS["l-sil-dibujo"] = {
    make: () => {
      const P = pools(student()); const cand = (P.multi.length >= 6 ? P.multi : WORDS.filter(w => w.s.length > 1));
      const w = rpick(cand); return { w, key: "sildibujo " + w.w };
    },
    show: (it, ctx, title, st) => {
      const s0 = strip(it.w.s[0]);
      const others = rshuf(WORDS.filter(x => x !== it.w && strip(x.s[0]) !== s0 && strip(x.s[0])[0] !== s0[0] && (FAM[x.w] === undefined || FAM[x.w] !== FAM[it.w.w]))).slice(0, 2);
      const opts = rshuf([it.w, ...others]);
      return choose(it, ctx, title, {
        fig: `<span class="lx-big" style="font-family:${fcss(st)}">${txt(st, it.w.s[0])}</span>`,
        q: "Lee la sílaba. ¿Qué dibujo empieza así?", sayQ: "Lee la sílaba. ¿Qué dibujo empieza así?",
        opts, ok: it.w, emo: true, label: x => optPic(x.w, x.e)
      });
    }
  };

  /* ================= LEER · TEXTOS (3.º a 6.º) ================= */
  // Textos con preguntas: [título, texto, [[pregunta, correcta, mal1, mal2], ...]]
  const TEXTOS = DATOS_LENGUA.TEXTOS;
  NUEVAS["t-responde"] = {
    len: 2,
    make: () => { const k = rint(0, TEXTOS.length - 1); return { k, key: "texto " + TEXTOS[k][0] }; },
    show: (it, ctx, title, st) => {
      applyLook(); const [tt, tx, qs] = TEXTOS[it.k]; const t0 = performance.now(); let tries = 0, q = 0, fails = 0;
      const draw = () => {
        const [qq, good, ...bad] = qs[q]; const opts = rshuf([good, ...bad]);
        h(`${actHeader(ctx, title)}<div class="main act-main lx-read">${dots(ctx.idx, ctx.n)}
          <div class="lx-text"><div class="lx-ttitle">${esc(tt)}</div><div class="lx-tbody">${flow(st, tx)}</div><button class="speak" data-read aria-label="Leer en voz alta">${ICON.speaker}</button></div>
          <div class="lx-q"><div class="prompt n-prompt n-only">${ask(`<b class="lx-qn">${q + 1}/${qs.length}</b> ${esc(qq)}`)}</div>
          <div class="options wide lx-topts">${opts.map((o, i) => `<button class="opt" data-o="${i}"><span class="lx-otxt" style="font-family:${fcss(st)}">${flow(st, o)}</span></button>`).join("")}</div></div></div>`);
        bindBack(backToArea); if (S.pending) S.pending.touched = true;
        app.querySelector("[data-read]").onclick = () => say(tt + ". " + tx);
        app.querySelector("[data-say]").onclick = () => say(qq);
        if (q === 0) setTimeout(() => announce(title), 300);
        let answered = false;
        app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
          if (answered) return; tries++; if (opts[+b.dataset.o] === good) { answered = true; b.classList.add("ok"); q++;
            if (q >= qs.length) { const t = Math.min(3, 1 + fails); record(ctx.area, ctx.lvl, it.key, t, acc(t), performance.now() - t0, it.act); celebrate(); praise(); setTimeout(() => ctx.done(fails === 0), 1500); }
            else { sfx("ok"); praise(); setTimeout(draw, 900); } }
          else { fails++; b.classList.add("bad"); b.disabled = true; tryAgain(); } });
      };
      draw();
    }
  };
  // Ordena el cuento: cuatro partes en orden
  const ORDEN = DATOS_LENGUA.ORDEN;
  // Pantalla de «tocar en orden»: piezas que se colocan tocándolas; tocar una colocada la devuelve
  function orderScreen(it, ctx, title, { q, sayQ, parts, cls = "", label, fig = "" }) {
    const order = rshuf(parts.map((_, i) => i)); let placed = [];
    const st = student();
    const root = ownScreen(it, ctx, title, {
      q, sayQ, fig, split: false,
      body: `<div class="lx-order ${cls}"><ol class="lx-slots">${parts.map((_, i) => `<li class="lx-slot" data-s="${i}"><span class="lx-n">${i + 1}</span><span class="lx-in"></span></li>`).join("")}</ol>
        <div class="lx-bank">${order.map(i => `<button class="btn lx-piece" data-p="${i}">${label(parts[i], st)}</button>`).join("")}</div></div>`,
      check: () => { if (placed.length < parts.length) return "Coloca todas las partes"; const good = placed.every((p, i) => p === i);
        if (!good) { const wrong = placed.findIndex((p, i) => p !== i); root.querySelectorAll(".lx-slot")[wrong].classList.add("bad"); setTimeout(() => root.querySelectorAll(".lx-slot.bad").forEach(x => x.classList.remove("bad")), 900); }
        return good; },
      onReady: (r, touch) => {
        const paint = () => {
          r.querySelectorAll(".lx-slot").forEach((s, i) => { const p = placed[i]; s.classList.toggle("full", p !== undefined); s.querySelector(".lx-in").innerHTML = p !== undefined ? label(parts[p], st) : ""; });
          r.querySelectorAll(".lx-piece").forEach(b => b.classList.toggle("used", placed.includes(+b.dataset.p)));
          const okb = app.querySelector("[data-ok]"); if (okb) okb.classList.toggle("ready", placed.length === parts.length);
        };
        r.querySelectorAll(".lx-piece").forEach(b => b.onclick = () => { const p = +b.dataset.p; if (placed.includes(p)) return; placed.push(p); touch(); paint(); });
        r.querySelectorAll(".lx-slot").forEach(s => s.onclick = () => { const i = +s.dataset.s; if (placed[i] === undefined) return; placed.splice(i, 1); paint(); });
        paint();
      }
    });
    return root;
  }
  NUEVAS["t-ordena"] = {
    make: () => { const k = rint(0, ORDEN.length - 1); return { k, key: "ordena " + k }; },
    show: (it, ctx, title, st) => orderScreen(it, ctx, title, { q: "Toca las partes del cuento en orden", sayQ: "Lee las partes del cuento y tócalas en orden: ¿qué pasó primero?", parts: ORDEN[it.k], cls: "lx-sent", label: (t, st) => flow(st, t) })
  };
  // La idea principal: un párrafo y tres títulos
  const IDEAS = DATOS_LENGUA.IDEAS;
  NUEVAS["t-idea"] = {
    make: () => { const k = rint(0, IDEAS.length - 1); return { k, key: "idea " + k }; },
    show: (it, ctx, title, st) => { const [p, good, ...bad] = IDEAS[it.k];
      return choose(it, ctx, title, { fig: `<div class="lx-para">${flow(st, p)}</div>`, q: "¿Cuál es la idea principal?", sayQ: p + " ¿Cuál es la idea principal?",
        opts: rshuf([good, ...bad]), ok: good, wide: true, label: o => `<span class="lx-otxt">${flow(st, o)}</span>` }); }
  };
  // ¿Qué significa? Vocabulario en contexto: [frase con *palabra*, correcta, mal, mal]
  const SIGNIF = DATOS_LENGUA.SIGNIF;
  NUEVAS["t-significa"] = {
    make: () => { const k = rint(0, SIGNIF.length - 1); return { k, key: "signif " + k }; },
    show: (it, ctx, title, st) => { const [f, good, ...bad] = SIGNIF[it.k]; const w = f.match(/\*([^*]+)\*/)[1];
      const fig = `<div class="lx-para"><span class="n-flow" style="font-family:${fcss(st)}">${f.split(" ").map(t => /\*/.test(t) ? `<span class="n-wd"><mark class="lx-mark">${txt(st, t.replace(/\*/g, ""))}</mark></span>` : `<span class="n-wd">${txt(st, t)}</span>`).join(" ")}</span></div>`;
      return choose(it, ctx, title, { fig, q: `¿Qué significa «${esc(w)}»?`, sayQ: f.replace(/\*/g, "") + ` ¿Qué significa ${w}?`,
        opts: rshuf([good, ...bad]), ok: good, wide: true, label: o => `<span class="lx-otxt">${flow(st, o)}</span>` }); }
  };
  // Sinónimos y antónimos
  const SINON = DATOS_LENGUA.SINON;
  const ANTON = DATOS_LENGUA.ANTON;
  NUEVAS["t-sinonimos"] = {
    make: () => { const sin = Math.random() < .5; const L = sin ? SINON : ANTON; const k = rint(0, L.length - 1); return { sin, k, key: (sin ? "sin " : "ant ") + k }; },
    show: (it, ctx, title, st) => {
      const L = it.sin ? SINON : ANTON, [a, b] = L[it.k];
      const pool = [...SINON, ...ANTON].flat().filter(x => x !== a && x !== b);
      const other = (L2, x) => { const q = L2.find(p => p[0] === x || p[1] === x); return q ? (q[0] === x ? q[1] : q[0]) : null; };
      const trap = it.sin ? other(ANTON, a) : other(SINON, a); const extra = trap ? [trap] : [];
      const opts = rshuf([b, ...rshuf([...new Set([...extra, ...rshuf(pool)])]).filter(x => x !== b).slice(0, 2)]);
      const q = it.sin ? `¿Qué palabra significa lo mismo que «${a}»?` : `¿Qué palabra significa lo contrario de «${a}»?`;
      return choose(it, ctx, title, { fig: `<span class="lx-big2">${word(st, a)}</span>`, q, sayQ: q.replace(/[«»]/g, ""),
        opts, ok: b, label: o => `<span class="lx-opt2">${word(st, o)}</span>` });
    }
  };

  /* ================= ESCRIBIR · ORTOGRAFÍA ================= */
  // Palabra con hueco: se elige qué letra (o letras) faltan. it: {w, gap:[inicio, fin], ok, alt:[...]}
  function gapScreen(it, ctx, title, st, q) {
    const w = it.w, [a, b] = it.gap; const opts = rshuf([it.ok, ...it.alt]);
    const shown = `${a ? word(st, w.slice(0, a)) : ""}<span class="gap lx-gap">?</span>${b < w.length ? word(st, w.slice(b)) : ""}`;
    return choose(it, ctx, title, { fig: `${it.e ? `<span class="emoji">${it.e}</span>` : ""}<span class="lx-gw">${shown}</span>`, q, sayQ: `${w}. ${q}`,
      opts, ok: it.ok, label: o => `<span class="lx-opt">${word(st, o)}</span>` });
  }
  const mkGap = (list, re, alt, keyp) => () => {
    for (let t = 0; t < 30; t++) { const [w, e] = rpick(list); const m = [...w.matchAll(re)]; if (!m.length) continue; const x = rpick(m);
      const s = x[1] !== undefined ? x[1] : x[0]; const i = x.index + x[0].indexOf(s);
      return { w, e, gap: [i, i + s.length], ok: s, alt: alt(s), key: keyp + " " + w }; }
    return null;
  };
  const withPic = re => WORDS.filter(x => re.test(x.w)).map(x => [x.w, x.e]);
  const BV = () => withPic(/[bv]/);
  NUEVAS["o-bv"] = { make: () => mkGap(BV(), /[bv]/g, s => [s === "b" ? "v" : "b"], "bv")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con b o con v?") };
  const GJ = DATOS_LENGUA.GJ;
  NUEVAS["o-gj"] = { make: () => mkGap(GJ.filter(([w]) => /(g|j)[eéií]/.test(w)), /(g|j)[eéií]/g, s => [s === "g" ? "j" : "g"], "gj")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con g o con j?") };
  const CZ = DATOS_LENGUA.CZ;
  NUEVAS["o-cz"] = { make: () => mkGap(CZ, /z|c(?=[eéií])/g, s => [s === "z" ? "c" : "z"], "cz")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con c o con z?") };
  const CQ = DATOS_LENGUA.CQ;
  NUEVAS["o-cqu"] = { make: () => mkGap(CQ, /qu(?=[eéií])|c(?=[aáoóuú])/g, s => [s === "qu" ? "c" : "qu"], "cqu")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con c o con qu?") };
  const RR = DATOS_LENGUA.RR;
  NUEVAS["o-rr"] = { make: () => mkGap(RR.filter(([w]) => w === w.toLowerCase()), /rr|r/g, s => [s === "rr" ? "r" : "rr"], "rr")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con r o con rr?") };
  // ¿Con h o sin h? Se elige la palabra bien escrita
  const HS = DATOS_LENGUA.HS;
  const NOH = DATOS_LENGUA.NOH;
  NUEVAS["o-h"] = {
    make: () => { const has = Math.random() < .55; const [w, e] = rpick(has ? HS : NOH); return { has, w, e, key: "h " + w }; },
    show: (it, ctx, title, st) => {
      const wrong = it.has ? it.w.replace(/h/, "") : (/^[aeiouáéíóú]/.test(it.w) ? "h" + it.w : it.w);
      return choose(it, ctx, title, { fig: it.e ? `<span class="emoji">${it.e}</span>` : "", q: "¿Cuál está bien escrita?", sayQ: `${it.w}. ¿Cuál está bien escrita?`,
        opts: rshuf([it.w, wrong]), ok: it.w, two: true, label: o => `<span class="lx-opt2">${word(st, o)}</span>` });
    }
  };
  // La tilde: tres formas de escribir la palabra
  NUEVAS["o-tilde"] = {
    make: () => { const x = rpick(WORDS.filter(w => /[áéíóú]/.test(w.w) && w.w.length >= 4)); return { w: x.w, e: x.e, key: "tilde " + x.w }; },
    show: (it, ctx, title, st) => {
      const plain = strip(it.w); const vow = [...plain].map((c, i) => "aeiou".includes(c) ? i : -1).filter(i => i >= 0);
      const acc1 = { a: "á", e: "é", i: "í", o: "ó", u: "ú" }; const alt = vow.map(i => plain.slice(0, i) + acc1[plain[i]] + plain.slice(i + 1)).filter(x => x !== it.w);
      const opts = rshuf([it.w, plain, rpick(alt.length ? alt : [plain + "s"])]);
      return choose(it, ctx, title, { fig: picOf(it.w, it.e), q: "¿Cuál está bien escrita?", sayQ: `${it.w}. ¿Cuál está bien escrita?`,
        opts: [...new Set(opts)], ok: it.w, label: o => `<span class="lx-opt2 lx-print">${esc(o)}</span>` });
    }
  };
  // Las mayúsculas: frase bien escrita entre tres
  const MAY = DATOS_LENGUA.MAY;
  NUEVAS["o-mayus"] = {
    make: () => { const k = rint(0, MAY.length - 1); return { k, key: "may " + k }; },
    show: (it, ctx, title, st) => {
      const f = MAY[it.k]; const lower = f.charAt(0).toLowerCase() + f.slice(1);
      const names = f.split(" ").map((w, i) => i > 0 && /^[A-ZÁÉÍÓÚÑ]/.test(w) ? i : -1).filter(i => i > 0);
      const noName = names.length ? f.split(" ").map((w, i) => i === names[0] ? w.charAt(0).toLowerCase() + w.slice(1) : w).join(" ") : lower;
      const extra = f.split(" ").map((w, i) => i === 1 && !names.includes(1) ? cap(w) : w).join(" ");
      const opts = [...new Set([f, lower, noName, extra])].slice(0, 3);
      return choose(it, ctx, title, { q: "¿Qué frase tiene bien puestas las mayúsculas?", opts: rshuf(opts), ok: f, wide: true, label: o => `<span class="lx-otxt lx-print">${esc(o)}</span>` });
    }
  };

  /* ================= ESCRIBIR · GRAMÁTICA ================= */
  const ADJ = DATOS_LENGUA.ADJ;
  const VERB = DATOS_LENGUA.VERB;
  const NOMB = () => WORDS.filter(w => !w.w.includes(" ") && w.w.length >= 3 && !ADJ.includes(w.w) && !/(ado|ido)$/.test(w.w)).map(w => w.w);
  NUEVAS["g-clase"] = {
    make: () => { const c = rpick(["nombre", "adjetivo", "verbo"]); const w = c === "nombre" ? rpick(NOMB()) : c === "adjetivo" ? rpick(ADJ) : rpick(VERB); return { c, w, key: "clase " + w }; },
    show: (it, ctx, title, st) => {
      const L = DATOS_LENGUA.CLASES_PALABRA;
      return choose(it, ctx, title, { fig: `<span class="lx-big2">${word(st, it.w)}</span>`, q: "¿Qué clase de palabra es?", sayQ: `${it.w}. ¿Es un nombre, un adjetivo o un verbo?`,
        opts: ["nombre", "adjetivo", "verbo"], ok: it.c, label: c => `<span class="lx-cls"><b>${L[c][0]}</b><small>${L[c][1]}</small></span>` });
    }
  };
  // Singular y plural: [singular, plural, emoji]
  const PLUR = DATOS_LENGUA.PLUR;
  NUEVAS["g-plural"] = {
    make: () => { const k = rint(0, PLUR.length - 1); const toP = Math.random() < .75; return { k, toP, key: "plural " + k + (toP ? "p" : "s") }; },
    show: (it, ctx, title, st) => {
      const [s, p, e] = PLUR[it.k];
      if (it.toP) {
        const bad = [...new Set([s + "s", s + "es", strip(s) + "es", s.replace(/z$/, "zes"), p.replace(/es$/, "s")].filter(x => x !== p && x !== s))];
        const opts = rshuf([p, ...rshuf(bad).slice(0, 2)]);
        return choose(it, ctx, title, { fig: `<span class="emoji">${e}</span><span class="lx-big2">${word(st, s)}</span>`, q: "¿Cómo se dice si hay muchos?", sayQ: `${s}. ¿Cómo se dice si hay muchos?`,
          opts, ok: p, label: o => `<span class="lx-opt2">${word(st, o)}</span>` });
      }
      const opts = rshuf([s, ...[...new Set([p.replace(/es$/, ""), p.replace(/s$/, ""), strip(s)].filter(x => x !== s && x !== p))].slice(0, 2)]);
      return choose(it, ctx, title, { fig: `<span class="emoji">${e}${e}</span><span class="lx-big2">${word(st, p)}</span>`, q: "¿Cómo se dice si hay solo uno?", sayQ: `${p}. ¿Cómo se dice si hay solo uno?`,
        opts: opts.length >= 2 ? opts : rshuf([s, p]), ok: s, label: o => `<span class="lx-opt2">${word(st, o)}</span>` });
    }
  };
  // Masculino y femenino: [masculino, femenino, emoji m, emoji f]
  const GEN = DATOS_LENGUA.GEN;
  NUEVAS["g-genero"] = {
    make: () => { const k = rint(0, GEN.length - 1); const toF = Math.random() < .6; return { k, toF, key: "genero " + k + (toF ? "f" : "m") }; },
    show: (it, ctx, title, st) => {
      const [m, f, em, ef] = GEN[it.k]; const from = it.toF ? m : f, to = it.toF ? f : m;
      const others = rshuf(GEN.filter((_, i) => i !== it.k).map(g => it.toF ? g[1] : g[0])).slice(0, 1);
      const near = it.toF ? ["la " + (/o$/.test(m.slice(3)) ? m.slice(3, -1) + "a" : m.slice(3) + "a"), "la " + m.slice(3)] : ["el " + (/a$/.test(f.slice(3)) ? f.slice(3, -1) + "o" : f.slice(3)), "el " + f.slice(3)];
      const opts = rshuf([to, ...[...new Set([...near, ...others])].filter(x => x !== to && x !== from).slice(0, 2)]);
      return choose(it, ctx, title, { fig: `<span class="emoji">${it.toF ? em : ef}</span><span class="lx-big2">${word(st, from)}</span>`, q: it.toF ? "¿Cómo es en femenino?" : "¿Cómo es en masculino?", sayQ: `${from}. ¿Cómo es en ${it.toF ? "femenino" : "masculino"}?`,
        opts, ok: to, label: o => `<span class="lx-opt2">${word(st, o)}</span>` });
    }
  };
  // Signos de puntuación: [frase sin signos, tipo] tipo: p (pregunta), e (exclamación), a (afirmación)
  const SIGN = DATOS_LENGUA.SIGN;
  NUEVAS["g-signos"] = {
    make: () => { const k = rint(0, SIGN.length - 1); return { k, key: "signos " + k }; },
    show: (it, ctx, title, st) => {
      const [f, t] = SIGN[it.k]; const M = { p: ["¿", "?"], e: ["¡", "!"], a: ["", "."] };
      const ws = f.split(" "), G = `<span class="gap lx-gap">?</span>`;
      const fig = `<span class="lx-gw lx-sent"><span class="n-flow" style="font-family:${fcss(st)}">${ws.map((t, i) => `<span class="n-wd">${i === 0 ? G : ""}${txt(st, t)}${i === ws.length - 1 ? G : ""}</span>`).join(" ")}</span></span>`;
      return choose(it, ctx, title, { fig, q: "¿Qué signos le faltan a la frase?", sayQ: "¿Qué signos le faltan a la frase? ¿Es una pregunta, una exclamación o una frase que cuenta algo?",
        opts: ["p", "e", "a"], ok: t, label: k => `<span class="lx-signs">${M[k][0] ? `<b>${M[k][0]}</b> … <b>${M[k][1]}</b>` : `… <b>.</b>`}</span><small class="lx-sl">${k === "p" ? "Pregunta" : k === "e" ? "Exclamación" : "Cuenta algo"}</small>` });
    }
  };
  // Construye la oración: palabras desordenadas
  const ORAC = DATOS_LENGUA.ORAC;
  NUEVAS["g-oracion"] = {
    make: () => { const k = rint(0, ORAC.length - 1); return { k, key: "oracion " + k }; },
    show: (it, ctx, title, st) => {
      const f = ORAC[it.k]; const parts = f.replace(/\.$/, "").split(" "); parts[parts.length - 1] += ".";
      return orderScreen(it, ctx, title, { q: "Ordena las palabras para formar la oración", sayQ: "Ordena las palabras para formar la oración. Empieza por la mayúscula y termina en el punto.", parts, cls: "lx-words", label: (t, st) => word(st, t) });
    }
  };

  /* ================= ESCUCHAR · ESCENAS ================= */
  const SUJ = DATOS_LENGUA.SUJ;
  const LUG = DATOS_LENGUA.LUG;
  const REL = { encima: "encima de", debajo: "debajo de", lado: "al lado de" };
  const deL = l => l.startsWith("el ") ? "del " + l.slice(3) : "de " + l;
  const dr = (e, c) => emoImg(e, "lx-im " + c) || `<span class="${c}">${e}</span>`;
  const sceneRel = (s, l, r) => `<span class="lx-scene lx-${r}">${r === "encima" ? dr(s[1], "lx-obj") + dr(l[1], "lx-place") : dr(l[1], "lx-place") + dr(s[1], "lx-obj")}<i class="lx-floor"></i></span>`;
  NUEVAS["e-donde"] = {
    make: () => { const s = rpick(SUJ), l = rpick(LUG), r = rpick(Object.keys(REL)); return { s, l, r, key: "donde " + s[0] + r + l[0] }; },
    show: (it, ctx, title) => {
      const f = `${cap(it.s[0])} está ${REL[it.r].replace(/ de$/, "")} ${deL(it.l[0])}.`;
      return choose(it, ctx, title, { q: "Escucha y toca el dibujo", sayQ: f, opts: rshuf(Object.keys(REL)), ok: it.r, emo: true, label: r => sceneRel(it.s, it.l, r) });
    }
  };
  // Sigue las instrucciones: figuras de colores que se tocan en orden
  const SHAPES = DATOS_LENGUA.SHAPES;
  const COLS = { rojo: "#E5484D", azul: "#3E7BEA", verde: "#2BA36A", amarillo: "#F2B51F" };
  const colName = (c, g) => g === "f" && /o$/.test(c) ? c.replace(/o$/, "a") : c;
  const shapeSVG = (k, c) => { const f = COLS[c];
    const p = { "círculo": `<circle cx="32" cy="32" r="24"/>`, "cuadrado": `<rect x="10" y="10" width="44" height="44" rx="5"/>`, "triángulo": `<path d="M32 8 L57 54 H7 Z"/>`,
      "estrella": `<path d="M32 5l8 17 18 2-13 12 4 18-17-9-17 9 4-18L6 24l18-2z"/>`, "corazón": `<path d="M32 56S8 41 8 23a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 18-24 33-24 33z"/>` }[k];
    return `<svg viewBox="0 0 64 64" class="lx-shape" aria-hidden="true"><g fill="${f}" stroke="rgba(0,0,0,.18)" stroke-width="2" stroke-linejoin="round">${p}</g></svg>`; };
  NUEVAS["e-instruc"] = {
    make: () => {
      const all = []; Object.keys(SHAPES).forEach(s => Object.keys(COLS).forEach(c => all.push([s, c])));
      const set = rshuf(all).slice(0, 8); const n = Math.random() < .5 ? 1 : 2; const steps = rshuf(set).slice(0, n);
      return { set, steps, key: "instruc " + steps.map(x => x.join(" ")).join("+") };
    },
    show: (it, ctx, title) => {
      applyLook(); const t0 = performance.now(); let tries = 0, k = 0, done = false;
      const phrase = it.steps.map(([s, c]) => `${SHAPES[s][0]} ${s} ${colName(c, SHAPES[s][1])}`);
      const say1 = "Toca " + phrase.join(" y después ") + ".";
      h(`${actHeader(ctx, title)}<div class="main act-main n-act">${dots(ctx.idx, ctx.n)}
        <div class="prompt n-prompt n-only">${ask(it.steps.length > 1 ? "Escucha y toca las figuras en orden" : "Escucha y toca la figura")}</div>
        <div class="lx-shapes">${it.set.map(([s, c], i) => `<button class="opt lx-sh" data-i="${i}" aria-label="${s} ${c}">${shapeSVG(s, c)}<span class="lx-shn"></span></button>`).join("")}</div>
        <div class="row okbar"><button class="btn big-btn" data-again>${ICON.speaker} Oír otra vez</button></div></div>`);
      bindBack(backToArea);
      app.querySelector("[data-say]").onclick = () => say(say1); app.querySelector("[data-again]").onclick = () => say(say1);
      setTimeout(() => announce(title), 300); setTimeout(() => say(say1), 1500);
      app.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { if (done) return; if (S.pending) S.pending.touched = true; tries++;
        const [s, c] = it.set[+b.dataset.i];
        if (s === it.steps[k][0] && c === it.steps[k][1]) { b.classList.add("ok"); b.querySelector(".lx-shn").textContent = it.steps.length > 1 ? k + 1 : "✓"; k++;
          if (k >= it.steps.length) { done = true; ok(it, ctx, t0, tries - it.steps.length + 1); } }
        else { b.classList.add("bad"); tryAgain(); setTimeout(() => b.classList.remove("bad"), 700); if (tries - k >= 2) setTimeout(() => say(say1), 900); } });
    }
  };

  /* ================= ESCUCHAR · CUENTOS ================= */
  // [título, texto, [[emoji, suceso], x3 en orden], [[pregunta, correcta, mal, mal] (emojis)] ]
  const CUENTOS = DATOS_LENGUA.CUENTOS;
  NUEVAS["c-responde"] = {
    len: 2,
    make: () => { const k = rint(0, CUENTOS.length - 1); return { k, key: "cuentoesc " + k }; },
    show: (it, ctx, title) => {
      applyLook(); const [tt, tx, , qs] = CUENTOS[it.k]; const t0 = performance.now(); let q = -1, fails = 0;
      const listen = () => {
        h(`${actHeader(ctx, title)}<div class="main act-main n-act">${dots(ctx.idx, ctx.n)}
          <div class="lx-listen"><div class="lx-ear"><span class="lx-wave"></span><span class="lx-wave w2"></span>${emoImg("👂", "lx-earimg") || "👂"}</div>
          <div class="lx-kicker">Cuento para escuchar</div><div class="lx-ttitle">${esc(tt)}</div><p class="muted">Escucha el cuento con atención. Después te haré unas preguntas.</p>
          <div class="row lx-lacts"><button class="btn big-btn" data-again>${ICON.speaker} Escuchar otra vez</button><button class="btn primary big-btn" data-go>Preguntas ${svgIco("arrow-right", "ico")}</button></div></div></div>`);
        bindBack(backToArea); if (S.pending) S.pending.touched = true;
        const card = app.querySelector(".lx-listen");
        const play = () => { say(tt + ". " + tx); card.classList.add("playing"); clearTimeout(card._t); card._t = setTimeout(() => card.classList.remove("playing"), Math.min(30000, (tt + " " + tx).split(" ").length * 380)); };
        app.querySelector("[data-again]").onclick = play; setTimeout(play, 700);
        app.querySelector("[data-go]").onclick = () => { q = 0; ask1(); };
      };
      const ask1 = () => {
        const [qq, good, ...bad] = qs[q]; const opts = rshuf([good, ...bad]);
        h(`${actHeader(ctx, title)}<div class="main act-main n-act">${dots(ctx.idx, ctx.n)}<div class="prompt n-prompt n-only">${ask(`<b class="lx-qn">${q + 1}/${qs.length}</b> ${esc(qq)}`)}</div>
          <div class="options">${opts.map((e, i) => `<button class="opt emo" data-o="${i}"><span class="emoji">${e}</span></button>`).join("")}</div>
          <div class="row okbar"><button class="btn" data-again>${ICON.speaker} Oír el cuento</button></div></div>`);
        bindBack(backToArea); app.querySelector("[data-say]").onclick = () => say(qq); setTimeout(() => say(qq), 300);
        app.querySelector("[data-again]").onclick = () => say(tx);
        let answered = false;
        app.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
          if (answered) return; if (opts[+b.dataset.o] === good) { answered = true; b.classList.add("ok"); q++;
            if (q >= qs.length) { const t = Math.min(3, 1 + fails); record(ctx.area, ctx.lvl, it.key, t, acc(t), performance.now() - t0, it.act); celebrate(); praise(); setTimeout(() => ctx.done(fails === 0), 1500); }
            else { sfx("ok"); praise(); setTimeout(ask1, 900); } }
          else { fails++; b.classList.add("bad"); b.disabled = true; tryAgain(); } });
      };
      listen();
    }
  };
  NUEVAS["c-primero"] = {
    make: () => { const k = rint(0, CUENTOS.length - 1); return { k, key: "primero " + k }; },
    show: (it, ctx, title) => {
      const [tt, tx, ev] = CUENTOS[it.k];
      const root = orderScreen(it, ctx, title, { q: "Escucha el cuento y ordena lo que pasó", sayQ: tt + ". " + tx, parts: ev, cls: "lx-events", label: e => `<span class="emoji">${e[0]}</span><span class="lx-evt">${esc(e[1])}</span>` });
      setTimeout(() => say(tt + ". " + tx), 1500);
      return root;
    }
  };
  // Escucha la definición y elige: [palabra del banco, definición]
  const DEFS = DATOS_LENGUA.DEFS;
  NUEVAS["c-definicion"] = {
    make: () => { const L = DEFS.filter(([w]) => W(w)); const [w, d] = rpick(L); return { w, d, key: "def " + w }; },
    show: (it, ctx, title) => {
      const good = W(it.w); const others = rshuf(WORDS.filter(x => x !== good && x.w.length > 2 && (FAM[x.w] === undefined || FAM[x.w] !== FAM[good.w]))).slice(0, 2);
      return choose(it, ctx, title, { q: "Escucha y toca lo que es", sayQ: it.d, opts: rshuf([good, ...others]), ok: good, emo: true, label: x => optPic(x.w, x.e) });
    }
  };
})();
