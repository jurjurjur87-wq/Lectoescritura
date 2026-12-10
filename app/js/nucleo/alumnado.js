/* Lectoescritura · Pantallas del alumnado: portada, clases, alumnos, inicio y catálogo de cada área.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* =========================================================
   PANTALLAS DEL ALUMNADO
   ========================================================= */
function greeting(){ const hr=new Date().getHours(); return hr<14?"¡Buenos días!":hr<21?"¡Buenas tardes!":"¡Buenas noches!"; }
function letterOfDay(){ const d=new Date(); const doy=Math.floor((d-new Date(d.getFullYear(),0,0))/DAY); return LETTERS[doy%LETTERS.length]; }
function homeHero(){
  const l=letterOfDay(), w=wordOf(LETTER_WORD[l]);
  const date=new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"});
  const pandilla=sensible()?"":`<div class="home-masc" aria-hidden="true">${["escucha","lectura","escritura","mates","geo"].map(a=>mascota(a)).join("")}</div>`;
  return `<div class="home-hero">${pandilla}
    <div class="home-scene" aria-hidden="true">${SCENE_SVG}</div>
    <div class="home-head">
      <div class="home-logo">${LOGO_SVG}</div>
      <div class="home-greet"><div class="greet">${greeting()}</div><div class="date">${date}</div></div>
      <button class="lotd" data-lotd aria-label="Letra del día">
        <span class="lotd-t">Letra del día</span>
        <span class="lotd-body"><span class="lotd-l">${l.toLocaleUpperCase("es")}${l}</span>${w?pic(w.w,w.e,"emoji lotd-pic"):""}</span>
        <span class="lotd-w">${w?esc(w.w):""}</span>
      </button>
    </div>
  </div>`;
}
function screenGroups(force){
  S.curAct=null; S.lowOv=null;
  flushPending(); S.screenSeq=(S.screenSeq||0)+1;
  S.studentId=null; S.demo=false;
  const fixed=DB.settings.lock && byId(DB.groups,DB.settings.fixedGroup);
  if(fixed && !force){ S.groupId=fixed.id; return screenStudents(); }
  S.groupId=null; applyLook();
  const groups=DB.groups;
  const fsOk=document.fullscreenEnabled && !matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches;
  h(`${topBar("",false,`${fsOk?`<button class="iconbtn" data-fs aria-label="Pantalla completa">${document.fullscreenElement?ICON.shrink:ICON.expand}</button>`:""}<button class="iconbtn" data-teacher aria-label="Docentes">${ICON.gear}</button>`)}
  <div class="main home">
    ${homeHero()}
    <h2 class="home-q">¿Cuál es tu clase?</h2>
    ${groups.length?`<div class="grid screen-grid">${groups.map(g=>`
      <button class="tile group-tile" data-g="${g.id}" style="--gc:${g.color}">
        <span class="grp-ico deco">${groupIcon(g)}</span><span class="grp-name">${esc(g.name)}</span>
        <small>${(n=>`${n} ${n===1?"alumno":"alumnos"}`)(DB.students.filter(s=>inGroup(s,g.id)).length)}</small>
      </button>`).join("")}</div>`
    :`<div class="empty start-box"><p style="font-size:1.3em">Todavía no hay clases.</p>
      ${DB.teachers.length?`<button class="btn primary big-btn" data-start>👩‍🏫 Entrar como docente y crear la primera clase</button>`
        :`<p>Para empezar, crea tu cuenta de docente. Después podrás crear la clase y añadir al alumnado.</p><button class="btn primary big-btn" data-start>👩‍🏫 Empezar: crear mi cuenta</button>`}</div>`}
    <figure class="school"><img src="img/colegio.svg" alt="Dibujo del colegio"><figcaption>CEIP Salvador Allende</figcaption></figure>
  </div>`);
  app.querySelector("[data-teacher]").onclick=teacherLogin;
  const sb0=app.querySelector("[data-start]"); if(sb0) sb0.onclick=teacherLogin;
  const fb=app.querySelector("[data-fs]"); if(fb) fb.onclick=toggleFullscreen;
  app.querySelector("[data-lotd]").onclick=()=>{ const l=letterOfDay(); const w=LETTER_WORD[l]; say(`La letra de hoy es: ${LV(l)}, de ${w}`,"letra:"+l); };
  app.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{S.groupId=b.dataset.g; screenStudents();});
}
function screenStudents(){
  if(S.curAct) hush();
  S.curAct=null; S.lowOv=null;
  flushPending(); S.screenSeq=(S.screenSeq||0)+1;
  const g=byId(DB.groups,S.groupId); if(!g) return screenGroups(true);
  S.studentId=null; S.demo=false; applyLook();
  const locked=DB.settings.lock && DB.settings.fixedGroup===g.id;
  const sts=DB.students.filter(s=>inGroup(s,g.id)).sort((a,b)=>a.name.localeCompare(b.name,"es"));
  h(`${topBar(esc(g.name),!locked,locked?`<button class="iconbtn" data-teacher aria-label="Docentes">${ICON.lock}</button>`:"")}
  <div class="main">
    <div class="hero"><h2>¿Quién eres?</h2></div>
    <div class="grid screen-grid">
      ${sts.map(s=>`<button class="tile" data-s="${s.id}"><span class="big">${avIcon(s.avatar)}</span>${esc(s.name)}</button>`).join("")}
      <button class="tile demo-tile" data-demo><span class="big">${avIcon("👩‍🏫")}</span>Toda la clase<small>Proyectar · no guarda progreso</small></button>
    </div>
    ${sts.length?"":`<p class="empty">Esta clase aún no tiene alumnos. Añádelos desde el panel docente.</p>`}
  </div>`);
  bindBack(()=>screenGroups(true));
  const tb=app.querySelector("[data-teacher]"); if(tb) tb.onclick=teacherLogin;
  app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{S.studentId=b.dataset.s; screenStudentHome();});
  app.querySelector("[data-demo]").onclick=()=>pinGate("Proyectar para toda la clase: PIN de docente",()=>{S.demo=true; S.demoLevels=null; screenStudentHome();});
}
function screenStudentHome(){
  if(S.curAct) hush();
  S.curAct=null; S.lowOv=null;
  flushPending(); S.screenSeq=(S.screenSeq||0)+1;
  const st=student(); applyLook();
  const cnt=a=>`${CATALOG[a].length} actividades`;
  h(`${topBar("¡Hola!",true)}
  <div class="main center">
    <div class="menu four five">
      <button class="tile menu-tile listen" data-listen><span class="badge">${cnt("escucha")}</span>${mascota("escucha","normal","masc-menu")||`<span class="ico-circle">${emoImg("👂")}</span>`}<span class="mt-l">Escuchar</span></button>
      <button class="tile menu-tile read" data-read><span class="badge">${cnt("lectura")}</span>${mascota("lectura","normal","masc-menu")||`<span class="ico-circle">${emoImg("📖")}</span>`}<span class="mt-l">Leer</span></button>
      <button class="tile menu-tile write" data-write><span class="badge">${cnt("escritura")}</span>${mascota("escritura","normal","masc-menu")||`<span class="ico-circle">${emoImg("✏️")}</span>`}<span class="mt-l">Escribir</span></button>
      <button class="tile menu-tile maths" data-maths><span class="badge">${cnt("mates")}</span>${mascota("mates","normal","masc-menu")||`<span class="ico-circle">${emoImg("🧮")}</span>`}<span class="mt-l">Matemáticas</span></button>
      <button class="tile menu-tile geo" data-geo><span class="badge">${cnt("geo")}</span>${mascota("geo","normal","masc-menu")||`<span class="ico-circle">${emoImg("📐")}</span>`}<span class="mt-l">Geometría</span></button>
    </div>
    ${S.demo?`<div class="panel demo-bar">
      <b>Toda la clase</b>
      <label>Leer <select data-dl>${LEVELS.lectura.slice(1).map((n,i)=>`<option value="${i+1}" ${st.cfg.lectura==i+1?"selected":""}>${n}</option>`).join("")}</select></label>
      <label>Escuchar <select data-du>${LEVELS.escucha.slice(1).map((n,i)=>`<option value="${i+1}" ${lvlOf(st,"escucha")==i+1?"selected":""}>${n}</option>`).join("")}</select></label>
      <label>Escribir <select data-de>${LEVELS.escritura.slice(1).map((n,i)=>`<option value="${i+1}" ${st.cfg.escritura==i+1?"selected":""}>${n}</option>`).join("")}</select></label>
      <label>Matemáticas <select data-dm>${LEVELS.mates.slice(1).map((n,i)=>`<option value="${i+1}" ${lvlOf(st,"mates")==i+1?"selected":""}>${n}</option>`).join("")}</select></label>
      <label>Geometría <select data-dg>${LEVELS.geo.slice(1).map((n,i)=>`<option value="${i+1}" ${lvlOf(st,"geo")==i+1?"selected":""}>${n}</option>`).join("")}</select></label>
      <label>Letra <select data-df>${Object.entries(FONTS).map(([k,f])=>`<option value="${k}" ${st.cfg.font==k?"selected":""}>${f.label}</option>`).join("")}</select></label>
    </div>`:""}
  </div>`);
  bindBack(screenStudents);
  app.querySelector("[data-read]").onclick=()=>screenArea("lectura");
  app.querySelector("[data-listen]").onclick=()=>screenArea("escucha");
  app.querySelector("[data-write]").onclick=()=>screenArea("escritura");
  app.querySelector("[data-maths]").onclick=()=>screenArea("mates");
  app.querySelector("[data-geo]").onclick=()=>screenArea("geo");
  if(S.demo){
    const upd=()=>{ S.demoLevels={lectura:+app.querySelector("[data-dl]").value,escritura:+app.querySelector("[data-de]").value,escucha:+app.querySelector("[data-du]").value,mates:+app.querySelector("[data-dm]").value,geo:+app.querySelector("[data-dg]").value,font:app.querySelector("[data-df]").value}; screenStudentHome(); };
    ["[data-dl]","[data-de]","[data-du]","[data-dm]","[data-dg]","[data-df]"].forEach(q=>app.querySelector(q).onchange=upd);
  }
}

