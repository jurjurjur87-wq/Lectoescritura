"use strict";
/* =========================================================
   CONTENIDOS
   ========================================================= */
const LETTERS = "abcdefghijklmnñopqrstuvwxyz".split("");
const LETTER_NAMES = {a:"a",b:"be",c:"ce",d:"de",e:"e",f:"efe",g:"ge",h:"hache",i:"i",j:"jota",k:"ka",l:"ele",m:"eme",n:"ene","ñ":"eñe",o:"o",p:"pe",q:"cu",r:"erre",s:"ese",t:"te",u:"u",v:"uve",w:"uve doble",x:"equis",y:"i griega",z:"zeta"};
const VOWELS = ["a","e","i","o","u"];

// Palabras con dibujo (emoji) y sílabas
const WORDS = (()=>{                                  // del banco de contenidos (banco.js)
  const seen=new Set(), out=[];
  BANCO_PALABRAS.split(/[|\n]/).map(x=>x.trim()).filter(Boolean).forEach(it=>{
    const i=it.indexOf(" "); const syl=it.slice(0,i).split("-"); const w=syl.join(""); const e=it.slice(i+1).trim();
    if(!seen.has(w)){ seen.add(w); out.push({w,s:syl,e}); }
  });
  return out;
})();
// Palabra de ejemplo para cada letra (tarjeta lateral y pista)
const LETTER_WORD = {a:"avión",b:"bota",c:"casa",d:"dado",e:"erizo",f:"foca",g:"gato",h:"helado",i:"isla",j:"jirafa",k:"koala",l:"luna",m:"mano",n:"nube","ñ":"piña",o:"oso",p:"pato",q:"queso",r:"rana",s:"sol",t:"taza",u:"uva",v:"vaca",w:"kiwi",x:"taxi",y:"yoyó",z:"zapato"};

// Sílabas directas
const SYLLABLES = (()=>{
  const out=[];
  const simple=["m","p","l","s","t","n","d","f","b","r","v","j","ñ","ll","ch","y"];
  simple.forEach(c=>VOWELS.forEach(v=>out.push(c+v)));
  ["ca","co","cu","que","qui","ga","go","gu","gue","gui","za","zo","zu","ce","ci","ge","gi","ha","he","hi","ho","hu","ka","ki","ko"].forEach(s=>out.push(s));
  return [...new Set(out)];
})();

// Frases cortas con dibujo
const PHRASES = BANCO_FRASES.split("\n").map(x=>x.trim()).filter(Boolean).map(l=>{
  const [t,k]=l.split("|"); const w=WORDS.find(x=>x.w===k); return {t,k,e:w?w.e:"🖼️"};
}).filter(p=>WORDS.some(w=>w.w===p.k));

const AVATARS = ["🐶","🐱","🐭","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐔","🐧","🐦","🦆","🦉","🐴","🦄","🐝","🐞","🦋","🐢","🐙","🐳","🐬","🐟","🦀","🦒","🐘","🦔","🦓","🌻","🌈","⭐","🍎","🚀","⚽"];
const GROUP_COLORS = ["#6C4AB6","#E0618A","#2E9E8F","#E8873D","#3C7DD9","#8BB43A","#C2453D","#7A5C3E"];

const LEVELS = {
  lectura:[null,"Letras","Sílabas","Palabras","Frases","Textos"],
  escritura:[null,"Letras","Sílabas","Palabras","Frases","Ortografía","Gramática"],
  escucha:[null,"Sílabas","Sonidos","Comprensión","Escenas","Juegos de sonidos","Sílaba tónica","Cuentos"],
  mates:[null,"Infantil","1.º y 2.º","3.º y 4.º","5.º y 6.º"],
  geo:[null,"Infantil","1.º y 2.º","3.º y 4.º","5.º y 6.º"]
};
const FONTS = {
  cursiva:{label:"Escolar (enlazada)",css:"'Playwrite ES'",transform:s=>s.toLocaleLowerCase("es")},
  imprenta:{label:"Imprenta (minúscula)",css:"'Andika'",transform:s=>s},
  mayusculas:{label:"Mayúsculas",css:"'Andika'",transform:s=>s.toLocaleUpperCase("es")}
};
const TOLERANCE = {
  baja:{label:"Exigente",cover:.86,cell:.95,out:.12,k:.85},
  media:{label:"Normal",cover:.78,cell:.9,out:.2,k:1},
  alta:{label:"Muy flexible",cover:.62,cell:.75,out:.38,k:1.45}
};
const ROUND = 6;

