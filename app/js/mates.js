"use strict";
/* =========================================================
   MATEMÁTICAS: problemas con la tarjeta de resolución
   (Datos · Operación · Resuelvo · Solución) y explicación visual.
   Tipos de problema: cambio, combinación, comparación, igualación,
   reparto y agrupamiento, grupos iguales (multiplicación) y retos de dos pasos.
   Niveles: 1 Infantil · 2 1.º-2.º · 3 3.º-4.º · 5.º-6.º
   ========================================================= */
const MATES = (() => {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pk = a => a[Math.floor(Math.random() * a.length)];
  const fmt = n => (Math.abs(n) >= 10000 ? n.toLocaleString("es-ES") : String(n));

  // Nombres variados (diversidad de origen)
  const NAMES = ["Lucía", "Mateo", "Aisha", "Hugo", "Martina", "Omar", "Carla", "Leo", "Nerea", "Iván", "Sara", "Pablo", "Lola", "Daniel",
    "Elena", "Youssef", "Valeria", "Bruno", "Noa", "Adrián", "Zoe", "Samuel", "Irene", "Marcos", "Inés", "Rayan", "Alba", "Diego", "Fátima", "Álex",
    "Carmen", "Rubén", "Yasmín", "Gabriel", "Julia", "Hamza", "Paula", "Nico"];
  const two = () => { const a = pk(NAMES); let b = pk(NAMES); while (b === a) b = pk(NAMES); return [a, b]; };

  // Objetos que se cuentan: s singular, p plural, g género, e dibujo, v verbos que le van bien
  const OBJ = [
    { s: "libro", p: "libros", g: "m", e: "📚" }, { s: "cromo", p: "cromos", g: "m", e: "🃏" }, { s: "lápiz", p: "lápices", g: "m", e: "✏️" },
    { s: "caramelo", p: "caramelos", g: "m", e: "🍬" }, { s: "globo", p: "globos", g: "m", e: "🎈" }, { s: "balón", p: "balones", g: "m", e: "⚽" },
    { s: "rotulador", p: "rotuladores", g: "m", e: "🖍️" }, { s: "cuento", p: "cuentos", g: "m", e: "📖" }, { s: "botón", p: "botones", g: "m", e: "🔘" },
    { s: "tapón", p: "tapones", g: "m", e: "🔵" }, { s: "cuaderno", p: "cuadernos", g: "m", e: "📒" }, { s: "coche de juguete", p: "coches de juguete", g: "m", e: "🚗" },
    { s: "pegatina", p: "pegatinas", g: "f", e: "🌟" }, { s: "canica", p: "canicas", g: "f", e: "🔮" }, { s: "galleta", p: "galletas", g: "f", e: "🍪" },
    { s: "flor", p: "flores", g: "f", e: "🌸" }, { s: "manzana", p: "manzanas", g: "f", e: "🍎" }, { s: "fresa", p: "fresas", g: "f", e: "🍓" },
    { s: "naranja", p: "naranjas", g: "f", e: "🍊" }, { s: "concha", p: "conchas", g: "f", e: "🐚" }, { s: "pieza", p: "piezas", g: "f", e: "🧩" },
    { s: "ficha", p: "fichas", g: "f", e: "🔴" }, { s: "pelota", p: "pelotas", g: "f", e: "🏀" }, { s: "cereza", p: "cerezas", g: "f", e: "🍒" },
    { s: "magdalena", p: "magdalenas", g: "f", e: "🧁" }, { s: "postal", p: "postales", g: "f", e: "💌" }
  ];
  const FOOD = new Set(["caramelo", "galleta", "manzana", "fresa", "naranja", "cereza", "magdalena"]);
  const CONT = [
    { s: "bolsa", p: "bolsas", g: "f", e: "🛍️" }, { s: "caja", p: "cajas", g: "f", e: "📦" }, { s: "cesta", p: "cestas", g: "f", e: "🧺" },
    { s: "plato", p: "platos", g: "m", e: "🍽️" }, { s: "bote", p: "botes", g: "m", e: "🫙" }, { s: "mesa", p: "mesas", g: "f", e: "🪑" }
  ];
  const ADJ = [[["rojos", "rojas"], ["azules", "azules"]], [["verdes", "verdes"], ["amarillos", "amarillas"]], [["grandes", "grandes"], ["pequeños", "pequeñas"]],
    [["blancos", "blancas"], ["negros", "negras"]], [["morados", "moradas"], ["grises", "grises"]]];

  // Concordancia
  const G = o => ({
    cu: o.g === "f" ? "Cuántas" : "Cuántos", al: o.g === "f" ? "algunas" : "algunos", mi: o.g === "f" ? "las mismas" : "los mismos",
    lo: o.g === "f" ? "las" : "los", un: o.g === "f" ? "una" : "uno", ot: o.g === "f" ? "otras" : "otros"
  });
  const adj = (pair, o) => pair[o.g === "f" ? 1 : 0];

  // Rangos de números según el nivel
  const MAX = { 1: 10, 2: 99, 3: 999, 4: 99999 };
  function addPair(lvl) {          // a + b = c dentro del rango, con números «de nivel»
    if (lvl === 1) { const c = R(4, 10); const a = R(2, c - 2); return [a, c - a, c]; }
    if (lvl === 2) { const c = R(12, 99); const a = R(5, c - 4); return [a, c - a, c]; }
    if (lvl === 3) { const big = Math.random() < .2; const c = big ? R(1100, 4999) : R(60, 999); const a = R(Math.round(c * .35), c - 10); return [a, c - a, c]; }
    const c = R(2000, 99999); const a = R(Math.round(c * .3), c - 100); return [a, c - a, c];
  }
  const ensure = (v, lo) => Math.max(lo, v);

  // ---------- Plantillas ----------
  // Cada plantilla devuelve {t: texto con {a},{b}…, q: pregunta, v: valores, u: unidades de cada dato, ops, ans, au (unidad de la respuesta), dg (diagrama), e}
  const T = {};

  // CAMBIO: algo aumenta o disminuye
  T.cambio = lvl => {
    const o = pk(OBJ), g = G(o), A = pk(NAMES); const [x, y, z] = addPair(lvl);
    const ganar = pk(["ha ganado", "ha conseguido", "le han regalado", "ha encontrado"]);
    const perder = FOOD.has(o.s) ? pk(["se ha comido", "ha regalado", "ha repartido"]) : pk(["ha regalado", "ha perdido", "le ha dado a su hermano"]);
    const v = pk(lvl === 1 ? ["mas", "menos"] : lvl === 2 ? ["mas", "menos", "cuanto+", "cuanto-"] : ["mas", "menos", "cuanto+", "cuanto-", "inicio+", "inicio-"]);
    const P = (t, q, vals, ops, ans, dg) => ({ t, q, v: vals, u: Object.fromEntries(Object.keys(vals).map(k => [k, o.p])), ops, ans, au: o.p, dg, e: o.e, o });
    if (v === "mas") return P(`${A} tenía {a} ${o.p}. ${cap(ganar)} {b} ${o.p} más.`, `¿${g.cu} ${o.p} tiene ahora ${A}?`, { a: x, b: y }, ["+"], z,
      { k: "change", start: x, delta: y, end: z, unk: "end", sign: 1 });
    if (v === "menos") return P(`${A} tenía {a} ${o.p}. ${cap(perder)} {b} ${o.p}.`, `¿${g.cu} ${o.p} le quedan a ${A}?`, { a: z, b: y }, ["−"], x,
      { k: "change", start: z, delta: y, end: x, unk: "end", sign: -1 });
    if (v === "cuanto+") return P(`${A} tenía {a} ${o.p}. Después de conseguir más, ahora tiene {b} ${o.p}.`, `¿${g.cu} ${o.p} ha conseguido?`, { a: x, b: z }, ["−"], y,
      { k: "change", start: x, delta: y, end: z, unk: "delta", sign: 1 });
    if (v === "cuanto-") return P(`${A} tenía {a} ${o.p}. Ha regalado ${g.al} y ahora le quedan {b}.`, `¿${g.cu} ${o.p} ha regalado?`, { a: z, b: x }, ["−"], y,
      { k: "change", start: z, delta: y, end: x, unk: "delta", sign: -1 });
    if (v === "inicio+") return P(`${A} tenía ${g.al} ${o.p}. Ha ganado {a} ${o.p} y ahora tiene {b}.`, `¿${g.cu} ${o.p} tenía ${A} al principio?`, { a: y, b: z }, ["−"], x,
      { k: "change", start: x, delta: y, end: z, unk: "start", sign: 1 });
    return P(`${A} ha regalado {a} ${o.p} y ahora le quedan {b}.`, `¿${g.cu} ${o.p} tenía ${A} al principio?`, { a: y, b: x }, ["+"], z,
      { k: "change", start: z, delta: y, end: x, unk: "start", sign: -1 });
  };

  // COMBINACIÓN: partes y todo
  T.combinacion = lvl => {
    const o = pk(OBJ), g = G(o), pair = pk(ADJ), a1 = adj(pair[0], o), a2 = adj(pair[1], o); const [x, y, z] = addPair(lvl);
    const where = pk(["En la caja de clase", "En la estantería", "Encima de la mesa", "En el rincón de juegos", "En la mochila de " + pk(NAMES)]);
    const u = { a: o.p + " " + a1, b: o.p + " " + a2 };
    if (lvl >= 3 && Math.random() < .25) {      // tres partes
      const w = R(Math.round(z * .2), Math.round(z * .5)); const a3 = pk(["de otros colores", "de rayas", "de lunares"]);
      return { t: `${where} hay {a} ${o.p} ${a1}, {b} ${o.p} ${a2} y {c} ${o.p} ${a3}.`, q: `¿${g.cu} ${o.p} hay en total?`, v: { a: x, b: y, c: w },
        u: { ...u, c: o.p + " " + a3 }, ops: ["+"], ans: z + w, au: o.p, dg: { k: "join", parts: [x, y, w], total: z + w, unk: "total", labels: [a1, a2, a3] }, e: o.e, o };
    }
    if (lvl === 1 || Math.random() < .5) return { t: `${where} hay {a} ${o.p} ${a1} y {b} ${o.p} ${a2}.`, q: `¿${g.cu} ${o.p} hay en total?`, v: { a: x, b: y }, u,
      ops: ["+"], ans: z, au: o.p, dg: { k: "join", parts: [x, y], total: z, unk: "total", labels: [a1, a2] }, e: o.e, o };
    return { t: `${where} hay {a} ${o.p}. {b} son ${a1} y el resto son ${a2}.`, q: `¿${g.cu} ${o.p} son ${a2}?`, v: { a: z, b: x }, u: { a: o.p, b: o.p + " " + a1 },
      ops: ["−"], ans: y, au: o.p + " " + a2, dg: { k: "join", parts: [x, y], total: z, unk: 1, labels: [a1, a2] }, e: o.e, o };
  };

  // COMPARACIÓN: ¿cuánto más?, ¿cuánto menos?
  T.comparacion = lvl => {
    const o = pk(OBJ), g = G(o), [A, B] = two(); const [s, d, b] = addPair(lvl);   // b = s + d (A tiene más)
    const v = pk(lvl === 2 ? ["dif+", "dif-", "mas", "menos"] : ["dif+", "dif-", "mas", "menos", "ref+", "ref-"]);
    const C = (t, q, vals, ops, ans, unk) => ({ t, q, v: vals, u: Object.fromEntries(Object.keys(vals).map(k => [k, o.p])), ops, ans, au: o.p,
      dg: { k: "compare", big: b, small: s, diff: d, unk, names: [A, B] }, e: o.e, o });
    if (v === "dif+") return C(`${A} tiene {a} ${o.p}. ${B} tiene {b} ${o.p}.`, `¿${g.cu} ${o.p} más que ${B} tiene ${A}?`, { a: b, b: s }, ["−"], d, "diff");
    if (v === "dif-") return C(`${A} tiene {a} ${o.p}. ${B} tiene {b} ${o.p}.`, `¿${g.cu} ${o.p} menos que ${A} tiene ${B}?`, { a: b, b: s }, ["−"], d, "diff");
    if (v === "mas") return C(`${B} tiene {a} ${o.p}. ${A} tiene {b} ${o.p} más que ${B}.`, `¿${g.cu} ${o.p} tiene ${A}?`, { a: s, b: d }, ["+"], b, "big");
    if (v === "menos") return C(`${A} tiene {a} ${o.p}. ${B} tiene {b} ${o.p} menos que ${A}.`, `¿${g.cu} ${o.p} tiene ${B}?`, { a: b, b: d }, ["−"], s, "small");
    if (v === "ref+") return C(`${A} tiene {a} ${o.p}. ${A} tiene {b} ${o.p} más que ${B}.`, `¿${g.cu} ${o.p} tiene ${B}?`, { a: b, b: d }, ["−"], s, "small");
    return C(`${B} tiene {a} ${o.p}. ${B} tiene {b} ${o.p} menos que ${A}.`, `¿${g.cu} ${o.p} tiene ${A}?`, { a: s, b: d }, ["+"], b, "big");
  };

  // IGUALACIÓN: ¿qué falta para que sean iguales?
  T.igualacion = lvl => {
    const o = pk(OBJ), g = G(o), [A, B] = two(); const [s, d, b] = addPair(lvl);
    const v = pk(lvl === 2 ? ["ganar", "quitar"] : ["ganar", "quitar", "si+", "si-", "si+r", "si-r"]);
    const I = (t, q, vals, ops, ans, unk, mode) => ({ t, q, v: vals, u: Object.fromEntries(Object.keys(vals).map(k => [k, o.p])), ops, ans, au: o.p,
      dg: { k: "equal", big: b, small: s, diff: d, unk, names: [A, B], mode }, e: o.e, o });
    if (v === "ganar") return I(`${A} tiene {a} ${o.p}. ${B} tiene {b} ${o.p}.`, `¿${g.cu} ${o.p} tiene que conseguir ${B} para tener ${g.mi} que ${A}?`, { a: b, b: s }, ["−"], d, "diff", "add");
    if (v === "quitar") return I(`${A} tiene {a} ${o.p}. ${B} tiene {b} ${o.p}.`, `¿${g.cu} ${o.p} tiene que regalar ${A} para tener ${g.mi} que ${B}?`, { a: b, b: s }, ["−"], d, "diff", "remove");
    if (v === "si+") return I(`${B} tiene {a} ${o.p}. Si ${B} consiguiera {b} ${o.p} más, tendría ${g.mi} que ${A}.`, `¿${g.cu} ${o.p} tiene ${A}?`, { a: s, b: d }, ["+"], b, "big", "add");
    if (v === "si-") return I(`${A} tiene {a} ${o.p}. Si ${A} regalara {b} ${o.p}, tendría ${g.mi} que ${B}.`, `¿${g.cu} ${o.p} tiene ${B}?`, { a: b, b: d }, ["−"], s, "small", "remove");
    if (v === "si+r") return I(`${A} tiene {a} ${o.p}. Si ${B} ganara {b} ${o.p}, tendría ${g.mi} que ${A}.`, `¿${g.cu} ${o.p} tiene ${B}?`, { a: b, b: d }, ["−"], s, "small", "add");
    return I(`${B} tiene {a} ${o.p}. Si a ${A} le quitaran {b} ${o.p}, tendría ${g.mi} que ${B}.`, `¿${g.cu} ${o.p} tiene ${A}?`, { a: s, b: d }, ["+"], b, "big", "remove");
  };

  // REPARTO Y AGRUPAMIENTO
  function divPair(lvl) {          // divisor k, cociente q
    if (lvl === 1) { const k = R(2, 3); return [k, R(1, 3)]; }
    if (lvl === 2) { const k = R(2, 5); return [k, R(2, k <= 3 ? 9 : 5)]; }
    if (lvl === 3) { const k = R(2, 9); return [k, Math.random() < .5 ? R(3, 12) : R(12, 60)]; }
    return Math.random() < .5 ? [R(11, 25), R(10, 99)] : [R(2, 9), R(100, 999)];
  }
  T.reparto = (lvl, reto) => {
    const o = pk(OBJ), g = G(o), c = pk(CONT), A = pk(NAMES); let [k, q] = divPair(lvl); let n = k * q;
    const v = reto ? pk(["resto", "redondeo"]) : pk(lvl === 1 ? ["partes"] : ["partes", "grupos", "amigos"]);
    const each = c.g === "f" ? "cada " + c.s : "cada " + c.s;
    if (v === "partes") return { t: `${A} tiene {a} ${o.p}. ${cap(g.lo)} reparte en {b} ${c.p} y en ${each} pone ${g.mi}.`, q: `¿${g.cu} ${o.p} pone en ${each}?`,
      v: { a: n, b: k }, u: { a: o.p, b: c.p }, ops: [":"], ans: q, au: o.p, dg: { k: "groups", n, g: k, q, unk: "each", c }, e: o.e, o };
    if (v === "grupos") return { t: `Hay {a} ${o.p}. Se guardan en ${c.p} de {b} ${o.p} cada ${c.g === "f" ? "una" : "uno"}.`, q: `¿${c.g === "f" ? "Cuántas" : "Cuántos"} ${c.p} se llenan?`,
      v: { a: n, b: q }, u: { a: o.p, b: o.p + " en " + each }, ops: [":"], ans: k, au: c.p, dg: { k: "groups", n, g: k, q, unk: "groups", c }, e: o.e, o };
    if (v === "amigos") return { t: `Hay {b} amigos que tienen {a} ${o.p}. Se ${g.lo} reparten a partes iguales.`, q: `¿${g.cu} ${o.p} le tocan a cada amigo?`,
      v: { a: n, b: k }, u: { a: o.p, b: "amigos" }, ops: [":"], ans: q, au: o.p, dg: { k: "groups", n, g: k, q, unk: "each", c: { s: "amigo", p: "amigos", g: "m", e: "🧒" } }, e: o.e, o };
    if (v === "resto") { const r = R(1, k - 1); n = k * q + r;
      return { t: `Hay {a} ${o.p} para {b} niños. Todos reciben ${g.mi} ${o.p}.`, q: `¿${g.cu} ${o.p} recibe cada niño? ¿${g.cu} sobran?`,
        v: { a: n, b: k }, u: { a: o.p, b: "niños" }, ops: [":"], ans: [q, r], al: ["Cada niño", "Sobran"], au: o.p, dg: { k: "groups", n, g: k, q, r, unk: "each", c: { s: "niño", p: "niños", g: "m", e: "🧒" } }, e: o.e, o }; }
    // redondeo: hacen falta más grupos para que quepan todos
    const r = R(1, k - 1); const total = q * k + r; const veh = pk([{ s: "furgoneta", p: "furgonetas", g: "f", e: "🚐" }, { s: "barca", p: "barcas", g: "f", e: "🛶" }, { s: "mesa", p: "mesas", g: "f", e: "🪑" }]);
    return { t: `Van de excursión {a} alumnos. En cada ${veh.s} caben {b} alumnos.`, q: `¿Cuántas ${veh.p} hacen falta para que vayan todos?`,
      v: { a: total, b: k }, u: { a: "alumnos", b: "alumnos en cada " + veh.s }, ops: [":"], ans: q + 1, au: veh.p,
      dg: { k: "groups", n: total, g: q + 1, q: k, r, unk: "groups", c: veh, round: true }, e: "🧒", o: { s: "alumno", p: "alumnos", g: "m", e: "🧒" } };
  };

  // GRUPOS IGUALES (multiplicación)
  function mulPair(lvl) {
    if (lvl === 2) return [R(2, 5), pk([2, 5, 10])];
    if (lvl === 3) return Math.random() < .6 ? [R(2, 9), R(2, 9)] : [R(2, 9), R(11, 99)];
    return Math.random() < .5 ? [R(11, 40), R(12, 99)] : [R(3, 9), R(120, 999)];
  }
  T.grupos = lvl => {
    const o = pk(OBJ), g = G(o), c = pk(CONT); const [k, m] = mulPair(lvl);
    return { t: `Hay {a} ${c.p}. En cada ${c.s} hay {b} ${o.p}.`, q: `¿${g.cu} ${o.p} hay en total?`, v: { a: k, b: m }, u: { a: c.p, b: o.p + " en cada " + c.s },
      ops: ["×"], ans: k * m, au: o.p, dg: { k: "groups", n: k * m, g: k, q: m, unk: "total", c }, e: o.e, o };
  };

  // RETOS de dos pasos
  T.reto = lvl => {
    const o = pk(OBJ), g = G(o), [A, B] = two(); const v = pk(lvl >= 4 ? ["cambio2", "parte3", "compra", "reparto"] : ["cambio2", "parte3", "compra"]);
    if (v === "cambio2") { const [a, b] = addPair(lvl), c = R(Math.max(1, Math.round(a[2] * .1)), Math.round(a[2] * .6));
      return { t: `${A} tenía {a} ${o.p}. ${B} le regala {b} ${o.p}. Después, ${A} le da {c} ${o.p} a su hermano.`, q: `¿${g.cu} ${o.p} tiene ${A} ahora?`,
        v: { a: a[0], b: a[1], c }, u: { a: o.p, b: o.p, c: o.p }, ops: ["+", "−"], ans: a[2] - c, au: o.p,
        dg: { k: "steps", steps: [[a[0], "+", a[1], a[2]], [a[2], "−", c, a[2] - c]] }, e: o.e, o }; }
    if (v === "parte3") { const tot = lvl >= 4 ? R(20, 99) * 100 : R(12, 99) * 10; const p1 = R(Math.round(tot * .2), Math.round(tot * .4)), p2 = R(Math.round(tot * .15), Math.round(tot * .35));
      const pair = pk(ADJ.filter(x => x[0][0] !== "grandes"));
      return { t: `En el almacén del cole hay {a} ${o.p}. {b} son ${adj(pair[0], o)}, {c} son ${adj(pair[1], o)} y el resto son de otros colores.`, q: `¿${g.cu} ${o.p} son de otros colores?`,
        v: { a: tot, b: p1, c: p2 }, u: { a: o.p, b: o.p + " " + adj(pair[0], o), c: o.p + " " + adj(pair[1], o) }, ops: ["+", "−"], ans: tot - p1 - p2, au: o.p,
        dg: { k: "steps", steps: [[p1, "+", p2, p1 + p2], [tot, "−", p1 + p2, tot - p1 - p2]] }, e: o.e, o }; }
    if (v === "compra") { const it = pk([["cuadernos", "un estuche", "uno"], ["bocadillos", "un zumo", "uno"], ["entradas", "un programa", "una"], ["camisetas", "una gorra", "una"]]);
      const n = R(2, lvl >= 4 ? 12 : 6), p = R(2, lvl >= 4 ? 25 : 9), x = R(1, lvl >= 4 ? 30 : 10);
      return { t: `${A} compra {a} ${it[0]} de {b} euros cada ${it[2]} y ${it[1]} de {c} euros.`, q: `¿Cuántos euros gasta en total?`,
        v: { a: n, b: p, c: x }, u: { a: it[0], b: "euros cada " + it[2], c: "euros" }, ops: ["×", "+"], ans: n * p + x, au: "euros",
        dg: { k: "steps", steps: [[n, "×", p, n * p], [n * p, "+", x, n * p + x]] }, e: "💶", o: { s: "euro", p: "euros", g: "m", e: "💶" } }; }
    const k = R(3, 8), q = R(5, 40), extra = R(2, 30);
    return { t: `En el almacén hay {a} ${o.p} y llegan {b} más. Se reparten en {c} cajas iguales.`, q: `¿${g.cu} ${o.p} van en cada caja?`,
      v: { a: k * q - extra, b: extra, c: k }, u: { a: o.p, b: o.p, c: "cajas" }, ops: ["+", ":"], ans: q, au: o.p,
      dg: { k: "steps", steps: [[k * q - extra, "+", extra, k * q], [k * q, ":", k, q]] }, e: o.e, o };
  };

  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // Tipo de actividad → generador
  function make(act, lvl) {
    let p;
    for (let i = 0; i < 20; i++) {
      if (act === "cambio") p = T.cambio(lvl);
      else if (act === "juntar") p = Math.random() < .5 ? T.combinacion(1) : (() => { const x = T.cambio(1); return x.ops[0] === "+" ? x : T.combinacion(1); })();
      else if (act === "quitar") { p = T.cambio(1); if (p.ops[0] !== "−") continue; }
      else if (act === "combinacion") p = T.combinacion(lvl);
      else if (act === "comparacion") p = T.comparacion(lvl);
      else if (act === "igualacion") p = T.igualacion(lvl);
      else if (act === "reparto") p = T.reparto(lvl, lvl >= 3 && Math.random() < .25);
      else if (act === "grupos") p = T.grupos(lvl);
      else if (act === "reto") p = Math.random() < .3 && lvl >= 3 ? T.reparto(lvl, true) : T.reto(lvl);
      const ans = [].concat(p.ans); if (ans.every(x => x >= 0) && Object.values(p.v).every(x => x > 0)) break;
    }
    p.act = act; p.lvl = lvl;
    p.key = act + ":" + Object.values(p.v).join("-");
    return p;
  }
  // Texto con los números puestos; con 1 se usa el singular («1 libro»)
  function sing(p, word) { const o = p.o || {}; if (o.p && o.s && word.startsWith(o.p)) return o.s + word.slice(o.p.length); return word.replace(/es$/, "").replace(/s$/, ""); }
  function render(p, wrap) {
    const W = wrap || ((k, v) => fmt(v));
    let t = p.t.replace(/\{(\w)\}( ([a-záéíóúñ ]+))?/g, (m, k, rest, word) => {
      const v = p.v[k]; let w = word || "";
      if (v === 1 && p.o && p.o.s && w.startsWith(p.o.p)) w = p.o.s + w.slice(p.o.p.length);
      return W(k, v) + (word ? " " + w : "");
    });
    return t;
  }
  const unitFor = (p, n, u) => { u = u || p.au; return n === 1 ? sing(p, u) : u; };
  return { make, fmt, render, unitFor, NAMES, OBJ };
})();

