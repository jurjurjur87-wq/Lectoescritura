/* Lectoescritura · Panel docente · Impresos: informe del alumno, ficha de repaso y ficha de problemas.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* ---- Cabecera común de los impresos: marca, título, a quién va dirigido y la mascota del área ---- */
const AREA_COLOR={escucha:"#E8873D",lectura:"#6B4FD0",escritura:"#2BA36A",mates:"#D99A1E",geo:"#2F80C8"};
const hoyLargo=()=>new Date().toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"});
function printHead(title,sub,who,area){
  return `<header class="r-head"><div class="r-brand"><img src="icon.svg" alt=""><span>Lectoescritura</span></div>
    <div class="r-title"><h1>${title}</h1><div class="r-sub">${sub}</div></div>
    <div class="r-who">${who}</div>${area&&MASCOT_NAME[area]?`<img class="r-masc" src="img/mascotas/${area}-normal.svg" alt="">`:""}</header>`;
}
const printFoot=t=>`<footer><span>Docente: ${esc(t?t.name:"")}</span><span>Lectoescritura · ${hoyLargo()}</span></footer>`;

/* ---- Informe imprimible ---- */
function openReport(s){
  const A=studentAnalysis(s); const clase=classesOf(s).map(x=>x.name).join(" · "); const t=me();
  const hp=Object.assign(defaultHelps(),s.helps); const c=cfgFor(s,S.tGroup);
  const first=A.recs.length?Math.min(...A.recs.map(r=>r.t)):null;
  const periodo=first?`${fmtDate(first)} – ${fmtDate(Date.now())}`:"Sin actividad todavía";
  const nivel=(area,n)=>`<li><i style="background:${AREA_COLOR[area]}"></i><span>${AREA_TITLE[area]}</span><b>${n}. ${esc(LEVELS[area][n]||"")}</b></li>`;
  const ayudas=[hp.calma&&"Modo sensible",hp.grande&&"Botones grandes",hp.lenta&&"Voz lenta",!hp.picto&&"Sin dibujos","Trazado "+TOLERANCE[hp.tol].label.toLowerCase()].filter(Boolean).join(" · ");
  const chips=(arr,cls)=>arr.length?`<div class="r-chips">${arr.map(x=>`<span class="r-chip ${cls}">${x}</span>`).join("")}</div>`:"";
  const el=document.createElement("div"); el.id="report"; el.setAttribute("role","main"); permitirZoom(true);
  el.innerHTML=`<div class="report-bar no-print"><button class="btn" data-close>${ICON.back} Volver</button><span style="flex:1"></span><button class="btn primary" data-print>${ICON.print} Imprimir o guardar PDF</button></div>
  <article class="report r2">
    ${printHead("Informe de progreso",`Lectoescritura y matemáticas · ${hoyLargo()}`,`<span class="r-av">${avIcon(s.avatar)}</span><span><b>${esc(s.name)}</b><small>${esc(clase)}</small><small>${periodo}</small></span>`)}
    <section><h2>Resumen por áreas</h2>${areaCards(A.sm,A.wk)}</section>
    <section><h2>Evolución de las últimas 8 semanas</h2>${weeklyChart(A.wk,false)}</section>
    <section class="r-grid">
      <div><h2>Niveles</h2><ul class="r-niv">${nivel("escucha",c.escucha||1)}${nivel("lectura",c.lectura)}${nivel("escritura",c.escritura)}${nivel("mates",c.mates||1)}${nivel("geo",c.geo||1)}</ul></div>
      <div><h2>Cómo trabaja</h2><dl class="r-dl"><dt>Tipo de letra</dt><dd>${FONTS[c.font].label}</dd><dt>Ayudas</dt><dd>${ayudas}</dd><dt>Letras trabajadas</dt><dd>${s.letters&&s.letters.length<27?s.letters.join(" "):"Todas"}</dd><dt>Días de uso</dt><dd>${A.sm.days}${A.sm.fails?` · ${A.sm.fails} ejercicios sin terminar bien`:""}</dd></dl></div>
    </section>
    <section>${heat(A.cellL,"Reconocimiento de letras")}${heat(A.cellE,"Trazado de letras")}${heatLegend}</section>
    <section class="r-grid">
      <div><h2>Letras consolidadas</h2>${chips(A.mastered,"ok")||`<p class="muted">Ninguna todavía (80 % o más en lectura y escritura).</p>`}</div>
      <div><h2>Letras a reforzar</h2>${chips(A.pending,"mal")||`<p class="muted">Ninguna por debajo del 50 %.</p>`}</div>
    </section>
    ${A.hardest.length?`<section><h2>Lo que más le cuesta</h2>${chips(A.hardest.map(x=>`${esc(x.item)} <small>${AREA_TITLE[x.area]} · ${x.v} %</small>`),"mal")}</section>`:""}
    ${A.acts.length?`<section class="r-acts-s"><h2>Resultados por actividad</h2><table class="r-acts2"><thead><tr><th>Actividad</th><th>Veces</th><th>Resultado</th></tr></thead><tbody>${A.acts.map(x=>`<tr><td><i style="background:${AREA_COLOR[x.area]}"></i>${AREA_TITLE[x.area]} · <b>${esc(x.name)}</b></td><td>${x.n}</td><td><span class="r-bar"><i style="width:${x.v}%;background:${AREA_COLOR[x.area]}"></i></span>${x.v} %</td></tr>`).join("")}</tbody></table><p class="muted small-t">Escuchar, Leer, Matemáticas y Geometría: aciertos a la primera. Escribir: precisión del trazado.</p></section>`:""}
    <section><h2>Observaciones</h2><textarea data-notes class="r-notes" placeholder="Escribe aquí tus observaciones. Se guardan en la ficha del alumno.">${esc(s.notes||"")}</textarea><div class="r-notes-print${s.notes?"":" vacia"}">${esc(s.notes||"")}</div></section>
    ${printFoot(t)}
  </article>`;
  document.body.appendChild(el); document.body.classList.add("reporting");
  const close=()=>{ el.remove(); document.body.classList.remove("reporting"); };
  el.querySelector("[data-close]").onclick=close;
  const ta=el.querySelector("[data-notes]"), np=el.querySelector(".r-notes-print");
  ta.oninput=()=>{ s.notes=ta.value; np.textContent=ta.value; np.classList.toggle("vacia",!ta.value); save(); };
  el.querySelector("[data-print]").onclick=()=>{ try{ window.print(); }catch(e){ toast("Este navegador no permite imprimir desde aquí"); } };
}

