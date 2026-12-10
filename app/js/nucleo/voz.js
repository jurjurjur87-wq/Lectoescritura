/* Lectoescritura · Voz: audios grabados por el docente y voz del equipo.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* =========================================================
   VOZ: primero el audio grabado por el docente, si existe
   ========================================================= */
let VOICE=null;
function pickVoice(){
  if(!("speechSynthesis" in window)) return;
  const vs=speechSynthesis.getVoices(); const want=DB&&DB.settings&&DB.settings.voice;
  VOICE = (want&&vs.find(v=>v.voiceURI===want)) || vs.find(v=>/^es[-_]ES/i.test(v.lang)) || vs.find(v=>/^es/i.test(v.lang)) || null;
}
if("speechSynthesis" in window){ pickVoice(); speechSynthesis.onvoiceschanged=pickVoice; }
function tts(text){
  if(quiet()) return;
  const my=++SPK;
  try{
    if(!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(voiceText(text)); u.lang="es-ES"; if(VOICE) u.voice=VOICE;
    const st=inStudent()?student():null;
    u.rate = st && st.helps && st.helps.lenta ? .65 : .9;
    // En algunos Android se pierde lo que se pide justo tras cancelar: pequeña espera
    setTimeout(()=>{ if(my!==SPK) return; try{ speechSynthesis.resume(); speechSynthesis.speak(u); }catch(e){} },60);
  }catch(e){}
}
/* Al salir de una actividad se corta lo que suena y se ignoran las locuciones que estaban programadas
   (cuentos, enunciados que se dicen con retraso…) durante un momento. Al empezar otra actividad se vuelve a hablar. */
let QUIET_UNTIL=0;
const quiet=()=>Date.now()<QUIET_UNTIL;
function hush(){ SPK++; QUIET_UNTIL=Date.now()+2500;
  try{ if("speechSynthesis" in window) speechSynthesis.cancel(); }catch(e){}
  try{ if(AUDIO.current){ AUDIO.current.pause(); AUDIO.current=null; } }catch(e){} }
function say(text,key){
  if(quiet()) return;
  SPK++;
  if(key && AUDIO.has(key)){ try{speechSynthesis.cancel();}catch(e){} AUDIO.play(key); return; }
  if(key&&key.startsWith("silaba:")) text=sylVoice(text);
  else if(key&&key.startsWith("palabra:")&&WORD_VOICE[text]) text=WORD_VOICE[text];
  tts(text);
}
/* Enunciados: el docente puede grabarlos por trozos. Si no hay ninguno grabado, se dicen enteros con la voz del equipo */
let SPK=0;
const INSTR={
  "palmadas":"¿Cuántas palmadas tiene?","mas":"¿Cuál tiene más palmadas?","menos":"¿Cuál tiene menos palmadas?",
  "empieza":"¿Qué palabra empieza por…","tiene":"¿Qué palabra tiene…","termina":"¿Qué palabra termina en…",
  "intrusa":"Tres palabras empiezan igual. ¿Cuál es la diferente?","rima":"¿Qué palabra rima con…",
  "si-a":"Si a…","quitas":"…le quitas…","queda":"…¿qué queda?","pones":"…le pones delante…","sale":"…¿qué palabra sale?",
  "di":"Di…","reves":"…al revés","igual":"¿Empiezan igual?","cadena":"¿Qué palabra empieza como termina…",
  "cuantas-pal":"¿Cuántas palabras tiene la frase?","trocitos":"Escucha los trocitos y toca el dibujo","escena":"Escucha y toca el dibujo",
  "verdad":"¿Es verdad o es mentira?","une":"Une cada palabra con su dibujo","equivocada":"¿Qué tarjeta tiene mal la palabra?",
  "copia-letra":"Copia la letra","copia-silaba":"Copia la sílaba","copia-palabra":"Copia la palabra","copia-frase":"Copia la frase",
  "repasa-letra":"Repasa la letra","repasa-silaba":"Repasa la sílaba","repasa-palabra":"Repasa la palabra","repasa-frase":"Repasa la frase","completa":"¿Qué letra falta? Escríbela","completa-silaba":"¿Qué sílaba falta? Escríbela",
  "escribe-ves":"¿Qué es? Escribe su nombre","ordena":"Ordena las letras","escribe-oyes":"Escribe lo que oyes",
  "empieza-letra":"¿Con qué letra empieza? Escríbela","pre":"Repasa el camino sin salirte","completa-frase":"¿Qué palabra falta? Escríbela",
  "dictado-frase":"Escucha y forma la frase",
  "ordena-pictos":"Escucha y ordena los pictogramas","ordena-palabras":"Ahora pon cada palabra debajo de su pictograma",
  "tonica-separa":"Separa la palabra en sílabas","tonica-marca":"Toca la sílaba que suena más fuerte","tonica-tipo":"¿Es aguda, llana o esdrújula?","tonica-tilde":"¿Lleva tilde?",
  "ayuda-geo":"Te ayudo: en rojo lo que sobra y con puntos lo que falta","ayuda-robot":"Te ayudo: el primer paso va a la casilla marcada",
  "toca":"Toca una de las respuestas","huecos":"Primero completa todos los huecos","ayuda":"Te ayudo: he quitado una"
};
const I=id=>({k:"ins:"+id,t:INSTR[id].replace(/…/g,"").trim()});
const Wd=w=>({k:"palabra:"+w,t:WORD_VOICE[w]||w});
/* Sílabas sueltas: algunas voces las leen como palabras inglesas («to» → «tu», «he» → «ji»).
   Con tilde en la vocal fuerte (tó, hé, qué, güé…) la voz las lee siempre en español; no cambia lo que se ve. */
const ACC_V={a:"á",e:"é",i:"í",o:"ó",u:"ú"};
function sylVoice(x){
  x=String(x).toLowerCase(); if(/[áéíóú]/.test(x)) return x;
  let i=-1; for(let j=x.length-1;j>=0;j--) if("aeo".includes(x[j])){ i=j; break; }
  if(i<0) for(let j=x.length-1;j>=0;j--) if("iu".includes(x[j])){ i=j; break; }
  return i<0?x:x.slice(0,i)+ACC_V[x[i]]+x.slice(i+1);
}
// palabras sueltas que coinciden con palabras inglesas
const WORD_VOICE={pie:"pié",pan:"pán"};
/* SOLO PARA LA VOZ (nunca se muestra en pantalla): se marca con tilde la sílaba que ya es tónica en las palabras cortas
   («cóme», «sále», «pié»). En español no cambia la pronunciación, pero impide que la voz lea palabras como «come»,
   «sale», «be» o «to» en inglés. Las palabras átonas cortas (el, la, de, en…) se dejan igual para que suene natural. */
const UNSTRESSED=new Set(["el","la","los","las","lo","un","una","unos","unas","de","del","a","al","en","con","por","para","y","o","u","e","que","se","le","les","nos","os","su","sus","mi","mis","tu","tus","ni","sin","te","me","si"]);
const ACCV={a:"á",e:"é",i:"í",o:"ó",u:"ú",A:"Á",E:"É",I:"Í",O:"Ó",U:"Ú"};
function stressWord(w){
  const low=w.toLowerCase();
  if(/[áéíóú]/i.test(w)||UNSTRESSED.has(low)||!/[aeiou]/i.test(w)) return w;
  // Solo palabras cortas (to, be, come, sale…), que son las que la voz confunde con el inglés. En las largas o con
  // diptongo la tilde de más puede cambiar la pronunciación («cópia» sonaba «copía»), así que se dejan como están.
  if(low.length>4||/[aeiouü][aeiou]|[aeiou]y$/.test(low)) return w;
  const syl=silabear(low); if(!syl.length) return w;
  const last=low[low.length-1];
  const si=syl.length===1?0:(/[aeiouns]/.test(last)?syl.length-2:syl.length-1);
  let pos=syl.slice(0,si).join("").length; const sy=syl[si];
  let j=-1; for(let k=sy.length-1;k>=0;k--) if("aeo".includes(sy[k])){ j=k; break; }
  if(j<0) for(let k=sy.length-1;k>=0;k--) if("iu".includes(sy[k])){ j=k; break; }
  if(j<0) return w;
  pos+=j; return w.slice(0,pos)+(ACCV[w[pos]]||w[pos])+w.slice(pos+1);
}
// Los signos de apertura (¿ ¡) se quitan solo para la voz: algunas voces cortan la entonación al encontrarlos;
// la de pregunta o exclamación la marca el signo final (?) (!), que se deja.
const voiceText=t=>String(t).replace(/[¿¡]/g,"").replace(/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+/g,stressWord);
// Nombres de letras para la voz: «be», «de», «te», «a», «i»… se leen a veces en inglés («bi», «ti», «ei») aunque vayan
// dentro de una frase. Con tilde (bé, dé, té, á, í) la voz los dice en español. En pantalla no cambia nada.
const LV=l=>{ const n=LETTER_NAMES[l]||l; return /^[^aeiouáéíóú]*[aeiou][^aeiouáéíóú]*$/.test(n)?sylVoice(n):n; };
const Sy=x=>({k:"silaba:"+x,t:sylVoice(x)});
function ttsWait(text){
  return new Promise(res=>{ let done=false; const fin=()=>{ if(!done){done=true;res();} };
    try{ if(!("speechSynthesis" in window)||quiet()) return fin();
      const u=new SpeechSynthesisUtterance(voiceText(text)); u.lang="es-ES"; if(VOICE) u.voice=VOICE;
      const st=inStudent()?student():null; u.rate=st&&st.helps&&st.helps.lenta?.65:.9;
      u.onend=fin; u.onerror=fin; speechSynthesis.resume(); speechSynthesis.speak(u); }catch(e){ fin(); }
    setTimeout(fin,900+text.length*110); });
}
function speak(parts,gap=0){
  if(quiet()) return;
  parts=parts.filter(p=>p&&p.t);
  if(!gap && !parts.some(p=>p.k&&AUDIO.has(p.k))) return tts(parts.map(p=>p.t).join(" "));
  const my=++SPK; try{speechSynthesis.cancel();}catch(e){}
  (async()=>{ for(const p of parts){ if(my!==SPK) return;
    if(p.k&&AUDIO.has(p.k)) await AUDIO.playWait(p.k); else await ttsWait(p.t);
    if(gap&&my===SPK) await new Promise(r=>setTimeout(r,gap)); } })();
}
function praise(name){
  if(DB.settings.praise===false||quiet()) return;
  const rec=["animo:1","animo:2","animo:3"].filter(k=>AUDIO.has(k));
  if(rec.length) return AUDIO.play(pick(rec));
  tts(name?`¡Muy bien, ${name}!`:pick(["¡Muy bien!","¡Genial!","¡Eso es!","¡Fenomenal!"]));
}
function tryAgain(){ sfx("bad"); if(S.pending) S.pending.tries++; say("Prueba otra vez","aviso:otra"); }

