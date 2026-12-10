/* Lectoescritura · Motor de actividades: banco de ejercicios, rondas, fin de ronda, pistas y pantallas de elegir.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* ---------- Banco de ejercicios según las letras activas ---------- */
function pools(st){
  const en=new Set(enabledLetters(st));
  const ok=w=>[...stripAcc(w)].filter(c=>/[a-zñ]/.test(c)).every(c=>en.has(c));
  let syl=SYLLABLES.filter(ok); if(syl.length<4) syl=SYLLABLES;
  let words=WORDS.filter(x=>ok(x.w)); if(words.length<4) words=WORDS;
  let phr=PHRASES.filter(x=>ok(x.t.replace(/[.,]/g,""))); if(phr.length<3) phr=PHRASES;
  let short=SHORT_PHRASES.filter(x=>ok(x.t.replace(/[.,]/g,""))); if(short.length<8) short=SHORT_PHRASES;
  return {letters:enabledLetters(st), syl, words, phr, short, multi:words.filter(w=>w.s.length>1)};
}
// Lo que ha salido hace poco a cada alumno, para no repetírselo enseguida. Se guarda entre sesiones.
let RECENT_ALL={};
async function initRecent(){ try{ localStorage.removeItem("lectoescritura.recent"); RECENT_ALL=(await IDB.get("meta","recent"))||{}; }catch(e){ RECENT_ALL={}; } }
const recentList=()=>{ const k=S.studentId||(S.demo?"clase:"+S.groupId:"docente"); return RECENT_ALL[k]||(RECENT_ALL[k]=[]); };
const keyOf=x=>typeof x==="string"?x:(x.w||x.t||x.key||JSON.stringify(x));
let _recT=null;
function remember(k){ const R=recentList(); R.push(k); while(R.length>250) R.shift();
  clearTimeout(_recT); _recT=setTimeout(()=>{ const ids=new Set(DB.students.map(s=>s.id));
    Object.keys(RECENT_ALL).forEach(k=>{ if(!ids.has(k)&&!k.startsWith("clase:")&&k!=="docente") delete RECENT_ALL[k]; });
    IDB.put("meta","recent",RECENT_ALL).catch(()=>{}); },800); }
