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
      const near = { b: "dpq", d: "bpq", p: "bdq", q: "bdp", m: "nwu", n: "mhu", u: "nvw", a: "oeg", e: "ca", i: "lj", l: "it", f: "t", t: "fl", g: "qy", h: "nk", v: "uwy", s: "z", o: "ac", c: "eo", r: "n", y: "gv", j: "il", k: "h", x: "z", z: "s", w: "vm", "ñ": "n" };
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
  const LOOK = { b: "d", d: "b", p: "q", q: "p", m: "n", n: "m", u: "n", a: "o", o: "a", e: "c", c: "e", i: "l", l: "i", f: "t", t: "f", h: "n", v: "u", r: "n", g: "q", s: "z", z: "s", j: "i", y: "v", ñ: "n", k: "h", x: "y", w: "v" };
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
  const MIX = [["b", "d", "p", "q"], ["m", "n", "u"], ["f", "t", "l"], ["a", "o", "e"], ["s", "z", "c"], ["g", "j", "q"], ["v", "b", "u"], ["ñ", "n", "m"], ["k", "h", "x"]];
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
  const TEXTOS = [
    ["Las abejas", "Las abejas viven en colmenas. En cada colmena hay una reina, que pone los huevos, y miles de obreras. Las obreras salen a buscar el néctar de las flores y lo llevan a la colmena, donde lo convierten en miel. Mientras vuelan de flor en flor, llevan polen de una a otra. Así ayudan a que nazcan frutas y semillas.",
      [["¿Quién pone los huevos en la colmena?", "La reina", "Las obreras", "Los zánganos"], ["¿Qué hacen las abejas con el néctar?", "Lo convierten en miel", "Lo guardan en las flores", "Se lo dan a los pájaros"], ["¿Por qué son importantes las abejas para las plantas?", "Llevan polen de una flor a otra", "Comen las hojas secas", "Riegan las flores"]]],
    ["El viaje de Nora", "Nora vivía en un pueblo de montaña. Un verano viajó en tren hasta la costa para visitar a su abuelo, que era pescador. Al llegar, vio el mar por primera vez y se quedó callada un buen rato. Por la tarde salieron en la barca del abuelo. Nora no pescó nada, pero volvió a casa con los bolsillos llenos de conchas.",
      [["¿Dónde vivía Nora?", "En un pueblo de montaña", "En la costa", "En una gran ciudad"], ["¿Cómo viajó Nora?", "En tren", "En avión", "En barco"], ["¿Por qué se quedó callada Nora al llegar?", "Porque era la primera vez que veía el mar", "Porque estaba enfadada", "Porque tenía sueño"]]],
    ["El reciclaje", "En casa separamos la basura en varios cubos. En el amarillo echamos los envases de plástico y las latas. En el azul, el papel y el cartón. El vidrio va al contenedor verde. Así, esos materiales se pueden usar otra vez para fabricar cosas nuevas y no hace falta gastar tantos recursos del planeta.",
      [["¿Dónde echamos el papel y el cartón?", "En el contenedor azul", "En el amarillo", "En el verde"], ["¿Qué va al contenedor verde?", "El vidrio", "Las latas", "La fruta"], ["¿Para qué sirve reciclar?", "Para usar los materiales otra vez", "Para tener más basura", "Para que los cubos pesen más"]]],
    ["La tortuga Clara", "Clara es una tortuga marina. Nació en una playa, de un huevo enterrado en la arena. Esa misma noche corrió hacia el mar, guiada por la luz de la luna. Ha pasado muchos años nadando por los océanos. Ahora ha vuelto a la misma playa donde nació para poner sus propios huevos.",
      [["¿Dónde nació Clara?", "En una playa", "En el fondo del mar", "En un río"], ["¿Qué guió a Clara hasta el mar?", "La luz de la luna", "Su madre", "Un barco"], ["¿Para qué ha vuelto Clara a la playa?", "Para poner sus huevos", "Para buscar comida", "Para descansar del frío"]]],
    ["El huerto del cole", "En el colegio de Iván hay un huerto. Cada clase cuida un bancal. Los de tercero plantaron lechugas en otoño y, en primavera, tomates y pimientos. Todos los viernes riegan, quitan las malas hierbas y apuntan en un cuaderno cuánto ha crecido cada planta. En junio hicieron una ensalada con lo que habían cultivado.",
      [["¿Qué plantaron en otoño?", "Lechugas", "Tomates", "Pimientos"], ["¿Qué apuntan en el cuaderno?", "Cuánto crece cada planta", "Los nombres de la clase", "El tiempo que hace"], ["¿Qué hicieron en junio?", "Una ensalada", "Una fiesta de disfraces", "Un viaje al campo"]]],
    ["Los volcanes", "Un volcán es una abertura en la tierra por la que sale roca fundida, llamada magma. Cuando el magma llega a la superficie se llama lava. Algunos volcanes llevan miles de años dormidos y otros entran en erupción a menudo. En las islas Canarias hay muchos volcanes; uno de ellos, en La Palma, entró en erupción en el año 2021.",
      [["¿Cómo se llama el magma cuando llega a la superficie?", "Lava", "Ceniza", "Arena"], ["¿Dónde hay muchos volcanes en España?", "En las islas Canarias", "En Madrid", "En los Pirineos"], ["¿Qué quiere decir que un volcán está dormido?", "Que lleva mucho tiempo sin erupciones", "Que está muy frío", "Que no tiene cráter"]]],
    ["La biblioteca", "Los martes, Lucía va con su madre a la biblioteca del barrio. Allí puede llevarse tres libros a casa durante dos semanas. Le encantan los de misterio, aunque también le gustan los de animales. Antes de salir, deja los libros que ya ha leído en el mostrador para que otros niños puedan leerlos.",
      [["¿Qué día va Lucía a la biblioteca?", "Los martes", "Los sábados", "Todos los días"], ["¿Cuántos libros se puede llevar?", "Tres", "Dos", "Cinco"], ["¿Por qué devuelve los libros?", "Para que otros niños puedan leerlos", "Porque no le gustan", "Porque pesan mucho"]]],
    ["El agua", "El agua de los mares se calienta con el sol y se evapora. El vapor sube, se enfría y forma las nubes. Cuando las nubes pesan mucho, el agua cae en forma de lluvia o de nieve. Esa agua llega a los ríos y vuelve al mar. Este camino que hace el agua una y otra vez se llama ciclo del agua.",
      [["¿Qué hace que el agua del mar se evapore?", "El calor del sol", "El viento frío", "La luna"], ["¿Qué forma el vapor al enfriarse?", "Las nubes", "Los ríos", "El hielo de los polos"], ["¿Cómo se llama este camino del agua?", "El ciclo del agua", "La ruta del mar", "El viaje de la nube"]]],
    ["Un partido difícil", "El equipo de Hugo perdía por dos goles en el descanso. Nadie hablaba en el vestuario. Entonces la entrenadora les dijo que no importaba ganar, sino jugar juntos y divertirse. En la segunda parte se pasaron más el balón y marcaron un gol. No consiguieron empatar, pero salieron del campo sonriendo.",
      [["¿Cómo iba el partido en el descanso?", "Perdían por dos goles", "Ganaban por un gol", "Iban empatados"], ["¿Qué les dijo la entrenadora?", "Que lo importante era jugar juntos y divertirse", "Que tenían que ganar como fuera", "Que se fueran a casa"], ["¿Cómo se sentían al final?", "Contentos", "Muy enfadados", "Aburridos"]]],
    ["Los camellos", "Los camellos viven en lugares secos y calurosos. Pueden pasar varios días sin beber, y cuando encuentran agua beben muchísima de una vez. Sus jorobas no guardan agua, sino grasa, que les da energía cuando no hay comida. Sus pestañas largas protegen sus ojos de la arena del desierto.",
      [["¿Qué guardan los camellos en las jorobas?", "Grasa", "Agua", "Arena"], ["¿Para qué les sirven las pestañas largas?", "Para protegerse de la arena", "Para ver de noche", "Para espantar moscas"], ["¿Dónde viven los camellos?", "En lugares secos y calurosos", "En la selva", "En el Polo Norte"]]]
  ];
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
  const ORDEN = [
    ["Por la mañana, Marta se despertó con mucha hambre.", "Fue a la cocina y preparó un vaso de leche con cereales.", "Después se lavó los dientes y se vistió.", "Por último, cogió la mochila y salió hacia el colegio."],
    ["Pablo plantó una semilla en una maceta.", "Todos los días la regaba y la ponía al sol.", "A las dos semanas salió un pequeño tallo verde.", "En primavera, la planta se llenó de flores amarillas."],
    ["El cielo se llenó de nubes negras.", "Empezaron a caer gotas grandes y frías.", "Los niños corrieron a refugiarse en el porche.", "Cuando paró de llover, apareció un arcoíris."],
    ["Lola quería hacer un bizcocho para su abuela.", "Mezcló harina, huevos, azúcar y leche en un bol.", "Su padre metió el molde en el horno caliente.", "Al final, el bizcocho salió esponjoso y riquísimo."],
    ["La oruga comió hojas durante muchos días.", "Un día se quedó quieta y se envolvió en un capullo.", "Dentro del capullo, su cuerpo fue cambiando.", "Al fin salió convertida en una mariposa de colores."],
    ["Diego encontró un perrito perdido en el parque.", "Le dio agua y miró si llevaba collar.", "En la chapa había un número de teléfono.", "Llamaron a la dueña, que vino corriendo muy contenta."],
    ["El equipo llegó al campo con muchas ganas.", "El árbitro pitó el comienzo del partido.", "En el último minuto, Sara marcó un gol de cabeza.", "Todos celebraron la victoria en el vestuario."],
    ["Los alumnos prepararon las maletas para la excursión.", "El autobús salió del colegio a las ocho.", "Pasaron el día visitando una granja.", "Por la tarde volvieron cansados pero felices."]
  ];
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
  const IDEAS = [
    ["Los delfines respiran aire, como nosotros, aunque viven en el mar. Por eso suben a la superficie cada poco tiempo. Además, las crías toman leche de su madre.", "Los delfines son mamíferos que viven en el mar", "Los delfines saltan muy alto", "El mar está lleno de peces"],
    ["Para cuidar los dientes hay que cepillarlos después de cada comida, comer pocos dulces e ir al dentista una vez al año.", "Cómo cuidar los dientes", "Los dulces más ricos", "El trabajo del dentista"],
    ["En otoño, las hojas de muchos árboles cambian de color: se vuelven amarillas, naranjas o rojas. Después se secan y caen al suelo.", "Las hojas de los árboles en otoño", "Los árboles más altos del bosque", "Cómo se hace una casa en un árbol"],
    ["Los bomberos apagan incendios, pero también rescatan a personas atrapadas, ayudan en las inundaciones y enseñan en los colegios a prevenir accidentes.", "El trabajo de los bomberos", "Cómo se apaga una vela", "Las inundaciones del invierno"],
    ["El búho caza de noche. Sus grandes ojos ven con muy poca luz y oye el menor ruido. Además, vuela sin hacer ruido, así que sus presas no lo notan.", "El búho, un cazador nocturno", "Los ojos de las personas", "Los ruidos de la noche"],
    ["En la Edad Media se construyeron muchos castillos. Tenían murallas gruesas, torres altas y, a veces, un foso con agua alrededor para protegerse de los ataques.", "Cómo eran los castillos de la Edad Media", "Cómo se llena una piscina", "Los reyes de hoy"],
    ["Hacer deporte es bueno para el corazón y los músculos. También ayuda a dormir mejor, a estar de buen humor y a hacer amigos.", "Las ventajas de hacer deporte", "Cómo dormir en una tienda de campaña", "Los músculos de los animales"],
    ["Las plantas necesitan luz, agua y aire para vivir. Con la luz del sol fabrican su propio alimento en las hojas.", "Lo que necesitan las plantas para vivir", "Las flores más bonitas", "Cómo se riega un jardín grande"],
    ["Los pingüinos no pueden volar, pero son unos nadadores excelentes. Usan las alas como aletas y pueden bucear a mucha profundidad para pescar.", "Los pingüinos nadan muy bien", "Los pájaros que vuelan más alto", "La pesca en barco"],
    ["Antes de cruzar la calle hay que mirar a los dos lados, cruzar por el paso de peatones y esperar a que el semáforo esté en verde.", "Cómo cruzar la calle con seguridad", "Los colores del semáforo de los coches", "Un paseo por el parque"]
  ];
  NUEVAS["t-idea"] = {
    make: () => { const k = rint(0, IDEAS.length - 1); return { k, key: "idea " + k }; },
    show: (it, ctx, title, st) => { const [p, good, ...bad] = IDEAS[it.k];
      return choose(it, ctx, title, { fig: `<div class="lx-para">${flow(st, p)}</div>`, q: "¿Cuál es la idea principal?", sayQ: p + " ¿Cuál es la idea principal?",
        opts: rshuf([good, ...bad]), ok: good, wide: true, label: o => `<span class="lx-otxt">${flow(st, o)}</span>` }); }
  };
  // ¿Qué significa? Vocabulario en contexto: [frase con *palabra*, correcta, mal, mal]
  const SIGNIF = [
    ["El perro estaba *agotado* después de correr toda la tarde.", "Muy cansado", "Muy contento", "Muy sucio"],
    ["Mi abuela es muy *generosa*: siempre comparte lo que tiene.", "Que da a los demás", "Que habla mucho", "Que tiene frío"],
    ["El niño se quedó *atónito* al ver el truco de magia.", "Muy sorprendido", "Muy dormido", "Muy enfadado"],
    ["Hay que *conservar* los alimentos en la nevera.", "Guardarlos para que no se estropeen", "Tirarlos a la basura", "Cocinarlos deprisa"],
    ["El camino era tan *estrecho* que solo cabía una persona.", "Que tiene poca anchura", "Que es muy largo", "Que tiene muchas flores"],
    ["Los exploradores *divisaron* una isla a lo lejos.", "Vieron", "Construyeron", "Olvidaron"],
    ["El ratón era muy *astuto* y siempre escapaba del gato.", "Listo", "Lento", "Grande"],
    ["La sopa estaba *hirviendo*, así que esperamos un poco.", "Muy caliente", "Muy salada", "Muy fría"],
    ["Ana estaba *nerviosa* antes del examen.", "Intranquila", "Aburrida", "Dormida"],
    ["El castillo estaba *deshabitado* desde hacía siglos.", "Sin nadie que viviera allí", "Lleno de gente", "Recién pintado"],
    ["El viento *derribó* el árbol del jardín.", "Lo tiró al suelo", "Lo hizo crecer", "Lo pintó"],
    ["Después de la tormenta, el cielo quedó *despejado*.", "Sin nubes", "Muy oscuro", "Lleno de pájaros"],
    ["El mago hizo *desaparecer* la moneda.", "Que no se vea", "Que se rompa", "Que pese más"],
    ["Mi hermano es muy *ordenado*: cada cosa está en su sitio.", "Que cuida el orden", "Que manda mucho", "Que llega tarde"],
    ["La tortuga avanzaba *lentamente* por la arena.", "Despacio", "Deprisa", "Saltando"],
    ["El público *aplaudió* al terminar la obra.", "Dio palmadas", "Se fue a casa", "Se quedó callado"],
    ["Ese cuadro es muy *antiguo*.", "Muy viejo", "Muy caro", "Muy pequeño"],
    ["Los alumnos *debatieron* sobre el reciclaje.", "Hablaron dando sus opiniones", "Jugaron al fútbol", "Pintaron un mural"],
    ["El montañero llegó a la *cima*.", "La parte más alta del monte", "El pie de la montaña", "Un río helado"],
    ["El bebé dormía *plácidamente*.", "Tranquilo y a gusto", "Llorando", "Con fiebre"],
    ["El zorro miraba el gallinero con *astucia*.", "Con picardía para engañar", "Con miedo", "Con tristeza"],
    ["Tenemos que *ahorrar* agua.", "Gastar menos", "Gastar más", "Calentarla"],
    ["La niña *susurró* el secreto a su amiga.", "Lo dijo en voz muy baja", "Lo gritó", "Lo escribió"],
    ["El pastel tenía un aspecto *delicioso*.", "Muy rico", "Muy duro", "Muy pequeño"]
  ];
  NUEVAS["t-significa"] = {
    make: () => { const k = rint(0, SIGNIF.length - 1); return { k, key: "signif " + k }; },
    show: (it, ctx, title, st) => { const [f, good, ...bad] = SIGNIF[it.k]; const w = f.match(/\*([^*]+)\*/)[1];
      const fig = `<div class="lx-para"><span class="n-flow" style="font-family:${fcss(st)}">${f.split(" ").map(t => /\*/.test(t) ? `<span class="n-wd"><mark class="lx-mark">${txt(st, t.replace(/\*/g, ""))}</mark></span>` : `<span class="n-wd">${txt(st, t)}</span>`).join(" ")}</span></div>`;
      return choose(it, ctx, title, { fig, q: `¿Qué significa «${esc(w)}»?`, sayQ: f.replace(/\*/g, "") + ` ¿Qué significa ${w}?`,
        opts: rshuf([good, ...bad]), ok: good, wide: true, label: o => `<span class="lx-otxt">${flow(st, o)}</span>` }); }
  };
  // Sinónimos y antónimos
  const SINON = [["contento", "alegre"], ["empezar", "comenzar"], ["rápido", "veloz"], ["bonito", "precioso"], ["hablar", "conversar"], ["cara", "rostro"], ["mirar", "observar"], ["coche", "automóvil"], ["listo", "inteligente"], ["enfadado", "enojado"], ["andar", "caminar"], ["cerca", "próximo"], ["grande", "enorme"], ["miedo", "temor"], ["acabar", "terminar"], ["regalo", "obsequio"], ["triste", "apenado"], ["delgado", "flaco"]];
  const ANTON = [["alto", "bajo"], ["frío", "caliente"], ["día", "noche"], ["abrir", "cerrar"], ["lleno", "vacío"], ["ganar", "perder"], ["subir", "bajar"], ["limpio", "sucio"], ["nuevo", "viejo"], ["rápido", "lento"], ["encender", "apagar"], ["dentro", "fuera"], ["ancho", "estrecho"], ["dulce", "salado"], ["valiente", "cobarde"], ["entrar", "salir"], ["mucho", "poco"], ["primero", "último"]];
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
  const GJ = [["jirafa", "🦒"], ["girasol", "🌻"], ["gigante", "🧌"], ["gemelos", "👯"], ["gimnasio", "🤸"], ["gente", "👥"], ["general", ""], ["gelatina", "🍮"], ["jefe", ""], ["jinete", "🏇"], ["jersey", "🧥"], ["tijeras", "✂️"], ["ajedrez", "♟️"], ["berenjena", "🍆"], ["ángel", "👼"], ["garaje", ""], ["viaje", "🧳"], ["mensaje", "✉️"], ["recoger", ""], ["elegir", ""], ["página", "📄"], ["magia", "🪄"], ["jinete", "🏇"], ["jengibre", "🫚"], ["imagen", "🖼️"], ["paisaje", "🏞️"], ["ojera", ""], ["dibujé", "🖍️"], ["gesto", "👋"], ["gitano", ""], ["eje", ""], ["agenda", "📒"], ["girar", "🔄"]];
  NUEVAS["o-gj"] = { make: () => mkGap(GJ.filter(([w]) => /(g|j)[eéií]/.test(w)), /(g|j)[eéií]/g, s => [s === "g" ? "j" : "g"], "gj")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con g o con j?") };
  const CZ = [["zapato", "👞"], ["zorro", "🦊"], ["zumo", "🧃"], ["taza", "☕"], ["pez", "🐟"], ["lápiz", "✏️"], ["nariz", "👃"], ["cruz", "✝️"], ["luz", "💡"], ["maíz", "🌽"], ["azul", "🔵"], ["cebra", "🦓"], ["cereza", "🍒"], ["cine", "🎬"], ["cielo", "🌤️"], ["cocina", "🍳"], ["cerdo", "🐷"], ["cisne", "🦢"], ["cepillo", "🪥"], ["ciruela", "🫐"], ["calcetín", "🧦"], ["cena", "🍽️"], ["zanahoria", "🥕"], ["pizarra", ""], ["cerilla", ""], ["corazón", "❤️"], ["dulce", "🍬"], ["bicicleta", "🚲"], ["cinco", "5️⃣"], ["once", ""], ["arroz", "🍚"], ["tiza", ""], ["cazo", ""], ["cocinero", "🧑‍🍳"], ["princesa", "👸"]];
  NUEVAS["o-cz"] = { make: () => mkGap(CZ, /z|c(?=[eéií])/g, s => [s === "z" ? "c" : "z"], "cz")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con c o con z?") };
  const CQ = [["queso", "🧀"], ["quince", ""], ["mosquito", "🦟"], ["paquete", "📦"], ["raqueta", "🎾"], ["máquina", ""], ["esquí", "🎿"], ["parque", "🏞️"], ["mantequilla", "🧈"], ["etiqueta", "🏷️"], ["quieto", ""], ["casa", "🏠"], ["cohete", "🚀"], ["cuna", ""], ["vaca", "🐄"], ["foca", "🦭"], ["cubo", "🪣"], ["copa", "🏆"], ["caracol", "🐌"], ["cometa", "🪁"], ["equipo", ""], ["quitar", ""], ["boquerón", "🐟"], ["toque", ""], ["cocodrilo", "🐊"], ["calabaza", "🎃"]];
  NUEVAS["o-cqu"] = { make: () => mkGap(CQ, /qu(?=[eéií])|c(?=[aáoóuú])/g, s => [s === "qu" ? "c" : "qu"], "cqu")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con c o con qu?") };
  const RR = [["perro", "🐶"], ["carro", ""], ["burro", "🫏"], ["torre", "🗼"], ["gorra", "🧢"], ["tierra", "🌍"], ["sierra", "🪚"], ["guitarra", "🎸"], ["zorro", "🦊"], ["barro", ""], ["jarra", ""], ["arroz", "🍚"], ["pera", "🍐"], ["loro", "🦜"], ["toro", "🐂"], ["cara", "😊"], ["mariposa", "🦋"], ["araña", "🕷️"], ["pirata", "🏴‍☠️"], ["corona", "👑"], ["ratón", "🐭"], ["rosa", "🌹"], ["regalo", "🎁"], ["reloj", "⏰"], ["rueda", "🛞"], ["cerezo", ""], ["churro", ""], ["perejil", "🌿"], ["honra", ""], ["alrededor", ""], ["enredo", ""], ["Enrique", ""], ["Israel", ""]];
  NUEVAS["o-rr"] = { make: () => mkGap(RR.filter(([w]) => w === w.toLowerCase()), /rr|r/g, s => [s === "rr" ? "r" : "rr"], "rr")(), show: (it, ctx, title, st) => gapScreen(it, ctx, title, st, "¿Se escribe con r o con rr?") };
  // ¿Con h o sin h? Se elige la palabra bien escrita
  const HS = [["hormiga", "🐜"], ["huevo", "🥚"], ["helado", "🍦"], ["hoja", "🍃"], ["hielo", "🧊"], ["hacha", "🪓"], ["hueso", "🦴"], ["hada", "🧚"], ["hospital", "🏥"], ["hipopótamo", "🦛"], ["helicóptero", "🚁"], ["hamburguesa", "🍔"], ["hilo", "🧵"], ["hongo", "🍄"], ["horno", ""], ["hora", "🕐"], ["humo", "💨"], ["hotel", "🏨"], ["hucha", "🐷"], ["búho", "🦉"], ["zanahoria", "🥕"], ["almohada", ""], ["hermano", ""], ["huerto", "🥬"]];
  const NOH = [["oso", "🐻"], ["uva", "🍇"], ["isla", "🏝️"], ["ojo", "👁️"], ["oreja", "👂"], ["anillo", "💍"], ["iglú", ""], ["elefante", "🐘"], ["abeja", "🐝"], ["oveja", "🐑"], ["uña", "💅"], ["ancla", "⚓"], ["erizo", "🦔"], ["avión", "✈️"], ["árbol", "🌳"], ["estrella", "⭐"]];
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
  const MAY = ["Mi prima Laura vive en Sevilla.", "El río Ebro pasa por Zaragoza.", "Ayer vimos a Pedro en el parque.", "Mi perro se llama Toby.", "En verano iremos a Cádiz.", "Carmen y Luis son hermanos.", "La capital de Francia es París.", "El lunes empieza el curso.", "Hoy ha venido la abuela Rosa.", "Marta lee un libro de piratas.", "Mi gato Bigotes duerme mucho.", "Vivo en una calle de Granada.", "El Teide está en Tenerife.", "Javier juega al baloncesto.", "Nos bañamos en el mar Mediterráneo."];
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
  const ADJ = ["alto", "bajo", "rápido", "lento", "bonito", "feo", "grande", "pequeño", "caliente", "frío", "dulce", "salado", "alegre", "triste", "limpio", "sucio", "suave", "duro", "valiente", "tímido", "rojo", "verde", "redondo", "largo", "corto", "nuevo", "viejo", "simpático", "divertido", "ruidoso"];
  const VERB = ["saltar", "comer", "correr", "escribir", "leer", "dormir", "cantar", "nadar", "jugar", "pintar", "camina", "bebe", "duerme", "salta", "come", "escribe", "abrimos", "corrieron", "dibujó", "cantamos", "estudia", "llueve", "bailar", "subir", "mirar", "pensar"];
  const NOMB = () => WORDS.filter(w => !w.w.includes(" ") && w.w.length >= 3 && !ADJ.includes(w.w) && !/(ado|ido)$/.test(w.w)).map(w => w.w);
  NUEVAS["g-clase"] = {
    make: () => { const c = rpick(["nombre", "adjetivo", "verbo"]); const w = c === "nombre" ? rpick(NOMB()) : c === "adjetivo" ? rpick(ADJ) : rpick(VERB); return { c, w, key: "clase " + w }; },
    show: (it, ctx, title, st) => {
      const L = { nombre: ["Nombre", "Cosa, animal, persona o lugar"], adjetivo: ["Adjetivo", "Dice cómo es"], verbo: ["Verbo", "Es una acción"] };
      return choose(it, ctx, title, { fig: `<span class="lx-big2">${word(st, it.w)}</span>`, q: "¿Qué clase de palabra es?", sayQ: `${it.w}. ¿Es un nombre, un adjetivo o un verbo?`,
        opts: ["nombre", "adjetivo", "verbo"], ok: it.c, label: c => `<span class="lx-cls"><b>${L[c][0]}</b><small>${L[c][1]}</small></span>` });
    }
  };
  // Singular y plural: [singular, plural, emoji]
  const PLUR = [["lápiz", "lápices", "✏️"], ["pez", "peces", "🐟"], ["camión", "camiones", "🚚"], ["ratón", "ratones", "🐭"], ["flor", "flores", "🌸"], ["árbol", "árboles", "🌳"], ["mano", "manos", "✋"], ["sofá", "sofás", "🛋️"], ["autobús", "autobuses", "🚌"], ["rey", "reyes", "🤴"], ["luz", "luces", "💡"], ["nariz", "narices", "👃"], ["papel", "papeles", "📄"], ["tren", "trenes", "🚆"], ["mes", "meses", "📅"], ["reloj", "relojes", "⏰"], ["león", "leones", "🦁"], ["pie", "pies", "🦶"], ["cruz", "cruces", "✝️"], ["mar", "mares", "🌊"], ["sol", "soles", "☀️"], ["botón", "botones", "🔘"], ["ordenador", "ordenadores", "💻"], ["corazón", "corazones", "❤️"], ["paraguas", "paraguas", "☂️"], ["lunes", "lunes", "📅"], ["examen", "exámenes", "📝"], ["joven", "jóvenes", "🧑"], ["bebé", "bebés", "👶"]];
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
  const GEN = [["el niño", "la niña", "👦", "👧"], ["el gato", "la gata", "🐈", "🐈"], ["el actor", "la actriz", "🎭", "🎭"], ["el rey", "la reina", "🤴", "👸"], ["el caballo", "la yegua", "🐎", "🐎"], ["el toro", "la vaca", "🐂", "🐄"], ["el gallo", "la gallina", "🐓", "🐔"], ["el profesor", "la profesora", "👨‍🏫", "👩‍🏫"], ["el príncipe", "la princesa", "🤴", "👸"], ["el padre", "la madre", "👨", "👩"], ["el abuelo", "la abuela", "👴", "👵"], ["el león", "la leona", "🦁", "🦁"], ["el tío", "la tía", "👨", "👩"], ["el héroe", "la heroína", "🦸‍♂️", "🦸‍♀️"], ["el carnero", "la oveja", "🐏", "🐑"], ["el hombre", "la mujer", "👨", "👩"], ["el doctor", "la doctora", "👨‍⚕️", "👩‍⚕️"], ["el alcalde", "la alcaldesa", "👨‍💼", "👩‍💼"], ["el perro", "la perra", "🐕", "🐕"], ["el pintor", "la pintora", "👨‍🎨", "👩‍🎨"], ["el duque", "la duquesa", "🤴", "👸"]];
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
  const SIGN = [["Dónde vives", "p"], ["Qué bonito es tu dibujo", "e"], ["Mañana iremos al cine", "a"], ["Cuántos años tienes", "p"], ["Cuidado con el escalón", "e"], ["El tren sale a las ocho", "a"], ["Quieres jugar conmigo", "p"], ["Qué susto me has dado", "e"], ["Mi color favorito es el verde", "a"], ["Cómo se llama tu perro", "p"], ["Hemos ganado el partido", "e"], ["Las ballenas son mamíferos", "a"], ["Por qué llueve", "p"], ["Feliz cumpleaños", "e"], ["Hoy hace mucho calor", "a"], ["A qué hora empieza la película", "p"], ["Qué rico está el helado", "e"], ["Los lunes tenemos música", "a"], ["Has visto mis gafas", "p"], ["Bravo, lo has conseguido", "e"]];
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
  const ORAC = ["El perro de mi vecino ladra por las noches.", "Mi hermana pequeña dibuja un castillo enorme.", "Los niños juegan al fútbol en el patio.", "La profesora explica los volcanes en clase.", "Mañana iremos de excursión a la montaña.", "El cocinero prepara una tortilla de patatas.", "Las abejas fabrican miel en la colmena.", "Mi abuelo lee el periódico cada mañana.", "El gato duerme encima del sofá rojo.", "Los pájaros construyen sus nidos en primavera.", "Ana guarda sus cuentos en la estantería.", "El viento fuerte movía las ramas del árbol."];
  NUEVAS["g-oracion"] = {
    make: () => { const k = rint(0, ORAC.length - 1); return { k, key: "oracion " + k }; },
    show: (it, ctx, title, st) => {
      const f = ORAC[it.k]; const parts = f.replace(/\.$/, "").split(" "); parts[parts.length - 1] += ".";
      return orderScreen(it, ctx, title, { q: "Ordena las palabras para formar la oración", sayQ: "Ordena las palabras para formar la oración. Empieza por la mayúscula y termina en el punto.", parts, cls: "lx-words", label: (t, st) => word(st, t) });
    }
  };

  /* ================= ESCUCHAR · ESCENAS ================= */
  const SUJ = [["el gato", "🐈"], ["el perro", "🐕"], ["la pelota", "⚽"], ["el pájaro", "🐦"], ["el osito", "🧸"], ["el ratón", "🐭"], ["la manzana", "🍎"], ["el libro", "📕"]];
  const LUG = [["la silla", "🪑"], ["la caja", "📦"], ["la cama", "🛏️"], ["el árbol", "🌳"], ["el coche", "🚗"], ["la papelera", "🗑️"]];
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
  const SHAPES = { "círculo": ["el", "m"], "cuadrado": ["el", "m"], "triángulo": ["el", "m"], "estrella": ["la", "f"], "corazón": ["el", "m"] };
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
  const CUENTOS = [
    ["El paraguas de Leo", "Leo salió de casa con su paraguas rojo. De repente empezó a llover muy fuerte. Debajo de un banco había un gatito mojado. Leo lo tapó con el paraguas y lo llevó a casa. Allí le dio leche caliente y lo secó con una toalla.",
      [["☂️", "Leo salió con su paraguas"], ["🐈", "Encontró un gatito mojado"], ["🥛", "Le dio leche caliente"]], [["¿De qué color era el paraguas?", "🟥", "🟦", "🟩"], ["¿A quién encontró Leo?", "🐈", "🐶", "🐦"], ["¿Qué le dio Leo al gatito?", "🥛", "🍎", "🍕"]]],
    ["La fiesta del bosque", "Los animales del bosque preparaban una fiesta. La ardilla trajo nueces y el oso trajo miel. El conejo se olvidó de traer algo y se puso triste. Entonces el búho le dijo que podía tocar el tambor. Todos bailaron con su música hasta que salió la luna.",
      [["🌰", "La ardilla trajo nueces"], ["🐰", "El conejo se puso triste"], ["🥁", "El conejo tocó el tambor"]], [["¿Qué trajo el oso?", "🍯", "🌰", "🥕"], ["¿Qué tocó el conejo?", "🥁", "🎸", "🎺"], ["¿Hasta cuándo bailaron?", "🌙", "☀️", "🌈"]]],
    ["El barco de papel", "Nuria hizo un barco de papel y lo puso en el río. El barco navegó despacio entre las piedras. Un pato lo empujó con el pico y el barco llegó a la orilla. Allí lo encontró un niño, que escribió su nombre en la vela y lo volvió a poner en el agua.",
      [["📄", "Nuria hizo un barco de papel"], ["🦆", "Un pato empujó el barco"], ["✍️", "Un niño escribió su nombre"]], [["¿Dónde puso Nuria el barco?", "🏞️", "🛁", "🏊"], ["¿Qué animal empujó el barco?", "🦆", "🐟", "🐸"], ["¿Qué escribió el niño en la vela?", "🔤", "🔢", "🎨"]]],
    ["La tarta de cumpleaños", "Era el cumpleaños de Mamá. Papá y Daniel hicieron una tarta de fresas. La metieron en el horno, pero se olvidaron del reloj y se quemó un poco. Daniel la cubrió con nata y muchas fresas. ¡A Mamá le encantó y nadie notó nada!",
      [["🍓", "Hicieron una tarta de fresas"], ["🔥", "La tarta se quemó un poco"], ["🎂", "La cubrieron con nata"]], [["¿De qué era la tarta?", "🍓", "🍫", "🍋"], ["¿Qué le pasó a la tarta?", "🔥", "🧊", "💧"], ["¿Con qué la cubrió Daniel?", "🍦", "🧂", "🍅"]]],
    ["El dinosaurio del museo", "La clase de Irene fue al museo. En la sala grande había un dinosaurio enorme hecho de huesos. Irene se quedó la última mirándolo. De pronto le pareció que el dinosaurio le guiñaba un ojo. Corrió a contárselo a la maestra, que se rio mucho.",
      [["🏛️", "Fueron al museo"], ["🦕", "Vieron un dinosaurio enorme"], ["😉", "El dinosaurio le guiñó un ojo"]], [["¿Adónde fue la clase?", "🏛️", "🏖️", "🏥"], ["¿De qué estaba hecho el dinosaurio?", "🦴", "🧱", "🪵"], ["¿Qué hizo la maestra?", "😂", "😢", "😠"]]],
    ["El muñeco de nieve", "Una mañana todo amaneció blanco. Marcos y Sofía salieron a jugar y construyeron un muñeco de nieve. Le pusieron una zanahoria de nariz y una bufanda azul. Por la tarde salió el sol y el muñeco empezó a derretirse. Le hicieron una foto para recordarlo siempre.",
      [["❄️", "Todo amaneció nevado"], ["⛄", "Hicieron un muñeco de nieve"], ["📷", "Le hicieron una foto"]], [["¿Qué le pusieron de nariz?", "🥕", "🍌", "🍒"], ["¿De qué color era la bufanda?", "🟦", "🟥", "🟨"], ["¿Qué hizo que el muñeco se derritiera?", "☀️", "🌧️", "🌬️"]]],
    ["La gallina despistada", "La gallina Pepa siempre perdía sus cosas. Un día no encontraba su sombrero. Lo buscó en el corral, en el granero y en el pozo. Al final, la vaca le dijo que lo llevaba puesto en la cabeza. Pepa se rio tanto que puso un huevo.",
      [["🎩", "Pepa perdió su sombrero"], ["🔎", "Lo buscó por todas partes"], ["🥚", "Se rio y puso un huevo"]], [["¿Qué perdió la gallina?", "🎩", "👓", "👟"], ["¿Quién le dijo dónde estaba?", "🐄", "🐷", "🐴"], ["¿Qué puso Pepa al reírse?", "🥚", "🍎", "🧦"]]],
    ["El cohete de cartón", "Hugo y su abuela construyeron un cohete con cajas de cartón. Lo pintaron de plata y le pusieron ventanas redondas. Hugo se metió dentro y contó hacia atrás: tres, dos, uno. Cerró los ojos e imaginó que volaba hasta la Luna. Cuando los abrió, la abuela le tenía preparada la merienda.",
      [["📦", "Construyeron un cohete de cartón"], ["🚀", "Hugo imaginó que volaba"], ["🥪", "La abuela preparó la merienda"]], [["¿Con qué hicieron el cohete?", "📦", "🧱", "🪵"], ["¿Adónde imaginó Hugo que viajaba?", "🌙", "🏝️", "🏔️"], ["¿Qué le preparó la abuela?", "🥪", "🛏️", "🛁"]]]
  ];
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
  const DEFS = [["vaca", "Es un animal grande de la granja. Nos da leche y dice mu."], ["paraguas", "Lo abrimos cuando llueve para no mojarnos."], ["cuchara", "Sirve para comer la sopa."], ["sol", "Brilla en el cielo de día y nos da luz y calor."], ["llave", "Sirve para abrir y cerrar las puertas."], ["tijera", "Sirve para cortar papel."], ["reloj", "Nos dice la hora."], ["cama", "Es el mueble donde dormimos."], ["pez", "Vive en el agua y nada con sus aletas."], ["avión", "Vuela muy alto y lleva a muchas personas de viaje."], ["libro", "Tiene muchas páginas con letras y dibujos para leer."], ["helado", "Es un dulce muy frío que se come en verano."], ["abeja", "Es un insecto que vuela, pica y fabrica miel."], ["cepillo", "Lo usamos para lavarnos los dientes."], ["bicicleta", "Tiene dos ruedas y pedales."], ["luna", "Brilla en el cielo de noche."], ["zapato", "Nos lo ponemos en los pies para andar por la calle."], ["gallina", "Es un ave de la granja que pone huevos."], ["guitarra", "Es un instrumento con seis cuerdas."], ["nube", "Está en el cielo, es blanca o gris y de ella cae la lluvia."], ["jirafa", "Es el animal con el cuello más largo."], ["tren", "Va por las vías y tiene muchos vagones."], ["manzana", "Es una fruta redonda, roja o verde."], ["caracol", "Es un animal muy lento que lleva su casa a cuestas."], ["estrella", "Brilla en el cielo de noche y tiene puntas."], ["pan", "Lo compramos en la panadería y está hecho con harina."], ["elefante", "Es un animal enorme con trompa y orejas grandes."], ["camión", "Es un vehículo grande que lleva mercancías."], ["corona", "La llevan los reyes y las reinas en la cabeza."], ["fresa", "Es una fruta roja y pequeña con semillas por fuera."]];
  NUEVAS["c-definicion"] = {
    make: () => { const L = DEFS.filter(([w]) => W(w)); const [w, d] = rpick(L); return { w, d, key: "def " + w }; },
    show: (it, ctx, title) => {
      const good = W(it.w); const others = rshuf(WORDS.filter(x => x !== good && x.w.length > 2 && (FAM[x.w] === undefined || FAM[x.w] !== FAM[good.w]))).slice(0, 2);
      return choose(it, ctx, title, { q: "Escucha y toca lo que es", sayQ: it.d, opts: rshuf([good, ...others]), ok: good, emo: true, label: x => optPic(x.w, x.e) });
    }
  };
})();
