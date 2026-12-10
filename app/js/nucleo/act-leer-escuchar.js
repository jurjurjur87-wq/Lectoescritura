/* Lectoescritura · Actividades de Leer y Escuchar (une, verdad o mentira, conciencia fonológica, escenas, tijeras, sílaba tónica, escucha y ordena).
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* ---------- LEER: une, tarjeta equivocada, verdad o mentira ---------- */
// ¿Se confundirían dos dibujos? Mismo emoji, misma familia (pan/barra, perro/cachorro…) o mismo pictograma de ARASAAC
const keyW=x=>typeof x==="string"?x:(x.w||x.k);
function clash(a,b){ const A=keyW(a), B=keyW(b); if(A===B) return true;
  if(a.e&&b.e&&a.e===b.e) return true;
  if(FAM[A]!=null&&FAM[A]===FAM[B]) return true;
  const ids=DB.settings.pictoIds||{}; return !!(ids[A]&&ids[A]===ids[B]); }
// Elige n de cands que no se confundan entre sí ni con los ya elegidos
function spread(cands,chosen,n){ const out=[]; for(const c of shuffle(cands)){ if([...chosen,...out].some(x=>clash(x,c))) continue; out.push(c); if(out.length===n) break; }
  return out.length===n?out:out.concat(shuffle(cands.filter(c=>!out.includes(c)&&!chosen.includes(c))).slice(0,n-out.length)); }
const distinctPics=(arr,n)=>spread(arr,[],n);
// Une palabra y dibujo: tres parejas
function actMatch(it,ctx){
  const st=student(); applyLook(); const P=pools(st); const fcss=fontOf(st).css;
  const words=distinctPics(pickFresh(P.words.length>=6?P.words:WORDS,6),3); it.key="une:"+words.map(w=>w.w).join(",");
  const left=shuffle([...words]), right=shuffle([...words]);
  const pairs=new Map(); let selL=null, tries=0, locked=false; const t0=performance.now();
  const COL=["#6A55B5","#E0618A","#2E9E8F"];
  h(`${actHeader(ctx,actName(ctx.area,ctx.lvl,it.act))}
  <div class="main act-main">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt"><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">Toca una palabra y después su dibujo</span></div>
    <div class="match"><div class="m-col" data-l></div><div class="m-col" data-r></div></div>
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  const sayIt=()=>speak([I("une")]); app.querySelector("[data-say]").onclick=sayIt; setTimeout(()=>announce(actName(ctx.area,ctx.lvl,it.act)),350);
  const L=app.querySelector("[data-l]"), R=app.querySelector("[data-r]");
  const colorOf=w=>{ const i=[...pairs.keys()].indexOf(w); return i<0?null:COL[i%3]; };
  function paint(){
    L.innerHTML=left.map((w,i)=>{ const c=colorOf(w); return `<button class="m-item m-word ${selL===w?"picked":""} ${c?"paired":""}" data-i="${i}" style="font-family:${fcss};${c?`--pc:${c}`:""}">${txt(st,w.w)}</button>`; }).join("");
    R.innerHTML=right.map((w,i)=>{ const k=[...pairs.entries()].find(e=>e[1]===w); const c=k?colorOf(k[0]):null; return `<button class="m-item m-pic ${c?"paired":""}" data-i="${i}" style="${c?`--pc:${c}`:""}">${pic(w.w,w.e,"emoji in-opt")}</button>`; }).join("");
    L.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{ if(locked) return; const w=left[+b.dataset.i]; if(pairs.has(w)){ pairs.delete(w); selL=null; } else selL=selL===w?null:w; paint(); });
    R.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{ if(locked) return; const w=right[+b.dataset.i];
      const owner=[...pairs.entries()].find(e=>e[1]===w); if(owner){ pairs.delete(owner[0]); paint(); return; }
      if(!selL){ speak([{t:"Primero toca una palabra"}]); return; } pairs.set(selL,w); selL=null; paint(); });
  }
  app.querySelector("[data-ok]").onclick=()=>{
    if(locked) return; if(pairs.size<3){ speak([I("huecos")]); return; }
    tries++; const wrong=[...pairs.entries()].filter(([a,b])=>a!==b);
    if(!wrong.length){ locked=true; app.querySelector(".match").classList.add("ok");
      record(ctx.area,ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-34*(tries-1)),performance.now()-t0,it.act);
      celebrate(); praise(); setTimeout(()=>ctx.done(tries===1),1400); return; }
    locked=true; wrong.forEach(([a])=>{ const i=left.indexOf(a); L.children[i].classList.add("bad"); }); tryAgain();
    setTimeout(()=>{ wrong.forEach(([a])=>pairs.delete(a)); locked=false; paint(); },1100);
  };
  paint();
}
// La tarjeta equivocada: una tarjeta tiene la palabra de otro dibujo
function actWrongCard(it,ctx){
  const st=student(); const P=pools(st); const fcss=fontOf(st).css;
  const src=P.words.length>=8?P.words:WORDS;
  const cards=distinctPics(pickFresh(src,6),3); const odd=pick(cards);
  const first=w=>stripAcc(w.s[0]);
  const ok=w=>!cards.includes(w)&&!cards.some(c=>clash(c,w));
  const lie=pick(src.filter(w=>ok(w)&&first(w)===first(odd)))||pick(src.filter(ok));
  it.key="equivocada:"+odd.w;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">¿Qué tarjeta tiene mal la palabra?</span>`,
    options:cards.map(w=>({html:`${pic(w.w,w.e,"emoji in-opt")}<span class="card-w" style="font-family:${fcss}">${txt(st,w===odd?lie.w:w.w)}</span>`,ok:w===odd})), emo:true,
    onSay:()=>speak([I("equivocada")]), record:recFirst(ctx,it)});
  app.querySelectorAll(".opt").forEach(b=>b.classList.add("picword"));
}
// ¿Verdad o mentira?
function actTrueFalse(it,ctx){
  const st=student(); const v=it.item; const w=wordOf(v.k)||{w:v.k,e:"❓"};
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`${pic(w.w,w.e)}<span class="phrase" style="font-family:${fontOf(st).css}">${txt(st,v.t)}</span><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button>`,
    options:[{html:`<span class="yn">✅</span><b>Verdad</b>`,ok:v.ok},{html:`<span class="yn">❌</span><b>Mentira</b>`,ok:!v.ok}], two:true,
    onSay:()=>speak([I("verdad")]), record:recFirst(ctx,it)});
}