function pickFresh(arr,m=1,kf=keyOf){
  if(!arr.length) return [];
  const R=recentList(); const fresh=arr.filter(x=>!R.includes(kf(x))); const src=fresh.length>=Math.max(m,3)?fresh:arr;
  const out=[]; const bag=shuffle(src);
  while(out.length<m){ const it=bag.length?bag.pop():pick(src); if(out.includes(it)&&src.length>out.length) continue; out.push(it); remember(kf(it)); }
  return out;
}
const roundLen=st=>+((st&&st.helps&&st.helps.ronda)||ROUND);
function actNueva(it,ctx){ return NUEVAS[it.act].show(it,ctx,actName(ctx.area,ctx.lvl,it.act),student()); }
function buildItems(area,lvl,st,n=ROUND,only){
  if(only&&NUEVAS[only]){ const X=NUEVAS[only], N=X.len?Math.min(n,X.len):n, R=recentList(), out=[];   // actividades nuevas (nuevas.js)
    for(let i=0;i<N;i++){ let it; for(let t=0;t<10;t++){ it=Object.assign({act:only},X.make(i,N,lvl)); if(!R.includes(it.key)&&!out.some(x=>x.key===it.key)) break; }
      remember(it.key); out.push(it); }
    return out; }
  if(area==="geo") return GEO.items(lvl,n,only);
  if(area==="mates"){ const out=[]; const R=recentList();
    for(let i=0;i<n;i++){ let p; for(let t=0;t<8;t++){ p=MATES.make(only.slice(2),lvl); if(!R.includes(p.key)&&!out.some(x=>x.key===p.key)) break; }
      remember(p.key); p.act=only; out.push({act:only,p,key:p.key}); }
    return out; }
  const P=pools(st); const acts=only?[only]:ACTIVITIES[area][lvl]; const items=[];
  const pickN=(arr,m)=>pickFresh(arr,m);
  for(let i=0;i<n;i++){
    const act=acts[i%acts.length];
    let it;
    if(act==="toca-letra") it={act,key:pickN(P.letters,1)[0]};
    else if(act==="toca-silaba") it={act,key:pickN(P.syl,1)[0]};
    else if(act==="falta-silaba"||act==="forma-palabra"){ it={act,word:pickN(P.multi.length?P.multi:WORDS.filter(w=>w.s.length>1),1)[0]}; it.key=it.word.w; }
    else if(act==="elige-palabra"||act==="falta-letra"){ it={act,word:pickN(P.words,1)[0]}; it.key=it.word.w; }
    else if(act==="elige-dibujo"||act==="ordena-frase"||act==="tijeras"){ it={act,phrase:pickN(P.phr,1)[0]}; it.key=it.phrase.t; }
    else if(act==="contar-silabas"||act==="une-silabas"){ it={act,word:pickN(WORDS.filter(w=>w.s.length<=4&&(act==="contar-silabas"||w.s.length>=2)),1)[0]}; it.key=it.word.w; }
    else if(act==="silaba-tonica-tilde"){ const T=TONICA.tildeWords(); const g=pick([["aguda",true],["aguda",false],["llana",true],["llana",false],["esdrújula",true]]);
      it={act,word:pickN(T.filter(w=>w.k===g[0]&&w.tilde===g[1]),1)[0]||pickN(T,1)[0]}; it.key=it.word.w; }
    else if(act==="silaba-tonica"){ const T=TONICA.words(); const k=pick(["aguda","llana","esdrújula"]); it={act,word:pickN(T.filter(w=>w.k===k),1)[0]||pickN(T,1)[0]}; it.key=it.word.w; }
    else if(act==="cuenta-palabras"){ it={act,phrase:pickN(PHRASES.filter(p=>p.t.split(" ").length<=6),1)[0]}; it.key=it.phrase.t; }
    else if(act==="quita-silaba"){ it={act,word:pickN(WORDS.filter(w=>w.s.length>=3&&new Set(w.s).size===w.s.length),1)[0]}; it.key=it.word.w; }
    else if(act==="da-la-vuelta"){ it={act,word:pickN(WORDS.filter(w=>w.s.length===2&&w.s[0]!==w.s[1]),1)[0]}; it.key=it.word.w; }
    else if(act==="mas-larga"||act==="termina-en"||act==="intrusa"||act==="rima"){ it={act}; }
    else if(act==="sonido-en"||act==="empieza-por"){ it={act}; }
    else if(act==="escucha-ordena"){ it={act,scene:orderScene()}; it.key=sceneText(it.scene); }
    else if(act==="elige-escena"||act==="monta-escena"){ it={act,scene:randomScene()}; it.key=sceneText(it.scene); }
    else if(["mas-corta","suena-igual","encadenadas","anade-silaba","une-dibujo","intrusa-lee"].includes(act)){ it={act}; }
    else if(act==="verdad-mentira"){ const P2=VERDAD.filter(v=>stripAcc(v.t.toLowerCase()).replace(/[^a-zñ]/g,"").split("").every(c=>enabledLetters(st).includes(c)));
      const src=(P2.length>=10?P2:VERDAD); const want=Math.random()<.5; it={act,item:pickN(src.filter(v=>v.ok===want),1)[0]}; it.key=it.item.t; }
    else if(area==="escritura"&&lvl===4&&["trazo","copia","dictado","completa-frase"].includes(act)){
      const ph=pickN(P.short||SHORT_PHRASES,1)[0]; it={act,phrase:ph,key:ph.t};
      if(act==="completa-frase"){ const ws=ph.t.replace(/[.,]/g,"").split(" "); let i=ws.findIndex(x=>x.toLowerCase()===ph.k); if(i<0) i=ws.map((x,j)=>[x.length,j]).filter(([,j])=>j>0).sort((a,b)=>b[0]-a[0])[0][1]; it.idx=i; }
    }
    else if(act==="preescritura"){ it={act,key:pickN(PRE.list,1)[0]}; }
    else if(act==="copia"||act==="dictado-mano"){
      if(lvl===1) it={act,key:pickN(P.letters,1)[0]};
      else if(lvl===2) it={act,key:pickN(P.syl,1)[0]};
      else { const w=pickN(P.words.filter(x=>x.w.length<=(act==="copia"?7:6)),1)[0]||pickN(WORDS,1)[0]; it={act,key:w.w,word:w}; }
    }
    else if(act==="empieza-letra"){ const en=enabledLetters(st); const src=P.words.filter(w=>en.includes(w.w[0])); const w=pickN(src.length>=4?src:WORDS.filter(x=>/^[a-zñ]/.test(x.w)),1)[0]; it={act,key:w.w,word:w}; }
    else if(act==="escribe-dibujo"||act==="ordena-letras"){ const w=pickN(P.words.filter(x=>x.w.length>=3&&x.w.length<=7&&new Set(x.w).size>1),1)[0]||pickN(WORDS,1)[0]; it={act,key:w.w,word:w}; }
    else if(act==="completa"&&lvl===2){ const w=pickN(P.multi.length?P.multi:WORDS.filter(x=>x.s.length>1),1)[0]; it={act,key:w.w,word:w,idx:Math.floor(Math.random()*w.s.length)}; }
    else if(act==="completa"){ const w=pickN(P.words.filter(x=>x.w.length>=3&&x.w.length<=8),1)[0]||pickN(WORDS.filter(x=>x.w.length>=3),1)[0];
      const idx=pick([...w.w].map((c,i)=>/[a-zñ]/.test(c)?i:-1).filter(i=>i>=0)); it={act,key:w.w,word:w,idx}; }
    else if(act==="trazo"||act==="dictado"){
      if(lvl===2) it={act,key:pickN(P.syl,1)[0]};
      else { const w=pickN(P.words.filter(x=>x.w.length<=7),1)[0]||pickN(WORDS,1)[0]; it={act,key:w.w,word:w}; }
    }
    items.push(it);
  }
  // evita repetir el mismo elemento seguido
  return items;
}

