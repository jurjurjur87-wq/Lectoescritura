"use strict";
/* Contenidos de la tienda, el reloj, las rutinas y la encuesta de la clase.
   Solo contenido: se puede revisar o ampliar sin tocar la programación. Cada lista se usa en
   nuevas.js con el mismo nombre (DATOS_NUEVAS1.NOMBRE). Si se cambia la forma de una entrada
   (número de elementos, orden), hay que mirar cómo la usa ese archivo. */
const DATOS_NUEVAS1 = {
  PRODUCTS: [["la manzana", "🍎", 20, 90], ["el pan", "🥖", 50, 150], ["el zumo", "🧃", 60, 200], ["el lápiz", "✏️", 30, 150], ["el cuaderno", "📒", 100, 400],
    ["el osito", "🧸", 500, 1500], ["el balón", "⚽", 600, 2000], ["el helado", "🍦", 100, 350], ["el libro", "📚", 500, 1800], ["las pinturas", "🎨", 200, 900],
    ["la pelota", "🥎", 150, 600], ["el yogur", "🥛", 40, 150], ["el plátano", "🍌", 20, 80], ["la mochila", "🎒", 1000, 3000], ["los cromos", "🃏", 100, 300], ["el coche de juguete", "🚗", 300, 1200]],

  ROUTINE: [["levantarse", "⏰", "mañana"], ["desayunar", "🥣", "mañana"], ["ir al cole", "🏫", "mañana"], ["merendar", "🥪", "tarde"], ["jugar en el parque", "🛝", "tarde"],
    ["cenar", "🍲", "noche"], ["dormir", "😴", "noche"], ["bañarse", "🛁", "noche"]],

  THEMES: [
    { q: "¿Cuál es tu fruta favorita?", t: "frutas", o: [["manzana", "🍎"], ["plátano", "🍌"], ["naranja", "🍊"], ["fresa", "🍓"]] },
    { q: "¿Qué mascota te gusta más?", t: "mascotas", o: [["perro", "🐶"], ["gato", "🐱"], ["pez", "🐟"], ["conejo", "🐰"]] },
    { q: "¿Cómo vienes al cole?", t: "transporte", o: [["andando", "🚶"], ["autobús", "🚌"], ["coche", "🚗"], ["bici", "🚲"]] },
    { q: "¿Cuál es tu estación favorita?", t: "estaciones", o: [["primavera", "🌸"], ["verano", "☀️"], ["otoño", "🍂"], ["invierno", "⛄"]] },
    { q: "¿Qué deporte te gusta más?", t: "deportes", o: [["fútbol", "⚽"], ["baloncesto", "🏀"], ["natación", "🏊"], ["tenis", "🎾"]] },
    { q: "¿Qué merienda prefieres?", t: "meriendas", o: [["bocadillo", "🥪"], ["fruta", "🍇"], ["yogur", "🥛"], ["galletas", "🍪"]] }
  ]
};
