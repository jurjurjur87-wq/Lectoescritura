/* Lectoescritura · Panel docente: acceso, cabecera y pestañas, proyección, clases y alumnado.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* =========================================================
   DOCENTES
   ========================================================= */
function teacherLogin(){
  if(!DB.teachers.length) return teacherSetup();
  modal(`<h3>Entrar como docente</h3><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(9em,1fr))">
    ${DB.teachers.map(t=>`<button class="tile t-pick" data-t="${t.id}"><span class="t-av big-av">${esc((t.name||"?").trim().charAt(0).toLocaleUpperCase("es"))}</span>${esc(t.name)}</button>`).join("")}
  </div><div class="row end"><button class="btn" data-x>Cancelar</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{close(); pinPad(byId(DB.teachers,b.dataset.t));});
  });
}
function pinPad(t){
  let pin="";
  modal(`<h3 style="text-align:center">${esc(t.name)}: escribe tu PIN</h3><div class="pin-dots">${"<span></span>".repeat(4)}</div>
    <div class="keypad">${[1,2,3,4,5,6,7,8,9,"⌫",0,"✕"].map(k=>`<button data-k="${k}">${k}</button>`).join("")}</div>`,(m,close)=>{
    const dd=m.querySelectorAll(".pin-dots span"); const paint=()=>dd.forEach((d,i)=>d.classList.toggle("on",i<pin.length));
    m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{
      const k=b.dataset.k; if(k==="✕") return close(); if(k==="⌫"){pin=pin.slice(0,-1);paint();return;}
      pin+=k; paint();
      if(pin.length===4){ if(pin===t.pin){ close(); S.teacherId=t.id; S.tTab="grupos"; teacherPanel(); } else { toast("PIN incorrecto"); pin=""; setTimeout(paint,200); } }
    });
  });
}
function teacherSetup(){
  modal(`<h3>Bienvenida</h3><p class="muted">Crea la primera cuenta docente. Será la de administración: podrá ver todas las clases y dar de alta a otros docentes.</p>
  <div class="form"><label>Nombre<input type="text" data-n placeholder="Ej.: Seño Marta"></label>
  <label>Elige un PIN de 4 cifras<input type="password" inputmode="numeric" maxlength="4" data-p></label>
  <label>Repite el PIN<input type="password" inputmode="numeric" maxlength="4" data-p2></label>
  <p class="muted small-t" style="margin:0">Apúntalo en un sitio seguro: lo necesitarás para entrar en el panel. Si lo olvidas, otra cuenta de administración puede cambiarlo.</p></div>
  <div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Crear</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=()=>{
      const n=m.querySelector("[data-n]").value.trim(), p=m.querySelector("[data-p]").value.trim();
      if(!n||!/^\d{4}$/.test(p)) return toast("Escribe un nombre y un PIN de 4 cifras");
      if(p!==m.querySelector("[data-p2]").value.trim()) return toast("Los dos PIN no coinciden");
      const t={id:uid(),name:n,pin:p,admin:true}; DB.teachers.push(t); save(); close();
      S.teacherId=t.id; S.tTab="grupos"; teacherPanel();
    };
  });
}
function me(){ return byId(DB.teachers,S.teacherId); }
// El progreso hecho en una clase solo lo ve quien da clase en ella, también si es de administración
const teachesIn=gid=>{ const t=me(), g=byId(DB.groups,gid); return !!(t&&g&&(g.teachers||[]).includes(t.id)); };
function visibleRecs(s){ return DB.records.filter(r=>r.st===s.id&&teachesIn(r.g||s.group)); }
function myGroups(){ const t=me(); return DB.groups.filter(g=>t.admin||(g.teachers||[]).includes(t.id)); }
const DAY=864e5;
function backupBanner(){
  const last=Math.max(DB.settings.lastBackup||0,DB.settings.lastAutoBackup||0);
  if(!DB.records.length) return "";
  const days=last?Math.floor((Date.now()-last)/DAY):null;
  if(days!==null && days<14) return "";
  return `<div class="banner">${ICON.lock}<span>${days===null?"Todavía no has hecho ninguna copia de seguridad.":`Hace ${days} días de la última copia de seguridad.`}</span><button class="btn small" data-gobackup>Hacer copia</button></div>`;
}
// Primeros pasos: se ve hasta que está todo hecho (o se oculta)
function firstSteps(){
  if(DB.settings.stepsHidden) return "";
  const gs=myGroups(); const gids=new Set(gs.map(g=>g.id));
  const hasSt=DB.students.some(s=>classesOf(s).some(g=>gids.has(g.id))); const tried=DB.records.length>0||DB.settings.tried;
  if(gs.length&&hasSt&&tried) return "";
  const step=(n,done,label,k,enabled)=>`<li class="${done?"done":""}"><span class="st-n">${done?"✓":n}</span><span class="grow">${label}</span>${done?"":`<button class="btn small ${enabled?"primary":""}" data-step="${k}" ${enabled?"":"disabled"}>${n===1?"Crear clase":n===2?"Añadir alumnos":"Probar"}</button>`}</li>`;
  return `<div class="panel steps"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Primeros pasos</h3><button class="btn small" data-step="ocultar">Ocultar</button></div>
    <ol>${step(1,gs.length>0,"Crea una clase (por ejemplo, «Infantil 5 años A»)","clase",true)}
    ${step(2,hasSt,"Añade al alumnado: pega la lista de nombres","alumnos",gs.length>0)}
    ${step(3,tried,"Pruébalo: elige un alumno o «Toda la clase» y haz una actividad","probar",hasSt)}</ol></div>`;
}
document.addEventListener("change",e=>{ const i=e.target; if(!(i instanceof HTMLInputElement)||i.type!=="file") return; const b=i.closest(".file-btn"); if(!b) return;
  const n=b.parentElement&&b.parentElement.querySelector(".file-name"); if(n) n.textContent=i.files&&i.files[0]?i.files[0].name:"Ningún archivo elegido"; });