/* ---------- Catálogo de actividades de un área ---------- */
const AREA_TITLE={escucha:"Escuchar",lectura:"Leer",escritura:"Escribir",mates:"Matemáticas",geo:"Geometría"};
function screenArea(area){
  if(S.curAct) hush();
  S.curAct=null; S.lowOv=null;
  flushPending(); S.screenSeq=(S.screenSeq||0)+1; S.area=area;
  const st=student(); applyLook();
  const my=lvlOf(st,area);
  const lv=[...new Set(CATALOG[area].map(e=>e.lvl))];
  const order=lv.includes(my)?[my,...lv.filter(l=>l!==my)]:lv;
  const sec=l=>`<section class="lv-sec lvl${l} ${l===my?"rec":""}">
      <h2 class="lv-h"><span class="lv-name">${esc(LEVELS[area][l])}</span>${l===my?`<span class="lv-mine">${ICON.star}${S.demo?"Nivel elegido":"Tu nivel"}</span>`:""}</h2>
      <div class="acts">${CATALOG[area].map((e,i)=>e.lvl!==l?"":`
        <button class="tile act-tile lvl${e.lvl}" data-a="${i}">
          <span class="act-ico">${actIcon(area,e)}</span>
          <span class="act-name">${esc(e.name)}</span>
        </button>`).join("")}</div>
    </section>`;
  const VERB={lectura:"¡Vamos a leer",escucha:"¡Vamos a escuchar",escritura:"¡Vamos a escribir",mates:"¡Vamos a pensar y contar",geo:"¡Vamos a jugar con las formas"};
  const mh=mascota(area,"normal","masc-cat");
  const hero=mh?`<div class="cat-hero cat-${area}">${mh}<div class="masc-bub">${VERB[area]}${S.demo?"":", "+esc(st.name)}!<small>${lv.includes(my)?`${S.demo?"Nivel elegido":"Tu nivel"}: ${esc(LEVELS[area][my])}`:"Elige una actividad"}</small></div></div>`:"";
  h(`${topBar(AREA_TITLE[area],true)}
  <div class="main area-main">${hero}${order.map(sec).join("")}</div>`);
  bindBack(screenStudentHome);
  app.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>startActivity(area,CATALOG[area][+b.dataset.a]));
}
function startActivity(area,e){
  QUIET_UNTIL=0;
  if(!DB.settings.tried){ DB.settings.tried=true; save(); }
  const st=student(); S.area=area; S.curAct=area+":"+e.lvl+":"+e.act; S.lowOv=null;
  if(area==="escritura"&&e.lvl===1&&e.act==="trazo") return screenAlphabet();
  runRound(area,e.lvl,buildItems(area,e.lvl,st,roundLen(st),e.act),()=>startActivity(area,e),e.name);
}
function backToArea(){ hush(); NAV_DIR="back"; if(S.area) screenArea(S.area); else screenStudentHome(); }