/* ---------- ESCUCHAR: conciencia fonológica y comprensión oral ---------- */
const recFirst=(ctx,it)=>(tries,ms)=>record(ctx.area,ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-50*(tries-1)),ms,it.act);
function actCountSyl(it,ctx){
  const w=it.word, n=w.s.length;
  const clap=k=>`<span class="claps">${Array.from({length:k},()=>`<i>${ICON.clap}</i>`).join("")}</span><b>${k}</b>`;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`${pic(w.w,w.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">¿Cuántas palmadas tiene?</span>`,
    options:[1,2,3,4].map(k=>({html:clap(k),ok:k===n})), four:true,
    onSay:()=>say(w.w,"palabra:"+w.w), record:recFirst(ctx,it)});
}
function actSound(it,ctx){
  const start=it.act==="empieza-por";
  let target,good,bad;
  for(let tries=0;tries<40;tries++){
    good=tries<3?pickFresh(WORDS.filter(w=>w.s.length>1||!start),1)[0]:pick(WORDS.filter(w=>w.s.length>1||!start));
    target=start?stripAcc(good.s[0]):stripAcc(pick(good.s));
    const t=target;
    const cand=WORDS.filter(w=>w!==good && (start ? stripAcc(w.s[0])!==t && stripAcc(w.w)[0]!==t[0] : !stripAcc(w.w).includes(t)));
    if(cand.length>=2){ bad=spread(cand,[good],2); break; }
  }
  it.key=(start?"empieza:":"suena:")+target;
  const opts=shuffle([good,...bad]);
  const q=start?`¿Qué palabra empieza por ${target}?`:`¿Qué palabra tiene ${target}?`;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">${start?"¿Cuál empieza por":"¿Cuál tiene"} <b class="snd">«${esc(target)}»</b>?</span>`,
    options:opts.map(w=>({html:`${pic(w.w,w.e,"emoji in-opt")}<i class="opt-w" data-word="${esc(w.w)}" hidden></i>`,ok:w===good})), emo:true,
    onSay:()=>speak([I(start?"empieza":"tiene"),Sy(target)]), record:recFirst(ctx,it)});
}
/* Lee una lista de trozos con pausas (sílabas separadas) */
function ttsSeq(parts,gap=450){ speak(parts.map(t=>Sy(t)),gap); }
const clapsHTML=k=>`<span class="claps">${Array.from({length:k},()=>`<i>${ICON.clap}</i>`).join("")}</span><b>${k}</b>`;
const picOpt=w=>`${pic(w.w,w.e,"emoji in-opt")}<i class="opt-w" data-word="${esc(w.w)}" hidden></i>`;
// Palabra más larga: dos dibujos con distinto número de sílabas
function actLonger(it,ctx){
  const short=it.act==="mas-corta";
  let a,b; for(let i=0;i<80;i++){ a=pickFresh(WORDS,1)[0]; b=pick(WORDS); if(!clash(a,b)&&a.s.length!==b.s.length) break; }
  const good=short?(a.s.length<b.s.length?a:b):(a.s.length>b.s.length?a:b); it.key=(short?"corta:":"larga:")+good.w;
  const q=short?"¿Cuál tiene menos palmadas?":"¿Cuál tiene más palmadas?";
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">${q}</span>`,
    options:shuffle([a,b]).map(w=>({html:picOpt(w),ok:w===good})), emo:true, two:true,
    onSay:()=>speak([I(short?"menos":"mas")]), record:recFirst(ctx,it)});
}
// Une las sílabas: se oyen separadas y se elige el dibujo
function actBlend(it,ctx){
  const w=it.word; const others=spread(WORDS.filter(x=>x!==w&&x.s[0]!==w.s[0]),[w],2);
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">Escucha los trocitos y toca el dibujo</span>`,
    options:shuffle([w,...others]).map(x=>({html:pic(x.w,x.e,"emoji in-opt"),ok:x===w})), emo:true,
    onSay:()=>ttsSeq(w.s), record:recFirst(ctx,it)});
}
// ¿Suena igual? Dos palabras: ¿empiezan por la misma sílaba?
function actSameStart(it,ctx){
  const first=w=>stripAcc(w.s[0]);
  const a=pickFresh(WORDS.filter(w=>w.s.length>1),1)[0]; const same=Math.random()<.5;
  let b=same?pick(WORDS.filter(w=>!clash(w,a)&&first(w)===first(a))):null;
  if(!b) b=pick(WORDS.filter(w=>!clash(w,a)&&first(w)!==first(a)&&stripAcc(w.w)[0]!==stripAcc(a.w)[0]));
  const yes=first(a)===first(b); it.key="igual:"+a.w+"/"+b.w;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<span class="pair">${pic(a.w,a.e,"emoji pair-p")}${pic(b.w,b.e,"emoji pair-p")}</span><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">¿Empiezan igual?</span>`,
    options:[{html:`<span class="yn">👍</span><b>Sí</b>`,ok:yes},{html:`<span class="yn">👎</span><b>No</b>`,ok:!yes}], two:true,
    onSay:()=>speak([Wd(a.w),Wd(b.w),I("igual")],350), record:recFirst(ctx,it)});
}
// Encadenadas: la palabra que empieza por la sílaba con la que acaba otra
function actChain(it,ctx){
  const last=w=>stripAcc(w.s[w.s.length-1]), first=w=>stripAcc(w.s[0]);
  const bases=WORDS.filter(a=>WORDS.some(b=>b!==a&&first(b)===last(a)));
  const a=pickFresh(bases,1)[0]; const good=pick(WORDS.filter(b=>!clash(b,a)&&first(b)===last(a)))||pick(WORDS.filter(b=>b!==a&&first(b)===last(a)));
  const bad=spread(WORDS.filter(b=>b!==a&&first(b)!==last(a)&&stripAcc(b.w)[0]!==last(a)[0]),[a,good],2);
  it.key="cadena:"+a.w;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`${pic(a.w,a.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">¿Qué palabra empieza como termina <b class="snd">${esc(a.w)}</b>?</span>`,
    options:shuffle([good,...bad]).map(w=>({html:picOpt(w),ok:w===good})), emo:true,
    onSay:()=>speak([I("cadena"),Wd(a.w)]), record:recFirst(ctx,it)});
}
// Añade una sílaba delante: «to» + «pa» → pato
function actAdd(it,ctx){
  const w=pickFresh(WORDS.filter(x=>x.s.length>=2&&x.s.length<=3&&x.s.slice(1).join("").length>=2),1)[0];
  const frag=w.s.slice(1).join(""), syl=w.s[0];
  const sameEnd=WORDS.filter(x=>x!==w&&stripAcc(x.w).endsWith(stripAcc(frag))&&stripAcc(x.s[0])!==stripAcc(syl));
  const b1=spread(sameEnd,[w],1);
  const bad=b1.concat(spread(WORDS.filter(x=>x!==w&&!sameEnd.includes(x)&&stripAcc(x.s[0])!==stripAcc(syl)),[w,...b1],2-b1.length));
  it.key="anade:"+w.w;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">Si a <b class="snd">«${esc(frag)}»</b> le pones delante <b class="snd">«${esc(syl)}»</b>, ¿qué palabra sale?</span>`,
    options:shuffle([w,...bad]).map(x=>({html:picOpt(x),ok:x===w})), emo:true,
    onSay:()=>speak([I("si-a"),Sy(frag),I("pones"),Sy(syl),I("sale")]), record:recFirst(ctx,it)});
}
// Cuenta las palabras de una frase
function actCountWords(it,ctx){
  const t=it.phrase.t, n=t.replace(/[.,]/g,"").split(" ").length;
  const opts=[...new Set([n,n-1,n+1,n+2].filter(x=>x>=1))].slice(0,4).sort((a,b)=>a-b);
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`${pic(it.phrase.k,it.phrase.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">¿Cuántas palabras tiene la frase?</span>`,
    options:opts.map(k=>({html:clapsHTML(k),ok:k===n})), four:opts.length===4,
    // palabra a palabra con pausas, pero en una sola frase (las palabras sueltas a veces se leen en inglés: «pan», «la»…)
    onSay:()=>tts(t.replace(/[.,]/g,"").split(" ").join(", ")+"."), record:recFirst(ctx,it)});
}
// ¿Cómo termina? (última sílaba)
function actEnds(it,ctx){
  let good,bad,target;
  for(let i=0;i<60;i++){ good=i<3?pickFresh(WORDS.filter(w=>w.s.length>1),1)[0]:pick(WORDS.filter(w=>w.s.length>1)); target=stripAcc(good.s[good.s.length-1]);
    const cand=WORDS.filter(w=>w!==good&&stripAcc(w.s[w.s.length-1])!==target&&!stripAcc(w.w).endsWith(target));
    if(cand.length>=2){ bad=spread(cand,[good],2); break; } }
  it.key="termina:"+target;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">¿Cuál termina en <b class="snd">«${esc(target)}»</b>?</span>`,
    options:shuffle([good,...bad]).map(w=>({html:picOpt(w),ok:w===good})), emo:true,
    onSay:()=>speak([I("termina"),Sy(target)]), record:recFirst(ctx,it)});
}
// La intrusa: tres empiezan igual y una no
function actOddOne(it,ctx){
  const groups={}; WORDS.forEach(w=>{ const k=stripAcc(w.s[0]); (groups[k]=groups[k]||[]).push(w); });
  const keys=Object.keys(groups).filter(k=>groups[k].length>=3);
  // grupos con al menos 3 palabras de dibujos bien distintos
  const okKeys=keys.filter(x=>{ const t=spread(groups[x],[],3); return !t.some((a,i)=>t.some((b,j)=>j>i&&clash(a,b))); });
  const k=pickFresh(okKeys.length?okKeys:keys,1,x=>"intrusa:"+x)[0]; let three=spread(groups[k],[],3);
  for(let i=0;i<20&&three.some((a,x)=>three.some((b,y)=>y>x&&clash(a,b)));i++) three=spread(groups[k],[],3);
  const odd=spread(WORDS.filter(w=>stripAcc(w.s[0])!==k&&stripAcc(w.w)[0]!==k[0]),three,1)[0];
  it.key="intrusa:"+k;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">Tres empiezan igual. ¿Cuál es la diferente?</span>`,
    options:shuffle([...three,odd]).map(w=>({html:picOpt(w),ok:w===odd})), emo:true, four:true,
    onSay:()=>speak([I("intrusa")]), record:recFirst(ctx,it)});
}
// Rimas
function actRhyme(it,ctx){
  const groups={}; WORDS.forEach(w=>{ const k=rimaKey(w.w); if(k.length>=2) (groups[k]=groups[k]||[]).push(w); });
  const keys=Object.keys(groups).filter(k=>groups[k].length>=2);
  const k=pickFresh(keys,1,x=>"rima:"+x)[0]; const [base,good]=shuffle(groups[k]).slice(0,2);
  const end2=x=>stripAcc(x).slice(-2);
  const bad=spread(WORDS.filter(w=>rimaKey(w.w)!==k&&end2(w.w)!==end2(base.w)),[base,good],2);
  it.key="rima:"+base.w;
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`${pic(base.w,base.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">¿Qué palabra rima con <b class="snd">${esc(base.w)}</b>?</span>`,
    options:shuffle([good,...bad]).map(w=>({html:picOpt(w),ok:w===good})), emo:true,
    onSay:()=>speak([I("rima"),Wd(base.w)]), record:recFirst(ctx,it)});
}
/* Opciones que se escuchan: tocar suena y marca; «Comprobar» responde */
function oralChoice(ctx,it,{prompt,onSay,options}){
  const st=student(); applyLook();
  h(`${actHeader(ctx,actName(ctx.area,ctx.lvl,it.act))}
  <div class="main act-main">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt">${prompt}</div>
    <div class="options">${options.map((o,i)=>`<button class="opt oral" data-i="${i}"><span class="oral-n">${["A","B","C","D"][i]}</span><span class="oral-t">${txt(st,o.label)}</span></button>`).join("")}</div>
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  let sel=-1, tries=0, locked=false, hinted=false; const t0=performance.now();
  app.querySelector("[data-say]").onclick=onSay; setTimeout(()=>announce(actName(ctx.area,ctx.lvl,it.act)),350);
  const btns=[...app.querySelectorAll(".opt.oral")];
  btns.forEach(b=>b.onclick=()=>{ if(locked) return; sel=+b.dataset.i; btns.forEach(x=>x.classList.toggle("sel",x===b)); tts(options[sel].say); });
  app.querySelector("[data-ok]").onclick=()=>{
    if(locked) return; if(sel<0){ speak([I("toca")]); return; }
    tries++; const b=btns[sel];
    if(options[sel].ok){ locked=true; b.classList.add("ok"); record(ctx.area,ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-50*(tries-1)),performance.now()-t0,it.act);
      celebrate(); praise(); setTimeout(()=>ctx.done(tries===1),1400); }
    else { b.classList.remove("bad","sel"); void b.offsetWidth; b.classList.add("bad"); sel=-1; tryAgain();
      if(!hinted && tries>=2 && giveHint(btns,i=>options[i].ok)){ hinted=true; tries++; } }
  };
}
// Quita una sílaba (la primera)
function actDelete(it,ctx){
  const w=it.word, s=w.s;
  const right=s.slice(1).join(""), wrong1=s.slice(0,-1).join(""), wrong2=[s[0],...s.slice(2)].join("");
  const opts=shuffle([{label:right,say:right,ok:true},{label:wrong1,say:wrong1},{label:wrong2,say:wrong2}].filter((o,i,a)=>a.findIndex(x=>x.label===o.label)===i));
  oralChoice(ctx,it,{prompt:`${pic(w.w,w.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">Si a <b class="snd">${esc(w.w)}</b> le quitas <b class="snd">«${esc(s[0])}»</b>, ¿qué queda?</span>`,
    onSay:()=>speak([I("si-a"),Wd(w.w),I("quitas"),Sy(s[0]),I("queda")]), options:opts});
}
// Da la vuelta (palabras de dos sílabas)
function actReverse(it,ctx){
  const w=it.word, [a,b]=w.s;
  const right=b+a, wrong1=a+b, wrong2=(b+b!==right&&b+b!==wrong1)?b+b:a+a;
  const opts=shuffle([{label:right,say:right,ok:true},{label:wrong1,say:wrong1},{label:wrong2,say:wrong2}]);
  oralChoice(ctx,it,{prompt:`${pic(w.w,w.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask big-ask">Di <b class="snd">${esc(w.w)}</b> al revés: <b class="snd">${esc(a)}-${esc(b)}</b> → ?</span>`,
    onSay:()=>speak([I("di"),Wd(w.w),I("reves")]), options:opts});
}
function randomScene(){
  let sc;
  for(let i=0;i<25;i++){ const a=pick(SCENE_ACT); const s=pick(SCENE_SUBJ.filter(x=>a.who.includes(x.k))); const o=pick(a.objs);
    sc={s,a,o}; if(!recentList().includes(sceneText(sc))) break; }
  remember(sceneText(sc)); return sc;
}
function sceneText(sc){ return `${sc.s.t} ${sc.a.t} ${sc.o.t}${sc.c?" "+sc.c.t:""}.`; }
// Escena con complemento de lugar o tiempo (si le va bien a la acción): «El niño come una manzana en el parque.»
function orderScene(){
  let sc;
  for(let i=0;i<25;i++){ const a=pick(SCENE_ACT); const s=pick(SCENE_SUBJ.filter(x=>a.who.includes(x.k))); const o=pick(a.objs);
    let cs=COMPLEMENTOS_DE[a.k]||[]; if(!Array.isArray(cs)) cs=cs[o.k]||cs["*"]||[];
    if(!["niño","niña"].includes(s.k)) cs=cs.filter(k=>k!=="colegio"); if(!PERSONAS.includes(s.k)) cs=cs.filter(k=>k!=="cocina");
    const ck=cs.length&&Math.random()<.75?pick(cs):null;
    sc={s,a,o,c:ck?{k:ck,...BANCO_COMPLEMENTOS[ck]}:null}; if(!recentList().includes(sceneText(sc))) break; }
  remember(sceneText(sc)); return sc;
}
function sceneHTML(sc,cls=""){ return `<span class="scene ${cls}">${pic(sc.s.k,sc.s.e,"emoji sc-s")}<span class="sc-a">${pic(sc.a.k,sc.a.e,"emoji sc-v")}</span>${pic(sc.o.k,sc.o.e,"emoji sc-o")}</span>`; }
function actChooseScene(it,ctx){
  const sc=it.scene; const txt=sceneText(sc);
  const altS=pick(SCENE_SUBJ.filter(x=>x.k!==sc.s.k&&sc.a.who.includes(x.k)&&!clash(x,sc.s)))||pick(SCENE_SUBJ.filter(x=>x.k!==sc.s.k&&sc.a.who.includes(x.k)));
  const altO=pick(sc.a.objs.filter(x=>x.k!==sc.o.k&&!clash(x,sc.o)))||pick(sc.a.objs.filter(x=>x.k!==sc.o.k));
  const opts=shuffle([{sc,ok:true},{sc:{s:altS,a:sc.a,o:sc.o}},{sc:{s:sc.s,a:sc.a,o:altO}}]);
  choiceScreen(ctx,{title:actName(ctx.area,ctx.lvl,it.act),
    prompt:`<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">Escucha y toca el dibujo</span>`,
    options:opts.map(o=>({html:sceneHTML(o.sc),ok:!!o.ok})), emo:true, wide:true,
    onSay:()=>say(txt,"frase:"+txt), record:recFirst(ctx,it)});
}
function actBuildScene(it,ctx){
  const sc=it.scene; const txt=sceneText(sc); applyLook();
  const altS=pick(SCENE_SUBJ.filter(x=>x.k!==sc.s.k&&sc.a.who.includes(x.k)&&!clash(x,sc.s)))||pick(SCENE_SUBJ.filter(x=>x.k!==sc.s.k&&sc.a.who.includes(x.k)));
  const altO=pick(sc.a.objs.filter(x=>x.k!==sc.o.k&&!clash(x,sc.o)))||pick(sc.a.objs.filter(x=>x.k!==sc.o.k));
  const target=[{k:sc.s.k,e:sc.s.e},{k:sc.a.k,e:sc.a.e},{k:sc.o.k,e:sc.o.e}];
  const tiles=shuffle([...target,{k:altS.k,e:altS.e},{k:altO.k,e:altO.e}]);
  const slots=[null,null,null]; let tries=0, locked=false; const t0=performance.now();
  h(`${actHeader(ctx,actName(ctx.area,ctx.lvl,it.act))}
  <div class="main act-main">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt"><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">Escucha y pon los dibujos en orden</span></div>
    <div class="slots scene-slots" data-slots></div>
    <div class="tiles scene-tiles" data-tiles></div>
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  const sayIt=()=>say(txt,"frase:"+txt); app.querySelector("[data-say]").onclick=sayIt; setTimeout(()=>announce(actName(ctx.area,ctx.lvl,it.act)),350);
  const sEl=app.querySelector("[data-slots]"), tEl=app.querySelector("[data-tiles]");
  function paint(){
    sEl.innerHTML=slots.map((t,i)=>`<button class="slot pic-slot ${t?"full":""}" data-si="${i}" aria-label="${t?esc(t.k):"Hueco "+(i+1)}">${t?pic(t.k,t.e,"emoji in-slot"):`<span class="slot-n">${i+1}</span>`}</button>`).join("");
    tEl.innerHTML=tiles.map((t,i)=>`<button class="piece pic-piece ${slots.includes(t)?"used":""}" data-ti="${i}">${pic(t.k,t.e,"emoji in-slot")}</button>`).join("");
    sEl.querySelectorAll("[data-si]").forEach(b=>b.onclick=()=>{ if(locked) return; const i=+b.dataset.si; if(slots[i]){slots[i]=null;paint();} });
    tEl.querySelectorAll("[data-ti]").forEach(b=>b.onclick=()=>{ if(locked) return; const t=tiles[+b.dataset.ti]; if(slots.includes(t)) return;
      const f=slots.indexOf(null); if(f<0) return; slots[f]=t; paint(); });
    okBtn.classList.toggle("ready",!slots.includes(null));
  }
  const okBtn=app.querySelector("[data-ok]");
  okBtn.onclick=()=>{ if(locked) return; if(slots.includes(null)){ speak([I("huecos")]); return; } check(); };
  function check(){
    tries++; const ok=slots.every((s,i)=>s.k===target[i].k);
    if(ok){ locked=true; sEl.classList.add("ok"); record(ctx.area,ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-34*(tries-1)),performance.now()-t0,it.act);
      celebrate(); praise(); setTimeout(()=>ctx.done(tries===1),1500); }
    else{ locked=true; sEl.querySelectorAll(".slot").forEach((b,i)=>{ if(slots[i].k!==target[i].k) b.classList.add("bad"); }); tryAgain();
      setTimeout(()=>{ slots.forEach((s,i)=>{ if(s.k!==target[i].k) slots[i]=null; }); locked=false; paint(); },1200); }
  }
  paint();
}
/* ---------- LAS TIJERAS: separar las palabras de una frase ---------- */
function actScissors(it,ctx){
  const st=student(); applyLook(); const fcss=fontOf(st).css;
  const words=it.phrase.t.replace(/[.,]/g,"").split(" ").map(w=>show(st,w));
  const letters=[]; const bounds=new Set(); let pos=0;
  words.forEach((w,i)=>{ [...w].forEach(c=>letters.push(c)); pos+=[...w].length; if(i<words.length-1) bounds.add(pos); });
  const cuts=new Set(); let tries=0, locked=false; const t0=performance.now();
  h(`${actHeader(ctx,actName(ctx.area,ctx.lvl,it.act))}
  <div class="main act-main">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt">${pic(it.phrase.k,it.phrase.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask">Toca entre las letras para separar las palabras</span></div>
    <div class="scissors" style="font-family:${fcss}" data-sc></div>
    <div class="row" style="justify-content:center;margin-top:1.2em"><button class="btn ok big-btn" data-ok>${ICON.check} Ya está</button></div>
  </div>`);
  bindBack(backToArea);
  const sayIt=()=>say(it.phrase.t,"frase:"+it.phrase.t); app.querySelector("[data-say]").onclick=sayIt; setTimeout(()=>announce(actName(ctx.area,ctx.lvl,it.act)),350);
  const el=app.querySelector("[data-sc]");
  function paint(bad){
    el.innerHTML=letters.map((c,i)=>`${i>0?`<button class="cut ${cuts.has(i)?"on":""} ${bad&&bad.has(i)?"bad":""}" data-c="${i}" aria-label="Cortar aquí"><i></i></button>`:""}<span class="lt">${st.cfg.font==="cursiva"&&/[a-zñáéíóúü]/.test(c)?ESCOLAR.svgWord(c):esc(c)}</span>`).join("");
    el.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{ if(locked) return; const i=+b.dataset.c; cuts.has(i)?cuts.delete(i):cuts.add(i); paint(); });
  }
  app.querySelector("[data-ok]").onclick=()=>{
    if(locked) return; tries++;
    const wrong=new Set([...cuts].filter(i=>!bounds.has(i))); const missing=[...bounds].filter(i=>!cuts.has(i));
    if(!wrong.size && !missing.length){
      locked=true; el.classList.add("ok"); record(ctx.area,ctx.lvl,it.key,tries,tries===1?100:Math.max(0,100-34*(tries-1)),performance.now()-t0,it.act);
      celebrate(); praise(); setTimeout(()=>ctx.done(tries===1),1500);
    }else{
      paint(wrong); tryAgain();
      setTimeout(()=>{ wrong.forEach(i=>cuts.delete(i)); paint(); },1200);
    }
  };
  paint();
}

/* Sílaba tónica: 1) separar en sílabas, 2) tocar la sílaba tónica, 3) decir si es aguda, llana o esdrújula.
   Cada paso se confirma con «Comprobar»; cada fallo cuenta como intento y tras dos fallos en un paso hay ayuda. */
function actTonic(it,ctx){
  const st=student(); applyLook(); const fcss=fontOf(st).css, w=it.word, title=actName(ctx.area,ctx.lvl,it.act);
  const TILDE=it.act==="silaba-tonica-tilde";          // variante: la palabra se ve sin tilde y hay un 4.º paso, ¿lleva tilde?
  const chars=[...show(st,TILDE?TONICA.plain(w.w):w.w)], lens=w.s.map(x=>[...x].length); const bounds=new Set(); let acc=0; lens.slice(0,-1).forEach(n=>{ acc+=n; bounds.add(acc); });
  const curs=cfgFor(st,S.groupId).font==="cursiva";
  const glyph=c=>curs&&/[a-zñáéíóúü]/.test(c)?ESCOLAR.svgWord(c):esc(c);
  const KINDS=[["aguda","Aguda","la última"],["llana","Llana","la penúltima"],["esdrújula","Esdrújula","la antepenúltima"]];
  const mini=k=>{ const pos={aguda:2,llana:1,"esdrújula":0}[k]; return `<span class="tn-mini">${[0,1,2].map(i=>`<i class="${i===pos?"on":""}"></i>`).join("")}</span>`; };
  h(`${actHeader(ctx,title)}
  <div class="main act-main tonic">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt">${pic(w.w,w.e)}<button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask" data-ask></span></div>
    <ol class="tn-steps">${["Sílabas","Sílaba tónica","¿Qué palabra es?",...(TILDE?["¿Lleva tilde?"]:[])].map((t,i)=>`<li data-st="${i}"><b>${i+1}</b>${t}</li>`).join("")}</ol>
    <div class="scissors tn-word" style="font-family:${fcss}" data-sc></div>
    <div class="options tn-kinds" data-kinds hidden>${KINDS.map(([k,l,d])=>`<button class="opt" data-k="${k}">${mini(k)}<b>${l}</b><small>Tónica: ${d}</small></button>`).join("")}</div>
    ${TILDE?`<div class="options two-opt tn-tilde" data-tl hidden><button class="opt" data-v="1"><span class="tn-acc" style="font-family:${fcss}">${txt(st,TONICA.withAcc(w.s[w.t]))}</span><b>Lleva tilde</b></button><button class="opt" data-v="0"><span class="tn-acc" style="font-family:${fcss}">${txt(st,TONICA.plain(w.s[w.t]))}</span><b>No lleva tilde</b></button></div>
    <div class="tn-expl" data-expl hidden></div>`:""}
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  const el=app.querySelector("[data-sc]"), ask=app.querySelector("[data-ask]"), kindsEl=app.querySelector("[data-kinds]");
  app.querySelector("[data-say]").onclick=()=>say(w.w,"palabra:"+w.w);
  setTimeout(()=>announce(title),350);
  let phase=0, errors=0, failsHere=0, locked=false, cuts=new Set(), hintCuts=new Set(), selSyl=-1, selKind=null, offSyl=new Set(); const t0=performance.now();
  const ASK=["Toca entre las letras para separar las sílabas","Toca la sílaba que suena más fuerte (la tónica)","¿Es aguda, llana o esdrújula?","¿Lleva tilde?"];
  const tlEl=app.querySelector("[data-tl]"), explEl=app.querySelector("[data-expl]"); let selTl=null, showAcc=false;
  function setPhase(n){ phase=n; failsHere=0; ask.textContent=ASK[n]; if(n===2) offSyl.clear();
    app.querySelectorAll("[data-st]").forEach(li=>{ const i=+li.dataset.st; li.classList.toggle("on",i===n); li.classList.toggle("done",i<n); });
    kindsEl.hidden=!(n===2||(n>2&&!TILDE)); if(tlEl) tlEl.hidden=n!==3; paint(); }
  function paint(bad){
    if(phase===0){
      el.classList.remove("syl");
      el.innerHTML=chars.map((c,i)=>`${i>0?`<button class="cut ${cuts.has(i)?"on":""} ${hintCuts.has(i)?"hint":""} ${bad&&bad.has(i)?"bad":""}" data-c="${i}" aria-label="Separar aquí"><i></i></button>`:""}<span class="lt">${glyph(c)}</span>`).join("");
      el.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{ if(locked) return; const i=+b.dataset.c; cuts.has(i)?cuts.delete(i):cuts.add(i); paint(); });
      return;
    }
    el.classList.add("syl"); let p=0;
    const real=[...show(st,w.w)];           // con la tilde puesta (se enseña al final si la lleva)
    el.innerHTML=lens.map((n,i)=>{ const part=(showAcc?real:chars).slice(p,p+n); p+=n;
      const cls=[phase>=2&&i===w.t?"tonic":"", phase===1&&i===selSyl?"on":"", offSyl.has(i)?"off":"", bad===i?"bad":""].join(" ");
      return `<button class="tn-syl ${cls}" data-y="${i}" ${phase>=2||offSyl.has(i)?"disabled":""}>${part.map(glyph).join("")}</button>`; }).join(`<span class="tn-dash">-</span>`)+(phase>=3?`<span class="tn-kind-tag">${w.k}</span>`:"");
    el.querySelectorAll("[data-y]").forEach(b=>b.onclick=()=>{ if(locked||phase!==1) return; selSyl=+b.dataset.y; paint(); });
  }
  kindsEl.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{ if(locked) return; selKind=b.dataset.k; kindsEl.querySelectorAll("[data-k]").forEach(x=>x.classList.toggle("picked",x===b)); });
  if(tlEl) tlEl.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{ if(locked||b.disabled) return; selTl=b.dataset.v==="1"; tlEl.querySelectorAll("[data-v]").forEach(x=>x.classList.toggle("picked",x===b)); });
  const finish=()=>{ locked=true; app.querySelectorAll("[data-st]").forEach(li=>li.classList.add("done"));
    record(ctx.area,ctx.lvl,it.key,errors+1,errors?Math.max(0,100-25*errors):100,performance.now()-t0,it.act); celebrate(); praise(); };
  const fail=()=>{ errors++; failsHere++; if(S.pending) S.pending.tries=errors+1; tryAgain(); };
  const help=()=>{ const s2=student(); return !(s2&&s2.helps&&s2.helps.pista===false); };
  app.querySelector("[data-ok]").onclick=()=>{
    if(locked) return;
    if(phase===0){
      const wrong=new Set([...cuts].filter(i=>!bounds.has(i))), missing=[...bounds].filter(i=>!cuts.has(i));
      if(!wrong.size&&!missing.length){ el.classList.add("ok"); setTimeout(()=>{ el.classList.remove("ok"); setPhase(1); speak([I("tonica-marca")]); },900); return; }
      fail(); paint(wrong); setTimeout(()=>{ wrong.forEach(i=>cuts.delete(i)); paint(); },1200);
      if(failsHere===2&&help()){ missing.forEach(i=>hintCuts.add(i)); errors++; setTimeout(()=>{ paint(); speak([I("ayuda")]); },1300); }
      return;
    }
    if(phase===1){
      if(selSyl<0){ speak([I("toca")]); return; }
      if(selSyl===w.t){ setPhase(2); speak([I("tonica-tipo")]); return; }
      const b=selSyl; selSyl=-1; fail(); paint(b); setTimeout(()=>paint(),700);
      if(failsHere===2&&help()&&lens.length>2){ const others=shuffle(lens.map((_,i)=>i).filter(i=>i!==w.t)); others.slice(1).forEach(i=>offSyl.add(i)); errors++; setTimeout(()=>{ paint(); speak([I("ayuda")]); },900); }
      return;
    }
    if(phase===3){        // ¿lleva tilde? Al acertar se explica por qué y, si la lleva, aparece en la palabra
      if(selTl===null){ speak([I("toca")]); return; }
      const b=tlEl.querySelector(`[data-v="${selTl?1:0}"]`);
      if(selTl===w.tilde){
        b.classList.add("ok"); tlEl.querySelectorAll("[data-v]").forEach(x=>{ if(x!==b) x.classList.add("off"); x.disabled=true; });
        showAcc=w.tilde; paint(); if(w.tilde) el.classList.add("acc-on");
        const txt=TONICA.why(w); explEl.innerHTML=`<b>✔</b> ${esc(txt)}${w.tilde?` <span class="tn-where">La tilde va en la sílaba tónica: «${esc(show(st,w.s[w.t]))}».</span>`:""}`;
        tlEl.hidden=true; explEl.hidden=false; finish();
        // Para la voz, las letras sueltas se dicen por su nombre («n o s.» lo leía como abreviatura: «siglo»)
        const said=txt.replace(/«(.)»/g,(m,c)=>LV(c)).replace(/\bn o s\b/g,"ene o ese").replace(/\bn ni s\b/g,"ene ni ese");
        speak([{t:said}]);   // la explicación ocupa el sitio de los botones
        const ok=app.querySelector("[data-ok]"); ok.innerHTML=`${ICON.next} Siguiente`; ok.classList.add("ready");
        ok.onclick=()=>{ try{ speechSynthesis.cancel(); }catch(e){} ctx.done(errors===0); };
        return;
      }
      b.classList.remove("bad","picked"); void b.offsetWidth; b.classList.add("bad"); b.disabled=true; selTl=null; fail();
      return;
    }
    if(!selKind){ speak([I("toca")]); return; }
    const btn=kindsEl.querySelector(`[data-k="${selKind}"]`);
    if(selKind===w.k){
      btn.classList.add("ok");
      if(TILDE){ setTimeout(()=>{ setPhase(3); speak([I("tonica-tilde")]); },700); return; }
      finish(); setTimeout(()=>ctx.done(errors===0),1600); return;
    }
    btn.classList.remove("bad","picked"); void btn.offsetWidth; btn.classList.add("bad"); selKind=null; fail();
    if(failsHere===2&&help()){ const live=[...kindsEl.querySelectorAll("[data-k]")].filter(b=>!b.disabled&&b.dataset.k!==w.k); if(live.length>1){ live[0].disabled=true; live[0].classList.add("off"); errors++; setTimeout(()=>speak([I("ayuda")]),900); } }
  };
  setPhase(0);
}