// Actividades de cada nivel (en una ronda se van alternando)
const ACTIVITIES = {
  lectura:  {1:["toca-letra"], 2:["toca-silaba","falta-silaba"], 3:["elige-palabra","forma-palabra","falta-letra","une-dibujo","intrusa-lee"], 4:["elige-dibujo","ordena-frase","tijeras","verdad-mentira"]},
  escritura:{1:["preescritura","copia","dictado-mano","empieza-letra"], 2:["trazo","dictado","copia","dictado-mano","completa"], 3:["trazo","dictado","copia","completa","dictado-mano","escribe-dibujo","ordena-letras"], 4:["trazo","copia","dictado","completa-frase"]},
  escucha:  {1:["contar-silabas","mas-larga","une-silabas","cuenta-palabras","mas-corta"], 2:["sonido-en","empieza-por","termina-en","intrusa","suena-igual"], 3:["elige-escena","escucha-ordena"], 4:["monta-escena"], 5:["rima","quita-silaba","da-la-vuelta","encadenadas","anade-silaba"], 6:["silaba-tonica","silaba-tonica-tilde"]}
};
const ACT_NAMES = {"toca-letra":"Escucha y toca la letra","toca-silaba":"Escucha y toca la sílaba","falta-silaba":"¿Qué sílaba falta?",
  "elige-palabra":"¿Qué palabra es?","forma-palabra":"Forma la palabra","falta-letra":"¿Qué letra falta?","elige-dibujo":"Lee y toca el dibujo",
  "ordena-frase":"Ordena la frase","trazo":"Repasa","dictado":"Escucha y escribe","tijeras":"Las tijeras",
  "contar-silabas":"¿Cuántas palmadas?","sonido-en":"¿Dónde suena?","empieza-por":"¿Cómo empieza?","elige-escena":"Escucha y elige","monta-escena":"Monta la escena",
  "mas-larga":"La palabra más larga","une-silabas":"Une las sílabas","cuenta-palabras":"Cuenta las palabras","termina-en":"¿Cómo termina?",
  "intrusa":"La intrusa","rima":"Rimas","quita-silaba":"Quita una sílaba","da-la-vuelta":"Da la vuelta"};

