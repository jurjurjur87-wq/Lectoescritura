"use strict";
/* Contenidos del cuento de elegir y el detective de palabras.
   Solo contenido: se puede revisar o ampliar sin tocar la programación. Cada lista se usa en
   nuevas3.js con el mismo nombre (DATOS_NUEVAS3.NOMBRE). Si se cambia la forma de una entrada
   (número de elementos, orden), hay que mirar cómo la usa ese archivo. */
const DATOS_NUEVAS3 = {
  STORIES: [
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
  ]
};