function teacherPanel(){
  if(S.curAct){ hush(); S.curAct=null; }
  document.body.classList.remove("low");
  flushPending(); S.screenSeq=(S.screenSeq||0)+1;
  const t=me(); if(!t) return screenGroups(true);
  const oldTabs=app.querySelector(".teacher .tabs"); const tabsX=oldTabs?oldTabs.scrollLeft:0;   // en el móvil, la barra de pestañas no vuelve al principio
  const oldMain=app.querySelector(".teacher .main"); const keep=oldMain && S.tTabPrev===S.tTab+"|"+(S.tStudent||"") ? oldMain.scrollTop : 0;
  S.tTabPrev=S.tTab+"|"+(S.tStudent||"");
  document.body.classList.remove("grande");
  document.body.classList.toggle("sensible",DB.settings.look==="sensible"); document.body.classList.remove("plus");
  const tabs=[["grupos","Clases","school"],["alumnos","Alumnado","users-round"],["progreso","Progreso","chart-line"],["palabras","Palabras","book-a"],["audios","Audios","mic"],["copias","Copias","hard-drive-download"],["ajustes","Ajustes","settings"]];
  if(t.admin) tabs.push(["docentes","Docentes","user-cog"]);
  h(`<div class="teacher">
    <div class="top t-top"><span class="t-logo">${LOGO_SVG}</span><h1><span class="tt"><small class="crumb">Lectoescritura</small><span class="ttl">Panel docente</span></span></h1>
      <div class="who"><span class="t-av">${esc((t.name||"?").trim().charAt(0).toLocaleUpperCase("es"))}</span><span class="nm">${esc(t.name)}</span></div>
      <button class="btn small primary" data-proj aria-label="Proyectar">${ICON.expand}<span class="t-lab">Proyectar</span></button><button class="btn small" data-out aria-label="Salir">${svgIco("log-out","ico")}<span class="t-lab">Salir</span></button></div>
    <nav class="tabs">${tabs.map(([k,l,ic])=>`<button data-tab="${k}" class="${S.tTab===k?"on":""}">${svgIco(ic,"ico")}<span>${l}</span></button>`).join("")}</nav>
    <div class="main" style="padding-top:1em">${backupBanner()}${firstSteps()}<div data-body></div></div></div>`,"t:"+S.tTab+"|"+(S.tStudent||""));
  app.querySelector("[data-out]").onclick=()=>{S.teacherId=null;NAV_DIR="back";screenGroups(true);};
  app.querySelector("[data-proj]").onclick=startProjection;
  app.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{S.tTab=b.dataset.tab; S.tStudent=null; teacherPanel();});
  const tabsEl=app.querySelector(".teacher .tabs"); if(tabsEl){ tabsEl.scrollLeft=tabsX;
    const on=tabsEl.querySelector("button.on"); if(on){ const r=on.getBoundingClientRect(), t=tabsEl.getBoundingClientRect();
      if(r.left<t.left) tabsEl.scrollLeft-=t.left-r.left+12; else if(r.right>t.right) tabsEl.scrollLeft+=r.right-t.right+12; } }
  app.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{ const k=b.dataset.step;
    if(k==="clase"){ S.tTab="grupos"; teacherPanel(); groupForm(null); }
    else if(k==="alumnos"){ const g=myGroups()[0]; S.tGroup=g.id; S.tTab="alumnos"; teacherPanel(); bulkAdd(g); }
    else if(k==="probar"){ const g=myGroups().find(x=>DB.students.some(st=>inGroup(st,x.id)))||myGroups()[0]; S.teacherId=null; S.groupId=g.id; screenStudents(); }
    else if(k==="ocultar"){ DB.settings.stepsHidden=true; save(); teacherPanel(); } });
  const gb=app.querySelector("[data-gobackup]"); if(gb) gb.onclick=()=>{S.tTab="copias";teacherPanel();};
  const body=app.querySelector("[data-body]");
  ({grupos:tabGroups,alumnos:tabStudents,progreso:tabProgress,palabras:tabWords,audios:tabAudios,copias:tabBackup,ajustes:tabSettings,docentes:tabTeachers})[S.tTab](body);
  if(keep) app.querySelector(".teacher .main").scrollTop=keep;
}

