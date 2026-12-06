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
    "Carmen", "Rubén", "Yasmín", "Gabriel", "Julia", "Hamza", "Paula", "Nico", "Manuel", "Rocío", "Antonio", "Lucas", "Sofía", "Mohamed", "Ainhoa",
    "Salma", "Jorge", "Vega", "Iker", "Lina", "Marta", "Ismael", "Chloe", "Pedro", "Maya", "Adam", "Celia", "Thiago", "Laia", "Darío",
    "Amira", "Joel", "Olivia", "Sergio", "Nour", "Raquel", "Enzo", "Ariadna", "Ibrahim", "Triana", "Abril"];
  const two = () => { const a = pk(NAMES); let b = pk(NAMES); while (b === a) b = pk(NAMES); return [a, b]; };

  // Objetos que se cuentan: s singular, p plural, g género, e dibujo, v verbos que le van bien
  const OBJ = [
    // cole
    { s: "libro", p: "libros", g: "m", e: "📚", t: "cole" }, { s: "lápiz", p: "lápices", g: "m", e: "✏️", t: "cole" }, { s: "rotulador", p: "rotuladores", g: "m", e: "🖍️", t: "cole" },
    { s: "cuento", p: "cuentos", g: "m", e: "📖", t: "cole" }, { s: "cuaderno", p: "cuadernos", g: "m", e: "📒", t: "cole" }, { s: "pincel", p: "pinceles", g: "m", e: "🖌️", t: "cole" },
    { s: "regla", p: "reglas", g: "f", e: "📏", t: "cole" }, { s: "tiza", p: "tizas", g: "f", e: "🖍️", t: "cole" }, { s: "goma", p: "gomas", g: "f", e: "🧽", t: "cole" },
    { s: "pegatina", p: "pegatinas", g: "f", e: "🌟", t: "cole" }, { s: "ficha", p: "fichas", g: "f", e: "🔴", t: "cole" }, { s: "postal", p: "postales", g: "f", e: "💌", t: "cole" },
    { s: "tapón", p: "tapones", g: "m", e: "🔵", t: "cole" }, { s: "botón", p: "botones", g: "m", e: "🔘", t: "cole" },
    // juego
    { s: "cromo", p: "cromos", g: "m", e: "🃏", t: "juego" }, { s: "globo", p: "globos", g: "m", e: "🎈", t: "juego" }, { s: "balón", p: "balones", g: "m", e: "⚽", t: "juego" },
    { s: "coche de juguete", p: "coches de juguete", g: "m", e: "🚗", t: "juego" }, { s: "canica", p: "canicas", g: "f", e: "🔮", t: "juego" }, { s: "pieza", p: "piezas", g: "f", e: "🧩", t: "juego" },
    { s: "pelota", p: "pelotas", g: "f", e: "🏀", t: "juego" }, { s: "dado", p: "dados", g: "m", e: "🎲", t: "juego" }, { s: "cometa", p: "cometas", g: "f", e: "🪁", t: "juego" },
    { s: "yoyó", p: "yoyós", g: "m", e: "🪀", t: "juego" }, { s: "pulsera", p: "pulseras", g: "f", e: "📿", t: "juego" }, { s: "lazo", p: "lazos", g: "m", e: "🎀", t: "juego" },
    { s: "corona", p: "coronas", g: "f", e: "👑", t: "juego" }, { s: "moneda", p: "monedas", g: "f", e: "🪙", t: "juego" },
    // comida
    { s: "caramelo", p: "caramelos", g: "m", e: "🍬", t: "comida" }, { s: "galleta", p: "galletas", g: "f", e: "🍪", t: "comida" }, { s: "manzana", p: "manzanas", g: "f", e: "🍎", t: "comida" },
    { s: "fresa", p: "fresas", g: "f", e: "🍓", t: "comida" }, { s: "naranja", p: "naranjas", g: "f", e: "🍊", t: "comida" }, { s: "cereza", p: "cerezas", g: "f", e: "🍒", t: "comida" },
    { s: "magdalena", p: "magdalenas", g: "f", e: "🧁", t: "comida" }, { s: "plátano", p: "plátanos", g: "m", e: "🍌", t: "comida" }, { s: "limón", p: "limones", g: "m", e: "🍋", t: "comida" },
    { s: "piña", p: "piñas", g: "f", e: "🍍", t: "comida" }, { s: "zanahoria", p: "zanahorias", g: "f", e: "🥕", t: "comida" }, { s: "tomate", p: "tomates", g: "m", e: "🍅", t: "comida" },
    { s: "bocadillo", p: "bocadillos", g: "m", e: "🥪", t: "comida" }, { s: "pastel", p: "pasteles", g: "m", e: "🍰", t: "comida" }, { s: "huevo", p: "huevos", g: "m", e: "🥚", t: "comida" },
    { s: "melocotón", p: "melocotones", g: "m", e: "🍑", t: "comida" }, { s: "pera", p: "peras", g: "f", e: "🍐", t: "comida" },
    // naturaleza
    { s: "flor", p: "flores", g: "f", e: "🌸", t: "natura" }, { s: "concha", p: "conchas", g: "f", e: "🐚", t: "natura" }, { s: "hoja", p: "hojas", g: "f", e: "🍃", t: "natura" },
    { s: "piedra", p: "piedras", g: "f", e: "🪨", t: "natura" }, { s: "castaña", p: "castañas", g: "f", e: "🌰", t: "natura" }, { s: "piña de pino", p: "piñas de pino", g: "f", e: "🌲", t: "natura" },
    { s: "seta", p: "setas", g: "f", e: "🍄", t: "natura" }, { s: "mariquita", p: "mariquitas", g: "f", e: "🐞", t: "natura" }
  ];
  const FOOD = new Set(OBJ.filter(o => o.t === "comida").map(o => o.s));
  const CONT_ALL = {
    bolsa: { s: "bolsa", p: "bolsas", g: "f", e: "🛍️" }, caja: { s: "caja", p: "cajas", g: "f", e: "📦" }, cesta: { s: "cesta", p: "cestas", g: "f", e: "🧺" },
    plato: { s: "plato", p: "platos", g: "m", e: "🍽️" }, bote: { s: "bote", p: "botes", g: "m", e: "🫙" }, mesa: { s: "mesa", p: "mesas", g: "f", e: "🪑" },
    estuche: { s: "estuche", p: "estuches", g: "m", e: "👝" }, bandeja: { s: "bandeja", p: "bandejas", g: "f", e: "🍱" }, cubo: { s: "cubo", p: "cubos", g: "m", e: "🪣" },
    sobre: { s: "sobre", p: "sobres", g: "m", e: "✉️" }, tarro: { s: "tarro", p: "tarros", g: "m", e: "🫙" }, estante: { s: "estante", p: "estantes", g: "m", e: "🗄️" }
  };
  // recipientes que encajan con cada tipo de objeto
  const CONT_BY = { cole: ["caja", "bote", "estuche", "mesa", "bolsa", "estante"], juego: ["caja", "bolsa", "cesta", "sobre"], comida: ["plato", "bolsa", "cesta", "bandeja", "caja"], natura: ["cesta", "cubo", "tarro", "caja", "bolsa"] };
  const contFor = o => CONT_ALL[pk(CONT_BY[o.t] || ["caja", "bolsa"])];
  const CONT = Object.values(CONT_ALL);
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

  /* ---------- Escenas del cole y de la vida diaria ----------
     Cada escena dice con qué números tiene sentido (mn–mx): una pecera no tiene 3.000 peces ni un pueblo 12 habitantes.
     Así cada nivel recibe contextos creíbles para el tamaño de sus números.
     Los problemas «personales» (Lucía tiene… canicas) solo se usan con números pequeños. */
  const N_ = (s, p, g, e) => ({ s, p, g, e });
  const ALU = N_("alumno", "alumnos", "m", "🧒"), NIN = N_("niño", "niños", "m", "🧒"), VIA = N_("viajero", "viajeros", "m", "🧑"), PER = N_("persona", "personas", "f", "🧑"),
    HAB = N_("habitante", "habitantes", "m", "🧑"), AFI = N_("aficionado", "aficionados", "m", "🧑"), VIS = N_("visitante", "visitantes", "m", "🧑"),
    LIB = N_("libro", "libros", "m", "📚"), PTO = N_("punto", "puntos", "m", "⭐"), LIT = N_("litro", "litros", "m", "💧"), EUR = N_("euro", "euros", "m", "💶"),
    TAP = N_("tapón", "tapones", "m", "🔵"), HUE = N_("huevo", "huevos", "m", "🥚"), KG = (w, e) => N_("kilo de " + w, "kilos de " + w, "m", e);
  const PUEBLOS = ["Villaverde", "Montealto", "Río Claro", "Valdelobos", "Peñaroja", "Fuentesol", "Arroyoblanco", "Castillejo"];
  const CURSOS = ["1.º A", "1.º B", "2.º A", "2.º B", "3.º A", "3.º B", "4.º A", "4.º B", "5.º A", "5.º B", "6.º A", "6.º B"];
  const two2 = arr => { const a = pk(arr); let b = pk(arr); while (b === a) b = pk(arr); return [a, b]; };
  const uAll = (vals, unit) => Object.fromEntries(Object.keys(vals).map(k => [k, unit]));
  const fixPrep = s => s.replace(/\ba el\b/g, "al").replace(/\bde el\b/g, "del");
  const PERS_MAX = 100;
  const pickSc = (list, hi) => { const ok = list.filter(s => hi >= (s.mn || 1) && hi <= s.mx); return ok.length ? pk(ok) : null; };
  const wantSc = (lvl, hi, prob = .5) => lvl >= 2 && (hi > PERS_MAX || Math.random() < prob);
  // {N} {P} {C} se cambian por un nombre, un pueblo y un curso (los mismos en toda la escena); {N2} {P2} {C2}, por otros distintos
  function fillSc(sc) {
    const [n1, n2] = two(), [p1, p2] = two2(PUEBLOS), [c1, c2] = two2(CURSOS);
    const f = x => typeof x === "string" ? x.replace(/\{N1?\}/g, n1).replace(/\{N2\}/g, n2).replace(/\{P1?\}/g, p1).replace(/\{P2\}/g, p2).replace(/\{C1?\}/g, c1).replace(/\{C2\}/g, c2)
      : Array.isArray(x) ? x.map(f) : x;
    const o = {}; for (const k in sc) o[k] = f(sc[k]); return o;
  }
  const rr = (r, lvl) => { if (r && typeof r === "object" && !Array.isArray(r)) r = r[lvl]; return typeof r === "number" ? r : R(r[0], r[1]); };

  // CAMBIO. l: dónde; s: [antes, ahora]; up/dn: [lo que pasa con {n}, pregunta por eso]
  const CAMBIO_SC = [
    { o: ALU, mn: 8, mx: 60, l: "en el autobús de la excursión", s: ["iban", "van"], up: ["han subido {n} alumnos en una parada", "¿Cuántos alumnos han subido?"], dn: ["se han bajado {n} alumnos en una parada", "¿Cuántos alumnos se han bajado?"] },
    { o: NIN, mx: 80, l: "en el parque", up: ["han llegado {n} niños más", "¿Cuántos niños han llegado?"], dn: ["se han ido a casa {n} niños", "¿Cuántos niños se han ido a casa?"] },
    { o: N_("pájaro", "pájaros", "m", "🐦"), mx: 50, l: "en el árbol del patio", up: ["han llegado volando {n} pájaros", "¿Cuántos pájaros han llegado?"], dn: ["se han ido volando {n} pájaros", "¿Cuántos pájaros se han ido?"] },
    { o: N_("pez", "peces", "m", "🐟"), mx: 30, l: "en la pecera de la clase", up: ["la maestra ha traído {n} peces", "¿Cuántos peces ha traído la maestra?"], dn: ["han llevado {n} peces a la pecera de otra clase", "¿Cuántos peces han llevado a otra clase?"] },
    { o: N_("lechuga", "lechugas", "f", "🥬"), mx: 120, l: "en el huerto del colegio", up: ["han plantado {n} lechugas", "¿Cuántas lechugas han plantado?"], dn: ["han recogido {n} lechugas para el comedor", "¿Cuántas lechugas han recogido?"] },
    { o: EUR, mn: 10, mx: 600, l: "en la hucha de la clase", up: ["han echado {n} euros", "¿Cuántos euros han echado?"], dn: ["han sacado {n} euros para comprar material", "¿Cuántos euros han sacado?"] },
    { o: VIA, mn: 20, mx: 700, l: "en el tren", s: ["iban", "van"], up: ["han subido {n} viajeros en una estación", "¿Cuántos viajeros han subido?"], dn: ["se han bajado {n} viajeros en una estación", "¿Cuántos viajeros se han bajado?"] },
    { o: PER, mn: 30, mx: 900, l: "en el teatro", up: ["han llegado {n} personas más", "¿Cuántas personas han llegado?"], dn: ["se han marchado {n} personas", "¿Cuántas personas se han marchado?"] },
    { o: LIB, mn: 40, mx: 4999, l: "en la biblioteca del colegio", up: ["han llegado {n} libros nuevos", "¿Cuántos libros nuevos han llegado?"], dn: ["se han prestado {n} libros", "¿Cuántos libros se han prestado?"] },
    { o: HUE, mn: 30, mx: 3000, l: "en el almacén de la granja", up: ["han llegado {n} huevos", "¿Cuántos huevos han llegado?"], dn: ["se han vendido {n} huevos", "¿Cuántos huevos se han vendido?"] },
    { o: VIS, mn: 50, mx: 5000, l: "en el museo", up: ["han entrado {n} visitantes más", "¿Cuántos visitantes han entrado?"], dn: ["han salido {n} visitantes", "¿Cuántos visitantes han salido?"] },
    { o: TAP, mn: 100, mx: 30000, l: "en la recogida solidaria de tapones", up: ["han traído {n} tapones", "¿Cuántos tapones han traído?"], dn: ["se han llevado {n} tapones a reciclar", "¿Cuántos tapones se han llevado?"] },
    { o: PTO, mn: 100, mx: 99999, l: "en el marcador del videojuego de {N}", up: ["{N} ha ganado {n} puntos en la última partida", "¿Cuántos puntos ha ganado {N}?"], dn: ["{N} ha perdido {n} puntos en la última partida", "¿Cuántos puntos ha perdido {N}?"] },
    { o: LIT, mn: 1000, mx: 99999, l: "en el depósito de agua del pueblo", up: ["con la lluvia han entrado {n} litros", "¿Cuántos litros han entrado?"], dn: ["se han gastado {n} litros", "¿Cuántos litros se han gastado?"] },
    { o: HAB, mn: 500, mx: 99999, l: "en {P}", s: ["vivían", "viven"], up: ["han llegado a vivir {n} habitantes nuevos", "¿Cuántos habitantes nuevos han llegado?"], dn: ["se han mudado a otra ciudad {n} habitantes", "¿Cuántos habitantes se han mudado?"] },
    { o: LIB, mn: 2000, mx: 99999, l: "en la biblioteca municipal", up: ["han comprado {n} libros nuevos", "¿Cuántos libros nuevos han comprado?"], dn: ["han retirado {n} libros viejos", "¿Cuántos libros han retirado?"] },
    { o: KG("naranjas", "🍊"), mn: 500, mx: 99999, l: "en el almacén de la cooperativa", up: ["han llegado {n} kilos de naranjas", "¿Cuántos kilos de naranjas han llegado?"], dn: ["se han vendido {n} kilos de naranjas", "¿Cuántos kilos de naranjas se han vendido?"] },
    { o: AFI, mn: 1000, mx: 60000, l: "en el estadio", up: ["han entrado {n} aficionados más", "¿Cuántos aficionados han entrado?"], dn: ["se han marchado {n} aficionados antes del final", "¿Cuántos aficionados se han marchado?"] }
  ];
  function cambioScene(sc, x, y, z, v) {
    const o = sc.o, g = G(o), [s0, s1] = sc.s || ["había", "hay"], L = sc.l;
    const ph = (pair, n) => pair[0].replace("{n}", n), some = pair => pair[0].replace("{n} ", g.al + " ");
    const P = (t, q, vals, ans, dg, op) => ({ t: fixPrep(t), q: fixPrep(q), v: vals, u: uAll(vals, o.p), ops: [op], ans, au: o.p, dg: { k: "change", ...dg }, e: o.e, o });
    if (v === "mas") return P(`${cap(L)} ${s0} {a} ${o.p}. ${cap(ph(sc.up, "{b}"))}.`, `¿${g.cu} ${o.p} ${s1} ahora ${L}?`, { a: x, b: y }, z, { start: x, delta: y, end: z, unk: "end", sign: 1 }, "+");
    if (v === "menos") return P(`${cap(L)} ${s0} {a} ${o.p}. ${cap(ph(sc.dn, "{b}"))}.`, `¿${g.cu} ${o.p} quedan ${L}?`, { a: z, b: y }, x, { start: z, delta: y, end: x, unk: "end", sign: -1 }, "−");
    if (v === "cuanto+") return P(`${cap(L)} ${s0} {a} ${o.p}. ${cap(some(sc.up))} y ahora ${s1} {b}.`, sc.up[1], { a: x, b: z }, y, { start: x, delta: y, end: z, unk: "delta", sign: 1 }, "−");
    if (v === "cuanto-") return P(`${cap(L)} ${s0} {a} ${o.p}. ${cap(some(sc.dn))} y ahora ${s1} {b}.`, sc.dn[1], { a: z, b: x }, y, { start: z, delta: y, end: x, unk: "delta", sign: -1 }, "−");
    if (v === "inicio+") return P(`${cap(ph(sc.up, "{a}"))}. Ahora ${s1} {b} ${o.p} ${L}.`, `¿${g.cu} ${o.p} ${s0} antes ${L}?`, { a: y, b: z }, x, { start: x, delta: y, end: z, unk: "start", sign: 1 }, "−");
    return P(`${cap(ph(sc.dn, "{a}"))}. Ahora ${s1} {b} ${o.p} ${L}.`, `¿${g.cu} ${o.p} ${s0} antes ${L}?`, { a: y, b: x }, z, { start: z, delta: y, end: x, unk: "start", sign: -1 }, "+");
  }

  // COMBINACIÓN. L: dónde; hay: verbo; p: las dos partes; r: lo que se dice de cada parte; lb: etiquetas cortas del dibujo
  const COMB_SC = [
    { o: ALU, mn: 12, mx: 30, L: "en la clase de {C}", p: ["niñas", "niños"], r: ["son niñas", "son niños"], lb: ["niñas", "niños"] },
    { o: N_("balón", "balones", "m", "⚽"), mx: 60, L: "en el gimnasio", p: ["balones de fútbol", "balones de baloncesto"], r: ["son de fútbol", "son de baloncesto"], lb: ["fútbol", "baloncesto"] },
    { o: N_("flor", "flores", "f", "🌸"), mx: 200, L: "en el jardín del colegio", p: ["margaritas", "rosas"], r: ["son margaritas", "son rosas"], lb: ["margaritas", "rosas"] },
    { o: ALU, mn: 20, mx: 300, L: "en el comedor", p: ["alumnos que comen carne", "alumnos que comen pescado"], r: ["comen carne", "comen pescado"], lb: ["carne", "pescado"] },
    { o: N_("animal", "animales", "m", "🐄"), mn: 10, mx: 400, L: "en la granja escuela", p: ["vacas", "ovejas"], r: ["son vacas", "son ovejas"], lb: ["vacas", "ovejas"] },
    { o: N_("coche", "coches", "m", "🚗"), mn: 10, mx: 400, L: "en el aparcamiento", p: ["coches blancos", "coches rojos"], r: ["son blancos", "son rojos"], lb: ["blancos", "rojos"] },
    { o: N_("árbol", "árboles", "m", "🌳"), mn: 20, mx: 600, L: "en el parque", p: ["pinos", "olivos"], r: ["son pinos", "son olivos"], lb: ["pinos", "olivos"] },
    { o: ALU, mn: 40, mx: 900, L: "en el colegio", p: ["alumnos que vienen en autobús", "alumnos que vienen andando"], r: ["vienen en autobús", "vienen andando"], lb: ["autobús", "andando"] },
    { o: LIB, mn: 20, mx: 3000, L: "en la biblioteca del colegio", p: ["cuentos", "cómics"], r: ["son cuentos", "son cómics"], lb: ["cuentos", "cómics"] },
    { o: N_("entrada", "entradas", "f", "🎟️"), mn: 100, mx: 50000, L: "para el concierto", hay: "se han vendido", p: ["entradas de pista", "entradas de grada"], r: ["son de pista", "son de grada"], lb: ["pista", "grada"] },
    { o: VIS, mn: 100, mx: 40000, L: "el fin de semana, en el museo", hay: "ha habido", p: ["visitantes el sábado", "visitantes el domingo"], r: ["fueron el sábado", "fueron el domingo"], lb: ["sábado", "domingo"] },
    { o: AFI, mn: 2000, mx: 60000, L: "en el estadio", p: ["aficionados del equipo local", "aficionados del equipo visitante"], r: ["son del equipo local", "son del equipo visitante"], lb: ["local", "visitante"] },
    { o: HAB, mn: 1000, mx: 99999, L: "en {P}", p: ["hombres", "mujeres"], r: ["son hombres", "son mujeres"], lb: ["hombres", "mujeres"] },
    { o: KG("fruta", "🍊"), mn: 1000, mx: 99999, L: "en la cooperativa", p: ["kilos de naranjas", "kilos de limones"], r: ["son de naranjas", "son de limones"], lb: ["naranjas", "limones"] },
    { o: N_("árbol", "árboles", "m", "🌲"), mn: 2000, mx: 99999, L: "en el bosque de la sierra", p: ["pinos", "encinas"], r: ["son pinos", "son encinas"], lb: ["pinos", "encinas"] }
  ];
  function combScene(sc, x, y, z) {
    const o = sc.o, g = G(o), hay = sc.hay || "hay", L = cap(sc.L), [p1, p2] = sc.p, [, r2] = sc.r;
    if (Math.random() < .5) return { t: `${L} ${hay} {a} ${p1} y {b} ${p2}.`, q: `¿${g.cu} ${o.p} ${hay} en total?`, v: { a: x, b: y }, u: { a: p1, b: p2 },
      ops: ["+"], ans: z, au: o.p, dg: { k: "join", parts: [x, y], total: z, unk: "total", labels: sc.lb }, e: o.e, o };
    return { t: `${L} ${hay} {a} ${o.p}. {b} ${sc.r[0]} y el resto ${r2}.`, q: `¿${g.cu} ${o.p} ${r2}?`, v: { a: z, b: x }, u: { a: o.p, b: o.p },
      ops: ["−"], ans: y, au: o.p, dg: { k: "join", parts: [x, y], total: z, unk: 1, labels: sc.lb }, e: o.e, o };
  }

  // COMPARACIÓN. Dos personas (o dos pueblos) que han hecho algo: «A vb {n} unidad post».
  const COMP_SC = [
    { o: N_("gol", "goles", "m", "⚽"), mx: 40, vb: "ha marcado", post: " esta temporada" },
    { o: N_("dibujo", "dibujos", "m", "🎨"), mx: 60, vb: "ha pintado", post: " este curso" },
    { o: N_("canasta", "canastas", "f", "🏀"), mx: 150, vb: "ha encestado", post: " en los entrenamientos" },
    { o: N_("castaña", "castañas", "f", "🌰"), mx: 300, vb: "ha recogido", post: " en la excursión" },
    { o: N_("vez", "veces", "f", "🪢"), mn: 10, mx: 400, vb: "ha saltado a la comba", post: "" },
    { o: N_("página", "páginas", "f", "📖"), mn: 20, mx: 2000, vb: "ha leído", post: " este trimestre" },
    { o: N_("minuto", "minutos", "m", "⏱️"), mn: 20, mx: 900, vb: "ha practicado", post: " de piano este mes" },
    { o: N_("kilómetro", "kilómetros", "m", "🚲"), mn: 20, mx: 900, vb: "ha recorrido", post: " en bici este verano" },
    { o: TAP, mn: 20, mx: 9999, vb: "ha traído", post: " para la recogida solidaria" },
    { o: PTO, mn: 100, mx: 99999, vb: "ha conseguido", post: " en el videojuego" },
    { o: N_("paso", "pasos", "m", "👟"), mn: 10000, mx: 99999, vb: "ha caminado", post: " esta semana" },
    { o: N_("kilómetro", "kilómetros", "m", "🚚"), mn: 5000, mx: 99999, vb: "ha recorrido", post: " con su camión este año" },
    { o: HAB, mn: 500, mx: 99999, vb: "tiene", post: "", town: true }
  ];
  function compScene(sc, [sm, d, bg], v) {
    const o = sc.o, g = G(o), [A, B] = sc.town ? two2(PUEBLOS) : two(), vb = sc.vb, post = sc.post || "";
    const S1 = (who, k) => `${who} ${vb} {${k}} ${o.p}${post}.`, S2 = (who, k, mm, ref) => `${who} ${vb} {${k}} ${o.p} ${mm} que ${ref}.`;
    const Q = (who, extra = "") => `¿${g.cu} ${o.p}${extra} ${vb} ${who}?`;
    const C = (t, q, vals, op, ans, unk) => ({ t, q, v: vals, u: uAll(vals, o.p), ops: [op], ans, au: o.p, dg: { k: "compare", big: bg, small: sm, diff: d, unk, names: [A, B] }, e: o.e, o });
    if (v === "dif+") return C(S1(A, "a") + " " + S1(B, "b"), Q(A, " más que " + B), { a: bg, b: sm }, "−", d, "diff");
    if (v === "dif-") return C(S1(A, "a") + " " + S1(B, "b"), Q(B, " menos que " + A), { a: bg, b: sm }, "−", d, "diff");
    if (v === "mas") return C(S1(B, "a") + " " + S2(A, "b", "más", B), Q(A), { a: sm, b: d }, "+", bg, "big");
    if (v === "menos") return C(S1(A, "a") + " " + S2(B, "b", "menos", A), Q(B), { a: bg, b: d }, "−", sm, "small");
    if (v === "ref+") return C(S1(A, "a") + " " + S2(A, "b", "más", B), Q(B), { a: bg, b: d }, "−", sm, "small");
    return C(S1(B, "a") + " " + S2(B, "b", "menos", A), Q(A), { a: sm, b: d }, "+", bg, "big");
  }

  // IGUALACIÓN. Dos sitios A y B (A tiene más); add/rem: [infinitivo, «si…», preposición]; nm: nombres cortos del dibujo
  const IGUAL_SC = [
    { o: N_("silla", "sillas", "f", "🪑"), mn: 5, mx: 30, A: "la clase de {C}", B: "la clase de {C2}", nm: ["{C}", "{C2}"] },
    { o: N_("maceta", "macetas", "f", "🪴"), mx: 20, A: "la ventana de {C}", B: "la ventana de {C2}", nm: ["{C}", "{C2}"] },
    { o: N_("lápiz", "lápices", "m", "✏️"), mx: 40, A: "el bote de la mesa 1", B: "el bote de la mesa 2", nm: ["Mesa 1", "Mesa 2"] },
    { o: LIB, mn: 10, mx: 200, A: "la estantería de {C}", B: "la estantería de {C2}", nm: ["{C}", "{C2}"] },
    { o: N_("pieza", "piezas", "f", "🧱"), mx: 300, A: "la torre de {N}", B: "la torre de {N2}", nm: ["{N}", "{N2}"] },
    { o: EUR, mn: 10, mx: 2000, A: "la hucha de {N}", B: "la hucha de {N2}", nm: ["{N}", "{N2}"], add: ["meter", "metieran", "en"], rem: ["sacar", "sacaran", "de"] },
    { o: PTO, mn: 100, mx: 99999, A: "el marcador del equipo verde", B: "el marcador del equipo amarillo", nm: ["Verde", "Amarillo"], add: ["sumar", "sumaran", "a"], rem: ["restar", "restaran", "a"] },
    { o: LIT, mn: 1000, mx: 99999, A: "el depósito del norte", B: "el depósito del sur", nm: ["Norte", "Sur"], add: ["echar", "echaran", "en"], rem: ["sacar", "sacaran", "de"] },
    { o: KG("trigo", "🌾"), mn: 1000, mx: 99999, A: "el almacén de {P}", B: "el almacén de {P2}", nm: ["{P}", "{P2}"], add: ["llevar", "llevaran", "a"], rem: ["sacar", "sacaran", "de"] }
  ];
  function igualScene(sc, [sm, d, bg], v) {
    const o = sc.o, g = G(o), A = sc.A, B = sc.B, [ad0, ad1, adP] = sc.add || ["poner", "pusieran", "en"], [rm0, rm1, rmP] = sc.rem || ["quitar", "quitaran", "de"];
    const I = (t, q, vals, op, ans, unk, mode) => ({ t: fixPrep(t), q: fixPrep(q), v: vals, u: uAll(vals, o.p), ops: [op], ans, au: o.p,
      dg: { k: "equal", big: bg, small: sm, diff: d, unk, names: sc.nm, mode }, e: o.e, o });
    const two_ = `En ${A} hay {a} ${o.p}. En ${B} hay {b} ${o.p}.`;
    if (v === "ganar") return I(two_, `¿${g.cu} ${o.p} hay que ${ad0} ${adP} ${B} para que haya ${g.mi} que en ${A}?`, { a: bg, b: sm }, "−", d, "diff", "add");
    if (v === "quitar") return I(two_, `¿${g.cu} ${o.p} hay que ${rm0} ${rmP} ${A} para que haya ${g.mi} que en ${B}?`, { a: bg, b: sm }, "−", d, "diff", "remove");
    if (v === "si+") return I(`En ${B} hay {a} ${o.p}. Si ${ad1} {b} ${o.p} ${adP} ${B}, habría ${g.mi} que en ${A}.`, `¿${g.cu} ${o.p} hay en ${A}?`, { a: sm, b: d }, "+", bg, "big", "add");
    if (v === "si-") return I(`En ${A} hay {a} ${o.p}. Si ${rm1} {b} ${o.p} ${rmP} ${A}, habría ${g.mi} que en ${B}.`, `¿${g.cu} ${o.p} hay en ${B}?`, { a: bg, b: d }, "−", sm, "small", "remove");
    if (v === "si+r") return I(`En ${A} hay {a} ${o.p}. Si ${ad1} {b} ${o.p} ${adP} ${B}, habría ${g.mi} que en ${A}.`, `¿${g.cu} ${o.p} hay en ${B}?`, { a: bg, b: d }, "−", sm, "small", "add");
    return I(`En ${B} hay {a} ${o.p}. Si ${rm1} {b} ${o.p} ${rmP} ${A}, habría ${g.mi} que en ${B}.`, `¿${g.cu} ${o.p} hay en ${A}?`, { a: sm, b: d }, "+", bg, "big", "remove");
  }

  // REPARTO Y AGRUPAMIENTO. k: número de partes (o de grupos); q: lo que va en cada una. «each»: ¿cuánto en cada una?; «groups»: ¿cuántos grupos?
  const REP_SC = [
    { lv: [2, 3], k: [2, 6], q: [2, 9], mode: "each", o: N_("lápiz", "lápices", "m", "✏️"), c: N_("mesa", "mesas", "f", "🪑"), t: "La maestra tiene {a} lápices. Los reparte en {b} mesas y en cada mesa pone los mismos.", qq: "¿Cuántos lápices pone en cada mesa?" },
    { lv: [2, 3], k: [2, 8], q: [2, 6], mode: "groups", o: ALU, c: N_("equipo", "equipos", "m", "🚩"), t: "En el gimnasio hay {a} alumnos. El maestro hace equipos de {b} alumnos.", qq: "¿Cuántos equipos puede hacer?" },
    { lv: [2], k: [2, 5], q: [2, 9], mode: "each", o: N_("galleta", "galletas", "f", "🍪"), c: N_("bolsa", "bolsas", "f", "🛍️"), t: "Para la fiesta hay {a} galletas. Se guardan en {b} bolsas con las mismas galletas en cada bolsa.", qq: "¿Cuántas galletas hay en cada bolsa?" },
    { lv: [2, 3], k: [2, 9], q: [2, 9], mode: "each", o: N_("cromo", "cromos", "m", "🃏"), c: N_("amigo", "amigos", "m", "🧒"), t: "Hay {a} cromos para {b} amigos. Se los reparten a partes iguales.", qq: "¿Cuántos cromos le tocan a cada amigo?" },
    { lv: [2, 3], k: [2, 9], q: [2, 6], mode: "groups", o: PER, c: N_("barca", "barcas", "f", "🛶"), t: "Para el paseo en barca hay {a} personas. En cada barca suben {b} personas.", qq: "¿Cuántas barcas hacen falta?" },
    { lv: [2, 3], k: [2, 6], q: [2, 9], mode: "each", o: N_("flor", "flores", "f", "🌸"), c: N_("jarrón", "jarrones", "m", "🏺"), t: "Para adornar el colegio hay {a} flores. Se ponen en {b} jarrones con las mismas flores en cada uno.", qq: "¿Cuántas flores hay en cada jarrón?" },
    { lv: [2, 3], k: [2, 9], q: [3, 12], mode: "groups", o: N_("silla", "sillas", "f", "🪑"), c: N_("fila", "filas", "f", "🪑"), t: "Para la función de teatro hay {a} sillas. Se colocan en filas de {b} sillas.", qq: "¿Cuántas filas se pueden hacer?" },
    { lv: [2, 3], k: [2, 9], q: [2, 9], mode: "groups", o: N_("pegatina", "pegatinas", "f", "🌟"), c: N_("sobre", "sobres", "m", "✉️"), t: "Hay {a} pegatinas. Se hacen sobres de {b} pegatinas cada uno.", qq: "¿Cuántos sobres se pueden hacer?" },
    { lv: [2, 3], k: [2, 9], q: [6, 6], mode: "groups", o: HUE, c: N_("huevera", "hueveras", "f", "📦"), t: "En la granja escuela han recogido {a} huevos. Los colocan en hueveras de {b} huevos.", qq: "¿Cuántas hueveras llenan?" },
    { lv: [3], k: [2, 9], q: [10, 60], mode: "each", o: N_("cuaderno", "cuadernos", "m", "📒"), c: N_("clase", "clases", "f", "🏫"), t: "Han llegado {a} cuadernos nuevos. Se reparten a partes iguales entre {b} clases.", qq: "¿Cuántos cuadernos recibe cada clase?" },
    { lv: [3, 4], k: [2, 9], q: [3, 999], mode: "each", o: EUR, c: N_("amigo", "amigos", "m", "🧒"), t: "Un grupo de {b} amigos ha ganado {a} euros en un concurso y se los reparten a partes iguales.", qq: "¿Cuántos euros recibe cada amigo?" },
    { lv: [3, 4], k: [2, 25], q: [5, 60], mode: "groups", o: N_("página", "páginas", "f", "📖"), c: N_("día", "días", "m", "📅"), ub: "páginas cada día", t: "Un libro tiene {a} páginas. {N} lee {b} páginas cada día.", qq: "¿Cuántos días tarda en leer el libro?" },
    { lv: [3, 4], k: [2, 25], q: [10, 999], mode: "each", o: N_("barra de pan", "barras de pan", "f", "🥖"), c: N_("tienda", "tiendas", "f", "🏪"), t: "Una panadería ha hecho {a} barras de pan y las reparte en {b} tiendas, las mismas en cada una.", qq: "¿Cuántas barras de pan lleva a cada tienda?" },
    { lv: [3, 4], k: [2, 25], q: [20, 60], mode: "groups", o: ALU, c: N_("autobús", "autobuses", "m", "🚌"), t: "Al festival de teatro van {a} alumnos en autobuses de {b} plazas, todos llenos.", qq: "¿Cuántos autobuses hacen falta?" },
    { lv: [3, 4], k: [5, 25], q: [10, 40], mode: "groups", o: N_("butaca", "butacas", "f", "💺"), c: N_("fila", "filas", "f", "💺"), t: "En el teatro hay {a} butacas colocadas en filas de {b} butacas.", qq: "¿Cuántas filas hay?" },
    { lv: [4], k: [2, 25], q: [10, 999], mode: "each", o: N_("árbol", "árboles", "m", "🌳"), c: N_("parque", "parques", "m", "🏞️"), t: "El ayuntamiento va a plantar {a} árboles en {b} parques, los mismos en cada parque.", qq: "¿Cuántos árboles plantará en cada parque?" },
    { lv: [4], k: [11, 25], q: [10, 99], mode: "groups", o: N_("rotulador", "rotuladores", "m", "🖍️"), c: N_("caja", "cajas", "f", "📦"), t: "Una fábrica guarda {a} rotuladores en cajas de {b} rotuladores.", qq: "¿Cuántas cajas llena?" },
    { lv: [4], k: [2, 25], q: [100, 999], mode: "each", o: EUR, c: N_("proyecto", "proyectos", "m", "🤝"), t: "La asociación de familias ha reunido {a} euros y los reparte a partes iguales entre {b} proyectos solidarios.", qq: "¿Cuántos euros recibe cada proyecto?" },
    { lv: [4], k: [2, 25], q: [100, 999], mode: "each", o: KG("aceitunas", "🫒"), c: N_("camión", "camiones", "m", "🚚"), t: "Una cooperativa ha recogido {a} kilos de aceitunas y los lleva en {b} camiones con la misma carga.", qq: "¿Cuántos kilos de aceitunas lleva cada camión?" }
  ];
  function repScene(sc, k, q) {
    const n = k * q, o = sc.o, c = sc.c;
    if (sc.mode === "groups") return { t: sc.t, q: sc.qq, v: { a: n, b: q }, u: { a: o.p, b: sc.ub || `${o.p} en cada ${c.s}` }, ops: [":"], ans: k, au: c.p,
      dg: { k: "groups", n, g: k, q, unk: "groups", c }, e: o.e, o };
    return { t: sc.t, q: sc.qq, v: { a: n, b: k }, u: { a: o.p, b: c.p }, ops: [":"], ans: q, au: o.p, dg: { k: "groups", n, g: k, q, unk: "each", c }, e: o.e, o };
  }

  // GRUPOS IGUALES. c: cada grupo (gallina, caja, día…); it: lo que se cuenta (patas, libros…); k y m pueden depender del nivel
  const GRUPOS_SC = [
    { lv: [2, 3], k: { 2: [2, 6], 3: [5, 9] }, m: 2, c: N_("gallina", "gallinas", "f", "🐔"), it: N_("pata", "patas", "f", "🐾"), t: "En la granja hay {a} gallinas. Cada gallina tiene {b} patas.", qq: "¿Cuántas patas tienen entre todas?" },
    { lv: [2, 3], k: { 2: [2, 5], 3: [5, 9] }, m: 4, c: N_("perro", "perros", "m", "🐕"), it: N_("pata", "patas", "f", "🐾"), t: "En el parque hay {a} perros. Cada perro tiene {b} patas.", qq: "¿Cuántas patas tienen entre todos?" },
    { lv: [3], k: [2, 9], m: 8, c: N_("araña", "arañas", "f", "🕷️"), it: N_("pata", "patas", "f", "🐾"), t: "En el jardín hay {a} arañas. Cada araña tiene {b} patas.", qq: "¿Cuántas patas tienen entre todas?" },
    { lv: [2], k: [2, 6], m: 2, c: N_("bicicleta", "bicicletas", "f", "🚲"), it: N_("rueda", "ruedas", "f", "🛞"), t: "En el patio hay {a} bicicletas. Cada bicicleta tiene {b} ruedas.", qq: "¿Cuántas ruedas hay en total?" },
    { lv: [2, 3], k: { 2: [2, 5], 3: [4, 9] }, m: 3, c: N_("triciclo", "triciclos", "m", "🛺"), it: N_("rueda", "ruedas", "f", "🛞"), t: "En el patio de infantil hay {a} triciclos. Cada triciclo tiene {b} ruedas.", qq: "¿Cuántas ruedas hay en total?" },
    { lv: [2, 3], k: { 2: [2, 5], 3: [5, 9] }, m: 4, c: N_("coche", "coches", "m", "🚗"), it: N_("rueda", "ruedas", "f", "🛞"), t: "En el aparcamiento hay {a} coches. Cada coche tiene {b} ruedas.", qq: "¿Cuántas ruedas hay en total?" },
    { lv: [2], k: [2, 6], m: 5, c: N_("mano", "manos", "f", "✋"), it: N_("dedo", "dedos", "m", "☝️"), t: "{N} y sus amigos levantan {a} manos. Cada mano tiene {b} dedos.", qq: "¿Cuántos dedos hay en total?" },
    { lv: [2], k: [2, 9], m: 10, c: N_("billete", "billetes", "m", "💶"), it: EUR, ub: "euros cada billete", t: "{N} tiene {a} billetes de {b} euros.", qq: "¿Cuántos euros tiene en total?" },
    { lv: [2], k: [2, 9], m: 5, c: N_("billete", "billetes", "m", "💶"), it: EUR, ub: "euros cada billete", t: "{N} tiene {a} billetes de {b} euros.", qq: "¿Cuántos euros tiene en total?" },
    { lv: [2, 3], k: { 2: [2, 5], 3: [3, 9] }, m: { 2: 10, 3: [6, 9] }, c: N_("paquete", "paquetes", "m", "🎁"), it: N_("cromo", "cromos", "m", "🃏"), t: "{N} compra {a} paquetes de cromos. Cada paquete trae {b} cromos.", qq: "¿Cuántos cromos tiene en total?" },
    { lv: [3], k: [2, 9], m: 6, c: N_("huevera", "hueveras", "f", "📦"), it: HUE, t: "En la cocina del comedor hay {a} hueveras. En cada huevera caben {b} huevos.", qq: "¿Cuántos huevos caben en total?" },
    { lv: [3], k: [2, 9], m: 12, c: N_("estuche", "estuches", "m", "👝"), it: N_("lápiz", "lápices", "m", "✏️"), t: "La maestra tiene {a} estuches. Cada estuche trae {b} lápices de colores.", qq: "¿Cuántos lápices tiene en total?" },
    { lv: [3], k: [2, 9], m: 7, c: N_("semana", "semanas", "f", "📅"), it: N_("día", "días", "m", "☀️"), t: "Las vacaciones de {N} duran {a} semanas. Cada semana tiene {b} días.", qq: "¿Cuántos días duran las vacaciones?" },
    { lv: [3], k: [2, 9], m: 60, c: N_("hora", "horas", "f", "⏰"), it: N_("minuto", "minutos", "m", "⏱️"), t: "Un viaje en tren dura {a} horas. Cada hora tiene {b} minutos.", qq: "¿Cuántos minutos dura el viaje?" },
    { lv: [3, 4], k: { 3: [3, 9], 4: [11, 40] }, m: { 3: [11, 30], 4: [12, 40] }, c: N_("fila", "filas", "f", "🪑"), it: N_("silla", "sillas", "f", "🪑"), t: "En el salón de actos hay {a} filas. En cada fila hay {b} sillas.", qq: "¿Cuántas sillas hay en total?" },
    { lv: [3, 4], k: { 3: [2, 9], 4: [11, 40] }, m: { 3: [11, 99], 4: [12, 99] }, c: N_("caja", "cajas", "f", "📦"), it: LIB, t: "Han llegado al colegio {a} cajas de libros. En cada caja hay {b} libros.", qq: "¿Cuántos libros han llegado?" },
    { lv: [3, 4], k: { 3: [2, 9], 4: [4, 12] }, m: [40, 90], c: N_("vagón", "vagones", "m", "🚃"), it: N_("asiento", "asientos", "m", "💺"), t: "Un tren tiene {a} vagones. En cada vagón hay {b} asientos.", qq: "¿Cuántos asientos tiene el tren?" },
    { lv: [4], k: [11, 40], m: [12, 24], c: N_("caja", "cajas", "f", "📦"), it: N_("botella", "botellas", "f", "🍶"), t: "Un camión lleva {a} cajas. En cada caja hay {b} botellas de agua.", qq: "¿Cuántas botellas lleva el camión?" },
    { lv: [4], k: [3, 40], m: [120, 999], c: N_("ordenador", "ordenadores", "m", "💻"), it: EUR, ub: "euros cada ordenador", t: "El colegio compra {a} ordenadores. Cada ordenador cuesta {b} euros.", qq: "¿Cuántos euros cuestan en total?" },
    { lv: [4], k: [3, 9], m: [120, 999], c: N_("día", "días", "m", "📅"), it: N_("barra de pan", "barras de pan", "f", "🥖"), ub: "barras de pan cada día", t: "Una panadería hace {b} barras de pan cada día durante {a} días.", qq: "¿Cuántas barras de pan hace en total?" },
    { lv: [4], k: [3, 9], m: 365, c: N_("año", "años", "m", "📅"), it: N_("día", "días", "m", "☀️"), t: "La tortuga del zoo ha cumplido {a} años. Cada año tiene {b} días.", qq: "¿Cuántos días ha vivido, sin contar los años bisiestos?" },
    { lv: [4], k: [11, 40], m: 500, c: N_("paquete", "paquetes", "m", "📦"), it: N_("hoja", "hojas", "f", "📄"), t: "Han llegado al colegio {a} paquetes de folios. Cada paquete trae {b} hojas.", qq: "¿Cuántas hojas han llegado?" },
    { lv: [4], k: [3, 9], m: [120, 400], c: N_("viaje", "viajes", "m", "✈️"), it: N_("pasajero", "pasajeros", "m", "🧑"), ub: "pasajeros en cada viaje", t: "Un avión ha hecho {a} viajes. En cada viaje llevaba {b} pasajeros.", qq: "¿Cuántos pasajeros ha llevado en total?" }
  ];
  function gruposScene(sc, lvl) {
    const k = rr(sc.k, lvl), m = rr(sc.m, lvl), c = sc.c, it = sc.it;
    return { t: sc.t, q: sc.qq, v: { a: k, b: m }, u: { a: c.p, b: sc.ub || `${it.p} en cada ${c.s}` }, ops: ["×"], ans: k * m, au: it.p,
      dg: { k: "groups", n: k * m, g: k, q: m, unk: "total", c }, e: it.e, o: it };
  }

  // ---------- Plantillas ----------
  // Cada plantilla devuelve {t: texto con {a},{b}…, q: pregunta, v: valores, u: unidades de cada dato, ops, ans, au (unidad de la respuesta), dg (diagrama), e}
  const T = {};

  // CAMBIO: algo aumenta o disminuye
  T.cambio = lvl => {
    const [x, y, z] = addPair(lvl);
    const v = pk(lvl === 1 ? ["mas", "menos"] : lvl === 2 ? ["mas", "menos", "cuanto+", "cuanto-"] : ["mas", "menos", "cuanto+", "cuanto-", "inicio+", "inicio-"]);
    const sc = wantSc(lvl, z, .55) && pickSc(CAMBIO_SC, z);
    if (sc) return cambioScene(fillSc(sc), x, y, z, v);
    const o = pk(OBJ), g = G(o), A = pk(NAMES);
    const ganar = pk(o.t === "comida" ? ["ha comprado", "le han regalado", "ha traído de casa", "le ha dado su abuela"]
      : o.t === "natura" ? ["ha recogido", "ha encontrado", "le han regalado", "ha conseguido"]
      : ["ha ganado", "ha conseguido", "le han regalado", "ha encontrado", "ha comprado", "le ha dado su prima"]);
    const perder = FOOD.has(o.s) ? pk(["se ha comido", "ha regalado", "ha repartido", "ha compartido con sus amigos"])
      : pk(["ha regalado", "ha perdido", "le ha dado a su hermano", "ha prestado", "le ha dado a su amiga", "ha usado"]);
    const P = (t, q, vals, ops, ans, dg) => ({ t, q, v: vals, u: uAll(vals, o.p), ops, ans, au: o.p, dg, e: o.e, o });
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
    const [x, y, z] = addPair(lvl);
    const sc = wantSc(lvl, z, .5) && pickSc(COMB_SC, z);
    if (sc) return combScene(fillSc(sc), x, y, z);
    // colores solo para cosas de clase y juguetes (nada de plátanos morados); la fruta y la naturaleza, por tamaño
    const o = pk(OBJ), g = G(o), colorable = o.t === "cole" || o.t === "juego", pair = colorable ? pk(ADJ.filter(x => x[0][0] !== "grandes")) : ADJ.find(x => x[0][0] === "grandes"), a1 = adj(pair[0], o), a2 = adj(pair[1], o);
    const where = pk(o.t === "comida" ? ["En el frutero", "En la cesta de la merienda", "En la bandeja del comedor", "En la mesa de la cocina", "En la nevera"]
      : o.t === "natura" ? ["En la cesta de la excursión", "En el cubo de " + pk(NAMES), "En el rincón de la naturaleza", "En la caja del patio"]
      : ["En la caja de clase", "En la estantería", "Encima de la mesa", "En el rincón de juegos", "En la mochila de " + pk(NAMES), "En el armario del aula", "En la caja de " + pk(NAMES)]);
    const u = { a: o.p + " " + a1, b: o.p + " " + a2 };
    if (lvl >= 3 && colorable && Math.random() < .35) {      // tres partes (colores, con números pequeños)
      const w = R(Math.round(z * .2), Math.round(z * .5)); const cols = ADJ.filter(x => x[0][0] !== "grandes" && x !== pair && x[0][0] !== "blancos"), p3 = pk(cols), a3 = adj(p3[0], o);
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
    const [A, B] = two(); const [s, d, b] = addPair(lvl);   // b = s + d (A tiene más)
    const v = pk(lvl === 2 ? ["dif+", "dif-", "mas", "menos"] : ["dif+", "dif-", "mas", "menos", "ref+", "ref-"]);
    const sc = wantSc(lvl, b, .5) && pickSc(COMP_SC, b);
    if (sc) return compScene(sc, [s, d, b], v);
    const o = pk(OBJ), g = G(o);
    const C = (t, q, vals, ops, ans, unk) => ({ t, q, v: vals, u: uAll(vals, o.p), ops, ans, au: o.p,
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
    const [A, B] = two(); const [s, d, b] = addPair(lvl);
    const v = pk(lvl === 2 ? ["ganar", "quitar"] : ["ganar", "quitar", "si+", "si-", "si+r", "si-r"]);
    const sc = wantSc(lvl, b, .5) && pickSc(IGUAL_SC, b);
    if (sc) return igualScene(fillSc(sc), [s, d, b], v);
    const o = pk(OBJ), g = G(o);
    const I = (t, q, vals, ops, ans, unk, mode) => ({ t, q, v: vals, u: uAll(vals, o.p), ops, ans, au: o.p,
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
    if (reto) return repReto(lvl);
    const [k, q] = divPair(lvl), n = k * q;
    const ok = REP_SC.filter(s => s.lv.includes(lvl) && k >= s.k[0] && k <= s.k[1] && q >= s.q[0] && q <= s.q[1]);
    if (lvl >= 2 && ok.length && (n > PERS_MAX || Math.random() < .55)) return repScene(fillSc(pk(ok)), k, q);
    const o = pk(OBJ), g = G(o), c = contFor(o), A = pk(NAMES);
    const v = pk(lvl === 1 ? ["partes"] : ["partes", "grupos", "amigos"]);
    const each = "cada " + c.s;
    if (v === "partes") return { t: `${A} tiene {a} ${o.p}. ${cap(g.lo)} reparte en {b} ${c.p} y en ${each} pone ${g.mi}.`, q: `¿${g.cu} ${o.p} pone en ${each}?`,
      v: { a: n, b: k }, u: { a: o.p, b: c.p }, ops: [":"], ans: q, au: o.p, dg: { k: "groups", n, g: k, q, unk: "each", c }, e: o.e, o };
    if (v === "grupos") return { t: `Hay {a} ${o.p}. Se guardan en ${c.p} de {b} ${o.p} cada ${c.g === "f" ? "una" : "uno"}.`, q: `¿${c.g === "f" ? "Cuántas" : "Cuántos"} ${c.p} se llenan?`,
      v: { a: n, b: q }, u: { a: o.p, b: o.p + " en " + each }, ops: [":"], ans: k, au: c.p, dg: { k: "groups", n, g: k, q, unk: "groups", c }, e: o.e, o };
    return { t: `Hay {a} ${o.p} para {b} amigos. Se ${g.lo} reparten a partes iguales.`, q: `¿${g.cu} ${o.p} le tocan a cada amigo?`,
      v: { a: n, b: k }, u: { a: o.p, b: "amigos" }, ops: [":"], ans: q, au: o.p, dg: { k: "groups", n, g: k, q, unk: "each", c: N_("amigo", "amigos", "m", "🧒") }, e: o.e, o };
  };
  // Retos de división: con resto o redondeando hacia arriba
  function repReto(lvl) {
    if (Math.random() < .5) {
      const [k, q] = divPair(lvl), r = R(1, k - 1), n = k * q + r;
      if (n <= PERS_MAX) { const o = pk(OBJ.filter(x => x.t !== "natura")), g = G(o);
        return { t: `Hay {a} ${o.p} para {b} niños. Todos reciben ${g.mi} ${o.p}.`, q: `¿${g.cu} ${o.p} recibe cada niño? ¿${g.cu} sobran?`,
          v: { a: n, b: k }, u: { a: o.p, b: "niños" }, ops: [":"], ans: [q, r], al: ["Cada niño", "Sobran"], au: o.p, dg: { k: "groups", n, g: k, q, r, unk: "each", c: N_("niño", "niños", "m", "🧒") }, e: o.e, o }; }
      const o = pk(OBJ.filter(x => x.t === "comida" || x.t === "cole")), g = G(o);
      return { t: `Un almacén tiene {a} ${o.p} y ${g.lo} reparte a partes iguales entre {b} tiendas.`, q: `¿${g.cu} ${o.p} recibe cada tienda? ¿${g.cu} sobran?`,
        v: { a: n, b: k }, u: { a: o.p, b: "tiendas" }, ops: [":"], ans: [q, r], al: ["Cada tienda", "Sobran"], au: o.p, dg: { k: "groups", n, g: k, q, r, unk: "each", c: N_("tienda", "tiendas", "f", "🏪") }, e: o.e, o };
    }
    // hacen falta más grupos para que quepan todos
    const big = lvl >= 4, veh = big ? N_("autobús", "autobuses", "m", "🚌") : pk([N_("furgoneta", "furgonetas", "f", "🚐"), N_("barca", "barcas", "f", "🛶"), N_("mesa", "mesas", "f", "🪑")]);
    const k = big ? R(20, 60) : veh.s === "furgoneta" ? R(7, 9) : veh.s === "barca" ? R(3, 6) : R(4, 8), q = big ? R(3, 20) : R(2, 12), r = R(1, k - 1), total = q * k + r;
    const t = big ? `Al festival de teatro escolar van {a} alumnos. En cada autobús caben {b} alumnos.` : veh.s === "mesa" ? `En el comedor hay {a} alumnos. En cada mesa caben {b} alumnos.` : `Van de excursión {a} alumnos. En cada ${veh.s} caben {b} alumnos.`;
    return { t, q: `¿${veh.g === "f" ? "Cuántas" : "Cuántos"} ${veh.p} hacen falta para que ${veh.s === "mesa" ? "se sienten" : "vayan"} todos?`,
      v: { a: total, b: k }, u: { a: "alumnos", b: "alumnos en cada " + veh.s }, ops: [":"], ans: q + 1, au: veh.p,
      dg: { k: "groups", n: total, g: q + 1, q: k, r, unk: "groups", c: veh, round: true }, e: "🧒", o: ALU };
  }

  // GRUPOS IGUALES (multiplicación)
  function mulPair(lvl) {
    if (lvl === 2) return [R(2, 5), pk([2, 5, 10])];
    if (lvl === 3) return Math.random() < .6 ? [R(2, 9), R(2, 9)] : [R(2, 9), R(11, 99)];
    return Math.random() < .5 ? [R(11, 40), R(12, 99)] : [R(3, 9), R(120, 999)];
  }
  T.grupos = lvl => {
    const ok = GRUPOS_SC.filter(s => s.lv.includes(lvl)); const [k, m] = mulPair(lvl);
    if (ok.length && (k * m > 200 || Math.random() < .65)) return gruposScene(fillSc(pk(ok)), lvl);
    const o = pk(OBJ), g = G(o), c = contFor(o);
    return { t: `Hay {a} ${c.p}. En cada ${c.s} hay {b} ${o.p}.`, q: `¿${g.cu} ${o.p} hay en total?`, v: { a: k, b: m }, u: { a: c.p, b: o.p + " en cada " + c.s },
      ops: ["×"], ans: k * m, au: o.p, dg: { k: "groups", n: k * m, g: k, q: m, unk: "total", c }, e: o.e, o };
  };

  // RETOS de dos pasos
  T.reto = lvl => {
    const [A, B] = two(); const v = pk(lvl >= 4 ? ["cambio2", "parte3", "compra", "reparto", "vuelta", "ahorro", "bus", "dos", "quitarep"] : ["cambio2", "parte3", "compra", "vuelta", "ahorro", "bus", "dos", "quitarep"]);
    const st = (...s) => ({ k: "steps", steps: s });
    if (v === "cambio2") { const [a0, a1, a2] = addPair(lvl), c = R(Math.max(1, Math.round(a2 * .1)), Math.round(a2 * .6));
      const sc0 = wantSc(lvl, a2, .6) && pickSc(CAMBIO_SC, a2);
      if (sc0) { const sc = fillSc(sc0), o = sc.o, g = G(o), [s0, s1] = sc.s || ["había", "hay"];
        return { t: fixPrep(`${cap(sc.l)} ${s0} {a} ${o.p}. ${cap(sc.up[0].replace("{n}", "{b}"))}. Después, ${sc.dn[0].replace("{n}", "{c}").replace("en una ", "en otra ").replace("la última partida", "la siguiente partida")}.`), q: fixPrep(`¿${g.cu} ${o.p} ${s1} ahora ${sc.l}?`),
          v: { a: a0, b: a1, c }, u: uAll({ a: 1, b: 1, c: 1 }, o.p), ops: ["+", "−"], ans: a2 - c, au: o.p, dg: st([a0, "+", a1, a2], [a2, "−", c, a2 - c]), e: o.e, o }; }
      const o = pk(OBJ), g = G(o);
      return { t: `${A} tenía {a} ${o.p}. ${B} le regala {b} ${o.p}. Después, ${A} le da {c} ${o.p} a su hermano.`, q: `¿${g.cu} ${o.p} tiene ${A} ahora?`,
        v: { a: a0, b: a1, c }, u: uAll({ a: 1, b: 1, c: 1 }, o.p), ops: ["+", "−"], ans: a2 - c, au: o.p, dg: st([a0, "+", a1, a2], [a2, "−", c, a2 - c]), e: o.e, o }; }
    if (v === "parte3") { const tot = lvl >= 4 ? R(20, 99) * 100 : R(12, 99) * 10; const p1 = R(Math.round(tot * .2), Math.round(tot * .4)), p2 = R(Math.round(tot * .15), Math.round(tot * .35));
      const ctx = pk([[TAP, "En la recogida solidaria hay {a} tapones."], [N_("camiseta", "camisetas", "f", "👕"), "Una fábrica ha hecho {a} camisetas."],
        ...(tot <= 999 ? [[N_("flor", "flores", "f", "🌸"), "En el vivero hay {a} flores."]] : []), ...(tot <= 9999 ? [[N_("coche", "coches", "m", "🚗"), "En el aparcamiento del centro comercial hay {a} coches."]] : [])]);
      const o = ctx[0], g = G(o), pair = pk(ADJ.filter(x => x[0][0] !== "grandes"));
      return { t: `${ctx[1]} {b} son ${adj(pair[0], o)}, {c} son ${adj(pair[1], o)} y el resto son de otros colores.`, q: `¿${g.cu} ${o.p} son de otros colores?`,
        v: { a: tot, b: p1, c: p2 }, u: { a: o.p, b: o.p + " " + adj(pair[0], o), c: o.p + " " + adj(pair[1], o) }, ops: ["+", "−"], ans: tot - p1 - p2, au: o.p,
        dg: st([p1, "+", p2, p1 + p2], [tot, "−", p1 + p2, tot - p1 - p2]), e: o.e, o }; }
    if (v === "compra") { const it = pk([["cuadernos", "un estuche", "uno"], ["bocadillos", "un zumo", "uno"], ["entradas", "un programa", "una"], ["camisetas", "una gorra", "una"]]);
      const n = R(2, lvl >= 4 ? 12 : 6), p = R(2, lvl >= 4 ? 25 : 9), x = R(1, lvl >= 4 ? 30 : 10);
      return { t: `${A} compra {a} ${it[0]} de {b} euros cada ${it[2]} y ${it[1]} de {c} euros.`, q: `¿Cuántos euros gasta en total?`,
        v: { a: n, b: p, c: x }, u: { a: it[0], b: "euros cada " + it[2], c: "euros" }, ops: ["×", "+"], ans: n * p + x, au: "euros",
        dg: st([n, "×", p, n * p], [n * p, "+", x, n * p + x]), e: "💶", o: EUR }; }
    if (v === "vuelta") { const it = pk([["entradas de cine", "cada una"], ["cuadernos", "cada uno"], ["libros", "cada uno"], ["camisetas", "cada una"], ["balones", "cada uno"]]);
      const n = lvl >= 4 ? R(3, 9) : R(2, 6), pr = lvl >= 4 ? R(11, 50) : R(2, 9), tot = n * pr, bill = [10, 20, 50, 100, 200, 500].find(b => b > tot);
      return { t: `${A} compra {a} ${it[0]} a {b} euros ${it[1]}. Paga con un billete de {c} euros.`, q: `¿Cuántos euros le devuelven?`,
        v: { a: n, b: pr, c: bill }, u: { a: it[0], b: "euros " + it[1], c: "euros" }, ops: ["×", "−"], ans: bill - tot, au: "euros",
        dg: st([n, "×", pr, tot], [bill, "−", tot, bill - tot]), e: "💶", o: EUR }; }
    if (v === "ahorro") { const w = lvl >= 4 ? R(11, 60) : R(2, 9), s = lvl >= 4 ? R(11, 40) : R(3, 9), tot = w * s, c = R(Math.max(1, Math.round(tot * .2)), Math.round(tot * .8));
      return { t: `${A} ahorra {a} euros cada semana durante {b} semanas. Después, se gasta {c} euros en ${pk(["un libro", "un regalo para su madre", "una mochila nueva", "unas zapatillas", "un juego de mesa"])}.`, q: `¿Cuántos euros le quedan?`,
        v: { a: w, b: s, c }, u: { a: "euros cada semana", b: "semanas", c: "euros" }, ops: ["×", "−"], ans: tot - c, au: "euros",
        dg: st([w, "×", s, tot], [tot, "−", c, tot - c]), e: "💶", o: EUR }; }
    if (v === "bus") { const big = lvl >= 4, a = big ? R(150, 600) : R(15, 40), b = big ? R(20, 200) : R(3, 15), c = R(big ? 20 : 3, a + b - (big ? 50 : 5));
      return { t: big ? `Un tren sale con {a} viajeros. En la primera estación suben {b} viajeros y en la segunda se bajan {c} viajeros.` : `En el autobús van {a} viajeros. En la primera parada suben {b} viajeros y en la segunda se bajan {c} viajeros.`,
        q: big ? `¿Cuántos viajeros lleva ahora el tren?` : `¿Cuántos viajeros van ahora en el autobús?`, v: { a, b, c }, u: uAll({ a, b, c }, "viajeros"), ops: ["+", "−"], ans: a + b - c, au: "viajeros",
        dg: st([a, "+", b, a + b], [a + b, "−", c, a + b - c]), e: "🧑", o: VIA }; }
    if (v === "dos") { const [s, d, b] = addPair(lvl), sc = pickSc(COMP_SC.filter(x => !x.town), b);
      const o = sc ? sc.o : pk(OBJ), g = G(o), vb = sc ? sc.vb : "tiene", post = sc ? sc.post : "", vbp = vb.replace(/^ha /, "han ").replace(/^tiene$/, "tienen");
      if (Math.random() < .5) return { t: `${A} ${vb} {a} ${o.p}${post}. ${B} ${vb} {b} ${o.p} más que ${A}.`, q: `¿${g.cu} ${o.p} ${vbp} entre los dos?`,
        v: { a: s, b: d }, u: uAll({ a: 1, b: 1 }, o.p), ops: ["+", "+"], ans: s + b, au: o.p, dg: st([s, "+", d, b], [s, "+", b, s + b]), e: o.e, o };
      return { t: `${A} ${vb} {a} ${o.p}${post}. ${B} ${vb} {b} ${o.p} menos que ${A}.`, q: `¿${g.cu} ${o.p} ${vbp} entre los dos?`,
        v: { a: b, b: d }, u: uAll({ a: 1, b: 1 }, o.p), ops: ["−", "+"], ans: b + s, au: o.p, dg: st([b, "−", d, s], [b, "+", s, b + s]), e: o.e, o }; }
    if (v === "quitarep") { const big = lvl >= 4, k = big ? R(11, 25) : R(2, 9), q = big ? R(10, 99) : R(3, 20), lost = big ? R(20, 500) : R(2, 30), a = k * q + lost;
      const ctx = big ? pk([[KG("naranjas", "🍊"), "La cooperativa ha recogido {a} kilos de naranjas. {b} kilos estaban estropeados. El resto se reparte en {c} camiones con la misma carga.", "¿Cuántos kilos de naranjas lleva cada camión?", "camiones"],
          [LIB, "Una editorial tenía {a} libros. Ha vendido {b} libros en la feria. Los demás los reparte a partes iguales entre {c} librerías.", "¿Cuántos libros recibe cada librería?", "librerías"]])
        : pk([[N_("lápiz", "lápices", "m", "✏️"), "En el armario de clase había {a} lápices. Se han roto {b} lápices. Los demás se reparten en {c} mesas, los mismos en cada mesa.", "¿Cuántos lápices hay en cada mesa?", "mesas"],
          [N_("galleta", "galletas", "f", "🍪"), "Para la merienda había {a} galletas. Se han roto {b} galletas. Las demás se reparten entre {c} niños, las mismas para cada uno.", "¿Cuántas galletas le tocan a cada niño?", "niños"]]);
      const o = ctx[0];
      return { t: ctx[1], q: ctx[2], v: { a, b: lost, c: k }, u: { a: o.p, b: o.p, c: ctx[3] }, ops: ["−", ":"], ans: q, au: o.p, dg: st([a, "−", lost, k * q], [k * q, ":", k, q]), e: o.e, o }; }
    const o = pk(OBJ), g = G(o), k = R(3, 8), q = R(5, 40), extra = R(2, 30);
    return { t: `En el almacén hay {a} ${o.p} y llegan {b} más. Se reparten en {c} cajas iguales.`, q: `¿${g.cu} ${o.p} van en cada caja?`,
      v: { a: k * q - extra, b: extra, c: k }, u: { a: o.p, b: o.p, c: "cajas" }, ops: ["+", ":"], ans: q, au: o.p,
      dg: st([k * q - extra, "+", extra, k * q], [k * q, ":", k, q]), e: o.e, o };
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
  // En la resta y la división el orden importa (no son conmutativas): primero el total o lo que se reparte
  const [ordA, , ordB] = opNums(p);
  const reversed = () => { if (sel.length !== 1 || !["−", ":"].includes(sel[0]) || sel[0] !== p.ops[0]) return false;
    const vs = picked.map(k => p.v[k]), ia = vs.indexOf(ordA), ib = vs.indexOf(ordB); return ordA !== ordB && ia >= 0 && ib >= 0 && ib < ia; };
  function paintExpr() { if (!exEl) return;
    if (sel.length === 1 && sel[0] && picked.length >= 2) exEl.textContent = picked.map(k => fmt(p.v[k])).join(` ${sel[0]} `) + " = ?";
    else exEl.textContent = "";
    exEl.classList.toggle("bad", reversed()); }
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
    const opsOk = L1 || sel.join() === p.ops.join();   // también el orden de las operaciones en los retos
    if (opsOk && reversed()) {      // números al revés: 36 − 84 o 4 : 84
      tries++; if (S.pending) S.pending.tries = tries;
      const msg = sel[0] === "−" ? `En la resta, primero va el número mayor: ${fmt(ordA)} menos ${fmt(ordB)}` : `En la división, primero va lo que se reparte: ${fmt(ordA)} entre ${fmt(ordB)}`;
      exEl.classList.remove("shake"); void exEl.offsetWidth; exEl.classList.add("shake");
      toast(msg.replace(" menos ", " − ").replace(" entre ", " : ")); speak([{ t: msg }]);
      if (tries >= 3) { locked = true; record("mates", lvl, it.key, tries + 1, 0, performance.now() - t0, it.act); setTimeout(() => explain(p, ctx, false, false), 1400); }
      return; }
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
    <div class="xp-steps${exprs.length > 1 ? " two" : ""}">
      <section class="xp s1"><h4>1 · Datos</h4><div class="m-chips">${Object.keys(p.v).map(k => `<span class="m-chip">${fmt(p.v[k])} ${esc(MATES.unitFor(p, p.v[k], p.u[k]))}</span>`).join("")}</div></section>
      <section class="xp s2"><h4>2 · Lo dibujamos <span class="xunit">${d.k === "groups" && d.c && d.unk !== "groups" ? `${d.c.e} ${esc(d.c.p)} · ` : ""}${p.e} ${esc(d.k === "groups" && d.unk === "groups" ? (p.o && p.o.p || "") : p.au)}</span></h4><div class="xp-dg" data-dg>${diagram(p, small)}</div></section>
      <section class="xp s3"><h4>3 · Operación</h4><div class="xp-ops">${exprs.map((s, i) => `<div class="xp-expr" data-ex="${i}">${fmt(s[0])} ${s[1]} ${fmt(s[2])} = <span class="xp-r">?</span></div>`).join("")}</div></section>
      <section class="xp s4"><h4>4 · Resuelvo</h4><div class="xp-cols">${exprs.map((s, i) => `<div class="xp-col" data-col="${i}">${blocksFit(lvl, s) ? `<div class="xp-dg xp-blk" data-blk data-pace="slow">${blocks(s[0], s[1], s[2])}</div>` : ""}${column(s[0], s[1], s[2])}</div>`).join("")}</div></section>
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
    for (let i = 0; i < exprs.length; i++) { const c = root.querySelector(`[data-col="${i}"]`), s = exprs[i], bk = c.querySelector("[data-blk]");
      if (bk) { bk.innerHTML = blocks(s[0], s[1], s[2]); await Promise.all([sayWait(blocksSay(s[0], s[1], s[2])), animateDiagram(bk, alive)]); if (!alive()) return; await sleep(300); }
      c.classList.add("go"); await animateColumn(c); if (!alive()) return;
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
  const xin = n => `<span class="xg-in" style="--c:${n <= 5 ? Math.max(n, 1) : Math.ceil(n / 2)}">`;   // objetos dentro del recipiente, en filas ordenadas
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
    return `<div class="xcmp"><div><b>${esc(A)}</b><div class="xb">${seg(d.big, lab(d.big, d.unk === "big"), "c1", d.big, 1)}</div><span></span></div>
      <div><b>${esc(B)}</b><div class="xb">${seg(d.small, lab(d.small, d.unk === "small"), "c2", d.big, 2)}${seg(d.diff, diffL, "diff", d.big, 3, "a-pop blink")}</div><span></span></div></div>`;
  }
  if (d.k === "groups") {
    const n = d.g, big = n > 10, idx = big ? [0, 1, 2, n - 1] : Array.from({ length: n }, (_, i) => i);
    const ql = lab(d.q, d.unk === "each"), cont = d.c ? d.c.p : "grupos", cs = d.c ? d.c.s : "grupo", ce = d.c ? d.c.e : "📦";
    if (small && !d.round && d.q * n <= 30) {
      if (d.unk === "each") {      // repartir: de uno en uno y por turnos; luego se cuenta lo que hay en un plato
        const per = Array.from({ length: n }, (_, i) => Array.from({ length: d.q }, (_, j) => it(`a-drop${i === 0 ? " cnt0" : ""}`, "", `data-a="${2 + j * n + i}"`)));
        const after = 2 + d.q * n; let k = 0;
        const boxes = per.map(items => `<div class="xg"><span class="emoji">${ce}</span>${xin(d.q)}${items.join("").replace(/ cnt0"/g, () => ` a-count" data-k="${++k}" data-cnt="${after + k - 1}"`)}</span></div>`).join("");
        const rem = d.r ? `<div class="xg left a-pop" data-a="${after}"><span>Sobran</span>${xin(d.r)}${many(d.r, "")}</span></div>` : "";
        return `<div class="xgroups a-pop" data-a="1">${boxes}${rem}</div><div class="xlab a-pop" data-a="${after + d.q}">${ql} en cada ${esc(cs)}${d.r ? ` · sobran ${f(d.r)}` : ""}</div>`;
      }
      if (d.unk === "total") {     // grupos iguales: aparecen, se juntan y se cuentan de tanto en tanto
        const boxes = Array.from({ length: n }, (_, i) => `<div class="xg a-pop" data-a="${i + 1}"><span class="emoji">${ce}</span>${xin(d.q)}${Array.from({ length: d.q }, (_, j) => it(j === d.q - 1 ? "cnt" : "", "", j === d.q - 1 ? `data-k="${d.q * (i + 1)}"` : "")).join("")}</span></div>`).join("");
        const c = counted(`<div class="xgroups">${boxes}</div>`, n + 1);
        return `${c.html}<div class="xlab a-pop" data-a="${c.next}">${f(n)} ${esc(cont)} de ${f(d.q)} ${esc(p.au)} · Total: ${lab(d.n, true)}</div>`;
      }
      // ¿cuántos grupos?: se van llenando bolsas de q en q y se cuentan las bolsas
      const boxes = Array.from({ length: n }, (_, i) => `<div class="xg a-pop cnt" data-k="${i + 1}" data-a="${i + 1}"><span class="emoji">${ce}</span>${xin(d.q)}${many(d.q, "")}</span></div>`).join("");
      return `<div class="xgroups">${boxes.replace(/ cnt"/g, ' a-count"')}</div><div class="xlab a-pop" data-a="${n + 1}">${lab(n, true)} ${esc(cont)}</div>`;
    }
    // barras: el total se parte en trozos iguales (o los grupos se juntan si es multiplicar)
    const mult = d.unk === "total";
    const pieces = idx.map((i, j) => `${big && j === 3 ? `<div class="xs dots a-pop" data-a="${mult ? 2 + j : 3}" style="flex:.6"><span>…</span></div>` : ""}<div class="xs c${(j % 3) + 1} ${mult ? "a-slide" : "a-pop"} ${d.round && i === n - 1 ? "part" : ""}" data-a="${mult ? 1 + j : 3}" style="flex:${d.round && i === n - 1 ? Math.max(.35, d.r / d.q) : 1}"><span><i class="xse">${ce}</i>${d.round && i === n - 1 ? f(d.r) : ql}</span></div>`).join("");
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
      else if (op === "×") bar = `<div class="xb split">${Array.from({ length: Math.min(x, 6) }, (_, j) => `<div class="xs c${(j % 3) + 1} a-slide" data-a="${A + (j ? 1 : 0)}" style="flex:1"><span>${f(y)}</span></div>`).join("")}${x > 6 ? `<div class="xs dots a-pop" data-a="${A + 1}" style="flex:.6"><span>…</span></div>` : ""}</div>`;
      else bar = `<div class="xb split">${Array.from({ length: Math.min(y, 6) }, (_, j) => `<div class="xs c${(j % 3) + 1} a-pop" data-a="${A + 1}" style="flex:1"><span>${q}</span></div>`).join("")}</div>`;
      return `<div class="xstepb"><div class="xstep-h a-pop" data-a="${A}"><b>${i + 1}.º</b> ${f(x)} ${op} ${f(y)} = ${q}</div>${bar}</div>`; };
    return `<div class="xsteps">${d.steps.map(row).join("")}</div>`;
  }
  return "";
}
// Reproduce la animación del dibujo, paso a paso
async function animateDiagram(el, alive) {
  const steps = [...new Set([...el.querySelectorAll("[data-a],[data-leave],[data-merge],[data-cnt]")].flatMap(e => [+e.dataset.a || 0, +e.dataset.leave || 0, +e.dataset.merge || 0, +e.dataset.cnt || 0]))].filter(Boolean).sort((a, b) => a - b);
  const slow = el.dataset.pace === "slow", fast = !slow && el.querySelectorAll("[data-a]:not(.a-count)").length > 14;   // los bloques van despacio: cada paso es una idea
  for (const n of steps) { if (!alive()) return;
    const now = [...el.querySelectorAll(`[data-a="${n}"]`)];
    now.forEach(e => e.classList.add("go"));
    el.querySelectorAll(`[data-leave="${n}"]`).forEach(e => { e.classList.add("leave"); if (e.classList.contains("vanish")) setTimeout(() => { e.style.display = "none"; }, 850); });   // «vanish»: se va y deja su sitio libre
    el.querySelectorAll(`[data-merge="${n}"]`).forEach(e => e.classList.add("merged"));
    const cnt = [...el.querySelectorAll(`[data-cnt="${n}"]`)]; cnt.forEach(e => e.classList.add("counted"));
    const counting = (now.length && now.every(e => e.classList.contains("a-count"))) || cnt.length;
    await sleep(slow ? 1150 : counting ? 420 : el.querySelector(`[data-merge="${n}"]`) ? 1100 : fast ? 260 : 750); }
}
// La «?» se convierte en el resultado; los números grandes suben contando hasta su valor
function revealAnswers(el) { el.querySelectorAll("[data-ans]").forEach(e => { const fin = e.dataset.ans, v = +fin.replace(/\./g, ""); e.classList.add("solved");
  if (!(v > 20)) { e.textContent = fin; return; }
  const t0 = performance.now(), dur = 900; const step = t => { const k = Math.min(1, (t - t0) / dur); e.textContent = k < 1 ? MATES.fmt(Math.round(v * (1 - Math.pow(1 - k, 3)))) : fin; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }); }
/* Bloques de base 10 (decenas y unidades) en 1.º y 2.º: se ve por qué «me llevo una» al sumar
   y por qué «cambio una decena por diez unidades» al restar. Se animan como el dibujo (data-a / data-leave). */
function blocksFit(lvl, s) { return lvl === 2 && (s[1] === "+" || s[1] === "−") && s[0] < 100 && s[2] < 100 && s[3] < 100 && Math.max(s[0], s[2]) >= 10; }
function blocks(a, op, b) {
  const T = n => Math.floor(n / 10), U = n => n % 10, many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const rod = (cls, at, extra = "") => `<i class="rod ${cls} a-pop" data-a="${at}" ${extra}></i>`;
  const cube = (cls, at, extra = "") => `<i class="cube ${cls} a-pop" data-a="${at}" ${extra}></i>`;
  const row = (lab, tens, units, cls = "") => `<div class="bk-row ${cls}"><b class="bk-l">${lab}</b><div class="bk-t">${tens}</div><div class="bk-u">${units}</div></div>`;
  const head = `<div class="bk-row bk-h"><b class="bk-l"></b><div class="bk-t">Decenas</div><div class="bk-u">Unidades</div></div>`;
  const note = (txt, at) => `<div class="bk-note a-pop" data-a="${at}">${txt}</div>`;
  if (op === "+") {
    const r = a + b, carry = U(a) + U(b) >= 10, tA = carry ? 7 : 5, units = [...Array(U(a)).fill("c1"), ...Array(U(b)).fill("c2")];
    const resU = units.map((c, i) => cube(c + (carry && i < 10 ? " vanish" : ""), c === "c1" ? 3 : 4, carry && i < 10 ? 'data-leave="5"' : "")).join("");
    const resT = (carry ? rod("c3 carry", 6) : "") + many(T(a), () => rod("c1", tA)) + many(T(b), () => rod("c2", tA + 1));
    return `<div class="xblk">${head}
      ${row(`<span class="a-pop" data-a="1">${a}</span>`, many(T(a), () => rod("c1", 1)), many(U(a), () => cube("c1", 1)))}
      ${row(`<span class="a-pop" data-a="2">+ ${b}</span>`, many(T(b), () => rod("c2", 2)), many(U(b), () => cube("c2", 2)))}
      ${row(`<span class="a-pop" data-a="${tA + 2}">= ${r}</span>`, resT, resU, "bk-res")}
      ${carry ? note("10 unidades = 1 decena", 6) : ""}</div>`;
  }
  const r = a - b, borrow = U(a) < U(b), s0 = borrow ? 5 : 3;
  const rodsA = Array.from({ length: T(a) }, (_, i) => i === T(a) - 1 && borrow ? 'data-leave="3"' : i >= T(a) - (borrow ? 1 : 0) - T(b) ? `data-leave="${s0 + 1}"` : "");
  const cubesA = [...Array(U(a)).fill(["c1", 1]), ...(borrow ? Array(10).fill(["c3", 4]) : [])];
  const nU = cubesA.length;
  return `<div class="xblk">${head}
    ${row(`<span class="a-pop" data-a="1">${a}</span>`, rodsA.map(x => rod(x === 'data-leave="3"' ? "c1 vanish" : "c1", 1, x)).join(""), cubesA.map(([c, at], i) => cube(c, at, i >= nU - U(b) ? `data-leave="${s0}"` : "")).join(""))}
    ${row(`<span class="a-pop" data-a="2">− ${b}</span>`, many(T(b), () => rod("gh", 2)), many(U(b), () => cube("gh", 2)), "bk-take")}
    ${row(`<span class="a-pop" data-a="${s0 + 3}">= ${r}</span>`, many(T(r), () => rod("c1", s0 + 2)), many(U(r), () => cube("c1", s0 + 2)), "bk-res")}
    ${borrow ? note("1 decena = 10 unidades", 4) : ""}</div>`;
}
function blocksSay(a, op, b) {
  const U = n => n % 10;
  if (op === "+") return U(a) + U(b) >= 10 ? `Juntamos las unidades: ${U(a)} y ${U(b)} son ${U(a) + U(b)}. Con diez unidades hacemos una decena, y nos llevamos una. Después juntamos las decenas.` : `Juntamos las unidades y después las decenas.`;
  return U(a) < U(b) ? `No podemos quitar ${U(b)} unidades de ${U(a)}. Cambiamos una decena por diez unidades, y ya podemos quitar. Después quitamos las decenas.` : `Quitamos primero las unidades y después las decenas.`;
}
/* Cuenta en vertical (suma, resta y multiplicación) y división en «galera» */
function column(a, op, b) {
  if (op === "×" && b > a) [a, b] = [b, a];   // en vertical, el número largo arriba: 344 × 33 (dos filas), no 33 × 344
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