// Catálogo de actividades de cada área: nombre propio, icono y nivel
const ALHAMBRA_ICO = `<svg class="ico-svg" viewBox="0 0 64 64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="8" fill="#FBF3E2" stroke="#8C5A2B" stroke-width="2.5"/><g fill="#1F6F8B"><path d="M2 10 a8 8 0 0 1 8 -8 h8 L2 18z"/><path d="M62 10 a8 8 0 0 0 -8 -8 h-8 L62 18z"/><path d="M2 54 a8 8 0 0 0 8 8 h8 L2 46z"/><path d="M62 54 a8 8 0 0 1 -8 8 h-8 L62 46z"/></g><g transform="translate(32 32)"><rect x="-19" y="-19" width="38" height="38" fill="#2E8B57" stroke="#3B2A1A" stroke-width="2.4" stroke-linejoin="round"/><rect x="-19" y="-19" width="38" height="38" transform="rotate(45)" fill="#2E8B57" stroke="#3B2A1A" stroke-width="2.4" stroke-linejoin="round"/><rect x="-17" y="-17" width="34" height="34" fill="#2E8B57"/><rect x="-11" y="-11" width="22" height="22" fill="#E8B23A" stroke="#3B2A1A" stroke-width="2"/><rect x="-11" y="-11" width="22" height="22" transform="rotate(45)" fill="#E8B23A" stroke="#3B2A1A" stroke-width="2"/><rect x="-9.8" y="-9.8" width="19.6" height="19.6" fill="#E8B23A"/><circle r="5" fill="#C0392B" stroke="#3B2A1A" stroke-width="1.6"/></g></svg>`;
const CATALOG = {
  geo:[
    {lvl:1,act:"g-formas",name:"Busca la forma",icon:"🔺"},
    {lvl:1,act:"g-objetos",name:"¿Qué forma tiene?",icon:"🕐"},
    {lvl:1,act:"g-posicion",name:"¿Dónde está?",icon:"📦"},
    {lvl:1,act:"g-serie",name:"Sigue la serie",icon:"🔁"},
    {lvl:1,act:"g-tangram",name:"Tangram: puzle de piezas",icon:"🧩"},
    {lvl:2,act:"g-lados",name:"Lados y vértices",icon:"📐"},
    {lvl:2,act:"g-poligonos",name:"Los polígonos",icon:"🔷"},
    {lvl:2,act:"g-lineas",name:"Líneas rectas y curvas",icon:"〰️"},
    {lvl:2,act:"g-cuerpos",name:"Cuerpos geométricos",icon:"🧊"},
    {lvl:2,act:"g-simetria",name:"Simetría",icon:"🦋"},
    {lvl:2,act:"g-robot",name:"El robot",icon:"🤖"},
    {lvl:2,act:"g-tangram",name:"Tangram con líneas",icon:"🧩"},
    {lvl:2,act:"g-mosaico",name:"Mosaicos",icon:ALHAMBRA_ICO},
    {lvl:2,act:"g-geoplano",name:"El geoplano",icon:"📍"},
    {lvl:2,act:"g-vistas",name:"¿Cuántos cubos hay?",icon:"🧊"},
    {lvl:3,act:"g-triangulos",name:"Clases de triángulos",icon:"🔻"},
    {lvl:3,act:"g-cuadrilateros",name:"Cuadriláteros",icon:"🟩"},
    {lvl:3,act:"g-angulos",name:"Ángulos",icon:"🕘"},
    {lvl:3,act:"g-rectas",name:"Rectas",icon:"🛤️"},
    {lvl:3,act:"g-perimetro",name:"Perímetro",icon:"🧵"},
    {lvl:3,act:"g-area",name:"Área con cuadraditos",icon:"🟦"},
    {lvl:3,act:"g-coordenadas",name:"Coordenadas",icon:"⚓"},
    {lvl:3,act:"g-tangram",name:"Tangram: siluetas",icon:"🧩"},
    {lvl:3,act:"g-mosaico",name:"Mosaicos de la Alhambra",icon:ALHAMBRA_ICO},
    {lvl:3,act:"g-geoplano",name:"El geoplano",icon:"📍"},
    {lvl:3,act:"g-vistas",name:"¿Qué ves desde arriba?",icon:"🧊"},
    {lvl:3,act:"g-bucles",name:"El robot con repeticiones",icon:"🔁"},
    {lvl:4,act:"g-transportador",name:"Mide el ángulo",icon:"🧭"},
    {lvl:4,act:"g-areas",name:"Áreas de figuras",icon:"📏"},
    {lvl:4,act:"g-circulo",name:"Circunferencia y círculo",icon:"⭕"},
    {lvl:4,act:"g-poliedros",name:"Poliedros",icon:"💎"},
    {lvl:4,act:"g-desarrollos",name:"Desarrollos del cubo",icon:"✂️"},
    {lvl:4,act:"g-escala",name:"Escala en mapas",icon:"🗺️"},
    {lvl:4,act:"g-cartesianas",name:"Ejes de coordenadas",icon:"📈"},
    {lvl:4,act:"g-tangram",name:"Tangram: siluetas difíciles",icon:"🧩"},
    {lvl:4,act:"g-mosaico",name:"Mosaicos en espejo",icon:ALHAMBRA_ICO},
    {lvl:4,act:"g-geoplano",name:"El geoplano",icon:"📍"},
    {lvl:4,act:"g-vistas",name:"Vistas de una construcción",icon:"🧊"},
    {lvl:4,act:"g-bucles",name:"El robot con bucles",icon:"🔁"}
  ],
  mates:[
    {lvl:1,act:"m-juntar",name:"Juntamos",icon:"🧺"},
    {lvl:1,act:"m-quitar",name:"Quitamos",icon:"🍎"},
    {lvl:1,act:"m-reparto",name:"Repartimos",icon:"🍪"},
    {lvl:1,act:"x-tienda",name:"Las monedas",icon:"🪙"},
    {lvl:1,act:"x-reloj",name:"Mañana, tarde y noche",icon:"🌙"},
    {lvl:1,act:"x-graficas",name:"Contamos dibujos",icon:"📊"},
    {lvl:1,act:"x-encuesta",name:"La encuesta de la clase",icon:"🙋"},
    {lvl:1,act:"x-balanza",name:"¿Qué pesa más?",icon:"⚖️"},
    {lvl:2,act:"m-cambio",name:"Problemas de cambio",icon:"🔄"},
    {lvl:2,act:"m-combinacion",name:"Problemas de combinación",icon:"🧩"},
    {lvl:2,act:"m-comparacion",name:"Problemas de comparación",icon:"⚖️"},
    {lvl:2,act:"m-igualacion",name:"Problemas de igualación",icon:"🟰"},
    {lvl:2,act:"m-grupos",name:"Grupos iguales",icon:"🥚"},
    {lvl:2,act:"m-reparto",name:"Reparto y agrupamiento",icon:"🍪"},
    {lvl:2,act:"x-tienda",name:"La tienda",icon:"🛒"},
    {lvl:2,act:"x-reloj",name:"El reloj",icon:"🕒"},
    {lvl:2,act:"x-graficas",name:"Gráficas",icon:"📊"},
    {lvl:2,act:"x-encuesta",name:"La encuesta de la clase",icon:"🙋"},
    {lvl:2,act:"x-balanza",name:"La balanza",icon:"⚖️"},
    {lvl:2,act:"x-fracciones",name:"La mitad y el cuarto",icon:"🍕"},
    {lvl:3,act:"m-cambio",name:"Problemas de cambio",icon:"🔄"},
    {lvl:3,act:"m-combinacion",name:"Problemas de combinación",icon:"🧩"},
    {lvl:3,act:"m-comparacion",name:"Problemas de comparación",icon:"⚖️"},
    {lvl:3,act:"m-igualacion",name:"Problemas de igualación",icon:"🟰"},
    {lvl:3,act:"m-grupos",name:"Grupos iguales",icon:"🥚"},
    {lvl:3,act:"m-reparto",name:"Reparto y agrupamiento",icon:"🍪"},
    {lvl:3,act:"x-tienda",name:"La tienda",icon:"🛒"},
    {lvl:3,act:"x-reloj",name:"El reloj",icon:"🕒"},
    {lvl:3,act:"x-graficas",name:"Gráficas",icon:"📊"},
    {lvl:3,act:"x-encuesta",name:"La encuesta de la clase",icon:"🙋"},
    {lvl:3,act:"x-balanza",name:"La balanza",icon:"⚖️"},
    {lvl:3,act:"x-fracciones",name:"Fracciones",icon:"🍕"},
    {lvl:3,act:"m-reto",name:"Retos de dos pasos",icon:"🏆"},
    {lvl:4,act:"m-cambio",name:"Problemas de cambio",icon:"🔄"},
    {lvl:4,act:"m-combinacion",name:"Problemas de combinación",icon:"🧩"},
    {lvl:4,act:"m-comparacion",name:"Problemas de comparación",icon:"⚖️"},
    {lvl:4,act:"m-igualacion",name:"Problemas de igualación",icon:"🟰"},
    {lvl:4,act:"m-grupos",name:"Grupos iguales",icon:"🥚"},
    {lvl:4,act:"m-reparto",name:"Reparto y agrupamiento",icon:"🍪"},
    {lvl:4,act:"x-tienda",name:"La tienda",icon:"🛒"},
    {lvl:4,act:"x-reloj",name:"El reloj",icon:"🕒"},
    {lvl:4,act:"x-graficas",name:"Gráficas",icon:"📊"},
    {lvl:4,act:"x-encuesta",name:"La encuesta de la clase",icon:"🙋"},
    {lvl:4,act:"x-balanza",name:"La balanza",icon:"⚖️"},
    {lvl:4,act:"x-fracciones",name:"Fracciones",icon:"🍕"},
    {lvl:4,act:"m-reto",name:"Retos de dos pasos",icon:"🏆"}
  ],
  escucha:[
    {lvl:1,act:"contar-silabas",name:"¿Cuántas palmadas?",icon:"👏"},
    {lvl:1,act:"mas-larga",name:"La palabra más larga",icon:"📏"},
    {lvl:1,act:"une-silabas",name:"Une las sílabas",icon:"🧩"},
    {lvl:1,act:"cuenta-palabras",name:"Cuenta las palabras",icon:"🔢"},
    {lvl:1,act:"mas-corta",name:"¿Cuál es más corta?",icon:"🐜"},
    {lvl:2,act:"sonido-en",name:"¿Dónde suena?",icon:"👂"},
    {lvl:2,act:"empieza-por",name:"¿Cómo empieza?",icon:"🚦"},
    {lvl:2,act:"termina-en",name:"¿Cómo termina?",icon:"🏁"},
    {lvl:2,act:"intrusa",name:"La intrusa",icon:"🕵️"},
    {lvl:2,act:"suena-igual",name:"¿Suena igual?",icon:"👯"},
    {lvl:3,act:"elige-escena",name:"Escucha y elige",icon:"🖼️"},
    {lvl:3,act:"escucha-ordena",name:"Escucha y ordena",icon:"🗂️"},
    {lvl:4,act:"monta-escena",name:"Monta la escena",icon:"🎬"},
    {lvl:4,act:"e-donde",name:"¿Dónde está?",icon:"🪑"},
    {lvl:4,act:"e-instruc",name:"Sigue las instrucciones",icon:"👉"},
    {lvl:5,act:"rima",name:"Rimas",icon:"🎵"},
    {lvl:5,act:"quita-silaba",name:"Quita una sílaba",icon:"🧽"},
    {lvl:5,act:"da-la-vuelta",name:"Da la vuelta",icon:"🔄"},
    {lvl:5,act:"encadenadas",name:"Encadenadas",icon:"🔗"},
    {lvl:5,act:"anade-silaba",name:"Añade una sílaba",icon:"➕"},
    {lvl:6,act:"silaba-tonica",name:"La sílaba tónica",icon:"🎯"},
    {lvl:6,act:"silaba-tonica-tilde",name:"¿Lleva tilde?",icon:"✍️"},
    {lvl:7,act:"c-responde",name:"Escucha y responde",icon:"📻"},
    {lvl:7,act:"c-primero",name:"¿Qué pasó primero?",icon:"🥇"},
    {lvl:7,act:"c-definicion",name:"¿Qué es?",icon:"💬"}
  ],
  lectura:[
    {lvl:1,act:"toca-letra",name:"Busca la letra",icon:"🔍"},
    {lvl:1,act:"l-mayus",name:"Mayúscula y minúscula",icon:"🔠"},
    {lvl:1,act:"l-distinta",name:"La letra distinta",icon:"🧐"},
    {lvl:1,act:"l-parecidas",name:"Letras que se confunden",icon:"🪞"},
    {lvl:2,act:"toca-silaba",name:"Busca la sílaba",icon:"🔎"},
    {lvl:2,act:"falta-silaba",name:"¿Qué sílaba falta?",icon:"❓"},
    {lvl:2,act:"l-trabadas",name:"Sílabas trabadas",icon:"🚂"},
    {lvl:2,act:"l-sil-dibujo",name:"Lee la sílaba y busca el dibujo",icon:"👆"},
    {lvl:3,act:"elige-palabra",name:"¿Qué palabra es?",icon:"🏷️"},
    {lvl:3,act:"forma-palabra",name:"Forma la palabra",icon:"🧱"},
    {lvl:3,act:"falta-letra",name:"¿Qué letra falta?",icon:"🔡"},
    {lvl:3,act:"une-dibujo",name:"Une palabra y dibujo",icon:"🖇️"},
    {lvl:3,act:"intrusa-lee",name:"La tarjeta equivocada",icon:"🃏"},
    {lvl:3,act:"x-detective",name:"El detective de palabras",icon:"🕵️"},
    {lvl:3,act:"x-cuento",name:"El cuento de elegir",icon:"📕"},
    {lvl:4,act:"elige-dibujo",name:"Lee y toca el dibujo",icon:"📖"},
    {lvl:4,act:"ordena-frase",name:"Ordena la frase",icon:"🔀"},
    {lvl:4,act:"tijeras",name:"Las tijeras",icon:"✂️"},
    {lvl:4,act:"verdad-mentira",name:"¿Verdad o mentira?",icon:"🤔"},
    {lvl:4,act:"x-detective",name:"El detective de palabras",icon:"🕵️"},
    {lvl:4,act:"x-cuento",name:"El cuento de elegir",icon:"📕"},
    {lvl:5,act:"t-responde",name:"Lee y responde",icon:"📰"},
    {lvl:5,act:"t-ordena",name:"Ordena el cuento",icon:"🔢"},
    {lvl:5,act:"t-idea",name:"La idea principal",icon:"💡"},
    {lvl:5,act:"t-significa",name:"¿Qué significa?",icon:"📚"},
    {lvl:5,act:"t-sinonimos",name:"Sinónimos y antónimos",icon:"🤝"}
  ],
  escritura:[
    {lvl:1,act:"trazo",name:"Repasa las letras",icon:"✏️"},
    {lvl:1,act:"preescritura",name:"Trazos de preescritura",icon:"〰️"},
    {lvl:1,act:"copia",name:"Copia la letra",icon:"🔠"},
    {lvl:1,act:"dictado-mano",name:"Escribe la letra que oyes",icon:"👂"},
    {lvl:1,act:"empieza-letra",name:"¿Con qué letra empieza?",icon:"🅰️"},
    {lvl:2,act:"trazo",name:"Repasa sílabas",icon:"🖍️"},
    {lvl:2,act:"dictado",name:"Dictado de sílabas",icon:"🎧"},
    {lvl:2,act:"copia",name:"Copia la sílaba",icon:"📄"},
    {lvl:2,act:"dictado-mano",name:"Escribe la sílaba que oyes",icon:"🗣️"},
    {lvl:2,act:"completa",name:"Completa con la sílaba",icon:"🧩"},
    {lvl:3,act:"trazo",name:"Repasa palabras",icon:"🖊️"},
    {lvl:3,act:"dictado",name:"Dictado de palabras",icon:"📝"},
    {lvl:3,act:"copia",name:"Copia la palabra",icon:"📋"},
    {lvl:3,act:"completa",name:"Completa la palabra",icon:"🔤"},
    {lvl:3,act:"dictado-mano",name:"Escribe la palabra que oyes",icon:"🎙️"},
    {lvl:3,act:"escribe-dibujo",name:"Escribe lo que ves",icon:"👀"},
    {lvl:3,act:"ordena-letras",name:"Ordena las letras",icon:"🔀"},
    {lvl:4,act:"trazo",name:"Repasa la frase",icon:"✒️"},
    {lvl:4,act:"copia",name:"Copia la frase",icon:"📃"},
    {lvl:4,act:"dictado",name:"Dictado de frases",icon:"📢"},
    {lvl:4,act:"completa-frase",name:"Completa la frase",icon:"🔎"},
    {lvl:5,act:"o-bv",name:"¿B o V?",icon:"🅱️"},
    {lvl:5,act:"o-gj",name:"¿G o J?",icon:"🦒"},
    {lvl:5,act:"o-h",name:"¿Con h o sin h?",icon:"🤫"},
    {lvl:5,act:"o-cz",name:"¿C o Z?",icon:"🦓"},
    {lvl:5,act:"o-cqu",name:"¿C o QU?",icon:"🧀"},
    {lvl:5,act:"o-rr",name:"¿R o RR?",icon:"🐕"},
    {lvl:5,act:"o-tilde",name:"La tilde",icon:"🖋️"},
    {lvl:5,act:"o-mayus",name:"Las mayúsculas",icon:"📛"},
    {lvl:6,act:"g-clase",name:"Nombre, adjetivo o verbo",icon:"🔖"},
    {lvl:6,act:"g-plural",name:"Singular y plural",icon:"🍒"},
    {lvl:6,act:"g-genero",name:"Masculino y femenino",icon:"🚻"},
    {lvl:6,act:"g-signos",name:"Signos de puntuación",icon:"❗"},
    {lvl:6,act:"g-oracion",name:"Construye la oración",icon:"🚃"}
  ]
};
// Frases cortas para escribir: las del banco propio y las de 2-3 palabras del banco general
const SHORT_PHRASES = (()=>{ const seen=new Set(), out=[];
  [...BANCO_FRASES_CORTAS.trim().split("\n").map(l=>{ const [t,k]=l.split("|"); return {t:t.trim(),k:k.trim()}; }),
   ...PHRASES.filter(p=>{ const c=p.t.replace(/[.,¿?¡!]/g,""); return c.split(" ").length<=3 && c.length<=14; })]
  .forEach(p=>{ if(!seen.has(p.t)){ seen.add(p.t); const w=WORDS.find(x=>x.w===p.k); out.push({t:p.t,k:p.k,e:p.e||(w&&w.e)||"📝"}); } });
  return out; })();
