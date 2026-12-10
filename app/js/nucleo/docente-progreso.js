/* Lectoescritura · Panel docente · Progreso: resúmenes, gráficas y ficha de cada alumno.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* ---- Progreso ---- */
function weekStart(t){ const d=new Date(t); d.setHours(0,0,0,0); const wd=(d.getDay()+6)%7; return d.getTime()-wd*DAY; }
function summarize(recs){
  const Lr=recs.filter(r=>r.area==="lectura"), E=recs.filter(r=>r.area==="escritura"), U=recs.filter(r=>r.area==="escucha"), M=recs.filter(r=>r.area==="mates"), G=recs.filter(r=>r.area==="geo");
  return {
    geo:G.length?Math.round(G.filter(r=>r.tries===1&&!r.fail).length/G.length*100):null, nG:G.length,
    mate:M.length?Math.round(M.filter(r=>r.tries===1&&!r.fail).length/M.length*100):null, nM:M.length,
    escu:U.length?Math.round(U.filter(r=>r.tries===1&&!r.fail).length/U.length*100):null, nU:U.length,
    days:new Set(recs.map(r=>new Date(r.t).toDateString())).size,
    lect:Lr.length?Math.round(Lr.filter(r=>r.tries===1&&!r.fail).length/Lr.length*100):null, nL:Lr.length,
    fails:recs.filter(r=>r.fail).length,
    escr:E.length?Math.round(E.reduce((a,r)=>a+r.acc,0)/E.length):null, nE:E.length,
    last:recs.length?Math.max(...recs.map(r=>r.t)):null
  };
}
const pctColor=v=>v==null?"#EEEAF4":v>=80?"#CDEFD9":v>=50?"#FBE7C2":"#F8D3D1";
const fmtDate=t=>t?new Date(t).toLocaleDateString("es-ES",{day:"numeric",month:"short"}):"—";
function weekly(recs,n){
  const now=weekStart(Date.now()); const out=[];
  for(let i=n-1;i>=0;i--){ const ws=now-i*7*DAY; const rs=recs.filter(r=>r.t>=ws&&r.t<ws+7*DAY); const sm=summarize(rs); out.push({ws,lect:sm.lect,escr:sm.escr,escu:sm.escu,mate:sm.mate,geo:sm.geo,n:rs.length}); }
  return out;
}
function spark(recs){
  const w=weekly(recs,8); const mx=Math.max(1,...w.map(x=>x.n));
  return `<svg width="96" height="28" viewBox="0 0 96 28" class="spark" aria-label="Actividad de las últimas 8 semanas">${w.map((x,i)=>{const v=x.n?Math.max(3,x.n/mx*24):2;return `<rect x="${i*12+1}" y="${27-v}" width="9" height="${v}" rx="2.5" fill="${x.n?(i===7?"#6B4FD0":"#B9A6F0"):"#EAE5F3"}"><title>${x.n} ejercicios</title></rect>`;}).join("")}</svg>`;
}
function tabProgress(body){
  const mine=myGroups().filter(g=>teachesIn(g.id));     // el progreso solo de las clases en las que das clase
  if(!mine.length){ body.innerHTML=`<div class="panel empty">🔒 Solo puedes ver el progreso de las clases en las que das clase. Para ver el de una clase, añádete como docente en «Clases → Editar».</div>`; return; }
  body.innerHTML=groupSelect("",mine); bindGroupSelect(body);
  if(S.tStudent) return studentProgress(body,byId(DB.students,S.tStudent));
  const g=byId(DB.groups,S.tGroup);
  const sts=DB.students.filter(s=>inGroup(s,g.id)).sort((a,b)=>a.name.localeCompare(b.name,"es"));
  const allR=sts.flatMap(x=>visibleRecs(x)); const ws=weekStart(Date.now()); const thisW=allR.filter(r=>r.t>=ws);
  const activeW=new Set(thisW.map(r=>r.st)).size, smC=summarize(allR), wkC=weekly(allR,8);
  if(sts.length) body.insertAdjacentHTML("beforeend",`<div class="panel"><div class="row" style="justify-content:space-between"><h3 style="margin:0">La clase de un vistazo</h3><span class="muted small-t">Media de toda la clase</span></div>
    <div class="kpis"><div class="kpi kpi-days"><div class="kpi-h">${emoImg("🧑‍🤝‍🧑")||""}<span>Esta semana</span></div><b>${activeW}<small> de ${sts.length}</small></b><small>alumnos han practicado · ${thisW.length} ejercicios</small></div>
    ${AREA_SER.map(([k,lab,col,emo,what])=>{ const series=wkC.map(w=>w[k]); return `<div class="kpi" style="--c:${col}"><div class="kpi-h">${emoImg(emo)||""}<span>${lab}</span></div><div class="kpi-v"><b>${smC[k]==null?"—":smC[k]+"<small>%</small>"}</b></div>${trendLine(series,col)}<small>${what}</small></div>`; }).join("")}</div>
    ${weeklyChart(wkC)}</div>`);
  body.insertAdjacentHTML("beforeend",`<div class="panel"><div class="row"><h3 style="margin:0">Resumen de la clase</h3><span style="flex:1"></span>${sts.length?`<button class="btn small" data-msheet>${svgIco("calculator","ico")} Ficha de problemas para la clase</button>`:""}</div>
  ${sts.length?`<div class="tw"><table class="pr-table"><thead><tr><th></th><th>Nombre</th><th>Días de uso</th><th>Escuchar<br><small>aciertos a la primera</small></th><th>Lectura<br><small>aciertos a la primera</small></th><th>Escritura<br><small>precisión del trazo</small></th><th>Matemáticas<br><small>aciertos a la primera</small></th><th>Geometría<br><small>aciertos a la primera</small></th><th>8 semanas</th><th>Último uso</th></tr></thead><tbody>
  ${sts.map(s=>{const recs=visibleRecs(s); const sm=summarize(recs);
    return `<tr class="click" data-s="${s.id}"><td class="av-td">${avIcon(s.avatar)}</td><td><b>${esc(s.name)}</b></td><td data-lab="Días de uso">${sm.days}</td>
    <td data-lab="Escuchar"><span class="chip pct" style="background:${pctColor(sm.escu)}">${sm.escu==null?"—":sm.escu+" %"}</span> <small class="muted">${sm.nU} ej.</small></td>
    <td data-lab="Lectura"><span class="chip pct" style="background:${pctColor(sm.lect)}">${sm.lect==null?"—":sm.lect+" %"}</span> <small class="muted">${sm.nL} ej.</small></td>
    <td data-lab="Escritura"><span class="chip pct" style="background:${pctColor(sm.escr)}">${sm.escr==null?"—":sm.escr+" %"}</span> <small class="muted">${sm.nE} ej.</small></td>
    <td data-lab="Matemáticas"><span class="chip pct" style="background:${pctColor(sm.mate)}">${sm.mate==null?"—":sm.mate+" %"}</span> <small class="muted">${sm.nM} ej.</small></td>
    <td data-lab="Geometría"><span class="chip pct" style="background:${pctColor(sm.geo)}">${sm.geo==null?"—":sm.geo+" %"}</span> <small class="muted">${sm.nG} ej.</small></td>
    <td data-lab="8 semanas">${spark(recs)}</td><td data-lab="Último uso">${fmtDate(sm.last)}</td></tr>`;}).join("")}
  </tbody></table></div><p class="muted small-t">Toca un alumno para ver su evolución, el detalle por letras y el informe imprimible.</p>`:`<div class="empty">No hay alumnado en esta clase.</div>`}</div>`);
  body.querySelectorAll("[data-s]").forEach(r=>r.onclick=()=>{S.tStudent=r.dataset.s;teacherPanel();});
  const ms=body.querySelector("[data-msheet]"); if(ms) ms.onclick=()=>mathSheetDialog(null);
  bindChart(body);
}
function studentAnalysis(s){
  const recs=visibleRecs(s); const sm=summarize(recs); const wk=weekly(recs,8);
  const per=area=>{const m={}; recs.filter(r=>r.area===area&&r.lvl===1).forEach(r=>{(m[r.item]=m[r.item]||[]).push(r)}); return m;};
  const pl1=per("lectura"), pe1=per("escritura");
  const cellL=l=>{const a=pl1[l]; if(!a) return null; return Math.round(a.filter(r=>r.tries===1&&!r.fail).length/a.length*100);};
  const cellE=l=>{const a=pe1[l]; if(!a) return null; return Math.round(a.reduce((x,r)=>x+r.acc,0)/a.length);};
  const items=[...new Set(recs.filter(r=>r.lvl>1&&r.item&&!/^[a-zá-ú-]+:/.test(r.item)).map(r=>r.area+"|"+r.item))].map(k=>{const [area,item]=k.split("|");const rs=recs.filter(r=>r.area===area&&r.item===item);
    const v=area==="escritura"?rs.reduce((a,r)=>a+r.acc,0)/rs.length:rs.filter(r=>r.tries===1&&!r.fail).length/rs.length*100; return {area,item,v:Math.round(v),n:rs.length};});
  const hardest=items.filter(x=>x.v<70).sort((a,b)=>a.v-b.v).slice(0,10);
  const mastered=LETTERS.filter(l=>(cellL(l)??-1)>=80&&(cellE(l)??-1)>=80);
  const pending=LETTERS.filter(l=>{const a=cellL(l),b=cellE(l); return (a!=null&&a<50)||(b!=null&&b<50);});
  // resumen por actividad: veces, resultado y última vez
  const AREAS=["escucha","lectura","escritura","mates","geo"]; const byAct={};
  recs.forEach(r=>{ if(!r.act) return; const k=r.area+"|"+r.lvl+"|"+r.act; (byAct[k]=byAct[k]||[]).push(r); });
  const acts=Object.entries(byAct).map(([k,rs])=>{ const [area,lvl,act]=k.split("|");
    const v=area==="escritura"?rs.reduce((a,r)=>a+r.acc,0)/rs.length:rs.filter(r=>r.tries===1&&!r.fail).length/rs.length*100;
    const pos=(CATALOG[area]||[]).findIndex(e=>e.act===act&&e.lvl===+lvl);
    return {area,lvl:+lvl,act,name:actName(area,+lvl,act),n:rs.length,v:Math.round(v),fails:rs.filter(r=>r.fail).length,last:Math.max(...rs.map(r=>r.t)),ord:AREAS.indexOf(area)*1000+(pos<0?999:pos)}; })
    .sort((a,b)=>a.ord-b.ord);
  return {recs,sm,wk,cellL,cellE,hardest,mastered,pending,acts};
}
// Áreas en las gráficas: mismo orden y colores en todo el panel
const AREA_SER=[["escu","Escuchar","#E8873D","👂","aciertos a la primera"],["lect","Leer","#6B4FD0","📖","aciertos a la primera"],["escr","Escribir","#2BA36A","✏️","precisión del trazo"],["mate","Matemáticas","#D99A1E","🧮","aciertos a la primera"],["geo","Geometría","#2F80C8","📐","aciertos a la primera"]];
// Gráfica de evolución: una línea por área (0–100 %) y, debajo, barras suaves con los ejercicios de cada semana
function weeklyChart(wk,interactive=true){
  const Wd=720,Hd=270,pl=40,pr=14,pt=14,pb=34, n=wk.length, cw=(Wd-pl-pr)/n;
  const x=i=>pl+cw*i+cw/2, y=v=>pt+(1-v/100)*(Hd-pt-pb);
  const mx=Math.max(1,...wk.map(w=>w.n));
  const vol=wk.map((w,i)=>{ const hgt=w.n?Math.max(4,w.n/mx*(Hd-pt-pb)*.32):0; return hgt?`<rect x="${(x(i)-cw*.3).toFixed(1)}" y="${(Hd-pb-hgt).toFixed(1)}" width="${(cw*.6).toFixed(1)}" height="${hgt.toFixed(1)}" rx="5" class="wc-vol"><title>${w.n} ejercicios</title></rect>`:""; }).join("");
  const grid=[0,25,50,75,100].map(v=>`<line x1="${pl}" x2="${Wd-pr}" y1="${y(v)}" y2="${y(v)}" class="wc-grid${v%50?" thin":""}"/><text x="${pl-8}" y="${y(v)+4}" text-anchor="end" class="wc-ax">${v}%</text>`).join("");
  const xl=wk.map((w,i)=>`<text x="${x(i)}" y="${Hd-12}" text-anchor="middle" class="wc-ax${i===n-1?" now":""}">${i===n-1?"Esta sem.":new Date(w.ws).toLocaleDateString("es-ES",{day:"numeric",month:"short"}).replace(".","")}</text>`).join("");
  const lines=AREA_SER.map(([k,lab,col])=>{
    let d="", pts=""; let pen=false;
    wk.forEach((w,i)=>{ const v=w[k]; if(v==null){ pen=false; return; } d+=`${pen?"L":"M"}${x(i).toFixed(1)} ${y(v).toFixed(1)} `; pen=true;
      pts+=`<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4.5" fill="#fff" stroke="${col}" stroke-width="2.5"><title>${lab}: ${v} %</title></circle>`; });
    return d?`<g class="wc-ser" data-k="${k}"><path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${pts}</g>`:""; }).join("");
  const any=wk.some(w=>w.n);
  const legend=`<div class="wc-legend">${AREA_SER.map(([k,lab,col])=>`<button class="wc-chip" ${interactive?`data-ser="${k}"`:""} style="--c:${col}"><i></i>${lab}</button>`).join("")}<span class="wc-chip vol"><i></i>Ejercicios por semana</span></div>`;
  return `<div class="wc">${legend}<svg viewBox="0 0 ${Wd} ${Hd}" class="wchart" role="img" aria-label="Evolución semanal">${grid}${vol}${lines}${xl}${any?"":`<text x="${Wd/2}" y="${Hd/2}" text-anchor="middle" class="wc-ax">Sin actividad en estas semanas</text>`}</svg></div>`;
}
function bindChart(root){ root.querySelectorAll("[data-ser]").forEach(b=>b.onclick=()=>{ const k=b.dataset.ser; b.classList.toggle("off"); const g=root.querySelector(`.wc-ser[data-k="${k}"]`); if(g) g.classList.toggle("hide"); }); }
// Línea pequeña de tendencia para las tarjetas de cada área
function trendLine(vals,col){
  const pts=vals.map((v,i)=>v==null?null:[i*(100/(vals.length-1||1)),30-v*.26]); const d=pts.reduce((a,p,i)=>p?a+`${a&&pts[i-1]?"L":"M"}${p[0].toFixed(1)} ${p[1].toFixed(1)} `:a,"");
  const last=[...pts].reverse().find(Boolean);
  return `<svg viewBox="-3 -3 106 36" class="kpi-spark" aria-hidden="true">${d?`<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`:""}${last?`<circle cx="${last[0]}" cy="${last[1]}" r="3.2" fill="${col}"/>`:""}</svg>`;
}
const avgOf=a=>{ const v=a.filter(x=>x!=null); return v.length?Math.round(v.reduce((s,x)=>s+x,0)/v.length):null; };
// Tarjetas de resumen por área: porcentaje, tendencia de 8 semanas y cambio respecto al mes anterior
function areaCards(sm,wk){
  const nk={escu:"nU",lect:"nL",escr:"nE",mate:"nM",geo:"nG"};
  return `<div class="kpis"><div class="kpi kpi-days"><div class="kpi-h">${emoImg("📅")||""}<span>Días de uso</span></div><b>${sm.days}</b><small>${sm.fails?`${sm.fails} ejercicios sin terminar bien`:"Todo terminado"}</small></div>
    ${AREA_SER.map(([k,lab,col,emo,what])=>{ const v=sm[k]; const series=wk.map(w=>w[k]);
      const now=avgOf(series.slice(-4)), before=avgOf(series.slice(-8,-4)); const dlt=now!=null&&before!=null?now-before:null;
      return `<div class="kpi" style="--c:${col}"><div class="kpi-h">${emoImg(emo)||""}<span>${lab}</span></div>
        <div class="kpi-v"><b>${v==null?"—":v+"<small>%</small>"}</b>${dlt!=null&&Math.abs(dlt)>=3?`<span class="kpi-d ${dlt>0?"up":"down"}">${dlt>0?"▲":"▼"} ${Math.abs(dlt)}</span>`:""}</div>
        ${trendLine(series,col)}<small>${what} · ${sm[nk[k]]} ej.</small></div>`; }).join("")}</div>`;
}
function heat(fn,lab){ return `<h3 style="margin-top:1em">${lab}</h3><div class="heat">${LETTERS.map(l=>{const v=fn(l);return `<div style="background:${pctColor(v)}">${l}<small>${v==null?"—":v+"%"}</small></div>`;}).join("")}</div>`; }
const heatLegend=`<div class="legend"><span><i style="background:#CDEFD9"></i>80 % o más</span><span><i style="background:#FBE7C2"></i>50–79 %</span><span><i style="background:#F8D3D1"></i>menos de 50 %</span><span><i style="background:#EEEAF4"></i>sin datos</span></div>`;
function studentProgress(body,s){
  const A=studentAnalysis(s); const {recs,sm}=A;
  body.insertAdjacentHTML("beforeend",`<div class="panel">
    <div class="row"><button class="btn small" data-backp>${ICON.back} Clase</button><span class="av-big">${avIcon(s.avatar)}</span><h3 style="margin:0">${esc(s.name)}</h3>
    ${(c=>`<span class="chip">Escuchar: ${LEVELS.escucha[c.escucha||1]}</span><span class="chip">Lectura: ${LEVELS.lectura[c.lectura]}</span><span class="chip">Escritura: ${LEVELS.escritura[c.escritura]}</span><span class="chip">Matemáticas: ${LEVELS.mates[c.mates||1]}</span><span class="chip">Geometría: ${LEVELS.geo[c.geo||1]}</span><span class="chip">${FONTS[c.font].label}</span>`)(cfgFor(s,S.tGroup))}
    <span style="flex:1"></span><button class="btn small" data-sheet>${ICON.pencil} Ficha de repaso</button><button class="btn small" data-msheet>${svgIco("calculator","ico")} Ficha de problemas</button><button class="btn primary small" data-report>${ICON.print} Informe</button></div>
    ${DB.records.some(r=>r.st===s.id)&&recs.length<DB.records.filter(r=>r.st===s.id).length?`<p class="muted small-t" style="margin:.4em 0 0">🔒 Solo ves lo que ha hecho en tus clases. Lo que hace en otras clases lo ve quien da clase allí.</p>`:""}
    ${areaCards(sm,A.wk)}
</div>
  <div class="panel"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Evolución de las últimas 8 semanas</h3><span class="muted small-t">Toca un área para mostrarla u ocultarla</span></div>${weeklyChart(A.wk)}${recs.length?"":`<p class="empty">Todavía no hay actividad registrada.</p>`}</div>
  <div class="panel">${heat(A.cellL,"Reconocimiento de letras (lectura)")}${heat(A.cellE,"Trazado de letras (escritura)")}${heatLegend}</div>
  ${A.hardest.length?`<div class="panel"><h3>Lo que más le cuesta (sílabas, palabras y frases)</h3>${A.hardest.map(x=>`<span class="chip pct" style="background:${pctColor(x.v)}">${{lectura:"Lectura",escritura:"Escritura",escucha:"Escuchar",mates:"Matemáticas",geo:"Geometría"}[x.area]} · ${esc(x.item)} · ${x.v} %</span>`).join(" ")}</div>`:""}
  ${A.acts.length?`<div class="panel"><h3>Por actividad</h3><p class="muted small-t" style="margin-top:0">Escuchar y Leer: aciertos a la primera. Escribir: precisión del trazado.</p><div class="tw"><table class="card-t"><thead><tr><th>Área</th><th>Nivel</th><th>Actividad</th><th>Veces</th><th>Resultado</th><th>Sin terminar</th><th>Última vez</th></tr></thead><tbody>
    ${A.acts.map(x=>`<tr><td data-lab="Área" class="ct-sub">${AREA_TITLE[x.area]}<span class="ct-lv"> · ${esc(LEVELS[x.area][x.lvl]||"")}</span></td><td data-lab="Nivel" class="ct-hide">${esc(LEVELS[x.area][x.lvl]||"")}</td><td data-lab="Actividad" class="ct-main"><b>${esc(x.name)}</b></td><td data-lab="Veces">${x.n}</td><td data-lab="Resultado"><span class="chip pct" style="background:${pctColor(x.v)}">${x.v} %</span></td><td data-lab="Sin terminar">${x.fails||"—"}</td><td data-lab="Última vez">${fmtDate(x.last)}</td></tr>`).join("")}
  </tbody></table></div></div>`:""}
  <div class="panel"><h3>Actividad reciente</h3>${recs.length?`<div class="tw"><table class="card-t"><thead><tr><th>Fecha</th><th>Área</th><th>Actividad</th><th>Ejercicio</th><th>Intentos</th><th>Resultado</th></tr></thead><tbody>
    ${recs.slice(-15).reverse().map(r=>`<tr><td data-lab="Fecha" class="ct-sub">${new Date(r.t).toLocaleString("es-ES",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</td><td data-lab="Área">${{lectura:"Lectura",escritura:"Escritura",escucha:"Escuchar",mates:"Matemáticas",geo:"Geometría"}[r.area]}</td><td data-lab="Actividad" class="ct-main">${actName(r.area,r.lvl,r.act)}</td><td data-lab="Ejercicio"><b>${esc(r.item)}</b></td><td data-lab="Intentos">${r.tries}</td><td data-lab="Resultado">${r.fail?`<span class="chip pct" style="background:#F8D3D1">Sin terminar</span>`:r.acc+" %"}</td></tr>`).join("")}
  </tbody></table></div>`:`<div class="empty">Sin actividad.</div>`}</div>`);
  bindChart(body);
  body.querySelector("[data-backp]").onclick=()=>{S.tStudent=null;teacherPanel();};
  body.querySelector("[data-report]").onclick=()=>openReport(s);
  body.querySelector("[data-sheet]").onclick=()=>sheetDialog(s);
  body.querySelector("[data-msheet]").onclick=()=>mathSheetDialog(s);
}

