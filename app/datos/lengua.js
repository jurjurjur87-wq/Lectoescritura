"use strict";
/* Contenidos de lengua: textos, cuentos, vocabulario, ortografía y gramática.
   Solo contenido: se puede revisar o ampliar sin tocar la programación. Cada lista se usa en
   lengua.js con el mismo nombre (DATOS_LENGUA.NOMBRE). Si se cambia la forma de una entrada
   (número de elementos, orden), hay que mirar cómo la usa ese archivo. */
const DATOS_LENGUA = {
  LETRAS_PARECIDAS: { b: "dpq", d: "bpq", p: "bdq", q: "bdp", m: "nwu", n: "mhu", u: "nvw", a: "oeg", e: "ca", i: "lj", l: "it", f: "t", t: "fl", g: "qy", h: "nk", v: "uwy", s: "z", o: "ac", c: "eo", r: "n", y: "gv", j: "il", k: "h", x: "z", z: "s", w: "vm", "ñ": "n" },

  LOOK: { b: "d", d: "b", p: "q", q: "p", m: "n", n: "m", u: "n", a: "o", o: "a", e: "c", c: "e", i: "l", l: "i", f: "t", t: "f", h: "n", v: "u", r: "n", g: "q", s: "z", z: "s", j: "i", y: "v", ñ: "n", k: "h", x: "y", w: "v" },

  MIX: [["b", "d", "p", "q"], ["m", "n", "u"], ["f", "t", "l"], ["a", "o", "e"], ["s", "z", "c"], ["g", "j", "q"], ["v", "b", "u"], ["ñ", "n", "m"], ["k", "h", "x"]],

  TEXTOS: [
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
  ],

  ORDEN: [
    ["Por la mañana, Marta se despertó con mucha hambre.", "Fue a la cocina y preparó un vaso de leche con cereales.", "Después se lavó los dientes y se vistió.", "Por último, cogió la mochila y salió hacia el colegio."],
    ["Pablo plantó una semilla en una maceta.", "Todos los días la regaba y la ponía al sol.", "A las dos semanas salió un pequeño tallo verde.", "En primavera, la planta se llenó de flores amarillas."],
    ["El cielo se llenó de nubes negras.", "Empezaron a caer gotas grandes y frías.", "Los niños corrieron a refugiarse en el porche.", "Cuando paró de llover, apareció un arcoíris."],
    ["Lola quería hacer un bizcocho para su abuela.", "Mezcló harina, huevos, azúcar y leche en un bol.", "Su padre metió el molde en el horno caliente.", "Al final, el bizcocho salió esponjoso y riquísimo."],
    ["La oruga comió hojas durante muchos días.", "Un día se quedó quieta y se envolvió en un capullo.", "Dentro del capullo, su cuerpo fue cambiando.", "Al fin salió convertida en una mariposa de colores."],
    ["Diego encontró un perrito perdido en el parque.", "Le dio agua y miró si llevaba collar.", "En la chapa había un número de teléfono.", "Llamaron a la dueña, que vino corriendo muy contenta."],
    ["El equipo llegó al campo con muchas ganas.", "El árbitro pitó el comienzo del partido.", "En el último minuto, Sara marcó un gol de cabeza.", "Todos celebraron la victoria en el vestuario."],
    ["Los alumnos prepararon las maletas para la excursión.", "El autobús salió del colegio a las ocho.", "Pasaron el día visitando una granja.", "Por la tarde volvieron cansados pero felices."]
  ],

  IDEAS: [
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
  ],

  SIGNIF: [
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
  ],

  SINON: [["contento", "alegre"], ["empezar", "comenzar"], ["rápido", "veloz"], ["bonito", "precioso"], ["hablar", "conversar"], ["cara", "rostro"], ["mirar", "observar"], ["coche", "automóvil"], ["listo", "inteligente"], ["enfadado", "enojado"], ["andar", "caminar"], ["cerca", "próximo"], ["grande", "enorme"], ["miedo", "temor"], ["acabar", "terminar"], ["regalo", "obsequio"], ["triste", "apenado"], ["delgado", "flaco"]],

  ANTON: [["alto", "bajo"], ["frío", "caliente"], ["día", "noche"], ["abrir", "cerrar"], ["lleno", "vacío"], ["ganar", "perder"], ["subir", "bajar"], ["limpio", "sucio"], ["nuevo", "viejo"], ["rápido", "lento"], ["encender", "apagar"], ["dentro", "fuera"], ["ancho", "estrecho"], ["dulce", "salado"], ["valiente", "cobarde"], ["entrar", "salir"], ["mucho", "poco"], ["primero", "último"]],

  GJ: [["jirafa", "🦒"], ["girasol", "🌻"], ["gigante", "🧌"], ["gemelos", "👯"], ["gimnasio", "🤸"], ["gente", "👥"], ["general", ""], ["gelatina", "🍮"], ["jefe", ""], ["jinete", "🏇"], ["jersey", "🧥"], ["tijeras", "✂️"], ["ajedrez", "♟️"], ["berenjena", "🍆"], ["ángel", "👼"], ["garaje", ""], ["viaje", "🧳"], ["mensaje", "✉️"], ["recoger", ""], ["elegir", ""], ["página", "📄"], ["magia", "🪄"], ["jinete", "🏇"], ["jengibre", "🫚"], ["imagen", "🖼️"], ["paisaje", "🏞️"], ["ojera", ""], ["dibujé", "🖍️"], ["gesto", "👋"], ["gitano", ""], ["eje", ""], ["agenda", "📒"], ["girar", "🔄"]],

  CZ: [["zapato", "👞"], ["zorro", "🦊"], ["zumo", "🧃"], ["taza", "☕"], ["pez", "🐟"], ["lápiz", "✏️"], ["nariz", "👃"], ["cruz", "✝️"], ["luz", "💡"], ["maíz", "🌽"], ["azul", "🔵"], ["cebra", "🦓"], ["cereza", "🍒"], ["cine", "🎬"], ["cielo", "🌤️"], ["cocina", "🍳"], ["cerdo", "🐷"], ["cisne", "🦢"], ["cepillo", "🪥"], ["ciruela", "🫐"], ["calcetín", "🧦"], ["cena", "🍽️"], ["zanahoria", "🥕"], ["pizarra", ""], ["cerilla", ""], ["corazón", "❤️"], ["dulce", "🍬"], ["bicicleta", "🚲"], ["cinco", "5️⃣"], ["once", ""], ["arroz", "🍚"], ["tiza", ""], ["cazo", ""], ["cocinero", "🧑‍🍳"], ["princesa", "👸"]],

  CQ: [["queso", "🧀"], ["quince", ""], ["mosquito", "🦟"], ["paquete", "📦"], ["raqueta", "🎾"], ["máquina", ""], ["esquí", "🎿"], ["parque", "🏞️"], ["mantequilla", "🧈"], ["etiqueta", "🏷️"], ["quieto", ""], ["casa", "🏠"], ["cohete", "🚀"], ["cuna", ""], ["vaca", "🐄"], ["foca", "🦭"], ["cubo", "🪣"], ["copa", "🏆"], ["caracol", "🐌"], ["cometa", "🪁"], ["equipo", ""], ["quitar", ""], ["boquerón", "🐟"], ["toque", ""], ["cocodrilo", "🐊"], ["calabaza", "🎃"]],

  RR: [["perro", "🐶"], ["carro", ""], ["burro", "🫏"], ["torre", "🗼"], ["gorra", "🧢"], ["tierra", "🌍"], ["sierra", "🪚"], ["guitarra", "🎸"], ["zorro", "🦊"], ["barro", ""], ["jarra", ""], ["arroz", "🍚"], ["pera", "🍐"], ["loro", "🦜"], ["toro", "🐂"], ["cara", "😊"], ["mariposa", "🦋"], ["araña", "🕷️"], ["pirata", "🏴‍☠️"], ["corona", "👑"], ["ratón", "🐭"], ["rosa", "🌹"], ["regalo", "🎁"], ["reloj", "⏰"], ["rueda", "🛞"], ["cerezo", ""], ["churro", ""], ["perejil", "🌿"], ["honra", ""], ["alrededor", ""], ["enredo", ""], ["Enrique", ""], ["Israel", ""]],

  HS: [["hormiga", "🐜"], ["huevo", "🥚"], ["helado", "🍦"], ["hoja", "🍃"], ["hielo", "🧊"], ["hacha", "🪓"], ["hueso", "🦴"], ["hada", "🧚"], ["hospital", "🏥"], ["hipopótamo", "🦛"], ["helicóptero", "🚁"], ["hamburguesa", "🍔"], ["hilo", "🧵"], ["hongo", "🍄"], ["horno", ""], ["hora", "🕐"], ["humo", "💨"], ["hotel", "🏨"], ["hucha", "🐷"], ["búho", "🦉"], ["zanahoria", "🥕"], ["almohada", ""], ["hermano", ""], ["huerto", "🥬"]],

  NOH: [["oso", "🐻"], ["uva", "🍇"], ["isla", "🏝️"], ["ojo", "👁️"], ["oreja", "👂"], ["anillo", "💍"], ["iglú", ""], ["elefante", "🐘"], ["abeja", "🐝"], ["oveja", "🐑"], ["uña", "💅"], ["ancla", "⚓"], ["erizo", "🦔"], ["avión", "✈️"], ["árbol", "🌳"], ["estrella", "⭐"]],

  MAY: ["Mi prima Laura vive en Sevilla.", "El río Ebro pasa por Zaragoza.", "Ayer vimos a Pedro en el parque.", "Mi perro se llama Toby.", "En verano iremos a Cádiz.", "Carmen y Luis son hermanos.", "La capital de Francia es París.", "El lunes empieza el curso.", "Hoy ha venido la abuela Rosa.", "Marta lee un libro de piratas.", "Mi gato Bigotes duerme mucho.", "Vivo en una calle de Granada.", "El Teide está en Tenerife.", "Javier juega al baloncesto.", "Nos bañamos en el mar Mediterráneo."],

  ADJ: ["alto", "bajo", "rápido", "lento", "bonito", "feo", "grande", "pequeño", "caliente", "frío", "dulce", "salado", "alegre", "triste", "limpio", "sucio", "suave", "duro", "valiente", "tímido", "rojo", "verde", "redondo", "largo", "corto", "nuevo", "viejo", "simpático", "divertido", "ruidoso"],

  VERB: ["saltar", "comer", "correr", "escribir", "leer", "dormir", "cantar", "nadar", "jugar", "pintar", "camina", "bebe", "duerme", "salta", "come", "escribe", "abrimos", "corrieron", "dibujó", "cantamos", "estudia", "llueve", "bailar", "subir", "mirar", "pensar"],

  CLASES_PALABRA: { nombre: ["Nombre", "Cosa, animal, persona o lugar"], adjetivo: ["Adjetivo", "Dice cómo es"], verbo: ["Verbo", "Es una acción"] },

  PLUR: [["lápiz", "lápices", "✏️"], ["pez", "peces", "🐟"], ["camión", "camiones", "🚚"], ["ratón", "ratones", "🐭"], ["flor", "flores", "🌸"], ["árbol", "árboles", "🌳"], ["mano", "manos", "✋"], ["sofá", "sofás", "🛋️"], ["autobús", "autobuses", "🚌"], ["rey", "reyes", "🤴"], ["luz", "luces", "💡"], ["nariz", "narices", "👃"], ["papel", "papeles", "📄"], ["tren", "trenes", "🚆"], ["mes", "meses", "📅"], ["reloj", "relojes", "⏰"], ["león", "leones", "🦁"], ["pie", "pies", "🦶"], ["cruz", "cruces", "✝️"], ["mar", "mares", "🌊"], ["sol", "soles", "☀️"], ["botón", "botones", "🔘"], ["ordenador", "ordenadores", "💻"], ["corazón", "corazones", "❤️"], ["paraguas", "paraguas", "☂️"], ["lunes", "lunes", "📅"], ["examen", "exámenes", "📝"], ["joven", "jóvenes", "🧑"], ["bebé", "bebés", "👶"]],

  GEN: [["el niño", "la niña", "👦", "👧"], ["el gato", "la gata", "🐈", "🐈"], ["el actor", "la actriz", "🎭", "🎭"], ["el rey", "la reina", "🤴", "👸"], ["el caballo", "la yegua", "🐎", "🐎"], ["el toro", "la vaca", "🐂", "🐄"], ["el gallo", "la gallina", "🐓", "🐔"], ["el profesor", "la profesora", "👨‍🏫", "👩‍🏫"], ["el príncipe", "la princesa", "🤴", "👸"], ["el padre", "la madre", "👨", "👩"], ["el abuelo", "la abuela", "👴", "👵"], ["el león", "la leona", "🦁", "🦁"], ["el tío", "la tía", "👨", "👩"], ["el héroe", "la heroína", "🦸‍♂️", "🦸‍♀️"], ["el carnero", "la oveja", "🐏", "🐑"], ["el hombre", "la mujer", "👨", "👩"], ["el doctor", "la doctora", "👨‍⚕️", "👩‍⚕️"], ["el alcalde", "la alcaldesa", "👨‍💼", "👩‍💼"], ["el perro", "la perra", "🐕", "🐕"], ["el pintor", "la pintora", "👨‍🎨", "👩‍🎨"], ["el duque", "la duquesa", "🤴", "👸"]],

  SIGN: [["Dónde vives", "p"], ["Qué bonito es tu dibujo", "e"], ["Mañana iremos al cine", "a"], ["Cuántos años tienes", "p"], ["Cuidado con el escalón", "e"], ["El tren sale a las ocho", "a"], ["Quieres jugar conmigo", "p"], ["Qué susto me has dado", "e"], ["Mi color favorito es el verde", "a"], ["Cómo se llama tu perro", "p"], ["Hemos ganado el partido", "e"], ["Las ballenas son mamíferos", "a"], ["Por qué llueve", "p"], ["Feliz cumpleaños", "e"], ["Hoy hace mucho calor", "a"], ["A qué hora empieza la película", "p"], ["Qué rico está el helado", "e"], ["Los lunes tenemos música", "a"], ["Has visto mis gafas", "p"], ["Bravo, lo has conseguido", "e"]],

  ORAC: ["El perro de mi vecino ladra por las noches.", "Mi hermana pequeña dibuja un castillo enorme.", "Los niños juegan al fútbol en el patio.", "La profesora explica los volcanes en clase.", "Mañana iremos de excursión a la montaña.", "El cocinero prepara una tortilla de patatas.", "Las abejas fabrican miel en la colmena.", "Mi abuelo lee el periódico cada mañana.", "El gato duerme encima del sofá rojo.", "Los pájaros construyen sus nidos en primavera.", "Ana guarda sus cuentos en la estantería.", "El viento fuerte movía las ramas del árbol."],

  SUJ: [["el gato", "🐈"], ["el perro", "🐕"], ["la pelota", "⚽"], ["el pájaro", "🐦"], ["el osito", "🧸"], ["el ratón", "🐭"], ["la manzana", "🍎"], ["el libro", "📕"]],

  LUG: [["la silla", "🪑"], ["la caja", "📦"], ["la cama", "🛏️"], ["el árbol", "🌳"], ["el coche", "🚗"], ["la papelera", "🗑️"]],

  SHAPES: { "círculo": ["el", "m"], "cuadrado": ["el", "m"], "triángulo": ["el", "m"], "estrella": ["la", "f"], "corazón": ["el", "m"] },

  CUENTOS: [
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
  ],

  DEFS: [["vaca", "Es un animal grande de la granja. Nos da leche y dice mu."], ["paraguas", "Lo abrimos cuando llueve para no mojarnos."], ["cuchara", "Sirve para comer la sopa."], ["sol", "Brilla en el cielo de día y nos da luz y calor."], ["llave", "Sirve para abrir y cerrar las puertas."], ["tijera", "Sirve para cortar papel."], ["reloj", "Nos dice la hora."], ["cama", "Es el mueble donde dormimos."], ["pez", "Vive en el agua y nada con sus aletas."], ["avión", "Vuela muy alto y lleva a muchas personas de viaje."], ["libro", "Tiene muchas páginas con letras y dibujos para leer."], ["helado", "Es un dulce muy frío que se come en verano."], ["abeja", "Es un insecto que vuela, pica y fabrica miel."], ["cepillo", "Lo usamos para lavarnos los dientes."], ["bicicleta", "Tiene dos ruedas y pedales."], ["luna", "Brilla en el cielo de noche."], ["zapato", "Nos lo ponemos en los pies para andar por la calle."], ["gallina", "Es un ave de la granja que pone huevos."], ["guitarra", "Es un instrumento con seis cuerdas."], ["nube", "Está en el cielo, es blanca o gris y de ella cae la lluvia."], ["jirafa", "Es el animal con el cuello más largo."], ["tren", "Va por las vías y tiene muchos vagones."], ["manzana", "Es una fruta redonda, roja o verde."], ["caracol", "Es un animal muy lento que lleva su casa a cuestas."], ["estrella", "Brilla en el cielo de noche y tiene puntas."], ["pan", "Lo compramos en la panadería y está hecho con harina."], ["elefante", "Es un animal enorme con trompa y orejas grandes."], ["camión", "Es un vehículo grande que lleva mercancías."], ["corona", "La llevan los reyes y las reinas en la cabeza."], ["fresa", "Es una fruta roja y pequeña con semillas por fuera."]]
};