// Familias de dibujos parecidos: nunca salen juntas como opciones en un mismo ejercicio
const FAMILIAS = [
  ["pan","barra"],["perro","cachorro"],["árbol","pino"],["flor","rosa","tulipán","girasol"],
  ["zapato","zapatilla","bota","tacón","chancla"],["gorra","sombrero","casco"],["taza","té"],["coche","taxi"],
  ["barco","yate","lancha","canoa"],["vaca","toro"],["mono","gorila"],["caballo","caballito"],["ostra","caracola"],
  ["tarta","pastel","magdalena"],["camión","furgoneta"],["ratón","rata"],["pulpo","calamar"],["gamba","langosta"],
  ["gusano","oruga"],["mosca","mosquito"],["moneda","dinero"],["luna","noche"],["nube","niebla"],["metro","tren","tranvía"],
  ["isla","playa"],["camino","carretera"],["casa","cabaña"],["lápiz","bolígrafo"],["libro","cuaderno"],["pato","cisne"],
  ["regalo","caja"],["agua","ola"],["hielo","nieve"],["pájaro","paloma"]
];
const FAM = {}; FAMILIAS.forEach((f,i)=>f.forEach(w=>FAM[w]=i));
// Frases de verdad o mentira, a partir del banco
const VERDAD = BANCO_VERDAD.trim().split("\n").flatMap(l=>{ const [k,suj,v,f]=l.split("|");
  return [...v.split(";").map(p=>({k,t:`${suj} ${p}.`,ok:true})),...f.split(";").map(p=>({k,t:`${suj} ${p}.`,ok:false}))]; });