/* ---------- Pantalla del problema (tarjeta de resolución táctil) ---------- */
const OPS = ["+", "−", "×", ":"];
const OPNAME = { "+": "sumar", "−": "restar", "×": "multiplicar", ":": "dividir" };
const OPSAY = { "+": "más", "−": "menos", "×": "por", ":": "entre" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
function sayWait(t) { return ttsWait(t); }

function actMath(it, ctx) {
  const st = student(); applyLook(); const p = it.p; const lvl = ctx.lvl; const L1 = lvl === 1; window.__mp = p;   // __mp: solo para las pruebas automáticas
  const title = actName("mates", lvl, it.act); const fmt = MATES.fmt;
  const ansN = [].concat(p.ans).length;
  const text = MATES.render(p, (k, v) => L1 ? `<b class="m-n1">${fmt(v)}</b>` : `<button class="m-num" data-k="${k}">${fmt(v)}</button>`);
  const opSlots = p.ops.map((_, i) => `<div class="m-opslot">${p.ops.length > 1 ? `<span class="m-ord">${i + 1}.ª</span>` : ""}${OPS.map(o => `<button class="m-opb" data-slot="${i}" data-op="${o}" aria-label="${OPNAME[o]}">${o}</button>`).join("")}</div>`).join("");
  const fields = Array.from({ length: ansN }, (_, i) => `<div class="m-field ${i === 0 ? "on" : ""}" data-f="${i}">${p.al ? `<span class="m-fl">${p.al[i]}</span>` : ""}<span class="m-fv" data-fv="${i}"></span><span class="m-fu" data-fu="${i}">${esc(p.au)}</span></div>`).join("");
  const keys = L1 ? Array.from({ length: 11 }, (_, n) => `<button class="m-key m-tile" data-n="${n}">${n}</button>`).join("")
    : [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<button class="m-key" data-n="${n}">${n}</button>`).join("") + `<button class="m-key m-del" data-del aria-label="Borrar número">⌫</button>`;
  h(`${actHeader(ctx, title)}
  <div class="main act-main math ${L1 ? "m-l1" : ""}">
    ${dots(ctx.idx, ctx.n)}
    <div class="mcard">
      <div class="m-left">
        <div class="m-prob"><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>
          <div class="m-txt"><p>${text}</p><p class="m-q">${esc(p.q)}</p></div><span class="m-pic emoji">${p.e}</span></div>
        ${L1 ? "" : `<div class="m-row2">
          <section class="m-box m-datos"><h4>Datos <span>🔍</span></h4><div class="m-chips" data-datos><span class="m-ph">Toca los números del problema</span></div></section>
          <section class="m-box m-op"><h4>Operación <span class="m-opico">+ − × :</span></h4>${opSlots}<div class="m-expr" data-expr></div></section></div>`}
        <section class="m-box m-sol"><h4>Solución <span>✅</span></h4><div class="m-fields">${fields}${okBar()}</div><div class="m-keys ${L1 ? "m-tiles" : ""}">${keys}</div></section>
      </div>
      <div class="m-right">
        <section class="m-box m-res"><h4>${L1 ? "Cuenta con el dedo" : "Resuelvo"} <span>✏️</span><button class="btn small m-clear" data-mclear>${ICON.eraser} Borrar</button></h4>
          ${L1 ? `<div class="m-count" data-count></div>` : `<div class="m-grid"><canvas data-mink></canvas></div>`}</section>
      </div>
    </div>
  </div>`);
  bindBack(backToArea);
  const sayIt = () => say(MATES.render(p) + " " + p.q);
  app.querySelector("[data-say]").onclick = sayIt;
  setTimeout(() => announce(title), 350);
  const t0 = performance.now(); let tries = 0, locked = false;

  // Datos: se tocan los números del enunciado
  const picked = [];
  const dEl = app.querySelector("[data-datos]");
  const paintDatos = () => { if (!dEl) return;
    dEl.innerHTML = picked.length ? picked.map(k => `<span class="m-chip">${fmt(p.v[k])} ${esc(MATES.unitFor(p, p.v[k], p.u[k]))}</span>`).join("") : `<span class="m-ph">Toca los números del problema</span>`;
    app.querySelectorAll(".m-num").forEach(b => b.classList.toggle("on", picked.includes(b.dataset.k))); paintExpr(); };
  app.querySelectorAll(".m-num").forEach(b => b.onclick = () => { if (L1) return; const k = b.dataset.k; const i = picked.indexOf(k); if (i >= 0) picked.splice(i, 1); else picked.push(k); paintDatos(); });
  // Operación
  const sel = p.ops.map(() => null);
  const exEl = app.querySelector("[data-expr]");
  function paintExpr() { if (!exEl) return;
    if (sel.length === 1 && sel[0] && picked.length >= 2) exEl.textContent = picked.map(k => fmt(p.v[k])).join(` ${sel[0]} `) + " = ?";
    else exEl.textContent = ""; }
  app.querySelectorAll(".m-opb").forEach(b => b.onclick = () => { if (locked) return; const i = +b.dataset.slot; sel[i] = b.dataset.op;
    app.querySelectorAll(`.m-opb[data-slot="${i}"]`).forEach(x => x.classList.toggle("on", x === b)); paintExpr(); });
  // Solución: teclado
  const vals = Array.from({ length: ansN }, () => ""); let foc = 0;
  const paintF = () => { vals.forEach((v, i) => { app.querySelector(`[data-fv="${i}"]`).textContent = v; const n = +v;
      app.querySelector(`[data-fu="${i}"]`).textContent = p.al && i === 1 ? "" : (v ? MATES.unitFor(p, n) : p.au); });
    app.querySelectorAll(".m-field").forEach((f, i) => { f.classList.toggle("on", i === foc); f.classList.remove("bad"); });
    app.querySelectorAll(".m-tile").forEach(b => b.classList.toggle("on", L1 && vals[0] === b.dataset.n)); };
  app.querySelectorAll(".m-field").forEach(f => f.onclick = () => { foc = +f.dataset.f; paintF(); });
  app.querySelectorAll(".m-key[data-n]").forEach(b => b.onclick = () => { if (locked) return; if (L1) vals[0] = b.dataset.n; else if (vals[foc].length < 7) vals[foc] = (vals[foc] === "0" ? "" : vals[foc]) + b.dataset.n; paintF(); });
  const del = app.querySelector("[data-del]"); if (del) del.onclick = () => { if (locked) return; vals[foc] = vals[foc].slice(0, -1); paintF(); };
  paintF();

  // Resuelvo: cuadrícula para escribir a mano (no se corrige) o, en infantil, dibujos para contar
  const clr = app.querySelector("[data-mclear]");
  if (L1) clr.onclick = setupCount(p, app.querySelector("[data-count]")); else clr.onclick = setupInk(app.querySelector("[data-mink]"));

  app.querySelector("[data-ok]").onclick = () => {
    if (locked) return;
    if (!L1 && sel.some(x => !x)) { toast(p.ops.length > 1 ? "Elige las dos operaciones" : "Elige la operación"); speak([{ t: "Elige la operación" }]); return; }
    if (vals.some(v => v === "")) { toast("Escribe la solución"); speak([{ t: "Escribe la solución" }]); return; }
    const opsOk = L1 || [...sel].sort().join() === [...p.ops].sort().join();
    const ansOk = vals.every((v, i) => +v === [].concat(p.ans)[i]);
    if (opsOk && ansOk) {
      locked = true; app.querySelectorAll(".m-field").forEach(f => f.classList.add("ok"));
      record("mates", lvl, it.key, tries + 1, tries === 0 ? 100 : Math.max(0, 100 - 34 * tries), performance.now() - t0, it.act);
      celebrate(); praise(); setTimeout(() => explain(p, ctx, true, tries === 0), 1500); return;
    }
    tries++; if (S.pending) S.pending.tries = tries;
    if (!opsOk) { app.querySelectorAll(".m-opb.on").forEach(b => { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); });
      toast(opHint(p)); speak([{ t: opHint(p) }]); }
    else { app.querySelectorAll(".m-field").forEach((f, i) => { if (+vals[i] !== [].concat(p.ans)[i]) { f.classList.remove("bad"); void f.offsetWidth; f.classList.add("bad"); } });
      toast(L1 ? "Cuenta otra vez" : "La operación está bien. Repasa la cuenta"); say("Prueba otra vez", "aviso:otra"); }
    if (tries >= 3) { locked = true; record("mates", lvl, it.key, tries + 1, 0, performance.now() - t0, it.act);
      setTimeout(() => explain(p, ctx, false, false), 1400); }
  };
}
// Pista según el tipo de problema cuando la operación no es la correcta
function opHint(p) {
  const d = p.dg;
  if (p.ops.length > 1) return "Piensa qué hay que hacer primero y qué después";
  if (d.k === "change") return d.unk === "end" ? (d.sign > 0 ? "Piensa: ¿al final tiene más o menos?" : "Piensa: ¿al final le quedan más o menos?") : "Piensa: ¿qué parte falta?";
  if (d.k === "join") return d.unk === "total" ? "Piensa: juntamos las partes" : "Piensa: conoces el total y una parte";
  if (d.k === "compare") return d.unk === "diff" ? "Piensa: ¿cuánto hay de diferencia?" : "Piensa: ¿tiene más o menos?";
  if (d.k === "equal") return "Piensa: ¿cuánto falta o sobra para que sean iguales?";
  if (d.k === "groups") return d.unk === "total" ? "Piensa: hay varios grupos iguales" : "Piensa: repartimos en partes iguales";
  return "Revisa la operación";
}
// Cuadrícula: escritura libre con el dedo
function setupInk(cv) {
  const box = cv.parentElement; let W = 0, H = 0, strokes = [], cur = null, act = null; const dpr = window.devicePixelRatio || 1;
  const draw = () => { const c = cv.getContext("2d"); c.clearRect(0, 0, W, H); c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = "#2E2A3B"; c.lineWidth = Math.max(3, W / 260);
    strokes.forEach(s => { c.beginPath(); c.moveTo(s[0][0], s[0][1]); s.forEach(q => c.lineTo(q[0], q[1])); if (s.length === 1) c.lineTo(s[0][0] + .1, s[0][1]); c.stroke(); }); };
  const fit = () => { const r = box.getBoundingClientRect(); if (r.width < 10) return; const sx = W ? r.width / W : 1, sy = H ? r.height / H : 1; W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px"; cv.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    strokes = strokes.map(s => s.map(([x, y]) => [x * sx, y * sy])); draw(); };
  const ro = new ResizeObserver(fit); ro.observe(box);
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener("pointerdown", e => { if (act !== null || isPalm(e)) return; act = e.pointerId; try { cv.setPointerCapture(act); } catch (_) { } cur = [pos(e)]; strokes.push(cur); draw(); if (S.pending) S.pending.touched = true; });
  cv.addEventListener("pointermove", e => { if (e.pointerId !== act) return; const q = pos(e), l = cur[cur.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) < 2) return; cur.push(q); draw(); });
  const up = e => { if (e.pointerId === act) { act = null; cur = null; } };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  return () => { strokes = []; draw(); };
}
// Infantil: dibujos para contar (tocar), tachar o repartir
function setupCount(p, el) {
  const d = p.dg, e = p.e; const cap = 24;
  let reset;
  if (d.k === "groups") {           // repartir: tocar un plato pasa un objeto del montón
    let pile = d.n; const box = Array(d.g).fill(0);
    const paint = () => { el.innerHTML = `<div class="m-pile">${Array.from({ length: pile }, () => `<span class="m-obj emoji">${e}</span>`).join("") || "<span class='m-ph'>¡Ya no quedan!</span>"}</div>
      <div class="m-plates">${box.map((n, i) => `<button class="m-plate" data-pl="${i}"><span class="m-plate-ico emoji">${d.c.e}</span><span class="m-plate-in">${Array.from({ length: n }, () => `<span class="emoji">${e}</span>`).join("")}</span></button>`).join("")}</div>`;
      el.querySelectorAll("[data-pl]").forEach(b => b.onclick = () => { if (!pile) return; pile--; box[+b.dataset.pl]++; paint(); }); };
    reset = () => { pile = d.n; box.fill(0); paint(); }; paint(); return reset;
  }
  const minus = d.k === "change" && d.sign < 0;
  const groups = minus ? [d.start] : d.k === "join" ? d.parts : [d.start, d.delta];
  let marks = {}; let count = 0;
  const paint = () => {
    el.innerHTML = `<div class="m-groups">${groups.map((n, gi) => `<div class="m-grp">${Array.from({ length: Math.min(n, cap) }, (_, j) => { const id = gi + "-" + j;
      return `<button class="m-obj ${marks[id] ? (minus ? "x" : "c") : ""}" data-o="${id}"><span class="emoji" style="${d.k === "join" ? tintStyle(d.labels[gi]) : ""}">${e}</span>${marks[id] && !minus ? `<b>${marks[id]}</b>` : ""}</button>`; }).join("")}</div>`).join(`<span class="m-plus">${minus ? "" : "+"}</span>`)}</div>`;
    el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { const id = b.dataset.o;
      if (marks[id]) { delete marks[id]; if (!minus) { count = 0; Object.keys(marks).forEach(k => marks[k] = ++count); } }
      else { marks[id] = minus ? 1 : ++count; if (!minus) tts(String(count)); }
      paint(); });
  };
  reset = () => { marks = {}; count = 0; paint(); }; paint(); return reset;
}

/* ---------- Colores de los grupos: si el problema dice «rojos», «azules»…, el dibujo y la barra se pintan de ese color ---------- */
const COLORS = [["roj", "#E53935", -35], ["azul", "#1E88E5", 185], ["verde", "#43A047", 85], ["amarill", "#FDD835", 8], ["morad", "#8E24AA", 245],
  ["blanc", "#F4F4F4", null], ["negr", "#37474F", null], ["gris", "#9E9E9E", null]];
function colorOf(label) { const l = String(label || "").toLowerCase(); const c = COLORS.find(([k]) => l.startsWith(k)); return c ? { hex: c[1], rot: c[2], k: c[0] } : null; }
function tintStyle(label) {
  const c = colorOf(label); if (!c) return "";
  if (c.k === "blanc") return "filter:grayscale(1) brightness(1.7) drop-shadow(0 0 1px #888)";
  if (c.k === "negr") return "filter:grayscale(1) brightness(.35)";
  if (c.k === "gris") return "filter:grayscale(1) brightness(1.05)";
  return `filter:grayscale(1) sepia(1) saturate(${c.k === "amarill" ? 9 : 6}) hue-rotate(${c.rot}deg)${c.k === "amarill" ? " brightness(1.35)" : ""}`;
}
const segColor = label => { const c = colorOf(label); return c ? `background:${c.hex};color:${["negr", "azul", "morad", "roj", "verde"].includes(c.k) ? "#fff" : "#2E2A3B"}` : ""; };

/* ---------- Explicación visual paso a paso ---------- */
const calc = (a, op, b) => op === "+" ? a + b : op === "−" ? a - b : op === "×" ? a * b : Math.floor(a / b);
function explain(p, ctx, ok, firstTry) {
  const fmt = MATES.fmt, d = p.dg, lvl = ctx.lvl, ans = [].concat(p.ans);
  const small = lvl <= 2 && (d.k === "groups" ? d.n : Math.max(d.total || 0, d.big || 0, d.start || 0, d.end || 0)) <= 20;
  const exprs = d.k === "steps" ? d.steps : [[...opNums(p), ans[0]]];
  const solTxt = p.al ? `${p.al[0]}: ${fmt(ans[0])} ${MATES.unitFor(p, ans[0])}. ${p.al[1]}: ${fmt(ans[1])}.` : `${fmt(ans[0])} ${MATES.unitFor(p, ans[0])}`;
  h(`${actHeader(ctx, actName("mates", lvl, p.act))}
  <div class="main math-exp">
    <div class="xp-head"><div class="xp-ht">${ok ? `<span class="xp-ok">${ICON.check} ¡Bien resuelto!</span>` : `<span class="xp-help">Vamos a verlo juntos</span>`}<span class="xp-prob">${MATES.render(p)} <b>${esc(p.q)}</b></span></div>
      <div class="xp-btns"><button class="btn" data-replay>${ICON.again} Repetir</button><button class="btn primary big-btn" data-next>${ICON.next} Siguiente</button></div></div>
    <div class="xp-steps">
      <section class="xp s1"><h4>1 · Datos</h4><div class="m-chips">${Object.keys(p.v).map(k => `<span class="m-chip">${fmt(p.v[k])} ${esc(MATES.unitFor(p, p.v[k], p.u[k]))}</span>`).join("")}</div></section>
      <section class="xp s2"><h4>2 · Lo dibujamos</h4><div class="xp-dg" data-dg>${diagram(p, small)}</div></section>
      <section class="xp s3"><h4>3 · Operación</h4><div class="xp-ops">${exprs.map((s, i) => `<div class="xp-expr" data-ex="${i}">${fmt(s[0])} ${s[1]} ${fmt(s[2])} = <span class="xp-r">?</span></div>`).join("")}</div></section>
      <section class="xp s4"><h4>4 · Resuelvo</h4><div class="xp-cols">${exprs.map((s, i) => `<div class="xp-col" data-col="${i}">${column(s[0], s[1], s[2])}</div>`).join("")}</div></section>
      <section class="xp s5"><h4>5 · Solución</h4><div class="xp-sol">${esc(solTxt)}</div></section>
    </div>
  </div>`);
  bindBack(backToArea);
  const root = app.querySelector(".math-exp"); const tok = S.screenSeq;
  const show = n => root.querySelectorAll(".xp").forEach((s, i) => s.classList.toggle("in", i < n));
  async function play() {
    const my = (root._run = (root._run || 0) + 1); const alive = () => S.screenSeq === tok && root._run === my && document.body.contains(root);
    root.querySelectorAll(".xp-r").forEach(r => r.textContent = "?"); root.querySelectorAll(".xp-col").forEach(c => c.classList.remove("go"));
    const dg = root.querySelector("[data-dg]"); dg.innerHTML = diagram(p, small);
    show(1); await sayWait("Los datos son: " + Object.keys(p.v).map(k => fmt(p.v[k]) + " " + MATES.unitFor(p, p.v[k], p.u[k])).join(", ")); if (!alive()) return;
    show(2); await Promise.all([sayWait(describe(p)), animateDiagram(dg, alive)]); if (!alive()) return; await sleep(400);
    show(3);
    for (let i = 0; i < exprs.length; i++) { const s = exprs[i]; await sayWait(`${exprs.length > 1 ? (i ? "Después, " : "Primero, ") : ""}hay que ${OPNAME[s[1]]}: ${fmt(s[0])} ${OPSAY[s[1]]} ${fmt(s[2])}`); if (!alive()) return; }
    show(4);
    for (let i = 0; i < exprs.length; i++) { const c = root.querySelector(`[data-col="${i}"]`); c.classList.add("go"); await animateColumn(c); if (!alive()) return;
      root.querySelector(`[data-ex="${i}"] .xp-r`).textContent = fmt(exprs[i][3]) + (exprs[i][1] === ":" && d.r && !d.round && i === exprs.length - 1 ? ` y sobran ${d.r}` : ""); await sleep(300); }
    revealAnswers(dg);
    show(5); await sayWait("Solución: " + solTxt);
  }
  root.querySelector("[data-replay]").onclick = () => play();
  root.querySelector("[data-next]").onclick = () => { try { speechSynthesis.cancel(); } catch (e) { } root._run++; ctx.done(firstTry); };
  setTimeout(play, 300);
}
// Números de la operación principal en el orden en que se hacen
function opNums(p) {
  const d = p.dg, op = p.ops[0];
  if (d.k === "change") { if (d.unk === "end") return [d.start, op, d.delta]; if (d.unk === "delta") return d.sign > 0 ? [d.end, op, d.start] : [d.start, op, d.end]; return d.sign > 0 ? [d.end, op, d.delta] : [d.end, op, d.delta]; }
  if (d.k === "join") { if (d.unk === "total") return d.parts.length > 2 ? [d.parts[0] + d.parts[1], "+", d.parts[2]] : [d.parts[0], op, d.parts[1]]; return [d.total, op, d.parts[1 - d.unk]]; }
  if (d.k === "compare" || d.k === "equal") { if (d.unk === "diff") return [d.big, "−", d.small]; if (d.unk === "big") return [d.small, "+", d.diff]; return [d.big, "−", d.diff]; }
  if (d.k === "groups") { if (d.unk === "total") return [d.g, "×", d.q]; if (d.round) return [d.n, ":", d.q]; return d.unk === "each" ? [d.n, ":", d.g] : [d.n, ":", d.q]; }
  return [0, op, 0];
}
function describe(p) {
  const d = p.dg, f = MATES.fmt, u = p.au;
  if (d.k === "change") { if (d.sign > 0) return d.unk === "end" ? `Tenía ${f(d.start)} y consigue ${f(d.delta)} más: al final tiene más.` : d.unk === "delta" ? `Tenía ${f(d.start)} y ahora tiene ${f(d.end)}. Buscamos lo que ha conseguido: la diferencia.` : `No sabemos cuántos tenía. Si ahora tiene ${f(d.end)} después de ganar ${f(d.delta)}, antes tenía menos.`;
    return d.unk === "end" ? `Tenía ${f(d.start)} y se van ${f(d.delta)}: le quedan menos.` : d.unk === "delta" ? `Tenía ${f(d.start)} y le quedan ${f(d.end)}. Buscamos los que se han ido: la diferencia.` : `Le quedan ${f(d.end)} después de dar ${f(d.delta)}: antes tenía más. Juntamos.`; }
  if (d.k === "join") return d.unk === "total" ? `Las partes juntas forman el total.` : `Conocemos el total, ${f(d.total)}, y una parte. La otra parte es lo que falta.`;
  if (d.k === "compare") return d.unk === "diff" ? `Ponemos las dos cantidades juntas. La diferencia es lo que una tiene de más.` : d.unk === "big" ? `Uno tiene lo mismo que el otro y ${f(d.diff)} más.` : `Uno tiene lo mismo que el otro, pero ${f(d.diff)} menos.`;
  if (d.k === "equal") return d.unk === "diff" ? `Para que sean iguales, hay que ${d.mode === "add" ? "añadir" : "quitar"} la diferencia.` : `Con ${d.mode === "add" ? "lo que gana" : "lo que se quita"}, las dos cantidades quedan iguales.`;
  if (d.k === "groups") return d.unk === "total" ? `Hay ${f(d.g)} grupos iguales de ${f(d.q)}.` : d.round ? `Hacemos grupos de ${f(d.q)}. Si sobran algunos, hace falta otro grupo más.` : d.unk === "each" ? `Repartimos ${f(d.n)} en ${f(d.g)} partes iguales.` : `Hacemos grupos de ${f(d.q)} con los ${f(d.n)}.`;
  if (d.k === "steps") return `Este problema tiene dos pasos.`;
  return "";
}
// Dibujo del problema animado: barras (números grandes) u objetos (números pequeños) que se mueven, se juntan y se cuentan.
// Cada pieza lleva data-a="n" (orden), y un tipo de animación (a-grow, a-slide, a-pop, a-drop); las que se van, data-leave="n";
// los contenedores que se juntan, data-merge="n"; lo que se cuenta, la clase «cnt» (se le pone el número al aparecer).
// La «?» se cambia por la respuesta al final (data-ans).
function diagram(p, small) {
  const d = p.dg, f = MATES.fmt, ans = [].concat(p.ans)[0];
  const lab = (v, isUnk) => isUnk ? `<b class="unk" data-ans="${f(ans)}">?</b>` : f(v);
  const it = (cls = "", tint = "", extra = "") => `<i class="emoji ${cls}" ${extra}><span style="${tint}">${p.e}</span></i>`;   // el color va dentro: el número que aparece encima no se tiñe
  const many = (n, cls, tint) => Array.from({ length: Math.min(n, 30) }, () => it(cls, tint)).join("");
  const grp = (inner, a, cls = "", extra = "") => `<span class="xo ${cls} a-pop" data-a="${a}" ${extra}>${inner}</span>`;
  // numera lo marcado con «cnt» a partir del paso «from» (o con el número que traiga data-k)
  const counted = (html, from) => { let k = 0, step = from;
    const out = html.replace(/<(i|div) class="([^"]*)\bcnt\b([^"]*)"([^>]*)>/g, (m, tag, c1, c2, rest) => { k++; const dk = /data-k="/.test(rest) ? "" : ` data-k="${k}"`;
      return `<${tag} class="${c1}a-count${c2}"${rest}${dk} data-a="${step++}">`; });
    return { html: out, next: step }; };
  const seg = (v, l, c, total, a, anim = "a-grow", extra = "") => `<div class="xs ${c} ${anim}" data-a="${a}" ${extra} style="flex:${Math.max(v, total * .16)}"><span>${l}</span></div>`;
  const brace = (l, a) => `<div class="xbr a-pop" data-a="${a}"><span>${l}</span></div>`;

  if (d.k === "change") {
    const T = Math.max(d.start, d.end);
    if (small) {
      if (d.sign > 0) {     // se juntan lo que tenía y lo que llega; se cuenta lo que se pregunta
        const cA = d.unk === "end" || d.unk === "start" ? " cnt" : "", cB = d.unk === "end" || d.unk === "delta" ? " cnt" : "";
        const base = `<div class="xrow xmerge" data-merge="3">${grp(many(d.start, cA.trim()), 1)}<span class="xop a-pop" data-a="1">+</span>${grp(many(d.delta, cB.trim()), 2, "new")}</div>`;
        const c = counted(base, 4);
        return `${c.html}<div class="xlab a-pop" data-a="${c.next}">${d.unk === "end" ? "Total" : d.unk === "delta" ? "Ha conseguido" : "Tenía"}: ${lab(d.unk === "end" ? d.end : d.unk === "delta" ? d.delta : d.start, true)}</div>`;
      }
      // se quitan: se tachan y se apartan; se cuenta lo que queda (o lo que se fue, o todo si se pregunta el principio)
      const keep = many(d.end, d.unk === "end" || d.unk === "start" ? "cnt" : ""), gone = many(d.delta, d.unk === "delta" || d.unk === "start" ? "cnt" : "");
      const base = `<div class="xrow">${grp(keep, 1)}${grp(gone, 1, "gone", 'data-leave="2"')}</div>`;
      const c = counted(base, 3);
      return `${c.html}<div class="xlab a-pop" data-a="${c.next}">${d.unk === "end" ? "Quedan" : d.unk === "delta" ? "Se han ido" : "Al principio"}: ${lab(d.unk === "end" ? d.end : d.unk === "delta" ? d.delta : d.start, true)}</div>`;
    }
    return d.sign > 0
      ? `<div class="xb">${seg(d.start, lab(d.start, d.unk === "start"), "c1", T, 1)}${seg(d.delta, "+ " + lab(d.delta, d.unk === "delta"), "c2", T, 2, "a-slide")}</div>${brace("Al final: " + lab(d.end, d.unk === "end"), 3)}`
      : `${brace("Al principio: " + lab(d.start, d.unk === "start"), 1)}<div class="xb">${seg(d.end, "Quedan " + lab(d.end, d.unk === "end"), "c1", T, 1)}${seg(d.delta, "− " + lab(d.delta, d.unk === "delta"), "gone", T, 1, "a-grow", 'data-leave="2"')}</div>`;
  }
  if (d.k === "join") {
    const cs = ["c1", "c2", "c3"], tints = d.parts.map((_, i) => tintStyle(d.labels[i]));
    if (small) {
      if (d.unk === "total") {      // las partes se juntan y se cuenta todo
        const base = `<div class="xrow xmerge" data-merge="${d.parts.length + 1}">${d.parts.map((n, i) => grp(many(n, "cnt", tints[i]), i + 1, colorOf(d.labels[i]) ? "tinted" : cs[i])).join(`<span class="xop a-pop" data-a="1">+</span>`)}</div>`;
        const c = counted(base, d.parts.length + 2);
        return `${c.html}<div class="xlab a-pop" data-a="${c.next}">Total: ${lab(d.total, true)}</div>`;
      }
      // se conoce el total: la parte conocida se aparta y se cuenta la otra
      const u = d.unk, k = 1 - u;
      const base = `<div class="xrow">${grp(many(d.parts[k], "", tints[k]), 1, "tinted dim", 'data-leave="2"')}${grp(many(d.parts[u], "cnt", tints[u]), 1, "tinted")}</div>`;
      const c = counted(base, 3);
      return `<div class="xlab a-pop" data-a="1">Total: ${f(d.total)}</div>${c.html}<div class="xlab a-pop" data-a="${c.next}">${esc(d.labels[u] || "")}: ${lab(d.parts[u], true)}</div>`;
    }
    return `<div class="xb join">${d.parts.map((n, i) => seg(n, `${lab(n, d.unk === i)}<small>${esc(d.labels[i] || "")}</small>`, cs[i], d.total, i + 1, i ? "a-slide" : "a-grow").replace('style="', `style="${segColor(d.labels[i])};`)).join("")}</div>${brace("Total: " + lab(d.total, d.unk === "total"), d.parts.length + 1)}`;
  }
  if (d.k === "compare" || d.k === "equal") {
    const [A, B] = d.names;
    const diffL = (d.k === "equal" ? (d.mode === "add" ? "falta " : "sobra ") : "") + lab(d.diff, d.unk === "diff");
    if (small) {     // en fila, uno frente a otro: se emparejan y se cuentan los que sobran (o los que faltan)
      const addMode = d.k === "equal" && d.mode === "add", rmMode = d.k === "equal" && d.mode === "remove";
      const cntDiff = d.unk === "diff" ? "cnt" : "";
      const rowA = Array.from({ length: d.big }, (_, i) => i < d.small ? it(`pair${d.unk === "big" ? " cnt" : ""}`) : it(`extra ${d.unk === "big" ? "cnt" : addMode ? "" : cntDiff}`, "", rmMode ? 'data-leave="4"' : "")).join("");
      const rowB = Array.from({ length: d.small }, () => it(`pair${d.unk === "small" ? " cnt" : ""}`)).join("") + (addMode ? Array.from({ length: d.diff }, () => it(`ghost ${cntDiff}`)).join("") : "");
      const base = `<div class="xcmp xpair" data-merge="3"><div><b>${esc(A)}</b><span class="xo a-pop" data-a="1">${rowA}</span></div><div><b>${esc(B)}</b><span class="xo a-pop" data-a="2">${rowB}</span></div></div>`;
      const c = counted(base, 5);
      return `${c.html}<div class="xlab a-pop" data-a="${c.next}">${d.unk === "diff" ? (d.k === "equal" ? (addMode ? "Le faltan" : "Le sobran") : "Diferencia") : d.unk === "big" ? A : B}: ${lab(d[d.unk], true)}</div>`;
    }
    return `<div class="xcmp"><div><b>${esc(A)}</b><div class="xb">${seg(d.small, "", "c1", d.big, 1)}${seg(d.diff, "", "c1", d.big, 1)}</div><span class="xv a-pop" data-a="1">${lab(d.big, d.unk === "big")}</span></div>
      <div><b>${esc(B)}</b><div class="xb">${seg(d.small, lab(d.small, d.unk === "small"), "c2", d.big, 2)}${seg(d.diff, diffL, "diff", d.big, 3, "a-pop blink")}</div><span></span></div></div>`;
  }
  if (d.k === "groups") {
    const n = d.g, big = n > 10, idx = big ? [0, 1, 2, n - 1] : Array.from({ length: n }, (_, i) => i);
    const ql = lab(d.q, d.unk === "each"), cont = d.c ? d.c.p : "grupos", cs = d.c ? d.c.s : "grupo", ce = d.c ? d.c.e : "📦";
    if (small && !d.round && d.q * n <= 30) {
      if (d.unk === "each") {      // repartir: de uno en uno y por turnos; luego se cuenta lo que hay en un plato
        const per = Array.from({ length: n }, (_, i) => Array.from({ length: d.q }, (_, j) => it(`a-drop${i === 0 ? " cnt0" : ""}`, "", `data-a="${2 + j * n + i}"`)));
        const after = 2 + d.q * n; let k = 0;
        const boxes = per.map(items => `<div class="xg"><span class="emoji">${ce}</span><span class="xg-in">${items.join("").replace(/ cnt0"/g, () => ` a-count" data-k="${++k}" data-cnt="${after + k - 1}"`)}</span></div>`).join("");
        const rem = d.r ? `<div class="xg left a-pop" data-a="${after}"><span>Sobran</span><span class="xg-in">${many(d.r, "")}</span></div>` : "";
        return `<div class="xgroups a-pop" data-a="1">${boxes}${rem}</div><div class="xlab a-pop" data-a="${after + d.q}">${ql} en cada ${esc(cs)}${d.r ? ` · sobran ${f(d.r)}` : ""}</div>`;
      }
      if (d.unk === "total") {     // grupos iguales: aparecen, se juntan y se cuentan de tanto en tanto
        const boxes = Array.from({ length: n }, (_, i) => `<span class="xo a-pop" data-a="${i + 1}">${Array.from({ length: d.q }, (_, j) => it(j === d.q - 1 ? "cnt" : "", "", j === d.q - 1 ? `data-k="${d.q * (i + 1)}"` : "")).join("")}</span>`).join("");
        const c = counted(`<div class="xrow xmerge" data-merge="${n + 1}">${boxes}</div>`, n + 2);
        return `${c.html}<div class="xlab a-pop" data-a="${c.next}">${f(n)} ${esc(cont)} de ${f(d.q)} · Total: ${lab(d.n, true)}</div>`;
      }
      // ¿cuántos grupos?: se van llenando bolsas de q en q y se cuentan las bolsas
      const boxes = Array.from({ length: n }, (_, i) => `<div class="xg a-pop cnt" data-k="${i + 1}" data-a="${i + 1}"><span class="emoji">${ce}</span><span class="xg-in">${many(d.q, "")}</span></div>`).join("");
      return `<div class="xgroups">${boxes.replace(/ cnt"/g, ' a-count"')}</div><div class="xlab a-pop" data-a="${n + 1}">${lab(n, true)} ${esc(cont)}</div>`;
    }
    // barras: el total se parte en trozos iguales (o los grupos se juntan si es multiplicar)
    const mult = d.unk === "total";
    const pieces = idx.map((i, j) => `${big && j === 3 ? `<div class="xs dots a-pop" data-a="${mult ? 2 + j : 3}" style="flex:.6"><span>…</span></div>` : ""}<div class="xs c${(j % 3) + 1} ${mult ? "a-slide" : "a-pop"} ${d.round && i === n - 1 ? "part" : ""}" data-a="${mult ? 1 + j : 3}" style="flex:${d.round && i === n - 1 ? Math.max(.35, d.r / d.q) : 1}"><span>${d.round && i === n - 1 ? f(d.r) : ql}</span></div>`).join("");
    const rem = d.r && !d.round ? `<div class="xs gone a-pop" data-a="4" style="flex:${Math.max(.3, d.r / d.q)}"><span>sobran ${f(d.r)}</span></div>` : "";
    return `${mult ? "" : `<div class="xb a-grow whole" data-a="1" data-leave="2"><div class="xs c1" style="flex:1"><span>${lab(d.n, false)}</span></div></div>`}
      <div class="xb split">${pieces}${rem}</div>${brace(`${lab(d.g, d.unk === "groups")} ${esc(cont)} · Total: ${lab(d.n, d.unk === "total")}`, mult ? idx.length + 2 : 4)}`;
  }
  if (d.k === "steps") {     // cada paso con su barra: juntar, quitar, grupos iguales o repartir
    let a = 1;
    const row = (st, i) => { const [x, op, y, r] = st, A = a; a += 3; const q = `<b class="unk" data-ans="${f(r)}">?</b>`;
      let bar;
      if (op === "+") bar = `<div class="xb">${seg(x, f(x), "c1", r, A)}${seg(y, "+ " + f(y), "c2", r, A + 1, "a-slide")}</div>`;
      else if (op === "−") bar = `<div class="xb">${seg(r, q, "c1", x, A)}${seg(y, "− " + f(y), "gone", x, A, "a-grow", `data-leave="${A + 1}"`)}</div>`;
      else if (op === "×") bar = `<div class="xb split">${Array.from({ length: Math.min(x, 8) }, (_, j) => `<div class="xs c${(j % 3) + 1} a-slide" data-a="${A + (j ? 1 : 0)}" style="flex:1"><span>${f(y)}</span></div>`).join("")}${x > 8 ? `<div class="xs dots a-pop" data-a="${A + 1}" style="flex:.6"><span>…</span></div>` : ""}</div>`;
      else bar = `<div class="xb split">${Array.from({ length: Math.min(y, 8) }, (_, j) => `<div class="xs c${(j % 3) + 1} a-pop" data-a="${A + 1}" style="flex:1"><span>${q}</span></div>`).join("")}</div>`;
      return `<div class="xstepb"><div class="xstep-h a-pop" data-a="${A}"><b>${i + 1}.º</b> ${f(x)} ${op} ${f(y)} = ${q}</div>${bar}</div>`; };
    return `<div class="xsteps">${d.steps.map(row).join("")}</div>`;
  }
  return "";
}
// Reproduce la animación del dibujo, paso a paso
async function animateDiagram(el, alive) {
  const steps = [...new Set([...el.querySelectorAll("[data-a],[data-leave],[data-merge],[data-cnt]")].flatMap(e => [+e.dataset.a || 0, +e.dataset.leave || 0, +e.dataset.merge || 0, +e.dataset.cnt || 0]))].filter(Boolean).sort((a, b) => a - b);
  const fast = el.querySelectorAll("[data-a]:not(.a-count)").length > 14;
  for (const n of steps) { if (!alive()) return;
    const now = [...el.querySelectorAll(`[data-a="${n}"]`)];
    now.forEach(e => e.classList.add("go"));
    el.querySelectorAll(`[data-leave="${n}"]`).forEach(e => e.classList.add("leave"));
    el.querySelectorAll(`[data-merge="${n}"]`).forEach(e => e.classList.add("merged"));
    const cnt = [...el.querySelectorAll(`[data-cnt="${n}"]`)]; cnt.forEach(e => e.classList.add("counted"));
    const counting = (now.length && now.every(e => e.classList.contains("a-count"))) || cnt.length;
    await sleep(counting ? 420 : el.querySelector(`[data-merge="${n}"]`) ? 1100 : fast ? 260 : 750); }
}
// La «?» se convierte en el resultado; los números grandes suben contando hasta su valor
function revealAnswers(el) { el.querySelectorAll("[data-ans]").forEach(e => { const fin = e.dataset.ans, v = +fin.replace(/\./g, ""); e.classList.add("solved");
  if (!(v > 20)) { e.textContent = fin; return; }
  const t0 = performance.now(), dur = 900; const step = t => { const k = Math.min(1, (t - t0) / dur); e.textContent = k < 1 ? MATES.fmt(Math.round(v * (1 - Math.pow(1 - k, 3)))) : fin; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
/* Cuenta en vertical (suma, resta y multiplicación) y división en «galera» */
function column(a, op, b) {
  if (op === ":") {
    const q = Math.floor(a / b), r = a % b;
    return `<div class="gal"><div class="gal-d">${a}</div><div class="gal-s"><span>${b}</span><span class="gal-q xr" data-step="1">${q}</span></div><div class="gal-r xr" data-step="2">${r}</div></div>`;
  }
  if (op === "×" && b >= 10) {   // multiplicación por dos cifras: productos parciales
    const ds = String(b).split("").reverse(); const parts = ds.map((dg, i) => a * +dg * 10 ** i);
    const W = String(a * b).length + 1; const pad = s => String(s).padStart(W, " ");
    const row = (s, cls = "", st = "") => `<div class="cr ${cls}" ${st}>${[...pad(s)].map(ch => `<span>${ch === " " ? "" : ch}</span>`).join("")}</div>`;
    return `<div class="colop">${row(a)}${row("×" + b, "line")}${parts.map((pp, i) => row(pp, "xr", `data-step="${i + 1}"`)).join("")}${row(a * b, "line res xr", `data-step="${parts.length + 1}"`)}</div>`;
  }
  const res = calc(a, op, b); const W = Math.max(String(a).length, String(b).length + 1, String(res).length) + 1;
  const A = String(a).padStart(W, " "), B = String(b).padStart(W, " "), Rr = String(res).padStart(W, " ");
  // llevadas por columna (de derecha a izquierda)
  const carry = Array(W).fill(0); const da = [...A].map(c => +c || 0), db = [...B].map(c => +c || 0);
  if (op === "+") { let c = 0; for (let i = W - 1; i >= 0; i--) { const s = da[i] + db[i] + c; c = s >= 10 ? 1 : 0; if (c && i > 0) carry[i - 1] = 1; } }
  if (op === "−") { let c = 0; for (let i = W - 1; i >= 0; i--) { const top = da[i], bot = db[i] + c; c = top < bot ? 1 : 0; if (c && i > 0) carry[i - 1] = 1; } }
  if (op === "×") { let c = 0; for (let i = W - 1; i >= 0; i--) { const s = da[i] * b + c; c = Math.floor(s / 10); if (c && i > 0 && A[i - 1] !== " ") carry[i - 1] = c; } }
  const step = i => W - i;   // orden de aparición: de derecha a izquierda
  const cells = (s, cls, isRes) => `<div class="cr ${cls}">${[...s].map((ch, i) => `<span ${isRes && ch !== " " ? `class="xr" data-step="${step(i)}"` : ""}>${ch === " " ? "" : ch}</span>`).join("")}</div>`;
  const carryRow = `<div class="cr carry">${carry.map((c, i) => `<span ${c ? `class="xr" data-step="${step(i + 1) + .5}"` : ""}>${c ? (op === "−" ? "+1" : c) : ""}</span>`).join("")}</div>`;
  return `<div class="colop">${carryRow}${cells(A, "")}<div class="cr line"><span class="opch">${op}</span>${[...B].slice(1).map(ch => `<span>${ch === " " ? "" : ch}</span>`).join("")}</div>${cells(Rr, "res", true)}</div>`;
}
async function animateColumn(c) {
  const els = [...c.querySelectorAll(".xr")].sort((x, y) => +x.dataset.step - +y.dataset.step);
  els.forEach(e => e.classList.remove("on"));
  for (const e of els) { await sleep(450); e.classList.add("on"); }
  await sleep(300);
}
