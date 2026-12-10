/* Lectoescritura · Panel docente · Palabras, audios, copias de seguridad, ajustes y docentes.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* ---- Palabras y frases propias ---- */
function tabWords(body){
  const C=DB.custom;
  body.innerHTML=`<div class="panel"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Mis palabras</h3><button class="btn primary" data-nw>${svgIco("plus","ico")} Nueva palabra</button></div>
    <p class="muted small-t">Se usan en todas las actividades de palabras (leer, escribir, escuchar), en el dictado y en la grabación de audios. Pueden ser nombres del alumnado, el vocabulario del tema que estéis trabajando…</p>
    ${C.words.length?`<div class="tw"><table><thead><tr><th>Dibujo</th><th>Palabra</th><th>Sílabas</th><th>Activa</th><th></th></tr></thead><tbody>${C.words.map(w=>`<tr>
      <td class="wpic">${pic(w.w,w.e||"🖼️","emoji")}</td><td><b>${esc(w.w)}</b></td><td>${w.s.map(esc).join(" - ")}</td>
      <td><input type="checkbox" data-won="${w.id}" ${w.on!==false?"checked":""}></td><td><button class="btn small" data-we="${w.id}">Editar</button></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">Todavía no has añadido palabras.</div>`}</div>
  <div class="panel"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Mis frases</h3><button class="btn primary" data-nf>${svgIco("plus","ico")} Nueva frase</button></div>
    <p class="muted small-t">Se usan en «Lee y toca el dibujo», «Ordena la frase» y «Las tijeras».</p>
    ${C.phrases.length?`<div class="tw"><table><thead><tr><th>Dibujo</th><th>Frase</th><th>Activa</th><th></th></tr></thead><tbody>${C.phrases.map(f=>`<tr>
      <td class="wpic">${pic(f.k,f.e||"🖼️","emoji")}</td><td><b>${esc(f.t)}</b></td>
      <td><input type="checkbox" data-fon="${f.id}" ${f.on!==false?"checked":""}></td><td><button class="btn small" data-fe="${f.id}">Editar</button></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">Todavía no has añadido frases.</div>`}</div>`;
  body.querySelector("[data-nw]").onclick=()=>wordForm(null);
  body.querySelector("[data-nf]").onclick=()=>phraseForm(null);
  body.querySelectorAll("[data-we]").forEach(b=>b.onclick=()=>wordForm(C.words.find(x=>x.id===b.dataset.we)));
  body.querySelectorAll("[data-fe]").forEach(b=>b.onclick=()=>phraseForm(C.phrases.find(x=>x.id===b.dataset.fe)));
  body.querySelectorAll("[data-won]").forEach(c=>c.onchange=()=>{ C.words.find(x=>x.id===c.dataset.won).on=c.checked; save(); applyCustom(); });
  body.querySelectorAll("[data-fon]").forEach(c=>c.onchange=()=>{ C.phrases.find(x=>x.id===c.dataset.fon).on=c.checked; save(); applyCustom(); });
}
function imageField(){ return `<div class="file-field"><b class="small-t">Foto o dibujo (opcional)</b><div class="row"><label class="btn small file-btn">${svgIco("image-plus","ico")}<span>Elegir foto o dibujo…</span><input type="file" accept="image/*" data-img hidden></label><span class="file-name muted small-t">Ningún archivo elegido</span></div></div><p class="muted small-t" style="margin:0">Si no pones imagen, se usa el emoji. Puedes hacer una foto con la tablet.</p>`; }
function wordForm(w){
  const isNew=!w; w=w||{id:uid(),w:"",s:[],e:"",on:true};
  modal(`<h3>${isNew?"Nueva palabra":"Editar palabra"}</h3><div class="form">
    <label>Palabra (en minúscula)<input type="text" data-w value="${esc(w.w)}" placeholder="Ej.: lápiz"></label>
    <label>Sílabas, separadas por guiones<input type="text" data-s value="${esc(w.s.join("-"))}" placeholder="Se rellena sola: lá-piz"></label>
    <label>Emoji (opcional)<input type="text" data-e value="${esc(w.e)}" placeholder="✏️" maxlength="8"></label>
    ${imageField()}
  </div><div class="row end">${isNew?"":`<button class="btn danger" data-del>Eliminar</button>`}<span style="flex:1"></span><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Guardar</button></div>`,(m,close)=>{
    const iw=m.querySelector("[data-w]"), is=m.querySelector("[data-s]"); let touched=!!w.s.length;
    iw.oninput=()=>{ if(!touched) is.value=silabear(iw.value.trim()).join("-"); };
    is.oninput=()=>{ touched=true; };
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=async()=>{
      const word=iw.value.trim().toLowerCase(); if(!/^[a-záéíóúüñ]+$/.test(word)) return toast("Escribe una sola palabra, solo con letras");
      const syl=(is.value.trim()||silabear(word).join("-")).split("-").map(x=>x.trim()).filter(Boolean);
      if(syl.join("")!==word) return toast("Las sílabas tienen que formar la palabra");
      if(isNew && WORDS.some(x=>x.w===word)) return toast("Esa palabra ya existe");
      const old=w.w; w.w=word; w.s=syl; w.e=m.querySelector("[data-e]").value.trim();
      const f=m.querySelector("[data-img]").files[0];
      if(f){ await PICTO.set(word,f); DB.settings.ownImages=[...new Set([...(DB.settings.ownImages||[]),word])]; }
      else if(old && old!==word && PICTO.has(old)){ const b=await IDB.get("pictos",old); if(b){ await PICTO.set(word,b); DB.settings.ownImages=[...new Set([...(DB.settings.ownImages||[]),word])]; } }
      if(isNew) DB.custom.words.push(w); save(); applyCustom(); close(); teacherPanel();
    };
    const d=m.querySelector("[data-del]"); if(d) d.onclick=()=>confirmBox(`¿Eliminar la palabra «${w.w}»?`,"Eliminar",()=>{ DB.custom.words=DB.custom.words.filter(x=>x.id!==w.id); save(); applyCustom(); close(); teacherPanel(); });
  });
}
function phraseForm(f){
  const isNew=!f; f=f||{id:uid(),t:"",k:"",e:"",on:true};
  const opts=[...new Set(WORDS.map(w=>w.w))].sort((a,b)=>a.localeCompare(b,"es"));
  modal(`<h3>${isNew?"Nueva frase":"Editar frase"}</h3><div class="form">
    <label>Frase (corta, con punto final)<input type="text" data-t value="${esc(f.t)}" placeholder="Ej.: Lucía pinta una flor."></label>
    <label>Dibujo de una palabra existente<select data-k><option value="">— Ninguno: usar emoji o foto —</option>${opts.map(o=>`<option value="${esc(o)}" ${f.k===o?"selected":""}>${esc(o)}</option>`).join("")}</select></label>
    <label>Emoji (opcional)<input type="text" data-e value="${esc(f.e)}" maxlength="8"></label>
    ${imageField()}
  </div><div class="row end">${isNew?"":`<button class="btn danger" data-del>Eliminar</button>`}<span style="flex:1"></span><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Guardar</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=async()=>{
      let t=m.querySelector("[data-t]").value.trim().replace(/\s+/g," "); if(t.split(" ").length<2) return toast("Escribe una frase de al menos dos palabras");
      if(!/[.!?]$/.test(t)) t+=".";
      f.t=t; f.e=m.querySelector("[data-e]").value.trim();
      const file=m.querySelector("[data-img]").files[0]; const k=m.querySelector("[data-k]").value;
      if(file){ f.k="frase:"+f.id; await PICTO.set(f.k,file); DB.settings.ownImages=[...new Set([...(DB.settings.ownImages||[]),f.k])]; }
      else if(k) { f.k=k; const w=WORDS.find(x=>x.w===k); if(!f.e&&w) f.e=w.e; }
      else if(!f.k||!f.k.startsWith("frase:")) f.k="";
      if(isNew) DB.custom.phrases.push(f); save(); applyCustom(); close(); teacherPanel();
    };
    const d=m.querySelector("[data-del]"); if(d) d.onclick=()=>confirmBox("¿Eliminar esta frase?","Eliminar",()=>{ DB.custom.phrases=DB.custom.phrases.filter(x=>x.id!==f.id); save(); applyCustom(); close(); teacherPanel(); });
  });
}

/* ---- Audios ---- */
function tabAudios(body){
  const cats={
    enunciados:{label:"Enunciados",items:[...[...new Set([...CATALOG.escucha,...CATALOG.lectura,...CATALOG.mates,...CATALOG.geo].map(e=>e.name))].map(n=>({k:"act:"+n,txt:n,tts:n,hint:"Nombre de la actividad: se dice al empezar cada ejercicio"})),
      ...Object.entries(INSTR).map(([k,v])=>({k:"ins:"+k,txt:v,tts:v.replace(/…/g,"").trim(),hint:v.includes("…")?"Graba solo este trozo: la palabra o sílaba la pone la app":""}))]},
    letras:{label:"Letras",items:LETTERS.map(l=>({k:"letra:"+l,txt:l,tts:LV(l),hint:`Di solo el nombre, sin «la»: «${LETTER_NAMES[l]}»`}))},
    silabas:{label:"Sílabas",items:SYLLABLES.map(x=>({k:"silaba:"+x,txt:x,tts:sylVoice(x)}))},
    palabras:{label:"Palabras",items:WORDS.map(w=>({k:"palabra:"+w.w,txt:w.w,tts:w.w}))},
    frases:{label:"Frases",items:PHRASES.map(p=>({k:"frase:"+p.t,txt:p.t,tts:p.t}))},
    animos:{label:"Ánimos y avisos",items:[{k:"animo:1",txt:"Ánimo 1",tts:"¡Muy bien!",hint:"Ej.: «¡Muy bien!»"},{k:"animo:2",txt:"Ánimo 2",tts:"¡Genial!",hint:"Ej.: «¡Genial!»"},{k:"animo:3",txt:"Ánimo 3",tts:"¡Eso es!",hint:"Ej.: «¡Eso es!»"},{k:"aviso:otra",txt:"Prueba otra vez",tts:"Prueba otra vez"}]}
  };
  S.aCat=S.aCat||"enunciados"; const cat=cats[S.aCat];
  const n=Object.values(cats).reduce((a,c)=>a+c.items.filter(i=>AUDIO.has(i.k)).length,0);
  body.innerHTML=`<div class="panel"><h3>Audios grabados</h3>
    <p class="muted" style="margin-top:0">Graba tu voz para que el alumnado la escuche en lugar de la voz del equipo. Pulsa grabar, habla, y pulsa parar (máximo 6 segundos). ${n===1?"Llevas 1 audio grabado":`Llevas ${n} audios grabados`}<span data-asize></span>.</p>
    <p class="muted small-t" style="margin-top:0">No hace falta grabarlo todo: lo que más se nota son los <b>enunciados</b>, las <b>letras</b> y las <b>sílabas</b>. Lo que no grabes lo dice la voz del equipo.</p>
    <div class="row">${Object.entries(cats).map(([k,c])=>`<button class="btn small ${k===S.aCat?"primary":""}" data-cat="${k}">${c.label} <span class="chip">${c.items.filter(i=>AUDIO.has(i.k)).length}/${c.items.length}</span></button>`).join("")}</div></div>
  <div class="panel"><div class="tw"><table class="audio-t"><tbody>${cat.items.map((it,i)=>`<tr data-r="${i}">
    <td><b style="font-size:1.1em">${esc(it.txt)}</b>${it.hint?`<div class="muted small-t">${esc(it.hint)}</div>`:""}</td>
    <td>${AUDIO.has(it.k)?`<span class="chip">Tu voz</span>`:`<span class="muted small-t">Voz del equipo</span>`}</td>
    <td class="a-acts"><button class="btn small" data-play aria-label="Escuchar">${ICON.play}</button><button class="btn small rec" data-rec>${ICON.mic} Grabar</button>${AUDIO.has(it.k)?`<button class="btn small" data-del>${ICON.trash}</button>`:""}</td></tr>`).join("")}</tbody></table></div></div>`;
  body.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{S.aCat=b.dataset.cat;teacherPanel();});
  if(n) AUDIO.totalSize().then(sz=>{ const e=body.querySelector("[data-asize]"); if(e) e.textContent=` (ocupan ${sz<1048576?Math.max(1,Math.round(sz/1024))+" KB":(sz/1048576).toFixed(1).replace(".",",")+" MB"})`; });
  body.querySelectorAll("tr[data-r]").forEach(tr=>{
    const it=cat.items[+tr.dataset.r];
    tr.querySelector("[data-play]").onclick=()=>AUDIO.has(it.k)?AUDIO.play(it.k):tts(it.tts);
    const rb=tr.querySelector("[data-rec]");
    rb.onclick=async()=>{
      if(AUDIO.rec){ AUDIO.stop(); return; }
      try{
        await AUDIO.start(async blob=>{ await AUDIO.save(it.k,blob); toast("Audio guardado"); teacherPanel(); });
        rb.classList.add("danger"); rb.innerHTML=`${ICON.stop} Parar`;
      }catch(e){ toast("No se puede usar el micrófono: "+(e.message||e.name)); }
    };
    const db=tr.querySelector("[data-del]"); if(db) db.onclick=async()=>{ await AUDIO.remove(it.k); teacherPanel(); };
  });
}

/* ---- Copias de seguridad ---- */
async function exportData(groupIds,withAudio){
  const gs=DB.groups.filter(g=>groupIds.includes(g.id)); const gids=new Set(gs.map(g=>g.id));
  // cada alumno va solo con las clases que van en la copia (si su clase principal no va, pasa a serlo una de las que sí)
  const students=DB.students.filter(s=>[s.group,...(s.extra||[])].some(id=>gids.has(id))).map(s=>{
    const cls=[s.group,...(s.extra||[])].filter(id=>gids.has(id)); const by={};
    cls.slice(1).forEach(id=>{ by[id]=cfgFor(s,id); });
    return Object.assign({},s,{group:cls[0],extra:cls.slice(1),cfg:cfgFor(s,cls[0]),cfgBy:by}); });
  const sids=new Set(students.map(s=>s.id));
  const tids=new Set(gs.flatMap(g=>g.teachers||[]));
  const data={app:"lectoescritura",version:3,exported:new Date().toISOString(),teachers:DB.teachers.filter(t=>tids.has(t.id)),groups:gs,students,records:DB.records.filter(r=>sids.has(r.st)&&gids.has(r.g||(byId(DB.students,r.st)||{}).group)),custom:DB.custom};
  if(withAudio){
    data.audios={};
    for(const k of AUDIO.keys){ const b=await IDB.get("audios",k); if(b) data.audios[k]=await new Promise(r=>{const fr=new FileReader(); fr.onload=()=>r(fr.result); fr.readAsDataURL(b);}); }
  }
  return data;
}
function tabBackup(body){
  const gs=myGroups();
  body.innerHTML=`<div class="panel"><h3>Hacer copia de seguridad</h3>
    <p class="muted">Guarda un archivo con las clases, el alumnado y el progreso. Sirve para no perder datos y para pasar el progreso a otro equipo (por ejemplo, de la pizarra a una tablet).</p>
    <div class="row"><select data-bg class="sel"><option value="">${me().admin?"Todas las clases":"Todas mis clases"}</option>${gs.map(g=>`<option value="${g.id}">${esc(g.name)}</option>`).join("")}</select>
    <label class="check"><input type="checkbox" data-wa ${AUDIO.keys.size?"":"disabled"}> Incluir audios grabados (${AUDIO.keys.size})</label>
    <button class="btn primary" data-exp>Descargar copia</button></div>
    <p class="muted small-t" data-persist></p>
    ${DB.settings.lastBackup?`<p class="muted small-t">Última copia descargada: ${new Date(DB.settings.lastBackup).toLocaleString("es-ES")}</p>`:""}
    ${DESKTOP?`<p class="muted small-t">Versión de escritorio: cada día se guarda también una copia automática (sin audios) en <b data-bdir>Documentos/Lectoescritura</b>. Se conservan las 15 más recientes.${DB.settings.lastAutoBackup?` Última: ${new Date(DB.settings.lastAutoBackup).toLocaleString("es-ES")}.`:""}</p>`:""}
  </div>
  <div class="panel"><h3>Recuperar o juntar una copia</h3>
    <p class="muted">Se añaden las clases, alumnos y registros del archivo. Lo que ya existe se actualiza y no se duplica.</p>
    <div class="row"><label class="btn file-btn">${svgIco("upload","ico")}<span>Elegir archivo de copia…</span><input type="file" accept=".json,application/json" data-imp hidden></label><span class="file-name muted small-t">Ningún archivo elegido</span></div></div>
  ${me().admin?`<div class="panel"><h3>Zona peligrosa</h3><button class="btn danger" data-wipe>Borrar todos los datos de este equipo</button></div>`:""}`;
  const pe=body.querySelector("[data-persist]");
  if(pe&&navigator.storage&&navigator.storage.persisted) navigator.storage.persisted().then(p=>{ pe.textContent=p?"Datos protegidos: el navegador no los borrará aunque falte espacio.":"El navegador aún no ha concedido la protección de los datos. Suele concederla al instalar la app en la pantalla de inicio o al usarla a menudo. Haz copias de vez en cuando."; });
  if(DESKTOP&&DESKTOP.backupDir) DESKTOP.backupDir().then(d=>{ const e=body.querySelector("[data-bdir]"); if(e&&d) e.textContent=d; }).catch(()=>{});
  body.querySelector("[data-exp]").onclick=async()=>{
    const gid=body.querySelector("[data-bg]").value; const ids=gid?[gid]:gs.map(g=>g.id);
    const data=await exportData(ids,body.querySelector("[data-wa]").checked);
    const json=JSON.stringify(data);
    const g=gid&&byId(DB.groups,gid);
    const name=`lectoescritura-${g?g.name.replace(/[^\wáéíóúñ]+/gi,"_"):"todo"}-${new Date().toISOString().slice(0,10)}.json`;
    try{
      const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([json],{type:"application/json"})); a.download=name;
      document.body.appendChild(a); a.click(); a.remove(); DB.settings.lastBackup=Date.now(); save(); toast("Copia descargada: "+name); teacherPanel();
    }catch(e){ toast("No se pudo descargar"); }
  };
  body.querySelector("[data-imp]").onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    const rd=new FileReader(); rd.onload=async()=>{
      try{
        const d=JSON.parse(rd.result); if(d.app!=="lectoescritura") throw 0;
        const up=(arr,items)=>items.forEach(it=>{const i=arr.findIndex(x=>x.id===it.id); if(i>=0) arr[i]=Object.assign(arr[i],it); else arr.push(it);});
        (d.teachers||[]).forEach(t=>{ if(!byId(DB.teachers,t.id)) DB.teachers.push(Object.assign({},t,{admin:DB.teachers.length?false:t.admin})); });
        up(DB.groups,d.groups||[]);
        // alumnos: si ya existe, se suman sus clases (una copia parcial no le quita las que tiene en este equipo)
        (d.students||[]).forEach(it=>{ const cur=byId(DB.students,it.id);
          if(!cur) return DB.students.push(it);
          const cls=[...new Set([cur.group,...(cur.extra||[]),it.group,...(it.extra||[])])].filter(id=>byId(DB.groups,id));
          const levels={}; [cur.group,...(cur.extra||[])].forEach(id=>levels[id]=cfgFor(cur,id)); [it.group,...(it.extra||[])].forEach(id=>levels[id]=cfgFor(it,id));
          const home=cls.includes(cur.group)?cur.group:cls[0];
          Object.assign(cur,it,{group:home,extra:cls.filter(x=>x!==home),cfg:levels[home]||cur.cfg,cfgBy:Object.fromEntries(cls.filter(x=>x!==home).map(id=>[id,levels[id]]))}); });
        const have=new Set(DB.records.map(r=>r.id)); (d.records||[]).forEach(r=>{ if(!have.has(r.id)) DB.records.push(r); });
        if(d.custom){ ["words","phrases"].forEach(k=>(d.custom[k]||[]).forEach(it=>{ const i=DB.custom[k].findIndex(x=>x.id===it.id); if(i>=0) DB.custom[k][i]=it; else DB.custom[k].push(it); })); applyCustom(); }
        if(d.audios) for(const k in d.audios){ const b=await (await fetch(d.audios[k])).blob(); await AUDIO.save(k,b); }
        save(); toast(`Copia recuperada: ${(d.students||[]).length} alumnos, ${(d.records||[]).length} registros`); teacherPanel();
      }catch(err){ toast("El archivo no es una copia válida"); }
    }; rd.readAsText(f);
  };
  const w=body.querySelector("[data-wipe]"); if(w) w.onclick=()=>confirmBox("¿Borrar TODOS los datos de este equipo? Haz antes una copia.","Borrar todo",()=>{DB=blankDB();save();S.teacherId=null;screenGroups(true);});
}
// Copia automática diaria (solo versión de escritorio)
async function autoBackup(){
  if(!DESKTOP||!DESKTOP.writeBackup||!DB.records.length) return;
  if(DB.settings.lastAutoBackup && Date.now()-DB.settings.lastAutoBackup<DAY) return;
  try{
    const data=await exportData(DB.groups.map(g=>g.id),false);
    const r=await DESKTOP.writeBackup(`lectoescritura-auto-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(data));
    if(r&&r.ok){ DB.settings.lastAutoBackup=Date.now(); save(); }
  }catch(e){}
}

/* Elegir a mano entre los pictogramas de ARASAAC para una palabra */
function chooseArasaac(word,done){
  modal(`<h3>Pictograma para «${esc(word)}»</h3><p class="muted small-t" data-st>Buscando en ARASAAC…</p><div class="picto-grid" data-g></div>
    <div class="row end"><input type="text" class="sel" data-q value="${esc(word)}" style="flex:1"><button class="btn small" data-s>Buscar</button><button class="btn" data-x>Cerrar</button></div>`,(m,close)=>{
    const g=m.querySelector("[data-g]"), stEl=m.querySelector("[data-st]");
    const search=async q=>{
      g.innerHTML=""; stEl.textContent="Buscando en ARASAAC…";
      try{
        const list=await PICTO.searchArasaac(q);
        if(!list.length){ stEl.textContent="No hay resultados. Prueba con otra palabra."; return; }
        stEl.textContent="Toca el que mejor encaje:";
        g.innerHTML=list.slice(0,18).map(p=>`<button class="pg" data-id="${p._id}"><div class="pg-img"><img src="${PICTO.thumb(p._id)}" alt=""></div><div class="small-t">${esc((p.keywords&&p.keywords[0]&&p.keywords[0].keyword)||"")}</div></button>`).join("");
        g.querySelectorAll("[data-id]").forEach(b=>b.onclick=async()=>{ stEl.textContent="Guardando…";
          try{ await PICTO.saveId(word,+b.dataset.id); DB.settings.pickedPictos=Object.assign({},DB.settings.pickedPictos,{[word]:+b.dataset.id}); DB.settings.pictoIds=Object.assign({},DB.settings.pictoIds,{[word]:+b.dataset.id});
            DB.settings.ownImages=(DB.settings.ownImages||[]).filter(x=>x!==word); save(); close(); toast("Pictograma elegido"); done&&done(); }
          catch(e){ stEl.textContent="No se ha podido descargar. Comprueba la conexión."; } });
      }catch(e){ stEl.textContent="No se ha podido conectar con ARASAAC. Comprueba la conexión a internet."; }
    };
    m.querySelector("[data-s]").onclick=()=>search(m.querySelector("[data-q]").value.trim()||word);
    m.querySelector("[data-x]").onclick=close; search(word);
  });
}

/* ---- Ajustes del equipo ---- */
function pictoItems(){
  const m=new Map(); WORDS.forEach(w=>m.set(w.w,w.e));
  SCENE_SUBJ.forEach(x=>m.set(x.k,x.e)); SCENE_ACT.forEach(a=>{ m.set(a.k,a.e); a.objs.forEach(o=>m.set(o.k,o.e)); });
  TONICA.words().forEach(w=>{ if(!m.has(w.w)) m.set(w.w,w.e); });                       // palabras de «La sílaba tónica»
  Object.entries(BANCO_COMPLEMENTOS).forEach(([k,c])=>{ if(!m.has(k)) m.set(k,c.e); });  // lugares y momentos de «Escucha y ordena»
  FN_WORDS.forEach(k=>{ if(!m.has(k)) m.set(k,""); });                                   // artículos, preposiciones y pronombres de «Escucha y ordena» (dibujos propios, no se descargan)
  return [...m].map(([k,e])=>({k,e}));
}
function pictoList(){ return pictoItems().map(x=>x.k); }
function tabSettings(body){
  const st=DB.settings; const cur=st.celebration||"confeti";
  const opt=(name,val,cur,title,desc,type="radio")=>`<label class="settings-opt ${cur?"on":""}"><input type="${type}" name="${name}" value="${val}" ${cur?"checked":""}><span><b>${title}</b><span class="muted">${desc}</span></span></label>`;
  const gs=DB.groups;
  body.innerHTML=`
  <div class="panel"><h3>Estilo visual</h3>
    <div class="looks">
      ${[["plus","Plus","Más colorido y adornado: ilustración en la portada, degradados y celebraciones más festivas."],
         ["basico","Básico","Colores suaves, iconos sencillos y pequeñas celebraciones."],
         ["sensible","Sensible","Sobrio: colores apagados, sin sombras, sin adornos y sin animaciones."]].map(([k,t,d])=>`
        <label class="look-card ${(st.look||"basico")===k?"on":""}"><input type="radio" name="look" value="${k}" ${(st.look||"basico")===k?"checked":""}>
          <span class="look-prev look-${k}"><i></i><i></i><i></i></span><b>${t}</b><span class="muted small-t">${d}</span></label>`).join("")}
    </div>
    <p class="muted small-t" style="margin:.6em 0 0">El modo sensible también se puede activar solo para un alumno desde su ficha, sea cual sea el aspecto elegido aquí.</p>
  </div>
  <div class="panel"><h3>Tipo de letra general</h3>
    <p class="muted" style="margin-top:0">Es la letra con la que empiezan las clases nuevas (y su alumnado). Cada clase y cada alumno se puede cambiar después.</p>
    ${Object.entries(FONTS).map(([k,f])=>opt("font",k,(st.font||"cursiva")===k,f.label,{cursiva:"Minúsculas enlazadas, con rabito de entrada. Trazo a trazo.",imprenta:"Letra de imprenta en minúscula.",mayusculas:"Todo en mayúsculas de palo."}[k]||"")).join("")}
    <div class="row" style="margin-top:.4em"><button class="btn small" data-fontall>Aplicar a todas las clases y a todo el alumnado</button></div></div>
  <div class="panel"><h3>Celebración al acertar</h3>
    <p class="muted" style="margin-top:0">En modo sensible no hay animaciones, elijas lo que elijas aquí.</p>
    ${opt("cel","confeti",cur==="confeti","Confeti","Caen trocitos de papel de colores.")}
    ${opt("cel","check",cur==="check","Solo una marca ✓","Aparece un ✓ verde y desaparece.")}
    ${opt("cel","nada",cur==="nada","Sin animaciones","Solo cambia de color la respuesta o el trazo.")}
    <div class="row" style="margin-top:.4em"><button class="btn small" data-test>${ICON.eye} Probar</button></div></div>
  <div class="panel"><h3>Voz de la app</h3>
    <p class="muted small-t" style="margin:.2em 0 .6em">Cada equipo tiene sus propias voces. Algunas no suben el tono en las preguntas: prueba las que haya y quédate con la que suene mejor. Las frases que grabes tú en la pestaña Audios suenan siempre con tu voz.</p>
    <div class="row"><select data-voice style="min-width:16em"></select><button class="btn small" data-vtest>${ICON.speaker} Probar con preguntas</button></div></div>
  <div class="panel"><h3>Voz de ánimo</h3>
    ${opt("praise","1",st.praise!==false,"Decir «¡Muy bien!» al acertar","Si lo desactivas, la voz solo lee los enunciados. Puedes grabar tus propios ánimos en la pestaña Audios.","checkbox")}</div>
  <div class="panel"><h3>Sonidos</h3>
    ${opt("sounds","1",st.sounds!==false,"Sonidos suaves al tocar y al responder","Un toque suave al pulsar, una campanita al acertar y un sonido grave y corto al fallar. Muy bajitos, para no molestar en clase.","checkbox")}
    <div class="row" style="margin-top:.4em"><button class="btn small" data-sfxtest>${ICON.speaker} Probar</button></div></div>
  <div class="panel"><h3>Dibujos</h3>
    ${opt("pic","auto",st.pictos!=="emoji","Pictogramas ARASAAC cuando estén descargados","Se usan solos en todas las actividades. Si falta alguno, se usa el emoji. Se descargan una vez con internet y quedan guardados en este equipo.")}
    ${opt("pic","emoji",st.pictos==="emoji","Solo emojis","No se usan pictogramas aunque estén descargados (las fotos propias sí se usan).")}
    <div class="row"><button class="btn small" data-dl>Descargar pictogramas</button><span class="muted small-t" data-dlst>${pictoList().filter(w=>PICTO.has(w)).length} de ${pictoList().length} descargados</span></div>
    ${(()=>{ const miss=pictoList().filter(w=>!PICTO.has(w)); return miss.length&&miss.length<40?`<p class="small-t" style="margin:.6em 0 .3em"><b>Sin pictograma</b> (se ve el emoji). Toca uno para buscarlo en ARASAAC con otra palabra o poner una foto:</p><div class="row" style="gap:.4em">${miss.map(w=>`<button class="btn small" data-choose="${esc(w)}">${esc(w)}</button>`).join("")}</div>`:""; })()}
    <details style="margin-top:.8em" ${S.openPictos?"open":""} data-pdet><summary class="small-t"><b>Ver y cambiar dibujos</b></summary><div class="picto-grid">${pictoItems().map(w=>`<div class="pg"><div class="pg-img">${PICTO.has(w.k)?`<img src="${PICTO.urls[w.k]}" alt="">`:`<span>${w.e}</span>`}</div><div class="small-t">${esc(w.k)}</div>
      <div class="row" style="justify-content:center;gap:.3em"><button class="btn small" data-choose="${esc(w.k)}">ARASAAC</button><label class="btn small">Foto<input type="file" accept="image/*" data-pw="${esc(w.k)}" hidden></label></div></div>`).join("")}</div></details>
    <p class="muted small-t">Pictogramas: Sergio Palao. Origen: ARASAAC (arasaac.org). Licencia: CC BY-NC-SA. Propiedad: Gobierno de Aragón (España).</p></div>
  <div class="panel"><h3>Bloqueo del aula</h3>
    ${opt("lock","1",!!st.lock,"Bloquear la salida","El alumnado no puede cambiar de clase ni cerrar la aplicación (versión de escritorio) sin el PIN de un docente. El modo proyección («Toda la clase») también pide PIN.","checkbox")}
    <label class="form" style="margin-top:.5em"><span class="small-t"><b>Clase fija en este equipo</b> (se abre directamente)</span>
      <select data-fixed class="sel"><option value="">Ninguna: el alumnado elige su clase</option>${gs.map(g=>`<option value="${g.id}" ${st.fixedGroup===g.id?"selected":""}>${esc(g.name)}</option>`).join("")}</select></label></div>
  <div class="panel"><h3>Pizarra digital</h3>
    ${opt("turns","1",st.turns!==false,"Turnos al terminar","Al acabar una actividad sale «¿Quién sigue?»: se toca al siguiente (o «Al azar») y entra directo en la misma actividad. «Finalizar» vuelve a «¿Quién eres?».","checkbox")}
    <label class="form" style="margin-top:.5em"><span class="small-t"><b>Volver a «¿Quién eres?» si nadie toca la pantalla durante…</b></span>
      <select data-idle class="sel">${[[0,"Nunca"],[2,"2 minutos"],[3,"3 minutos"],[5,"5 minutos"],[10,"10 minutos"]].map(([v,t])=>`<option value="${v}" ${(st.idleMin??5)==v?"selected":""}>${t}</option>`).join("")}</select></label>
    <p class="muted small-t" style="margin:.3em 0 0">Así el siguiente niño no juega con el nombre del anterior. Si se queda un ejercicio a medias, cuenta como no terminado.</p>
    <h4 style="margin:1em 0 .3em">Abrir la aplicación directamente en la pizarra (Guadalinex)</h4>
    <ol class="small-t steps-list">
      <li>Desde la pizarra, pulsa <b>Descargar acceso directo</b>.</li>
      <li>Mueve el archivo <b>lectoescritura.desktop</b> de Descargas al <b>Escritorio</b>.</li>
      <li>Botón derecho sobre él → <b>Permitir lanzar</b> (o Propiedades → Permisos → «Permitir ejecutar»).</li>
      <li>Al abrirlo, la aplicación ocupa toda la pantalla, sin barras del navegador. Para salir: <b>Alt + F4</b>.</li>
      <li>Para que se abra sola al encender, copia también el archivo en la carpeta <b>.config/autostart</b> de tu carpeta personal.</li>
    </ol>
    <div class="row"><button class="btn small" data-desk>Descargar acceso directo</button></div></div>
  <div class="panel"><h3>Acerca de</h3><p class="muted small-t" style="margin:0">Lectoescritura · Licencia CC BY-NC-ND 4.0. Fuentes Andika y Playwrite España (SIL OFL). Los datos se guardan solo en este equipo.</p></div>`;
  const rerender=()=>{ teacherPanel(); };  // conserva la posición
  body.querySelectorAll("input[name=look]").forEach(r=>r.onchange=()=>{st.look=r.value; save(); rerender(); toast("Guardado");});
  body.querySelectorAll("input[name=font]").forEach(r=>r.onchange=()=>{st.font=r.value; save(); rerender(); toast("Guardado");});
  body.querySelector("[data-fontall]").onclick=()=>{ const f=st.font||"cursiva";
    confirmBox(`¿Poner «${FONTS[f].label}» en todas las clases y en todo el alumnado de este equipo?`,"Aplicar",()=>{
      DB.groups.forEach(g=>g.defaults.font=f); DB.students.forEach(x=>{ x.cfg.font=f; Object.values(x.cfgBy||{}).forEach(c=>c.font=f); }); save(); rerender(); toast("Aplicado a todos"); }); };
  body.querySelectorAll("input[name=cel]").forEach(r=>r.onchange=()=>{st.celebration=r.value; save(); rerender(); toast("Guardado");});
  body.querySelector("input[name=praise]").onchange=e=>{st.praise=e.target.checked; save(); rerender(); toast("Guardado");};
  body.querySelector("input[name=sounds]").onchange=e=>{st.sounds=e.target.checked; save(); rerender(); toast("Guardado");};
  body.querySelector("[data-sfxtest]").onclick=()=>{ const was=st.sounds; st.sounds=true; sfx("tap"); setTimeout(()=>sfx("ok"),350); setTimeout(()=>sfx("bad"),1100); setTimeout(()=>sfx("fin"),1800); setTimeout(()=>{st.sounds=was;},2600); };
  body.querySelectorAll("input[name=pic]").forEach(r=>r.onchange=()=>{st.pictos=r.value; save(); rerender(); toast("Guardado");});
  // Elegir la voz de este equipo (solo voces en español)
  const vsel=body.querySelector("[data-voice]");
  const fillVoices=()=>{ if(!vsel||!("speechSynthesis" in window)) return; const vs=speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang));
    vsel.innerHTML=`<option value="">Automática${VOICE?` (${esc(VOICE.name)})`:""}</option>`+vs.map(v=>`<option value="${esc(v.voiceURI)}" ${st.voice===v.voiceURI?"selected":""}>${esc(v.name)} · ${esc(v.lang)}</option>`).join(""); };
  fillVoices(); if("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged",fillVoices);
  if(vsel) vsel.onchange=()=>{ st.voice=vsel.value||undefined; save(); pickVoice(); toast("Voz guardada en este equipo"); };
  const vt=body.querySelector("[data-vtest]"); if(vt) vt.onclick=()=>tts("¿Lleva tilde? ¿Cuántas palmadas tiene? ¡Muy bien!");
  body.querySelector("input[name=lock]").onchange=e=>{st.lock=e.target.checked; save(); rerender(); toast("Guardado");};
  body.querySelector("[data-fixed]").onchange=e=>{st.fixedGroup=e.target.value||null; save(); toast("Guardado");};
  body.querySelector("input[name=turns]").onchange=e=>{st.turns=e.target.checked; save(); rerender(); toast("Guardado");};
  body.querySelector("[data-idle]").onchange=e=>{st.idleMin=+e.target.value; save(); toast("Guardado");};
  body.querySelector("[data-desk]").onclick=()=>{ const url=location.href.split("#")[0].replace(/index\.html$/,"");
    const q=u=>u.replace(/'/g,"");
    const u=q(url).replace(/["\\`$ ]/g,"");
    const exec=`sh -c "chromium-browser --kiosk --no-first-run ${u} || chromium --kiosk --no-first-run ${u} || google-chrome --kiosk --no-first-run ${u} || firefox --kiosk ${u}"`;
    const txt=`[Desktop Entry]\nType=Application\nVersion=1.0\nName=Lectoescritura\nComment=Lectoescritura en pantalla completa\nExec=${exec}\nIcon=applications-education\nTerminal=false\nCategories=Education;\n`;
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([txt],{type:"application/x-desktop"})); a.download="lectoescritura.desktop"; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),3000); toast("Acceso directo descargado"); };
  body.querySelector("[data-test]").onclick=()=>{ celebrate(); praise(); };
  const det=body.querySelector("[data-pdet]"); if(det) det.ontoggle=()=>{S.openPictos=det.open;};
  body.querySelectorAll("[data-choose]").forEach(b=>b.onclick=()=>chooseArasaac(b.dataset.choose,rerender));
  body.querySelectorAll("[data-pw]").forEach(inp=>inp.onchange=async()=>{ const f=inp.files[0]; if(!f) return; await PICTO.set(inp.dataset.pw,f);
    st.ownImages=[...new Set([...(st.ownImages||[]),inp.dataset.pw])]; save(); toast("Dibujo cambiado"); rerender(); });
  body.querySelector("[data-dl]").onclick=async()=>{
    const stEl=body.querySelector("[data-dlst]"); let ok=0, fail=0; const missing=[];
    const list=pictoList().filter(w=>!(st.ownImages||[]).includes(w)&&!(st.pickedPictos||{})[w]&&!PICTO.BUILTIN[w]);
    let i=0, stop=false;
    const worker=async()=>{ while(i<list.length && !stop){ const w=list[i++];
      try{ const id=await PICTO.fetchArasaac(w); st.pictoIds=Object.assign({},st.pictoIds,{[w]:id}); ok++; }catch(e){ fail++; missing.push(w); if(fail>=4&&ok===0){ stop=true; } }
      stEl.textContent=`Descargando… ${ok+fail} de ${list.length}`; } };
    await Promise.all([worker(),worker(),worker(),worker()]);
    if(stop){ stEl.textContent="No se ha podido conectar con ARASAAC. Comprueba la conexión a internet."; return; }
    st.pictoMissing=missing.sort((a,b)=>a.localeCompare(b,"es")); st.pictos="auto"; save();
    toast(`Pictogramas descargados: ${ok}${fail?` (${fail} sin encontrar: se usa el emoji)`:""}`); rerender();
  };
  const ver=(document.querySelector('meta[name="version"]')||{}).content||"dev";
  body.insertAdjacentHTML("beforeend",`<p class="muted small-t app-ver">Versión instalada: <b>${esc(ver==="dev"?"de desarrollo":ver)}</b></p>`);
}