function actName(area,lvl,act){ const e=(CATALOG[area]||[]).find(x=>x.act===act&&x.lvl===lvl)||(CATALOG[area]||[]).find(x=>x.act===act); return e?e.name:(ACT_NAMES[act]||act); }

// Parte de la palabra que rima: desde la vocal tónica hasta el final
function rimaKey(word){
  const w=word.toLowerCase(); const plain=w.normalize("NFD").replace(/[\u0301]/g,"").normalize("NFC");
  const V="aeiouáéíóú"; const vowelsIdx=[]; [...w].forEach((ch,i)=>{ if(V.includes(ch)) vowelsIdx.push(i); });
  if(!vowelsIdx.length) return plain;
  // agrupa vocales seguidas (diptongos)
  const groups=[]; vowelsIdx.forEach(i=>{ const g=groups[groups.length-1]; if(g&&g[g.length-1]===i-1) g.push(i); else groups.push([i]); });
  let tonic;
  const acc=[...w].findIndex(ch=>"áéíóú".includes(ch));
  if(acc>=0) tonic=acc;
  else if(/[aeiouns]$/.test(w) && groups.length>1) tonic=groups[groups.length-2][0];
  else tonic=groups[groups.length-1][0];
  // dentro del diptongo, la vocal fuerte
  const g=groups.find(g=>g.includes(tonic)); if(g&&acc<0){ const strong=g.find(i=>"aeo".includes(w[i])); if(strong!=null) tonic=strong; }
  return [...plain].slice(tonic).join("");
}