const TRACE_ACTS=["trazo","copia","completa","preescritura","dictado-mano","empieza-letra"];
function runRound(area,lvl,items,again,title){
  let idx=0, good=0; const token=S.screenSeq;
  const next=()=>{
    if(idx>=items.length) return roundEnd(area,good,items.length,again,title);
    const it=items[idx];
    const done=firstTry=>{ if(S.screenSeq!==token || !student()) return; if(firstTry) good++; idx++; next(); };
    const ctx={area,lvl,idx,n:items.length,done};
    const A={
      "toca-letra":actChooseSound,"toca-silaba":actChooseSound,"falta-silaba":actMissing,"falta-letra":actMissing,
      "elige-palabra":actChooseWord,"elige-dibujo":actChoosePicture,"forma-palabra":actBuild,"ordena-frase":actBuild,
      "dictado":actBuild,"trazo":actTrace,"tijeras":actScissors,
      "contar-silabas":actCountSyl,"mas-larga":actLonger,"une-silabas":actBlend,"cuenta-palabras":actCountWords,"termina-en":actEnds,
      "intrusa":actOddOne,"rima":actRhyme,"quita-silaba":actDelete,"da-la-vuelta":actReverse,"sonido-en":actSound,"empieza-por":actSound,"elige-escena":actChooseScene,"monta-escena":actBuildScene,
      "mas-corta":actLonger,"suena-igual":actSameStart,"encadenadas":actChain,"anade-silaba":actAdd,
      "une-dibujo":actMatch,"escucha-ordena":actListenOrder,"silaba-tonica-tilde":actTonic,"silaba-tonica":actTonic,"intrusa-lee":actWrongCard,"verdad-mentira":actTrueFalse,"copia":actCopy,"completa":actComplete,
      "preescritura":actPre,"dictado-mano":actDictHand,"empieza-letra":actFirstLetter,"escribe-dibujo":actBuild,"ordena-letras":actBuild,"completa-frase":actBuild
    }[it.act]||(NUEVAS[it.act]?actNueva:it.act.startsWith("m-")?actMath:it.act.startsWith("g-")?actGeo:null);
    if(!TRACE_ACTS.includes(it.act)) startPending({area,lvl,act:it.act,ref:it});
    A(it,ctx);
  };
  next();
}
function roundEnd(area,good,total,again,title){
  const st=student(); applyLook();
  const stars=good===total?3:good>=total*.6?2:1;
  celebrate(true); praise(st.name);
  const tp=turnsPanel(st);
  h(`${topBar(AREA_TITLE[area]+(title?" · "+esc(title):""),true)}
  <div class="main center re-main ${tp?"with-turns":""}">
    <section class="re-card ${mascota(area)?"with-masc":""}">
      ${mascota(area,stars>=2?"celebra":"normal","masc-re")}
      <div class="stars">${[0,1,2].map(i=>`<span class="${i<stars?"on":""}">${ICON.star}</span>`).join("")}</div>
      <h2>${stars===3?"¡Perfecto":"¡Muy bien"}, ${esc(st.name)}!</h2>
      <div class="re-score"><b>${good}</b><span>de ${total} a la primera</span></div>
      <div class="re-bar" aria-hidden="true"><i style="--p:${total?good/total:0}"></i></div>
      <div class="row re-actions">
        <button class="btn primary big-btn" data-again>${ICON.again} Otra vez</button>
        <button class="btn big-btn" data-home>${ICON.home} Actividades</button>
      </div>
    </section>
    ${tp}
  </div>`);
  bindBack(backToArea);
  app.querySelector("[data-again]").onclick=again;
  app.querySelector("[data-home]").onclick=backToArea;
  bindTurns(st,again);
}
/* Turnos en la pizarra: al acabar un alumno se elige quién sigue (o al azar entre los que aún no han salido)
   y entra directamente en la misma actividad. «Finalizar» cierra los turnos y vuelve a «¿Quién eres?». */
