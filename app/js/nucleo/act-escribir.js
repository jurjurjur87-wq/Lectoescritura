/* Lectoescritura · Actividades de Escribir: abecedario, trazado, copia y dictado.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* ---------- ESCRIBIR ---------- */
function letterStats(stId){
  const done={};
  DB.records.filter(r=>r.st===stId&&r.area==="escritura"&&r.lvl===1&&!r.fail).forEach(r=>{done[r.item]=Math.max(done[r.item]||0,r.acc)});
  return done;
}
function screenAlphabet(){
  flushPending(); S.screenSeq=(S.screenSeq||0)+1;
  const st=student(); applyLook(); const en=new Set(enabledLetters(st));
  const done=S.demo?{}:letterStats(st.id); const fcss=fontOf(st).css;
  h(`${topBar("Elige una letra",true)}
  <div class="main">
    <div class="abc">${LETTERS.map(l=>`
      <button class="tile ${done[l]!=null?"done":""} ${en.has(l)?"":"off"}" data-l="${l}">
        ${done[l]!=null?`<span class="star">${ICON.star}</span>`:""}
        <span class="big" style="font-family:${fcss}">${txt(st,l)}</span>
      </button>`).join("")}</div>
    <p class="hint" style="margin-top:1em">${Object.keys(done).filter(l=>en.has(l)).length} de ${en.size} letras practicadas</p>
  </div>`);
  bindBack(backToArea);
  app.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>traceLetter(b.dataset.l));
}
function traceLetter(l){
  const st=student(); const en=enabledLetters(st);
  const w=wordOf(LETTER_WORD[l]);
  traceScreen({text:l,title:`La letra ${show(st,l)}`,word:w,intro:()=>speak([I("repasa-letra")]),speak:()=>say(`${LV(l)}, de ${w.w}`,"letra:"+l),
    lvl:1,act:"trazo",autoDemo:true,onBack:screenAlphabet,nextLabel:"Siguiente letra",
    onDone:()=>{ const i=en.indexOf(l); traceLetter(en[(i+1)%en.length]); }});
}
const KIND={1:"letra",2:"silaba",3:"palabra",4:"frase"};
const cleanPhrase=t=>t.replace(/[.,¿?¡!]/g,"").trim();
const sayItem=(it,lvl)=>it.phrase?say(it.phrase.t,"frase:"+it.phrase.t):lvl===1?say(LV(it.key),"letra:"+it.key):lvl===2?say(it.key,"silaba:"+it.key):say(it.key,"palabra:"+it.key);
// Tarjeta lateral con el modelo grande (sin dibujo): letras, sílabas y frases
const modelCard=(st,text,ph)=>`<div class="side-card word-card big-model">${ph?pic(ph.k,ph.e):""}<div class="word model-${text.length>12?"long":(text.length>8||/\s/.test(text.trim()))?"mid":"short"}" style="font-family:${fontOf(st).css}">${txt(st,text)}</div></div>`;
const earCard=()=>`<div class="side-card word-card ear-card"><span class="ear-big">${ICON.ear}</span><div class="muted">Escucha y escribe</div></div>`;
function actTrace(it,ctx){
  const isWord=ctx.lvl===3;
  if(it.phrase){
    return traceScreen({text:cleanPhrase(it.phrase.t),item:it.phrase.t,title:actName("escritura",ctx.lvl,"trazo"),lvl:ctx.lvl,act:"trazo",progress:[ctx.idx,ctx.n],
      side:`<div class="side-card word-card">${pic(it.phrase.k,it.phrase.e)}</div>`,intro:()=>speak([I("repasa-frase")]),speak:()=>sayItem(it,4),onBack:backToArea,onDone:firstTry=>ctx.done(firstTry)}); }
  traceScreen({text:it.key,title:actName("escritura",ctx.lvl,"trazo"),word:it.word||null,lvl:ctx.lvl,act:"trazo",progress:[ctx.idx,ctx.n],
    intro:()=>speak([I(isWord?"repasa-palabra":"repasa-silaba")]),speak:()=>say(it.key,(isWord?"palabra:":"silaba:")+it.key),
    onBack:backToArea,onDone:firstTry=>ctx.done(firstTry)});
}
// Copia (letra, sílaba, palabra o frase): se ve escrita y se escribe en la pauta sin modelo punteado
function actCopy(it,ctx){
  const st=student(); const lvl=ctx.lvl; const text=it.phrase?cleanPhrase(it.phrase.t):it.key;
  traceScreen({text,item:it.phrase?it.phrase.t:it.key,title:actName("escritura",lvl,"copia"),word:lvl===3?it.word:null,lvl,act:"copia",progress:[ctx.idx,ctx.n],
    blank:true,bigModel:true,side:lvl===3?undefined:modelCard(st,it.phrase?it.phrase.t:it.key,it.phrase),
    intro:()=>speak([I("copia-"+(it.phrase?"frase":KIND[lvl]))]),speak:()=>sayItem(it,lvl),onBack:backToArea,onDone:firstTry=>ctx.done(firstTry)});
}
// Escribe lo que oyes: a mano y sin verlo
function actDictHand(it,ctx){
  const lvl=ctx.lvl;
  traceScreen({text:it.key,title:actName("escritura",lvl,"dictado-mano"),lvl,act:"dictado-mano",progress:[ctx.idx,ctx.n],
    blank:true,side:earCard(),intro:()=>speak([I("escribe-oyes")]),speak:()=>sayItem(it,lvl),onBack:backToArea,onDone:firstTry=>ctx.done(firstTry)});
}
// ¿Con qué letra empieza?: se ve el dibujo y se escribe la primera letra
function actFirstLetter(it,ctx){
  const w=it.word;
  traceScreen({text:w.w[0],item:w.w,title:actName("escritura",1,"empieza-letra"),lvl:1,act:"empieza-letra",progress:[ctx.idx,ctx.n],
    blank:true,side:`<div class="side-card word-card">${pic(w.w,w.e)}</div>`,
    intro:()=>speak([I("empieza-letra")]),speak:()=>speak([Wd(w.w)]),onBack:backToArea,onDone:firstTry=>ctx.done(firstTry)});
}
// Preescritura: caminos para repasar
function actPre(it,ctx){
  const p=PRE.info(it.key);
  traceScreen({text:it.key,item:"trazo:"+it.key,title:actName("escritura",1,"preescritura")+" · "+p.name,lvl:1,act:"preescritura",progress:[ctx.idx,ctx.n],
    layoutFn:PRE.layout,side:`<div class="side-card word-card pre-card"><span class="pre-ico">${p.icon}</span><div class="word">${esc(p.name)}</div></div>`,
    speak:()=>speak([I("pre")]),autoDemo:true,onBack:backToArea,onDone:firstTry=>ctx.done(firstTry)});
}
// Completa: falta una letra (nivel 3) o una sílaba (nivel 2) y se escribe a mano
function actComplete(it,ctx){
  const st=student(); const w=it.word.w;
  let miss,pre,post;
  if(ctx.lvl===2){ const sy=it.word.s; miss=sy[it.idx]; pre=sy.slice(0,it.idx).join(""); post=sy.slice(it.idx+1).join(""); }
  else { miss=w[it.idx]; pre=w.slice(0,it.idx); post=w.slice(it.idx+1); }
  const gap=`<span class="gap-word">${pre?txt(st,pre):""}<span class="gap">?</span>${post?txt(st,post):""}</span>`;
  traceScreen({text:miss,item:w,title:actName("escritura",ctx.lvl,"completa"),word:it.word,lvl:ctx.lvl,act:"completa",progress:[ctx.idx,ctx.n],
    blank:true,wordHTML:gap,intro:()=>speak([I(ctx.lvl===2?"completa-silaba":"completa")]),speak:()=>speak([Wd(w)]),onBack:backToArea,onDone:firstTry=>ctx.done(firstTry)});
}
function traceScreen(o){
  const st=student(); applyLook();
  const tol=TOLERANCE[st.helps.tol]||TOLERANCE.media;
  const font=fontOf(st); const text=o.layoutFn?o.text:font.transform(o.text);
  const escolar=st.cfg.font==="cursiva";
  const ordered=o.layoutFn ? true : escolar ? ESCOLAR.supports(text) : TRAZOS.supports(text);
  const startMsg=o.blank?"Escribe en la pauta y pulsa «He terminado»":ordered?"Empieza en el punto verde y sigue la flecha":"Repasa la letra con el dedo";
  const showWord=o.word && (st.helps.picto || o.lvl>1 || o.blank);
  h(`${topBar((o.progress?"Escribir · ":"")+esc(o.title),true)}
  <div class="main trace-main">
    ${o.progress?dots(o.progress[0],o.progress[1]):""}
    <div class="trace-wrap">
      <div class="trace-side">
        ${o.side!==undefined?o.side:showWord?`<div class="side-card word-card ${o.bigModel?"big-model":""}">${pic(o.word.w,o.word.e)}<div class="word" style="font-family:${font.css}">${o.wordHTML||txt(st,o.word.w)}</div></div>`:""}
        <div class="tools">
          <button class="btn primary" data-say>${ICON.speaker}<span>Escuchar</span></button>
          ${ordered&&!o.blank?`<button class="btn" data-demo>${ICON.play}<span>Ver cómo se hace</span></button>`:""}
          <button class="btn" data-clear>${ICON.eraser}<span>Borrar</span></button>
          ${o.blank?`<button class="btn" data-hint>${ICON.eye}<span>Pista</span></button>`:""}
          ${ordered&&!o.blank?"":`<button class="btn ok" data-check>${ICON.check}<span>He terminado</span></button>`}
          <div class="side-card status"><div class="meter"><i data-meter></i></div><div class="hint" data-msg>${startMsg}</div></div>
        </div>
      </div>
      <div class="trace-board">${text.replace(/ /g,"").length>3&&!o.layoutFn?`<div class="rotate-hint">📱↻ Gira el móvil para escribir más grande</div>`:""}<canvas data-guide></canvas><canvas data-demo-c></canvas><canvas data-ink></canvas></div>
    </div>
  </div>`);
  const board=app.querySelector(".trace-board"), meter=app.querySelector("[data-meter]"), msg=app.querySelector("[data-msg]");
  const sens=sensible();
  const colors=sens?{ink:"#4A5568",done:"#3F7D5C",guide:"#EEF0F3",start:"#3F7D5C",dots:"#7A8394",future:"#D5D9E0",fill:"#E2E5EA",lines:["#E1E4E9","#B9C6D6","#8EA3BD"]}:{};
  const t0=performance.now(); let finished=false;
  const onProgress=(p,m,warn)=>{ meter.style.width=Math.round(p*100)+"%"; meter.style.background=warn?"var(--warn)":"var(--ok)"; if(m!=null&&m!=="") msg.textContent=m; else if(m==="" && p<1 && !finished) {} };
  const onSuccess=(acc,errors)=>{
    finished=true;
    record("escritura",o.lvl,o.item||o.text,errors+1,acc,performance.now()-t0,o.act);
    celebrate(); praise(); msg.textContent="¡Conseguido!";
    const tools=app.querySelector(".tools");
    const nb=document.createElement("button"); nb.className="btn primary next-btn"; nb.innerHTML=`${ICON.next}<span>${o.nextLabel||"Siguiente"}</span>`;
    const tok=S.screenSeq; nb.onclick=()=>{cleanup(); if(S.screenSeq===tok) o.onDone(errors===0);}; tools.prepend(nb);
    if(!o.nextLabel) setTimeout(()=>{ if(document.body.contains(nb)) nb.click(); },1800);
  };
  const opts={text,guide:app.querySelector("[data-guide]"),ink:app.querySelector("[data-ink]"),demo:app.querySelector("[data-demo-c]"),
    tol,colors,onProgress,onSuccess,say:m=>tts(m),still:sens,fontCss:font.css,layout:o.layoutFn||(escolar?ESCOLAR.layout:null),blank:!!o.blank};
  const eng=o.blank?createFreeEngine(opts):ordered?createStrokeEngine(opts):createCoverageEngine(opts);
  startPending({area:"escritura",lvl:o.lvl,act:o.act,item:o.item||o.text,getTries:()=>eng.errors});
  let touched=false;
  app.querySelector("[data-ink]").addEventListener("pointerdown",()=>{ touched=true; if(S.pending) S.pending.touched=true; });
  bindBack(()=>{ cleanup(); o.onBack(); });
  app.querySelector("[data-say]").onclick=o.speak;
  app.querySelector("[data-clear]").onclick=()=>{ eng.clear(); msg.textContent=startMsg; };
  const hb=app.querySelector("[data-hint]"); if(hb) hb.onclick=()=>{ eng.hint(); msg.textContent="Fíjate bien… ¡ahora tú!"; };
  const ch=app.querySelector("[data-check]"); if(ch) ch.onclick=()=>eng.check(true);
  const dm=app.querySelector("[data-demo]"); if(dm) dm.onclick=()=>eng.demo();
  let first=true;
  const ro=new ResizeObserver(()=>{ const r=board.getBoundingClientRect(); if(r.width<10||r.height<10) return; eng.resize(r.width,r.height);
    if(first){ first=false; setTimeout(()=>{ (o.intro||o.speak)(); if(ordered&&o.autoDemo) setTimeout(()=>{ if(!touched) eng.demo(); },900); },300); } });
  function cleanup(){ ro.disconnect(); eng.destroy(); }
  const _back=app.querySelector("[data-back]"); if(_back) _back.addEventListener("click",flushPending,true);
  document.fonts.load(`100px ${font.css}`).then(()=>ro.observe(board));
}