// Escenas para la comprensión oral (banco.js)
const SCENE_SUBJ = BANCO_SUJETOS;
const SCENE_ACT = BANCO_ACCIONES;
// Palabras que se descargan como pictogramas (además de las de WORDS)
const PICTO_EXTRA = [...new Set([...(typeof BANCO_COMPLEMENTOS==="object"?Object.keys(BANCO_COMPLEMENTOS):[]),...(typeof BANCO_TONICA==="string"?BANCO_TONICA.split(/[|\n]/).map(x=>x.trim().split(" ")[0]).filter(Boolean):[]),...SCENE_SUBJ.map(x=>x.k),...SCENE_ACT.map(x=>x.k),...SCENE_ACT.flatMap(a=>a.objs.map(o=>o.k))])];

// Separación en sílabas (aproximada; el docente puede corregirla)
function silabear(word){
  const w=word.toLowerCase(), V="aeiouáéíóúü", strong="aeoáéíóú";
  const isV=c=>V.includes(c);
  const insep=["pl","pr","bl","br","cl","cr","dr","tr","fl","fr","gl","gr","ch","ll","rr","kl","kr"];
  const out=[]; let cur=""; let i=0;
  const chars=[...w];
  // posiciones de núcleos vocálicos (diptongos juntos)
  const nuc=[]; for(let j=0;j<chars.length;j++){ if(isV(chars[j])){ const st=j; while(j+1<chars.length&&isV(chars[j+1])&&!(strong.includes(chars[j])&&strong.includes(chars[j+1]))) j++; nuc.push([st,j]); } }
  if(nuc.length<=1) return [w];
  let start=0;
  for(let n=0;n<nuc.length-1;n++){
    const a=nuc[n][1], b=nuc[n+1][0]; const cons=chars.slice(a+1,b).join("");
    let cut;
    if(cons.length===0) cut=b;
    else if(cons.length===1) cut=a+1;
    else if(cons.length===2) cut=insep.includes(cons)?a+1:a+2;
    else if(cons.length===3) cut=insep.includes(cons.slice(1))?a+2:a+3;
    else cut=a+3;
    out.push(chars.slice(start,cut).join("")); start=cut;
  }
  out.push(chars.slice(start).join(""));
  return out;
}