function turnsPanel(st){
  if(S.demo||DB.settings.turns===false) return "";
  const g=byId(DB.groups,S.groupId); if(!g) return "";
  S.turns=S.turns&&S.turns.g===g.id?S.turns:{g:g.id,done:[]};
  if(!S.turns.done.includes(st.id)) S.turns.done.push(st.id);
  const others=DB.students.filter(x=>inGroup(x,g.id)&&x.id!==st.id).sort((a,b)=>a.name.localeCompare(b.name,"es"));
  if(!others.length) return "";
  return `<div class="turns">
    <div class="turn-head"><h3>¿Quién sigue?</h3><button class="btn primary" data-turnrand>${svgIco("dices","ico")} Al azar</button><button class="btn" data-turnend>Finalizar</button></div>
    <div class="turn-list">${others.map(x=>`<button class="turn ${S.turns.done.includes(x.id)?"done":""}" data-turn="${x.id}"><span class="av">${avIcon(x.avatar)}</span><span class="nm">${esc(x.name)}</span>${S.turns.done.includes(x.id)?`<span class="ok">${ICON.check||"✓"}</span>`:""}</button>`).join("")}</div>
  </div>`;
}
function bindTurns(st,again){
  const go=id=>{ S.studentId=id; again(); };
  app.querySelectorAll("[data-turn]").forEach(b=>b.onclick=()=>go(b.dataset.turn));
  const r=app.querySelector("[data-turnrand]"); if(r) r.onclick=()=>{
    const g=S.turns.g; const all=DB.students.filter(x=>inGroup(x,g)&&x.id!==st.id);
    let pool=all.filter(x=>!S.turns.done.includes(x.id)); if(!pool.length){ S.turns.done=[st.id]; pool=all; }
    const x=pick(pool); toast(`Le toca a ${x.name}`); setTimeout(()=>go(x.id),900); };
  const f=app.querySelector("[data-turnend]"); if(f) f.onclick=()=>{ S.turns=null; screenStudents(); };
}
// Tras dos fallos: se apagan las opciones incorrectas menos una
function giveHint(btns,isOk){
  const st=student(); if(st&&st.helps&&st.helps.pista===false) return false;
  const live=btns.filter(b=>!b.disabled); if(live.length<=2) return false;
  const wrong=shuffle(live.filter(b=>!isOk(+b.dataset.i))); wrong.slice(0,wrong.length-1).forEach(b=>{ b.disabled=true; b.classList.add("off"); b.classList.remove("picked","sel"); });
  if(S.pending) S.pending.tries++;
  mascotHint(pick(["Te quito unas cuantas. ¡Piensa otra vez!","¡Una pista! Ya quedan menos.","Fíjate bien, tú puedes."]));
  setTimeout(()=>speak([I("ayuda")]),900); return true;
}
const okBar=(label="Comprobar")=>`<div class="row okbar"><button class="btn ok big-btn" data-ok>${ICON.check} ${label}</button></div>`;
// Al empezar cada ejercicio solo se dice el nombre de la actividad; el contenido suena al tocar el botón de escuchar
const announce=title=>{ const n=String(title).split(" · ")[0].replace(/<[^>]+>/g,"").trim(); if(n) speak([{k:"act:"+n,t:n}]); };
function actHeader(ctx,title){
  return `${topBar(AREA_TITLE[ctx.area]+" · "+esc(title),true)}`;
}
/* Elección entre 3 opciones (base de varias actividades) */
function choiceScreen(ctx,{title,prompt,options,correct,fontCss,emo,onSay,sayKey,four,wide,two,record:rec}){
  const st=student(); applyLook();
  h(`${actHeader(ctx,title)}
  <div class="main act-main">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt">${prompt}</div>
    <div class="options ${four?"four":""} ${wide?"wide":""} ${two?"two-opt":""}">${options.map((o,i)=>`<button class="opt ${emo?"emo":""}" data-i="${i}"${o.label?` aria-label="${esc(o.label)}"`:""} style="${fontCss?`font-family:${fontCss}`:""}">${o.html}</button>`).join("")}</div>
    ${okBar()}
  </div>`);
  if(ctx.area==="geo"){ const m=app.querySelector(".act-main"); m.classList.add("n-act"); if(/<svg|g-word|g-row/.test(prompt)) m.classList.add("n-split"); }
  bindBack(backToArea);
  let tries=0, locked=false, sel=-1, hinted=false; const t0=performance.now();
  const sb=app.querySelector("[data-say]"); if(sb) sb.onclick=onSay;
  setTimeout(()=>announce(title),350);
  const btns=[...app.querySelectorAll(".opt")];
  // Tocar elige (y, si es un dibujo, lo dice); la respuesta se da con Comprobar
  btns.forEach(b=>b.onclick=()=>{ if(locked) return; sel=+b.dataset.i; btns.forEach(x=>x.classList.toggle("picked",x===b));
    const w=b.querySelector("[data-word]")?.dataset.word; if(w) say(w,"palabra:"+w); });
  app.querySelector("[data-ok]").onclick=()=>{ if(locked) return; if(sel<0){ speak([I("toca")]); return; } check(btns[sel]); };
  function check(b){
    if(locked) return; const o=options[+b.dataset.i]; tries++;
    if(o.ok){
      locked=true; b.classList.add("ok");
      rec(tries,performance.now()-t0);
      celebrate(); praise();
      setTimeout(()=>ctx.done(tries===1),1400);
    }else{
      b.classList.remove("bad","picked"); void b.offsetWidth; b.classList.add("bad"); sel=-1;
      tryAgain();
      if(!hinted && tries>=2 && giveHint(btns,i=>options[i].ok)){ hinted=true; tries++; }   // la ayuda cuenta como un intento
    }
  }
}
function actChooseSound(it,ctx){
  const st=student(); const isL=it.act==="toca-letra"; const P=pools(st);
  const pool=isL?P.letters:P.syl;
  const opts=shuffle([it.key,...shuffle(pool.filter(x=>x!==it.key)).slice(0,2)]);
  const w=isL?wordOf(LETTER_WORD[it.key]):null;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">${isL?"Escucha y toca la letra":"Escucha y toca la sílaba"}</span>${isL&&st.helps.picto&&w?pic(w.w,w.e):""}`,
    options:opts.map(x=>({html:txt(st,x),ok:x===it.key})), fontCss:fontOf(st).css,
    onSay:()=>isL?say(LV(it.key),"letra:"+it.key):say(it.key,"silaba:"+it.key),
    record:(tries,ms)=>record("lectura",ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-50*(tries-1)),ms,it.act)});
}
function actChooseWord(it,ctx){
  const st=student(); const P=pools(st);
  const opts=shuffle([it.word,...spread(P.words.filter(x=>x.w!==it.word.w),[it.word],2)]);
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`${pic(it.word.w,it.word.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>`,
    options:opts.map(x=>({html:txt(st,x.w),ok:x===it.word})), fontCss:fontOf(st).css,
    onSay:()=>say(it.word.w,"palabra:"+it.word.w),
    record:(tries,ms)=>record("lectura",ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-50*(tries-1)),ms,it.act)});
}
function actChoosePicture(it,ctx){
  const st=student(); const P=pools(st);
  const opts=shuffle([it.phrase,...spread(P.phr.filter(x=>x.k!==it.phrase.k),[it.phrase],2)]);
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<span class="phrase" style="font-family:${fontOf(st).css}">${txt(st,it.phrase.t)}</span><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>`,
    options:opts.map(x=>({html:pic(x.k,x.e,"emoji in-opt"),ok:x===it.phrase})), emo:true,
    onSay:null,
    record:(tries,ms)=>record("lectura",ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-50*(tries-1)),ms,it.act)});
  const sb=app.querySelector("[data-say]"); if(sb) sb.onclick=()=>say(it.phrase.t,"frase:"+it.phrase.t);
}
function actMissing(it,ctx){
  const st=student(); const w=it.word; const P=pools(st);
  let parts,hole,answer,pool;
  if(it.act==="falta-silaba"){ parts=[...w.s]; hole=Math.floor(Math.random()*parts.length); answer=parts[hole]; pool=P.syl; }
  else { parts=[...w.w]; const cand=parts.map((c,i)=>i).filter(i=>/[a-zñ]/.test(parts[i])); hole=pick(cand); answer=parts[hole]; pool=P.letters; }
  const opts=shuffle([answer,...shuffle(pool.filter(x=>x!==answer&&stripAcc(x)!==stripAcc(answer))).slice(0,2)]);
  const shown=parts.map((p,i)=>i===hole?`<span class="hole">${"&nbsp;".repeat(Math.max(2,p.length*2))}</span>`:txt(st,p)).join("");
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`${pic(w.w,w.e)}<span class="phrase" style="font-family:${fontOf(st).css}">${shown}</span><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>`,
    options:opts.map(x=>({html:txt(st,x),ok:x===answer})), fontCss:fontOf(st).css,
    onSay:()=>say(w.w,"palabra:"+w.w),
    record:(tries,ms)=>record("lectura",ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-50*(tries-1)),ms,it.act)});
}
/* Construir tocando piezas en orden: sílabas → palabra, palabras → frase, letras → dictado */
function actBuild(it,ctx){
  const st=student(); applyLook(); const fcss=fontOf(st).css; const P=pools(st);
  let target,extra,promptHTML,sayFn,introFn=null,title=actName(ctx.area,ctx.lvl,it.act),joiner="";
  if(it.act==="forma-palabra"){
    target=[...it.word.s]; extra=shuffle(P.syl.filter(x=>!target.includes(x))).slice(0,1);
    promptHTML=`${pic(it.word.w,it.word.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>`;
    sayFn=()=>say(it.word.w,"palabra:"+it.word.w);
  }else if(it.act==="ordena-frase"){
    target=it.phrase.t.replace(/\.$/,"").split(" "); extra=[]; joiner=" ";
    promptHTML=`${pic(it.phrase.k,it.phrase.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>`;
    sayFn=()=>say(it.phrase.t,"frase:"+it.phrase.t);
  }else if(it.act==="escribe-dibujo"||it.act==="ordena-letras"){
    const w=it.word; target=[...w.w];
    extra=it.act==="ordena-letras"?[]:shuffle(enabledLetters(st).filter(l=>!stripAcc(w.w).includes(l))).slice(0,2);
    promptHTML=`${pic(w.w,w.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">${it.act==="ordena-letras"?"Ordena las letras":"¿Qué es? Escribe su nombre"}</span>`;
    if(it.act==="ordena-letras"){ introFn=()=>speak([I("ordena")]); sayFn=()=>speak([Wd(w.w)]); } else sayFn=()=>speak([I("escribe-ves")]);
  }else if(it.act==="dictado"&&it.phrase){   // dictado de frases: palabras móviles con alguna de sobra
    target=it.phrase.t.replace(/\.$/,"").split(" "); joiner=" ";
    const lowT=target.map(x=>x.toLowerCase());
    extra=shuffle([...new Set(PHRASES.flatMap(p=>p.t.replace(/[.,]/g,"").split(" ")))].filter(x=>x.length>2&&!lowT.includes(x.toLowerCase())&&x[0]===x[0].toLowerCase())).slice(0,2);
    promptHTML=`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">Escucha y forma la frase</span>`;
    introFn=()=>speak([I("dictado-frase")]); sayFn=()=>sayItem(it,4);
  }else if(it.act==="completa-frase"){        // falta una palabra: se forma con letras
    const ws=it.phrase.t.replace(/\.$/,"").split(" "); const miss=ws[it.idx]; target=[...miss];
    extra=shuffle(enabledLetters(st).filter(l=>!stripAcc(miss.toLowerCase()).includes(l))).slice(0,2);
    const shown=ws.map((x,i)=>i===it.idx?`<span class="gap gap-long">?</span>`:txt(st,x)).join(" ");
    promptHTML=`${pic(it.phrase.k,it.phrase.e)}<span class="phrase" style="font-family:${fcss}">${shown}</span><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>`;
    introFn=()=>speak([I("completa-frase")]); sayFn=()=>sayItem(it,4);
  }else{ // dictado con letras móviles
    const txt=it.key; target=[...txt]; const w=it.word;
    const pool=enabledLetters(st).filter(l=>!txt.includes(l)&&!stripAcc(txt).includes(l));
    extra=shuffle(pool.length>=2?pool:LETTERS.filter(l=>!stripAcc(txt).includes(l))).slice(0,2);
    promptHTML=`${w&&st.helps.picto?pic(w.w,w.e):""}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">Escucha y escribe</span>`;
    introFn=()=>speak([I("escribe-oyes")]); sayFn=()=>say(txt,(w?"palabra:":"silaba:")+txt);
  }
  const tiles=shuffle([...target.map((t,i)=>({t,i})),...extra.map((t,j)=>({t,i:-1-j}))]);
  const slots=target.map(()=>null); let tries=0, locked=false; const t0=performance.now();
  h(`${actHeader(ctx,title)}
  <div class="main act-main">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt">${promptHTML}</div>
    <div class="slots ${joiner?"words":""}" style="font-family:${fcss}" data-slots></div>
    <div class="tiles" style="font-family:${fcss}" data-tiles></div>
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  app.querySelector("[data-say]").onclick=sayFn; setTimeout(introFn||(ctx.area==="escritura"?sayFn:()=>announce(title)),350);
  const sEl=app.querySelector("[data-slots]"), tEl=app.querySelector("[data-tiles]");
  function paint(){
    sEl.innerHTML=slots.map((s,i)=>`<button class="slot ${s?"full":""}" data-si="${i}" aria-label="${s?esc(s.t):"Hueco "+(i+1)}">${s?txt(st,s.t):""}</button>`).join(joiner?"":"");
    tEl.innerHTML=tiles.map((t,i)=>`<button class="piece ${slots.includes(t)?"used":""}" data-ti="${i}" aria-label="${esc(t.t)}">${txt(st,t.t)}</button>`).join("");
    sEl.querySelectorAll("[data-si]").forEach(b=>b.onclick=()=>{ if(locked) return; const i=+b.dataset.si; if(slots[i]){slots[i]=null;paint();} });
    tEl.querySelectorAll("[data-ti]").forEach(b=>b.onclick=()=>{
      if(locked) return; const t=tiles[+b.dataset.ti]; if(slots.includes(t)) return;
      const free=slots.indexOf(null); if(free<0) return; slots[free]=t; paint();
    });
    okBtn.classList.toggle("ready",!slots.includes(null));
  }
  const okBtn=app.querySelector("[data-ok]");
  okBtn.onclick=()=>{ if(locked) return; if(slots.includes(null)){ speak([I("huecos")]); return; } check(); };
  function check(){
    tries++;
    const ok=slots.every((s,i)=>s.t===target[i]);
    if(ok){
      locked=true; sEl.classList.add("ok");
      record(ctx.area,ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-34*(tries-1)),performance.now()-t0,it.act);
      celebrate(); praise(); setTimeout(()=>ctx.done(tries===1),1500);
    }else{
      locked=true;
      sEl.querySelectorAll(".slot").forEach((b,i)=>{ if(slots[i].t!==target[i]) b.classList.add("bad"); });
      tryAgain();
      setTimeout(()=>{ slots.forEach((s,i)=>{ if(s.t!==target[i]) slots[i]=null; }); locked=false; paint(); },1100);
    }
  }
  paint();
}