/* ---- Docentes ---- */
function tabTeachers(body){
  const admins=DB.teachers.filter(t=>t.admin);
  body.innerHTML=`<div class="panel"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Docentes</h3><button class="btn primary" data-new>${svgIco("plus","ico")} Nuevo docente</button></div>
  ${DB.teachers.map(t=>`<div class="list-item"><span class="t-av">${esc((t.name||"?").trim().charAt(0).toLocaleUpperCase("es"))}</span><div class="grow"><b>${esc(t.name)}</b> ${t.admin?`<span class="chip">Administración</span>`:""} ${t.id===S.teacherId?`<span class="chip">Tú</span>`:""}
    <div class="muted small-t">${DB.groups.filter(g=>(g.teachers||[]).includes(t.id)).map(g=>esc(g.name)).join(", ")||"Sin clases asignadas"}</div></div>
    <button class="btn small" data-edit="${t.id}">Editar</button>
    ${t.id===S.teacherId&&t.admin?`<button class="btn small" data-transfer>Transferir administración</button>`:""}
    ${!t.admin&&t.id!==S.teacherId?`<button class="btn small" data-del="${t.id}">Eliminar</button>`:""}</div>`).join("")}</div>
  <p class="muted" style="padding:0 .5em">Puede haber varios docentes con administración (se da o se quita en «Editar»), pero siempre tiene que quedar al menos uno. Para borrar a alguien con administración, primero quítasela o transfiérela. Las clases se comparten desde «Clases → Editar» (por ejemplo, tutora + PT + AL).</p>`;
  const form=t=>modal(`<h3>${t?"Editar docente":"Nuevo docente"}</h3><div class="form">
    <label>Nombre<input type="text" data-n value="${t?esc(t.name):""}"></label>
    <label class="check"><input type="checkbox" data-adm ${t&&t.admin?"checked":""}> Administración (ve todas las clases y gestiona docentes)</label>
    <label>${t?"Nuevo PIN (déjalo vacío para no cambiarlo)":"PIN de 4 cifras"}<input type="password" inputmode="numeric" maxlength="4" data-p></label>
    <label>Repite el PIN<input type="password" inputmode="numeric" maxlength="4" data-p2></label></div>
    <div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Guardar</button></div>`,(m,close)=>{
      m.querySelector("[data-x]").onclick=close;
      m.querySelector("[data-ok]").onclick=()=>{
        const n=m.querySelector("[data-n]").value.trim(), p=m.querySelector("[data-p]").value.trim();
        if(!n) return toast("Escribe el nombre");
        if((p||!t) && !/^\d{4}$/.test(p)) return toast("El PIN debe tener 4 cifras");
        if(p && p!==m.querySelector("[data-p2]").value.trim()) return toast("Los dos PIN no coinciden");
        if(p && DB.teachers.some(x=>x.pin===p&&x!==t)) return toast("Ese PIN ya lo usa otro docente");
        const adm=m.querySelector("[data-adm]").checked;
        if(t && t.admin && !adm && DB.teachers.filter(x=>x.admin).length<=1) return toast("Tiene que haber al menos un administrador");
        if(t){ t.name=n; if(p) t.pin=p; t.admin=adm; } else DB.teachers.push({id:uid(),name:n,pin:p,admin:adm});
        save(); close(); if(t&&t.id===S.teacherId&&!adm) S.tTab="grupos"; teacherPanel();
      };
    });
  body.querySelector("[data-new]").onclick=()=>form(null);
  body.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>form(byId(DB.teachers,b.dataset.edit)));
  const tr=body.querySelector("[data-transfer]"); if(tr) tr.onclick=()=>{
    const others=DB.teachers.filter(x=>x.id!==S.teacherId);
    if(!others.length) return toast("Primero da de alta a otro docente");
    modal(`<h3>Transferir la administración</h3><p class="muted">Elige a quién pasa la administración. Tú seguirás como docente normal (con tus clases) y después podrán borrarte si hace falta.</p>
      <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(9em,1fr))">${others.map(x=>`<button class="tile t-pick" data-to="${x.id}"><span class="t-av big-av">${esc((x.name||"?").trim().charAt(0).toLocaleUpperCase("es"))}</span>${esc(x.name)}</button>`).join("")}</div>
      <div class="row end"><button class="btn" data-x>Cancelar</button></div>`,(m,close)=>{
      m.querySelector("[data-x]").onclick=close;
      m.querySelectorAll("[data-to]").forEach(b=>b.onclick=()=>{ const to=byId(DB.teachers,b.dataset.to);
        confirmBox(`¿Pasar la administración a ${to.name}? Dejarás de ser administrador.`,"Transferir",()=>{
          to.admin=true; me().admin=false; save(); close(); toast(`Ahora administra ${to.name}`); S.tTab="grupos"; teacherPanel(); }); });
    });
  };
  body.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const t=byId(DB.teachers,b.dataset.del); if(!t||t.admin) return;
    confirmBox(`¿Eliminar a ${t.name}? Sus clases se mantienen.`,"Eliminar",()=>{
      DB.teachers=DB.teachers.filter(x=>x.id!==t.id); DB.groups.forEach(g=>g.teachers=(g.teachers||[]).filter(x=>x!==t.id)); save(); teacherPanel(); });});
}

