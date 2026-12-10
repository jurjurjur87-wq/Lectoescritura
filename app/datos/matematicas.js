"use strict";
/* Contenidos de matemáticas: nombres, objetos y escenarios de los problemas.
   Solo contenido: se puede revisar o ampliar sin tocar la programación. Cada lista se usa en
   mates.js con el mismo nombre (DATOS_MATES.NOMBRE). Si se cambia la forma de una entrada
   (número de elementos, orden), hay que mirar cómo la usa ese archivo. */
const DATOS_MATES = {
  NAMES: ["Lucía", "Mateo", "Aisha", "Hugo", "Martina", "Omar", "Carla", "Leo", "Nerea", "Iván", "Sara", "Pablo", "Lola", "Daniel",
    "Elena", "Youssef", "Valeria", "Bruno", "Noa", "Adrián", "Zoe", "Samuel", "Irene", "Marcos", "Inés", "Rayan", "Alba", "Diego", "Fátima", "Álex",
    "Carmen", "Rubén", "Yasmín", "Gabriel", "Julia", "Hamza", "Paula", "Nico", "Manuel", "Rocío", "Antonio", "Lucas", "Sofía", "Mohamed", "Ainhoa",
    "Salma", "Jorge", "Vega", "Iker", "Lina", "Marta", "Ismael", "Chloe", "Pedro", "Maya", "Adam", "Celia", "Thiago", "Laia", "Darío",
    "Amira", "Joel", "Olivia", "Sergio", "Nour", "Raquel", "Enzo", "Ariadna", "Ibrahim", "Triana", "Abril"],

  OBJ: [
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
  ],

  CONT_ALL: {
    bolsa: { s: "bolsa", p: "bolsas", g: "f", e: "🛍️" }, caja: { s: "caja", p: "cajas", g: "f", e: "📦" }, cesta: { s: "cesta", p: "cestas", g: "f", e: "🧺" },
    plato: { s: "plato", p: "platos", g: "m", e: "🍽️" }, bote: { s: "bote", p: "botes", g: "m", e: "🫙" }, mesa: { s: "mesa", p: "mesas", g: "f", e: "🪑" },
    estuche: { s: "estuche", p: "estuches", g: "m", e: "👝" }, bandeja: { s: "bandeja", p: "bandejas", g: "f", e: "🍱" }, cubo: { s: "cubo", p: "cubos", g: "m", e: "🪣" },
    sobre: { s: "sobre", p: "sobres", g: "m", e: "✉️" }, tarro: { s: "tarro", p: "tarros", g: "m", e: "🫙" }, estante: { s: "estante", p: "estantes", g: "m", e: "🗄️" }
  },

  CONT_BY: { cole: ["caja", "bote", "estuche", "mesa", "bolsa", "estante"], juego: ["caja", "bolsa", "cesta", "sobre"], comida: ["plato", "bolsa", "cesta", "bandeja", "caja"], natura: ["cesta", "cubo", "tarro", "caja", "bolsa"] },

  ADJ: [[["rojos", "rojas"], ["azules", "azules"]], [["verdes", "verdes"], ["amarillos", "amarillas"]], [["grandes", "grandes"], ["pequeños", "pequeñas"]],
    [["blancos", "blancas"], ["negros", "negras"]], [["morados", "moradas"], ["grises", "grises"]]],

  COLORS: [["roj", "#E53935", -35], ["azul", "#1E88E5", 185], ["verde", "#43A047", 85], ["amarill", "#FDD835", 8], ["morad", "#8E24AA", 245],
  ["blanc", "#F4F4F4", null], ["negr", "#37474F", null], ["gris", "#9E9E9E", null]]
};