/* ---- Modo proyección: actividades para toda la clase, sin guardar progreso ---- */
function startProjection(){
  const gs=myGroups(); if(!gs.length) return toast("Primero crea una clase");
  modal(`<h3>Proyectar en la pizarra</h3><p class="muted">Las actividades se hacen con toda la clase. No se guarda el progreso de nadie.</p>
    <div class="form"><label>Clase (para el nivel y el tipo de letra)<select data-pg>${gs.map(g=>`<option value="${g.id}" ${g.id===S.tGroup?"selected":""}>${esc(g.name)}</option>`).join("")}</select></label></div>
    <div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>${ICON.expand} Empezar</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=()=>{ const g=m.querySelector("[data-pg]").value; close();
      S.teacherId=null; S.groupId=g; S.studentId=null; S.demo=true; S.demoLevels=null;
      if(!document.fullscreenElement) toggleFullscreen(); screenStudentHome(); };
  });
}

/* Registro de quién se añade o se quita como docente de una clase (por transparencia: da acceso al progreso) */
function logTeachers(g,before){
  const after=g.teachers||[]; const add=after.filter(x=>!before.includes(x)), rm=before.filter(x=>!after.includes(x));
  if(!add.length&&!rm.length) return;
  g.log=[...(g.log||[]),{t:Date.now(),by:S.teacherId,add,rm}].slice(-40);
}
const tName=id=>{ const t=byId(DB.teachers,id); return t?t.name:"(docente borrado)"; };
const logLine=e=>{ const who=(ids,verb,self)=>{ const me_=ids.includes(e.by), others=ids.filter(x=>x!==e.by).map(id=>esc(tName(id)));
    return [me_?self:"",others.length?`${verb} a ${others.join(", ")}`:""].filter(Boolean).join(" y "); };
  const parts=[e.add.length?who(e.add,"añadió","se añadió como docente"):"",e.rm.length?who(e.rm,"quitó","se quitó como docente"):""].filter(Boolean);
  return `<li><span class="muted">${fmtDate(e.t)}</span> · <b>${esc(tName(e.by))}</b> ${parts.join(" y ")}</li>`; };

/* ---- Clases ---- */
function cfgFields(cfg){
  return `<div class="two">
    <label>Escuchar<select data-cu>${LEVELS.escucha.slice(1).map((n,i)=>`<option value="${i+1}" ${(cfg.escucha||1)==i+1?"selected":""}>${i+1}. ${n}</option>`).join("")}</select></label>
    <label>Leer<select data-cl>${LEVELS.lectura.slice(1).map((n,i)=>`<option value="${i+1}" ${cfg.lectura==i+1?"selected":""}>${i+1}. ${n}</option>`).join("")}</select></label>
    <label>Escribir<select data-ce>${LEVELS.escritura.slice(1).map((n,i)=>`<option value="${i+1}" ${cfg.escritura==i+1?"selected":""}>${i+1}. ${n}</option>`).join("")}</select></label>
    <label>Matemáticas<select data-cm>${LEVELS.mates.slice(1).map((n,i)=>`<option value="${i+1}" ${(cfg.mates||1)==i+1?"selected":""}>${i+1}. ${n}</option>`).join("")}</select></label>
    <label>Geometría<select data-cg>${LEVELS.geo.slice(1).map((n,i)=>`<option value="${i+1}" ${(cfg.geo||1)==i+1?"selected":""}>${i+1}. ${n}</option>`).join("")}</select></label>
    <label>Tipo de letra<select data-cf>${Object.entries(FONTS).map(([k,f])=>`<option value="${k}" ${cfg.font==k?"selected":""}>${f.label}</option>`).join("")}</select></label>
  </div>
  <p class="muted small-t" style="margin:.6em 0 0">El nivel indica por dónde empezar: el alumno puede abrir todas las actividades, pero las de su nivel aparecen marcadas con una estrella ⭐.</p>`;
}
const readCfg=m=>({lectura:+m.querySelector("[data-cl]").value,escritura:+m.querySelector("[data-ce]").value,escucha:+m.querySelector("[data-cu]").value,mates:+((m.querySelector("[data-cm]")||{}).value||1),geo:+((m.querySelector("[data-cg]")||{}).value||1),font:m.querySelector("[data-cf]").value});
function tabGroups(body){
  const gs=myGroups();
  body.innerHTML=`<div class="panel"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Mis clases</h3><button class="btn primary" data-new>${svgIco("plus","ico")} Nueva clase</button></div></div>
  ${gs.length?gs.map(g=>{const n=DB.students.filter(s=>inGroup(s,g.id)).length;
    const tn=(g.teachers||[]).map(id=>byId(DB.teachers,id)).filter(Boolean).map(x=>`<span class="chip">${esc(x.name)}</span>`).join("");
    return `<div class="panel"><div class="list-item"><span class="av gicon" style="--gc:${g.color}">${groupIcon(g)}</span>
    <div class="grow"><b>${esc(g.name)}</b>${DB.settings.lock&&DB.settings.fixedGroup===g.id?` <span class="chip">Clase fija en este equipo</span>`:""}<div class="muted small-t">${n} alumnos · Empieza en: Escuchar ${LEVELS.escucha[g.defaults.escucha||1]} · Leer ${LEVELS.lectura[g.defaults.lectura]} · Escribir ${LEVELS.escritura[g.defaults.escritura]} · ${FONTS[g.defaults.font].label}</div><div>${tn}</div>${(g.log||[]).length&&(g.teachers||[]).includes(me().id)?`<ul class="t-log small-t">${logLine(g.log[g.log.length-1])}</ul>`:""}</div>
    <button class="btn small" data-edit="${g.id}">Editar</button><button class="btn small" data-st="${g.id}">Alumnado</button></div></div>`;}).join("")
  :`<div class="panel empty">Aún no tienes clases. Crea la primera con «Nueva clase».</div>`}`;
  body.querySelector("[data-new]").onclick=()=>groupForm(null);
  body.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>groupForm(byId(DB.groups,b.dataset.edit)));
  body.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{S.tGroup=b.dataset.st;S.tTab="alumnos";teacherPanel();});
}
function groupForm(g){
  const isNew=!g; const t=me();
  g=g||{id:uid(),name:"",color:GROUP_COLORS[DB.groups.length%GROUP_COLORS.length],icon:"🏫",defaults:defaultCfg(),teachers:[t.id]};
  let color=g.color, icon=g.icon;
  const icons=["🏫","🌈","🐞","🦋","🌻","🚀","🐠","🦁","🍎","⭐","🌳","🎨"];
  modal(`<h3>${isNew?"Nueva clase":"Editar clase"}</h3><div class="form">
    <label>Nombre<input type="text" data-n value="${esc(g.name)}" placeholder="Ej.: Infantil 5 años A, Aula PT…"></label>
    <div><b class="small-t">Color</b><div class="row" style="margin-top:.3em">${GROUP_COLORS.map(c=>`<span class="swatch ${c===color?"on":""}" data-c="${c}" style="background:${c}"></span>`).join("")}</div></div>
    <div><b class="small-t">Dibujo</b><div class="avpick" style="margin-top:.3em">${icons.map(i=>`<button data-i="${i}" class="${i===icon?"on":""}" aria-label="Dibujo">${groupIcon({icon:i})}</button>`).join("")}</div></div>
    <fieldset><legend>¿Por dónde empieza esta clase?</legend>${cfgFields(g.defaults)}
      <p class="muted small-t" style="margin:.3em 0 0">Los alumnos que añadas tendrán estos niveles. Después puedes ajustar a cada uno por separado.</p>
      ${isNew?"":`<button class="btn small" data-apply style="margin-top:.8em">Aplicar a todo el alumnado de la clase</button>`}</fieldset>
    <fieldset><legend>Pizarra</legend><label class="check"><input type="checkbox" data-low ${g.low?"checked":""}> Pizarra baja: poner todo lo que toca el alumnado en la parte de abajo de la pantalla</label>
      <p class="muted small-t" style="margin:.3em 0 0">Para que los más pequeños lleguen sin estirarse. Solo cambia en pantallas grandes, como la pizarra.</p></fieldset>
    <fieldset><legend>Docentes que comparten esta clase</legend>${DB.teachers.map(x=>`<label class="check"><input type="checkbox" data-tt="${x.id}" ${(g.teachers||[]).includes(x.id)?"checked":""}> ${esc(x.name)}</label>`).join("")}
      <p class="muted small-t" style="margin:.4em 0 0">Solo quien da clase aquí ve el progreso de esta clase. Los cambios de docentes quedan anotados y los ven todos los docentes de la clase.</p>
      ${(g.log||[]).length?`<details style="margin-top:.5em"><summary class="small-t"><b>Historial de docentes</b></summary><ul class="t-log">${g.log.slice().reverse().map(logLine).join("")}</ul></details>`:""}</fieldset>
  </div><div class="row end">${isNew?"":`<button class="btn danger" data-del>Eliminar</button>`}<span style="flex:1"></span><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Guardar</button></div>`,(m,close)=>{
    m.querySelectorAll("[data-c]").forEach(s=>s.onclick=()=>{color=s.dataset.c;m.querySelectorAll("[data-c]").forEach(x=>x.classList.toggle("on",x===s));});
    m.querySelectorAll("[data-i]").forEach(s=>s.onclick=()=>{icon=s.dataset.i;m.querySelectorAll("[data-i]").forEach(x=>x.classList.toggle("on",x===s));});
    m.querySelector("[data-x]").onclick=close;
    const before=[...(g.teachers||[])];
    const collect=()=>{
      const n=m.querySelector("[data-n]").value.trim(); if(!n){toast("Pon un nombre a la clase");return false;}
      g.name=n; g.color=color; g.icon=icon; g.defaults=readCfg(m); g.low=!!m.querySelector("[data-low]").checked;
      g.teachers=[...m.querySelectorAll("[data-tt]")].filter(x=>x.checked).map(x=>x.dataset.tt);
      if(!g.teachers.includes(t.id)&&!t.admin) g.teachers.push(t.id);
      return true;
    };
    m.querySelector("[data-ok]").onclick=()=>{ if(!collect())return; logTeachers(g,isNew?[]:before); if(isNew)DB.groups.push(g); save(); close();
      if(isNew){ S.tGroup=g.id; S.tTab="alumnos"; teacherPanel(); toast("Clase creada. Ahora añade al alumnado"); bulkAdd(g); } else teacherPanel(); };
    const ap=m.querySelector("[data-apply]"); if(ap) ap.onclick=()=>{ if(!collect())return;
      confirmBox("¿Aplicar estos niveles y tipo de letra a todo el alumnado de la clase?","Aplicar",()=>{
        DB.students.filter(s=>inGroup(s,g.id)).forEach(s=>setCfg(s,g.id,Object.assign({},g.defaults))); save(); close(); toast("Aplicado"); teacherPanel(); }); };
    const del=m.querySelector("[data-del]"); if(del) del.onclick=()=>confirmBox(`¿Eliminar la clase «${g.name}»? El alumnado que solo está en esta clase se borra con su progreso; quien esté también en otra clase se queda en ella.`,"Eliminar",()=>{
      DB.students.forEach(s=>{ if(s.extra&&s.extra.includes(g.id)){ s.extra=s.extra.filter(x=>x!==g.id); if(s.cfgBy) delete s.cfgBy[g.id]; }
        if(s.group===g.id&&s.extra&&s.extra.length){ const nh=s.extra[0]; rehome(s,nh); if(s.cfgBy) delete s.cfgBy[g.id]; } });   // si está en otra clase, se queda allí
      const ids=new Set(DB.students.filter(s=>s.group===g.id).map(s=>s.id));
      DB.records=DB.records.filter(r=>!ids.has(r.st)); DB.students=DB.students.filter(s=>s.group!==g.id);
      DB.groups=DB.groups.filter(x=>x.id!==g.id); if(DB.settings.fixedGroup===g.id) DB.settings.fixedGroup=null; save(); close(); teacherPanel(); });
  });
}

/* ---- Alumnado ---- */
function groupSelect(extra,list){
  const gs=list||myGroups();
  if(!gs.length) return `<div class="panel empty">Primero crea una clase.</div>`;
  if(!gs.find(g=>g.id===S.tGroup)) S.tGroup=gs[0].id;
  return `<div class="panel row"><b>Clase:</b><select data-gsel class="sel">${gs.map(g=>`<option value="${g.id}" ${g.id===S.tGroup?"selected":""}>${esc(g.name)}</option>`).join("")}</select>${extra||""}</div>`;
}
function bindGroupSelect(body){ const s=body.querySelector("[data-gsel]"); if(s) s.onchange=()=>{S.tGroup=s.value;S.tStudent=null;teacherPanel();}; }
function helpChips(hp){
  const c=[]; if(hp.grande)c.push("Botones grandes"); if(hp.tol!=="media")c.push("Trazo: "+TOLERANCE[hp.tol].label);
  if(hp.lenta)c.push("Voz lenta"); if(hp.calma)c.push("Modo sensible"); if(!hp.picto)c.push("Sin dibujos");
  return c.length?c.map(x=>`<span class="chip">${x}</span>`).join(""):`<span class="muted">—</span>`;
}
function tabStudents(body){
  body.innerHTML=groupSelect(`<span style="flex:1"></span><button class="btn" data-all>Cambiar a toda la clase</button><button class="btn" data-from>${svgIco("copy","ico")} Añadir desde otra clase</button><button class="btn primary" data-add>${svgIco("plus","ico")} Nuevo alumno</button>`);
  bindGroupSelect(body); if(!myGroups().length) return;
  const g=byId(DB.groups,S.tGroup);
  const sts=DB.students.filter(s=>inGroup(s,g.id)).sort((a,b)=>a.name.localeCompare(b.name,"es"));
  body.insertAdjacentHTML("beforeend",`<div class="panel">${sts.length?`<div class="tw"><table class="st-table"><thead><tr><th></th><th>Nombre</th><th>Escuchar</th><th>Leer</th><th>Escribir</th><th>Mates</th><th>Geometría</th><th>Letra</th><th>Ayudas</th><th>Letras trabajadas</th><th></th></tr></thead><tbody>
    ${sts.map(s=>{ const others=classesOf(s).filter(x=>x.id!==g.id); return `<tr class="click" data-s="${s.id}"><td class="av-td">${avIcon(s.avatar)}</td><td><b>${esc(s.name)}</b>${others.length?`<div class="small-t muted">También en: ${others.map(x=>esc(x.name)).join(", ")}</div>`:""}</td>
    ${(c=>`<td data-lab="Escuchar">${LEVELS.escucha[c.escucha||1]}</td><td data-lab="Leer">${LEVELS.lectura[c.lectura]}</td><td data-lab="Escribir">${LEVELS.escritura[c.escritura]}</td><td data-lab="Mates">${LEVELS.mates[c.mates||1]}</td><td data-lab="Geometría">${LEVELS.geo[c.geo||1]}</td><td data-lab="Letra">${FONTS[c.font].label}</td>`)(cfgFor(s,g.id))}
    <td data-lab="Ayudas">${helpChips(s.helps)}</td><td data-lab="Letras">${s.letters&&s.letters.length<27?`<span class="chip">${s.letters.length} de 27</span>`:"Todo el abecedario"}</td><td class="row-acts"><button class="btn small">${ICON.pencil} Editar</button><button class="btn small" data-move="${s.id}">${svgIco("arrow-left-right","ico")} Clases</button></td></tr>`; }).join("")}
  </tbody></table></div>`:`<div class="empty">No hay alumnado en esta clase.</div>`}</div>`);
  body.querySelector("[data-add]").onclick=()=>bulkAdd(g);
  body.querySelector("[data-all]").onclick=()=>sts.length?classChange(g,sts):toast("Primero añade alumnado");
  body.querySelectorAll("[data-s]").forEach(r=>r.onclick=()=>studentForm(byId(DB.students,r.dataset.s),g));
  body.querySelectorAll("[data-move]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); moveStudent(byId(DB.students,b.dataset.move),g); });
  body.querySelector("[data-from]").onclick=()=>addFromOther(g);
}
// Mover, añadir a otra clase o quitar de esta clase a un alumno
function moveStudent(s,g){
  const others=DB.groups.filter(x=>!inGroup(s,x.id));
  const multi=classesOf(s).length>1;
  const sel=`<select data-tg class="sel">${others.map(x=>`<option value="${x.id}">${esc(x.icon||"🏫")} ${esc(x.name)}</option>`).join("")}</select>`;
  modal(`<h3 class="av-h">${avIcon(s.avatar)} ${esc(s.name)}: clases</h3>
    <p class="muted" style="margin-top:0">Está en: <b>${classesOf(s).map(x=>esc(x.name)).join(", ")}</b>. Es el mismo alumno en todas sus clases (mismos niveles y ayudas). Cada docente solo ve el progreso hecho en sus clases.</p>
    ${others.length?`<div class="form"><label>Otra clase${sel}</label></div>
    <div class="move-opts">
      <button class="btn primary" data-dup>${svgIco("plus","ico")} Añadir también a esa clase<small>Seguirá en «${esc(g.name)}» y aparecerá en las dos (por ejemplo, su clase y PT)</small></button>
      <button class="btn" data-mv>${svgIco("arrow-right","ico")} Trasladar a esa clase<small>Deja «${esc(g.name)}» y pasa a la otra; lo que hizo en «${esc(g.name)}» se va con él</small></button>
    </div>`:`<p class="muted">No hay otras clases a las que añadirlo.</p>`}
    ${multi?`<div class="move-opts"><button class="btn" data-rm>${svgIco("x","ico")} Quitar de «${esc(g.name)}»<small>Sigue en sus otras clases; no se borra nada</small></button></div>`:""}
    <div class="row end"><button class="btn" data-x>Cerrar</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    const target=()=>m.querySelector("[data-tg]").value;
    const dup=m.querySelector("[data-dup]"); if(dup) dup.onclick=()=>{ const t=target(); s.extra=[...new Set([...(s.extra||[]),t])]; setCfg(s,t,Object.assign({},cfgFor(s,g.id))); save(); close(); toast(`${s.name} está ahora también en «${byId(DB.groups,t).name}»`); teacherPanel(); };
    const mv=m.querySelector("[data-mv]"); if(mv) mv.onclick=()=>{ const t=target();
      DB.records.forEach(r=>{ if(r.st===s.id&&(r.g||s.group)===g.id) r.g=t; }); if(REC.ok) IDB.replaceAll("records",DB.records.map(r=>[r.id,r])).catch(()=>{});
      if(s.group===g.id){ s.group=t; if(s.cfgBy) delete s.cfgBy[t]; }
      else { const c=cfgFor(s,g.id); s.extra=(s.extra||[]).map(x=>x===g.id?t:x); if(s.cfgBy) delete s.cfgBy[g.id]; setCfg(s,t,c); }
      s.extra=[...new Set((s.extra||[]).filter(x=>x!==s.group))]; save(); close(); toast(`${s.name} se ha trasladado a «${byId(DB.groups,t).name}»`); teacherPanel(); };
    const rm=m.querySelector("[data-rm]"); if(rm) rm.onclick=()=>{
      if(s.group===g.id){ const nh=s.extra[0]; rehome(s,nh); if(s.cfgBy) delete s.cfgBy[g.id]; }
      else { s.extra=s.extra.filter(x=>x!==g.id); if(s.cfgBy) delete s.cfgBy[g.id]; }
      save(); close(); toast(`${s.name} ya no está en «${g.name}»`); teacherPanel(); };
  });
}
// Añadir a esta clase alumnos de otras clases: solo se añaden (siguen en su clase), no se quitan de la suya
function addFromOther(g){
  const groups=DB.groups.filter(x=>x.id!==g.id).map(x=>({g:x,sts:DB.students.filter(s=>inGroup(s,x.id)&&!inGroup(s,g.id)).sort((a,b)=>a.name.localeCompare(b.name,"es"))})).filter(x=>x.sts.length);
  if(!groups.length) return toast("No hay alumnado en otras clases para añadir");
  const picked=new Set();
  modal(`<h3>Añadir a «${esc(g.name)}» desde otras clases</h3>
    <p class="muted" style="margin-top:0">El alumno sigue en su clase y aparece también en esta. Lo que haga aquí solo lo verán los docentes de esta clase, y lo de su otra clase no se ve aquí. Para cambiarlo de clase usa «⇄ Clases» en su clase.</p>
    <div class="from-list">${groups.map(x=>`<div class="from-g"><b>${esc(x.g.icon||"🏫")} ${esc(x.g.name)}</b><div class="from-sts">${x.sts.map(s=>`<button class="from-st" data-p="${s.id}"><span>${avIcon(s.avatar)}</span>${esc(s.name)}</button>`).join("")}</div></div>`).join("")}</div>
    <div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Añadir</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ const id=b.dataset.p; picked.has(id)?picked.delete(id):picked.add(id);
      m.querySelectorAll(`[data-p="${id}"]`).forEach(x=>x.classList.toggle("on",picked.has(id))); m.querySelector("[data-ok]").textContent=picked.size?`Añadir (${picked.size})`:"Añadir"; });
    m.querySelector("[data-ok]").onclick=()=>{ if(!picked.size) return toast("Toca los alumnos que quieres añadir");
      picked.forEach(id=>{ const s=byId(DB.students,id); s.extra=[...new Set([...(s.extra||[]),g.id])]; setCfg(s,g.id,Object.assign({},s.cfg)); });
      save(); close(); toast(picked.size===1?"1 alumno añadido a la clase":`${picked.size} alumnos añadidos a la clase`); teacherPanel(); };
  });
}
// Cambiar algo a todo el alumnado de una clase a la vez
function classChange(g,sts){
  const keep=`<option value="">— Sin cambiar —</option>`;
  const lv=(a,k)=>`<label>${a}<select data-k="${k}">${keep}${LEVELS[k].slice(1).map((n,i)=>`<option value="${i+1}">${i+1}. ${n}</option>`).join("")}</select></label>`;
  const yn=(a,k)=>`<label>${a}<select data-k="${k}">${keep}<option value="1">Sí</option><option value="0">No</option></select></label>`;
  modal(`<h3>Cambiar a toda la clase «${esc(g.name)}»</h3><p class="muted" style="margin-top:0">Se aplica a los ${sts.length} alumnos. Lo que dejes en «Sin cambiar» se queda como está en cada uno.</p><div class="form"><div class="two">
    ${lv("Escuchar","escucha")}${lv("Leer","lectura")}${lv("Escribir","escritura")}${lv("Matemáticas","mates")}${lv("Geometría","geo")}
    <label>Tipo de letra<select data-k="font">${keep}${Object.entries(FONTS).map(([k,f])=>`<option value="${k}">${f.label}</option>`).join("")}</select></label>
    <label>Ejercicios por ronda<select data-k="ronda">${keep}${[4,6,8].map(n=>`<option value="${n}">${n}</option>`).join("")}</select></label>
    ${yn("Modo sensible","calma")}${yn("Botones grandes","grande")}${yn("Voz más lenta","lenta")}${yn("Apoyo con dibujos","picto")}${yn("Ayuda tras dos fallos","pista")}
  </div></div><div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Aplicar</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=()=>{
      const v={}; m.querySelectorAll("[data-k]").forEach(x=>{ if(x.value!=="") v[x.dataset.k]=x.value; });
      if(!Object.keys(v).length) return toast("No has cambiado nada");
      sts.forEach(s=>{ s.helps=Object.assign(defaultHelps(),s.helps);
        const c=Object.assign({},cfgFor(s,g.id)); ["escucha","lectura","escritura","mates","geo"].forEach(k=>{ if(v[k]) c[k]=+v[k]; }); if(v.font) c.font=v.font; setCfg(s,g.id,c);
        if(v.ronda) s.helps.ronda=+v.ronda; ["calma","grande","lenta","picto","pista"].forEach(k=>{ if(v[k]!=null) s.helps[k]=v[k]==="1"; }); });
      save(); close(); toast(`Cambiado en ${sts.length} ${sts.length===1?"alumno":"alumnos"}`); teacherPanel();
    };
  });
}
function bulkAdd(g){
  modal(`<h3>Añadir alumnado a «${esc(g.name)}»</h3><div class="form">
    <label>Escribe o pega los nombres, uno por línea<textarea data-names placeholder="Lucía&#10;Mateo&#10;Aitana"></textarea></label>
    <p class="muted" style="margin:0">Empezarán con los niveles de la clase (Escuchar: ${LEVELS.escucha[g.defaults.escucha||1]} · Leer: ${LEVELS.lectura[g.defaults.lectura]} · Escribir: ${LEVELS.escritura[g.defaults.escritura]} · Matemáticas: ${LEVELS.mates[g.defaults.mates||1]} · Geometría: ${LEVELS.geo[g.defaults.geo||1]} · ${FONTS[g.defaults.font].label}) y un animal distinto para cada uno. Después puedes ajustar a cada alumno por separado.</p>
  </div><div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Añadir</button></div>`,(m,close)=>{
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=()=>{
      const names=m.querySelector("[data-names]").value.split(/\n|,/).map(s=>s.trim()).filter(Boolean);
      if(!names.length) return toast("Escribe al menos un nombre");
      const used=new Set(DB.students.filter(s=>inGroup(s,g.id)).map(s=>s.avatar));
      const free=shuffle(AVATARS.filter(a=>!used.has(a)));
      names.forEach((n,i)=>DB.students.push({id:uid(),group:g.id,name:n,avatar:free[i]||pick(AVATARS),cfg:Object.assign({},g.defaults),helps:defaultHelps(),letters:null,notes:""}));
      save(); close(); toast(names.length===1?"1 alumno añadido":`${names.length} alumnos añadidos`); teacherPanel();
    };
  });
}
function studentForm(s,g){
  g=g||byId(DB.groups,s.group); const multi=classesOf(s).length>1;
  let av=s.avatar; let letters=new Set(s.letters&&s.letters.length?s.letters:LETTERS);
  const hp=Object.assign(defaultHelps(),s.helps);
  modal(`<h3 class="av-h">${avIcon(s.avatar)} ${esc(s.name)}</h3><div class="form">
    <label>Nombre<input type="text" data-n value="${esc(s.name)}"></label>
    <div><b class="small-t">Animal</b><div class="avpick" style="margin-top:.3em">${AVATARS.map(a=>`<button data-a="${a}" class="${a===av?"on":""}" aria-label="Animal">${avIcon(a)}</button>`).join("")}</div></div>
    <fieldset><legend>${multi?`Niveles y letra en «${esc(g.name)}»`:"Nivel por áreas y tipo de letra"}</legend>${cfgFields(cfgFor(s,g.id))}
      ${multi?`<p class="muted small-t" style="margin:.3em 0 0">Está también en ${classesOf(s).filter(x=>x.id!==g.id).map(x=>`«${esc(x.name)}»`).join(", ")}: allí puede tener otros niveles. Las ayudas y las letras trabajadas son las mismas en todas sus clases.</p>`:""}</fieldset>
    <fieldset><legend>Ayudas</legend>
      <label class="check"><input type="checkbox" data-hc ${hp.calma?"checked":""}> <span><b>Modo sensible</b>: aspecto sobrio, sin animaciones ni adornos</span></label>
      <label class="check"><input type="checkbox" data-hg ${hp.grande?"checked":""}> Botones y textos más grandes</label>
      <label class="check"><input type="checkbox" data-hl ${hp.lenta?"checked":""}> Voz más lenta</label>
      <label class="check"><input type="checkbox" data-hp ${hp.picto?"checked":""}> Apoyo con dibujos</label>
      <label class="check"><input type="checkbox" data-hpi ${hp.pista!==false?"checked":""}> <span><b>Ayuda tras dos fallos</b>: se quitan opciones incorrectas (cuenta como un intento)</span></label>
      <label>Ejercicios por ronda<select data-hr>${[4,6,8].map(n=>`<option value="${n}" ${+hp.ronda===n?"selected":""}>${n}</option>`).join("")}</select></label>
      <label>Exigencia del trazado<select data-ht>${Object.entries(TOLERANCE).map(([k,v])=>`<option value="${k}" ${hp.tol===k?"selected":""}>${v.label}</option>`).join("")}</select></label>
    </fieldset>
    <fieldset><legend>Letras trabajadas</legend>
      <div class="row" style="margin-bottom:.5em"><button class="btn small" data-all>Todas</button><button class="btn small" data-vow>Solo vocales</button><button class="btn small" data-none>Ninguna</button></div>
      <div class="letters">${LETTERS.map(l=>`<button data-l="${l}" class="${letters.has(l)?"on":""}">${l}</button>`).join("")}</div>
      <p class="muted small-t" style="margin:.5em 0 0">Las sílabas, palabras y frases solo usarán estas letras (si hay suficientes).</p>
    </fieldset>
  </div><div class="row end"><button class="btn danger" data-del>Eliminar</button><span style="flex:1"></span><button class="btn" data-x>Cancelar</button><button class="btn primary" data-ok>Guardar</button></div>`,(m,close)=>{
    m.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{av=b.dataset.a;m.querySelectorAll("[data-a]").forEach(x=>x.classList.toggle("on",x===b));});
    const paintL=()=>m.querySelectorAll("[data-l]").forEach(b=>b.classList.toggle("on",letters.has(b.dataset.l)));
    m.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const l=b.dataset.l; letters.has(l)?letters.delete(l):letters.add(l); paintL();});
    m.querySelector("[data-all]").onclick=()=>{letters=new Set(LETTERS);paintL();};
    m.querySelector("[data-vow]").onclick=()=>{letters=new Set(VOWELS);paintL();};
    m.querySelector("[data-none]").onclick=()=>{letters=new Set();paintL();};
    m.querySelector("[data-x]").onclick=close;
    m.querySelector("[data-ok]").onclick=()=>{
      const n=m.querySelector("[data-n]").value.trim(); if(!n) return toast("Escribe el nombre");
      if(!letters.size) return toast("Elige al menos una letra");
      s.name=n; s.avatar=av; setCfg(s,g.id,readCfg(m));
      s.helps={grande:m.querySelector("[data-hg]").checked,lenta:m.querySelector("[data-hl]").checked,calma:m.querySelector("[data-hc]").checked,picto:m.querySelector("[data-hp]").checked,tol:m.querySelector("[data-ht]").value,pista:m.querySelector("[data-hpi]").checked,ronda:+m.querySelector("[data-hr]").value};
      s.letters=letters.size===27?null:LETTERS.filter(l=>letters.has(l));
      save(); close(); teacherPanel();
    };
    m.querySelector("[data-del]").onclick=()=>{
      // si está también en clases en las que este docente no da clase, solo puede quitarlo de esta
      if(classesOf(s).length>1&&!me().admin&&classesOf(s).some(x=>!teachesIn(x.id))){ close(); return moveStudent(s,g); }
      confirmBox(classesOf(s).length>1?`${s.name} está en ${classesOf(s).length} clases. ¿Eliminarlo de todas con todo su progreso? (Para quitarlo solo de una clase, usa «⇄ Clases»)`:`¿Eliminar a ${s.name} y todo su progreso?`,"Eliminar",()=>{
      DB.students=DB.students.filter(x=>x.id!==s.id); DB.records=DB.records.filter(r=>r.st!==s.id); save(); close(); teacherPanel(); }); };
  });
}