/* ---- Ficha de repaso para imprimir: modelo, dos líneas punteadas y una libre ---- */
function sheetDialog(s){
  modal(`<h3>Ficha de repaso de ${esc(s.name)}</h3><div class="form">
    <label>Qué repasar<select data-sk><option value="palabras">Palabras</option><option value="silabas">Sílabas</option><option value="letras">Letras</option><option value="flojas">Lo que más le cuesta</option></select></label>
    <label>Cuántas<select data-sn>${[4,6,8].map(n=>`<option ${n===6?"selected":""}>${n}</option>`).join("")}</select></label>
    <label>Tipo de letra<select data-sf>${Object.entries(FONTS).map(([k,f])=>`<option value="${k}" ${cfgFor(s,S.tGroup).font===k?"selected":""}>${f.label}</option>`).join("")}</select></label>
    <label class="check"><input type="checkbox" data-sp checked> Con dibujo</label>
    <p class="muted small-t" style="margin:0">Se eligen al azar entre las letras que trabaja. Puedes generarla otra vez para que salga distinta.</p>
  </div><div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>${ICON.print} Crear ficha</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=()=>{ const o={kind:m.querySelector("[data-sk]").value,n:+m.querySelector("[data-sn]").value,font:m.querySelector("[data-sf]").value,pics:m.querySelector("[data-sp]").checked}; close(); openSheet(s,o); };
  });
}
function sheetItems(s,o){
  const P=pools(s); const n=o.n;
  if(o.kind==="letras") return pickFresh(P.letters,n).map(l=>({t:l}));
  if(o.kind==="silabas") return pickFresh(P.syl,n).map(x=>({t:x}));
  if(o.kind==="flojas"){
    const recs=visibleRecs(s).filter(r=>r.area==="escritura"&&r.item);
    const by={}; recs.forEach(r=>{ (by[r.item]=by[r.item]||[]).push(r.acc); });
    const weak=Object.entries(by).map(([k,v])=>({k,v:v.reduce((a,b)=>a+b,0)/v.length})).sort((a,b)=>a.v-b.v).slice(0,n).map(x=>x.k);
    const items=weak.map(k=>wordOf(k)?{t:k,w:wordOf(k)}:{t:k});
    if(items.length<n) items.push(...pickFresh(P.words.filter(w=>w.w.length<=7&&!weak.includes(w.w)),n-items.length).map(w=>({t:w.w,w})));
    return items;
  }
  return pickFresh(P.words.filter(w=>w.w.length<=7),n).map(w=>({t:w.w,w}));
}
// Una línea de pauta a lo ancho: el modelo y copias punteadas hasta llenarla (o la pauta vacía)
function sheetLine(text,font,blank){
  const VW=1250, H=165;
  const lines=[[0,"#c9c3d6","4 4"],[50,"#9bbbe8","6 4"],[100,"#4E8FE8",""],[140,"#c9c3d6","4 4"]].map(([y,c,d])=>`<line x1="0" x2="${VW}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="1.6" ${d?`stroke-dasharray="${d}"`:""}/>`).join("");
  let ink="";
  if(!blank){
    const t=FONTS[font].transform(text); const escolar=font==="cursiva";
    const ok=escolar?ESCOLAR.supports(t):TRAZOS.supports(t);
    if(ok){
      const L=escolar?ESCOLAR.layout(t):TRAZOS.layout(t);
      const d=L.strokes.map(s=>s.pts.length===1?`M${s.pts[0][0]} ${s.pts[0][1]}l.1 0`:"M"+s.pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join("L")).join("");
      const ww=L.maxX-L.minX, step=ww+Math.max(40,ww*.18); let x=12;
      for(let i=0;x+ww<=VW-8;i++,x+=step){
        const tr=`transform="translate(${(x-L.minX).toFixed(1)} 0)"`;
        ink+=i===0?`<path ${tr} d="${d}" fill="none" stroke="#222" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
          :`<path ${tr} d="${d}" fill="none" stroke="#9a93ab" stroke-width="3.2" stroke-dasharray="0.1 7" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    } else ink=`<text x="12" y="100" font-size="100" fill="#222">${esc(t)}</text>`;
  }
  return `<svg viewBox="0 -10 ${VW} ${H}" class="sh-svg" preserveAspectRatio="xMinYMid meet" aria-hidden="true">${lines}${ink}</svg>`;
}
function openSheet(s,o){
  const items=sheetItems(s,o); const t=me();
  const el=document.createElement("div"); el.id="report"; el.setAttribute("role","main"); permitirZoom(true);
  el.innerHTML=`<div class="report-bar no-print"><button class="btn" data-close>${ICON.back} Volver</button><button class="btn" data-again>${ICON.again} Otra ficha</button><span style="flex:1"></span><button class="btn primary" data-print>${ICON.print} Imprimir o guardar PDF</button></div>
  <article class="report sheet r2">
    ${printHead("Ficha de repaso",`Escribir · ${{palabras:"palabras",silabas:"sílabas",letras:"letras",flojas:"lo que más le cuesta"}[o.kind]} · ${hoyLargo()}`,`<span class="r-av">${avIcon(s.avatar)}</span><span><small>Nombre</small><b>${esc(s.name)}</b></span>`,"escritura")}
    ${items.map((it,k)=>`<div class="sh-row"><span class="sh-n">${k+1}</span>
      ${o.pics&&it.w?`<div class="sh-pic">${pic(it.w.w,it.w.e,"emoji")}</div>`:`<div class="sh-pic"></div>`}
      <div class="sh-lines">${sheetLine(it.t,o.font)}${sheetLine(it.t,o.font,true)}</div>
    </div>`).join("")}
    ${printFoot(t)}
  </article>`;
  document.body.appendChild(el); document.body.classList.add("reporting");
  const close=()=>{ el.remove(); document.body.classList.remove("reporting"); };
  el.querySelector("[data-close]").onclick=close;
  el.querySelector("[data-again]").onclick=()=>{ close(); openSheet(s,o); };
  el.querySelector("[data-print]").onclick=()=>{ try{ window.print(); }catch(e){ toast("Este navegador no permite imprimir desde aquí"); } };
}

// Solo los problemas con enunciado (las demás actividades de matemáticas no tienen tarjeta de papel)
const PROBLEMAS_PAPEL=["m-cambio","m-juntar","m-quitar","m-combinacion","m-comparacion","m-igualacion","m-reparto","m-grupos","m-reto"];
const actsPapel=l=>CATALOG.mates.filter(e=>e.lvl===l&&PROBLEMAS_PAPEL.includes(e.act));
/* ---- Ficha de problemas para imprimir: la tarjeta de resolución en papel (Datos, Operación, Resuelvo, Solución) ---- */
function mathSheetDialog(s){
  const g=byId(DB.groups,S.tGroup); const lvl0=s?(cfgFor(s,S.tGroup).mates||1):((g&&g.defaults.mates)||1);
  const sts=s?[s]:DB.students.filter(x=>inGroup(x,g.id)).sort((a,b)=>a.name.localeCompare(b.name,"es"));
  const actOpts=l=>`<option value="">Variados (de todos los tipos)</option>`+actsPapel(l).map(e=>`<option value="${e.act}">${esc(e.name)}</option>`).join("");
  modal(`<h3>Ficha de problemas${s?" de "+esc(s.name):" · "+esc(g.name)}</h3><div class="form">
    <label>Nivel<select data-ml>${LEVELS.mates.slice(1).map((n,i)=>`<option value="${i+1}" ${lvl0===i+1?"selected":""}>${n}</option>`).join("")}</select></label>
    <label>Problemas<select data-ma>${actOpts(lvl0)}</select></label>
    <label>Cuántos<select data-mn>${[3,6,9].map(n=>`<option ${n===3?"selected":""}>${n}</option>`).join("")}</select></label>
    ${s?"":`<label>Para quién<select data-mw><option value="same">La misma ficha para todos (nombre en blanco)</option><option value="each">Una ficha distinta para cada alumno (${sts.length})</option></select></label>`}
    <label class="check"><input type="checkbox" data-ms checked> Hoja de soluciones al final</label>
    <p class="muted small-t" style="margin:0">Tres problemas por página (dos si son de dos pasos). Cada uno con su tarjeta: Datos, Operación, Resuelvo (cuadrícula) y Solución. Puedes generarla otra vez para que salga distinta.</p>
  </div><div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>${ICON.print} Crear ficha</button></div>`,(m,close)=>{
    const L=m.querySelector("[data-ml]"), A=m.querySelector("[data-ma]");
    L.onchange=()=>{ A.innerHTML=actOpts(+L.value); };
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=()=>{ const w=m.querySelector("[data-mw]");
      const o={lvl:+L.value,act:A.value,n:+m.querySelector("[data-mn]").value,sol:m.querySelector("[data-ms]").checked,who:s?[s]:(w&&w.value==="each"?sts:[null])};
      close(); openMathSheet(o); };
  });
}
function mathSheetProblems(o){
  const acts=o.act?[o.act]:actsPapel(o.lvl).map(e=>e.act); const order=shuffle(acts.slice()); const out=[], seen=new Set();
  for(let i=0,tries=0;out.length<o.n&&tries<300;tries++){ const a=order[i%order.length]; const p=MATES.make(a.replace(/^m-/,""),o.lvl); p.act=a;
    if(seen.has(p.key)) continue; seen.add(p.key); out.push(p); i++; }
  return out;
}
// Lo que se dibuja en «Resuelvo» en infantil: objetos para contar, tachar o repartir en platos
function mathSheetCount(p){
  const d=p.dg, many=n=>Array.from({length:n},()=>`<span>${p.e}</span>`).join("");
  if(d.k==="groups") return `<div class="mp-objs">${many(d.n)}</div><div class="mp-plates">${Array.from({length:d.g},()=>`<i></i>`).join("")}</div>`;
  if(d.k==="change"&&d.sign<0) return `<div class="mp-objs">${many(d.start)}</div>`;
  const parts=d.k==="join"?d.parts:[d.start,d.delta];
  return `<div class="mp-objs">${parts.map(n=>`<span class="mp-grp">${many(n)}</span>`).join(`<b class="mp-plus">+</b>`)}</div>`;
}
function mathSheetCard(p,i){
  const L1=p.lvl===1, two=p.ops.length>1, ans=[].concat(p.ans), act=CATALOG.mates.find(e=>e.lvl===p.lvl&&e.act===p.act);
  const text=MATES.render(p,(k,v)=>`<b>${MATES.fmt(v)}</b>`);
  const sol=p.al?p.al.map((l,j)=>`<span class="mp-fill"><small>${esc(l)}</small><i></i>${j===0?`<small>${esc(p.au)}</small>`:""}</span>`).join("")
    :`<span class="mp-fill"><i></i><small>${esc(p.au)}</small></span>`;
  return `<section class="mp${two||p.al?" tall":""}">
    <div class="mp-h"><span class="mp-n">${i+1}</span><span class="mp-ic">${act?act.icon:""}</span><p>${text} <b>${esc(p.q)}</b></p></div>
    <div class="mp-g${L1?" l1":""}">
      ${L1?"":`<div class="mp-b mp-d"><h4>Datos 🔍</h4><div class="mp-rule"></div>${two?`<div class="mp-rule"></div>`:""}</div>
      <div class="mp-b mp-o"><h4>Operación <small>rodea</small></h4>${(two?["1.ª","2.ª"]:[""]).map(t=>`<div class="mp-ops">${t?`<small>${t}</small>`:""}${["+","−","×",":"].map(x=>`<span>${x}</span>`).join("")}</div>`).join("")}</div>`}
      <div class="mp-b mp-r"><h4>${L1?"Cuenta, tacha o reparte ✏️":"Resuelvo ✏️"}</h4>${L1?mathSheetCount(p):`<div class="mp-grid"></div>`}</div>
      <div class="mp-b mp-s"><h4>Solución ✅</h4>${sol}</div>
    </div></section>`;
}
function mathSheetSolution(p,i){
  const d=p.dg, ans=[].concat(p.ans), f=MATES.fmt;
  const ex=d.k==="steps"?d.steps:[[...opNums(p),ans[0]]];
  const sol=p.al?`${p.al[0]}: ${f(ans[0])} ${MATES.unitFor(p,ans[0])} · ${p.al[1]}: ${f(ans[1])}`:`${f(ans[0])} ${MATES.unitFor(p,ans[0])}`;
  return `<tr><td>${i+1}</td><td>${p.lvl===1?"—":ex.map(e=>`${f(e[0])} ${e[1]} ${f(e[2])} = ${f(e[3])}${e[1]===":"&&d.r&&!d.round?` (resto ${f(d.r)})`:""}`).join("<br>")}</td><td><b>${esc(sol)}</b></td></tr>`;
}
function openMathSheet(o){
  const t=me(), date=new Date().toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"});
  const sets=o.who.map(st=>({st,ps:mathSheetProblems(o)}));
  const typeName=o.act?(CATALOG.mates.find(e=>e.lvl===o.lvl&&e.act===o.act)||{}).name:"Problemas variados";
  // Se llenan las páginas: un problema normal ocupa 1 hueco y uno de dos pasos (o con resto) 1,5; caben 3 huecos por página
  const page=(st,ps)=>{ const pages=[]; let cur=[], used=0;
    ps.forEach((p,i)=>{ const h=p.ops.length>1||p.al?1.5:1; if(used+h>3){ pages.push(cur.join("")); cur=[]; used=0; } cur.push(mathSheetCard(p,i)); used+=h; });
    if(cur.length) pages.push(cur.join(""));
    return pages.map(pg=>`<article class="report msheet r2">
      ${printHead(esc(typeName),`Matemáticas · ${esc(LEVELS.mates[o.lvl])} · ${date}`,st?`<span class="r-av">${avIcon(st.avatar)}</span><span><small>Nombre</small><b>${esc(st.name)}</b></span>`:`<span><small>Nombre</small><span class="mp-blank"></span></span>`,"mates")}
      ${pg}</article>`).join(""); };
  const sols=o.sol?`<article class="report msheet msol r2">${printHead("Soluciones",`${esc(typeName)} · ${esc(LEVELS.mates[o.lvl])}`,`<span><small>Para el docente</small></span>`,"mates")}
      ${sets.map(({st,ps})=>`${st&&sets.length>1?`<h3>${esc(st.name)}</h3>`:""}<table class="mp-st"><thead><tr><th>Nº</th><th>Operación</th><th>Solución</th></tr></thead><tbody>${ps.map(mathSheetSolution).join("")}</tbody></table>`).join("")}
      ${printFoot(t)}</article>`:"";
  const el=document.createElement("div"); el.id="report"; el.setAttribute("role","main"); permitirZoom(true);
  el.innerHTML=`<div class="report-bar no-print"><button class="btn" data-close>${ICON.back} Volver</button><button class="btn" data-again>${ICON.again} Otra ficha</button><span style="flex:1"></span><button class="btn primary" data-print>${ICON.print} Imprimir o guardar PDF</button></div>
    ${sets.map(({st,ps})=>page(st,ps)).join("")}${sols}`;
  document.body.appendChild(el); document.body.classList.add("reporting");
  const close=()=>{ el.remove(); document.body.classList.remove("reporting"); };
  el.querySelector("[data-close]").onclick=close;
  el.querySelector("[data-again]").onclick=()=>{ close(); openMathSheet(o); };
  el.querySelector("[data-print]").onclick=()=>{ try{ window.print(); }catch(e){ toast("Este navegador no permite imprimir desde aquí"); } };
}