/* Escucha y ordena: suena una frase; 1) se ordenan los pictogramas (uno por palabra, también artículos, preposiciones
   y pronombres, como en los sistemas de comunicación con pictogramas), 2) se escribe la frase poniendo cada palabra
   debajo de su pictograma. Borde de color de cada pictograma según el código de colores habitual en SAAC:
   personas amarillo, acciones verde, cosas y lugares naranja, palabras pequeñas (artículos, preposiciones…) gris. */
const FN_WORDS=new Set(["el","la","los","las","un","una","en","por","con","al","se"]);
const PEOPLE_K=new Set(["niño","niña","abuela","abuelo","bebé","mamá","papá","payaso","rey","reina","hada"]);
function sceneWords(sc){
  const out=[];
  const add=(x,role)=>x.t.split(" ").forEach(w=>{ const lw=w.toLowerCase(); out.push(FN_WORDS.has(lw)?{t:w,k:lw,e:null,role:"fn"}:{t:w,k:x.k,e:x.e,role}); });
  add(sc.s,PEOPLE_K.has(sc.s.k)?"per":"sus"); add(sc.a,"ver"); add(sc.o,"sus"); if(sc.c) add(sc.c,"sus");
  return out;
}
// Pictograma de una palabra: el de ARASAAC si está descargado; si no, el emoji; las palabras pequeñas sin pictograma se ven escritas
// (las palabras pequeñas llevan siempre su pictograma propio, aunque se haya elegido «solo emojis»)
const wordPic=w=>w.role==="fn"&&PICTO.urls[w.k]?`<img class="picto in-slot" src="${PICTO.urls[w.k]}" alt="${esc(w.k)}" draggable="false">`:pic(w.k,w.e,"emoji in-slot");
function actListenOrder(it,ctx){
  const st=student(); applyLook(); const fcss=fontOf(st).css, sc=it.scene, sentence=sceneText(sc), title=actName(ctx.area,ctx.lvl,it.act);
  const items=sceneWords(sc), n=items.length;
  let phase=0, errors=0, failsHere=0, locked=false; const t0=performance.now();
  let tiles=shuffle(items.map((w,i)=>({...w,i}))), slots=items.map(()=>null);
  h(`${actHeader(ctx,title)}
  <div class="main act-main lorder">
    ${dots(ctx.idx,ctx.n)}
    <div class="prompt"><button class="speak" data-say aria-label="Escuchar">${ICON.speaker}</button><span class="ask" data-ask></span></div>
    <ol class="tn-steps">${["Pictogramas","Palabras"].map((t,i)=>`<li data-st="${i}"><b>${i+1}</b>${t}</li>`).join("")}</ol>
    <div class="lo-slots" data-slots></div>
    <div class="tiles lo-tiles" data-tiles></div>
    ${okBar()}
  </div>`);
  bindBack(backToArea);
  app.querySelector("[data-say]").onclick=()=>say(sentence,"frase:"+sentence);
  setTimeout(()=>announce(title),350);
  const sEl=app.querySelector("[data-slots]"), tEl=app.querySelector("[data-tiles]"), ask=app.querySelector("[data-ask]"), okBtn=app.querySelector("[data-ok]");
  const same=(a,b)=>a.t.toLowerCase()===b.t.toLowerCase();
  function setPhase(p){ phase=p; failsHere=0;
    ask.textContent=p===0?"Escucha la frase y ordena los pictogramas":"Ahora pon cada palabra debajo de su pictograma";
    app.querySelectorAll("[data-st]").forEach(li=>{ const i=+li.dataset.st; li.classList.toggle("on",i===p); li.classList.toggle("done",i<p); });
    if(p===1){ tiles=shuffle(items.map((w,i)=>({t:w.t,i}))); slots=items.map(()=>null); }
    tEl.style.fontFamily=p===1?fcss:""; sEl.classList.toggle("words",p===1); app.querySelector(".lorder").classList.toggle("p2",p===1); paint(); }
  function paint(bad){
    sEl.innerHTML=items.map((w,i)=>{ const s=slots[i], b=bad&&bad.has(i)?"bad":"";
      if(phase===0) return `<button class="lo-cell pic ${s?"full r-"+s.role:""} ${b}" data-si="${i}" aria-label="${s?esc(s.t):"Hueco "+(i+1)}">${s?wordPic(s):`<span class="slot-n">${i+1}</span>`}</button>`;
      return `<div class="lo-col"><span class="lo-cell pic full done r-${w.role}">${wordPic(w)}</span><button class="lo-cell word ${s?"full":""} ${b}" data-si="${i}" style="font-family:${fcss}" aria-label="${s?esc(s.t):"Hueco "+(i+1)}">${s?txt(st,s.t):""}</button></div>`; }).join("")+(phase===1?`<span class="lo-dot">.</span>`:"");
    tEl.innerHTML=tiles.map((t,i)=>`<button class="piece ${phase===0?"lo-pp r-"+t.role:""} ${slots.includes(t)?"used":""}" data-ti="${i}" aria-label="${esc(t.t)}">${phase===0?wordPic(t):txt(st,t.t)}</button>`).join("");
    sEl.querySelectorAll("[data-si]").forEach(b=>b.onclick=()=>{ if(locked) return; const i=+b.dataset.si; if(slots[i]&&!slots[i].fixed){ slots[i]=null; paint(); } });
    tEl.querySelectorAll("[data-ti]").forEach(b=>b.onclick=()=>{ if(locked) return; const t=tiles[+b.dataset.ti]; if(slots.includes(t)) return;
      const f=slots.indexOf(null); if(f<0) return; slots[f]=t; paint(); });
    okBtn.classList.toggle("ready",!slots.includes(null));
  }
  okBtn.onclick=()=>{
    if(locked) return; if(slots.includes(null)){ speak([I("huecos")]); return; }
    const wrong=new Set(slots.map((s,i)=>same(s,items[i])?-1:i).filter(i=>i>=0));
    if(!wrong.size){
      if(phase===0){ locked=true; sEl.classList.add("ok"); setTimeout(()=>{ sEl.classList.remove("ok"); locked=false; setPhase(1); speak([I("ordena-palabras")]); },1000); return; }
      locked=true; sEl.classList.add("ok"); app.querySelectorAll("[data-st]").forEach(li=>li.classList.add("done"));
      record(ctx.area,ctx.lvl,it.key,errors+1,errors?Math.max(0,100-25*errors):100,performance.now()-t0,it.act);
      celebrate(); praise(); setTimeout(()=>ctx.done(errors===0),1600); return;
    }
    errors++; failsHere++; if(S.pending) S.pending.tries=errors+1; locked=true; paint(wrong); tryAgain();
    setTimeout(()=>{ wrong.forEach(i=>{ slots[i]=null; });
      // ayuda tras dos fallos en el mismo paso: se coloca bien el primer hueco que estaba mal
      const s2=student(); if(failsHere===2&&!(s2&&s2.helps&&s2.helps.pista===false)){ const i=[...wrong][0]; const t=tiles.find(x=>same(x,items[i])&&!slots.includes(x)); if(t){ t.fixed=true; slots[i]=t; errors++; speak([I("ayuda")]); } }
      locked=false; paint(); },1200);
  };
  setPhase(0);
}

