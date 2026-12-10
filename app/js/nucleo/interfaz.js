/* Lectoescritura · Utilidades de interfaz: transiciones, avisos, ventanas, sonidos, mascotas y dibujos de color.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* =========================================================
   UTILIDADES DE INTERFAZ
   ========================================================= */
const app=document.getElementById("app");
/* Cambio de pantalla con transición: la pantalla anterior se desvanece encima mientras entra la nueva.
   Hacia delante entra desde la derecha; al volver, desde la izquierda; el siguiente ejercicio de una ronda, solo con un fundido.
   Las actividades entran solo con fundido (sin desplazar), para que las medidas que toman al montarse sean exactas.
   Sin animación con «movimiento reducido» o con el aspecto Sensible. */
let NAV_DIR="fwd", H_SEQ=null, H_KEY=null;
function navBack(fn){ return (...a)=>{ NAV_DIR="back"; return fn(...a); }; }
function calmMotion(){ return document.body.classList.contains("sensible") || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); }
/* Accesibilidad: lo que se revisa cada vez que se pinta una pantalla
   - botones sin texto (solo dibujo): «Opción N» si no traen nombre propio
   - títulos vacíos y cabeceras de tabla vacías: texto solo para lectores de pantalla
   - filas y tarjetas que se tocan (no son botones): se pueden usar con el teclado */
function a11yFix(root){
  root.querySelectorAll("button:not([aria-label]):not([aria-labelledby])").forEach(b=>{
    const c=b.cloneNode(true); c.querySelectorAll('[aria-hidden="true"]').forEach(x=>x.remove());
    if(c.textContent.trim()||c.querySelector('img[alt]:not([alt=""]),[aria-label]')) return;
    const sib=[...b.parentElement.children].filter(x=>x.tagName==="BUTTON"); b.setAttribute("aria-label","Opción "+(sib.indexOf(b)+1)); });
  root.querySelectorAll("h1,h2,h3").forEach(x=>{ if(!x.textContent.trim()&&!x.getAttribute("aria-label")) x.setAttribute("aria-label","Lectoescritura"); });
  root.querySelectorAll("th").forEach(x=>{ if(!x.textContent.trim()) x.innerHTML=`<span class="sr-only">${x.cellIndex===0?"Foto":"Acciones"}</span>`; });
  root.querySelectorAll("tr.click,tr[data-s]").forEach(x=>{ if(x.querySelector("button,a,input,select")) return; x.tabIndex=0; x.setAttribute("role","button"); });
  // en el panel docente y en las ventanas, los títulos de cada bloque cuentan como segundo nivel
  root.querySelectorAll(".teacher h3:not([aria-level]),.modal h3:not([aria-level])").forEach(x=>x.setAttribute("aria-level","2"));
  root.querySelectorAll(".teacher h4:not([aria-level]),.modal h4:not([aria-level])").forEach(x=>x.setAttribute("aria-level","3"));
  root.querySelectorAll(".modal-bg:not([aria-label])").forEach(x=>{ const t=x.querySelector("h2,h3"); x.setAttribute("aria-label",t?t.textContent.trim():"Ventana"); });
}
// también lo que se añade después de pintar (pestañas del panel, ventanas, ejercicios que se completan)
let A11Y_PEND=false;
new MutationObserver(()=>{ if(A11Y_PEND) return; A11Y_PEND=true; requestAnimationFrame(()=>{ A11Y_PEND=false; a11yFix(document.body); }); })
  .observe(document.body,{childList:true,subtree:true});
document.addEventListener("keydown",e=>{ if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches('[role="button"]:not(button)')){ e.preventDefault(); e.target.click(); } });
// El zoom con dos dedos se permite en el panel docente y en los impresos; en las pantallas del alumnado se bloquea
// para que los niños no amplíen sin querer en mitad de un ejercicio.
const VIEWPORT_ALUMNO="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no";
function permitirZoom(si){ const m=document.querySelector('meta[name="viewport"]'); if(m) m.content=si?"width=device-width, initial-scale=1":VIEWPORT_ALUMNO; }
function h(html,key){
  document.querySelectorAll(".hint-owl").forEach(x=>x.remove());
  const seq=S.screenSeq; let kind=seq===H_SEQ?"step":NAV_DIR; NAV_DIR="fwd"; H_SEQ=seq;
  const sameKey=key!==undefined&&key===H_KEY; H_KEY=key;
  const oldMain=app.querySelector(".main"), oldTitle=(app.querySelector(".top h1")||{}).textContent, oldDots=app.querySelectorAll(".progress-dots .on").length;
  let ghost=null;
  if(!calmMotion() && oldMain && !sameKey){ const r=oldMain.getBoundingClientRect(); ghost=oldMain.cloneNode(true); ghost.__top=oldMain.scrollTop;
    Object.assign(ghost.style,{position:"fixed",left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px",margin:"0",pointerEvents:"none",zIndex:"30",overflow:"hidden",boxSizing:"border-box"}); }
  app.innerHTML=html; a11yFix(app); permitirZoom(!!app.querySelector(".teacher"));
  if(!ghost) return;
  const nm=app.querySelector(".main");
  // el mismo ejercicio que se vuelve a pintar (p. ej. tras tocar algo): sin transición
  if(kind==="step" && oldTitle===(app.querySelector(".top h1")||{}).textContent && oldDots===app.querySelectorAll(".progress-dots .on").length && !app.querySelector(".teacher")) return;
  if(app.querySelector(".teacher")) kind="step";
  const actv=!!(nm&&nm.matches(".act-main,.trace-main,.math"));
  const k=actv&&kind!=="step"?"fade":kind;
  document.body.appendChild(ghost); ghost.scrollTop=ghost.__top; ghost.classList.add("ghost","ghost-"+k);
  if(nm){ nm.classList.add("enter-"+k); nm.addEventListener("animationend",()=>nm.classList.remove("enter-"+k),{once:true}); }
  setTimeout(()=>ghost.remove(),200);
}
/* Sonidos de interfaz: suaves y cortos, sintetizados (sin archivos). Toque, acierto, fallo y fin de ronda.
   Se quitan en Ajustes. El volumen general es bajo a propósito. */
let ACX=null, SFX_OUT=null;
function sfxCtx(){ if(ACX) return ACX; const C=window.AudioContext||window.webkitAudioContext; if(!C) return null; ACX=new C();
  const comp=ACX.createDynamicsCompressor(); const lp=ACX.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=4200;
  SFX_OUT=ACX.createGain(); SFX_OUT.gain.value=.16; SFX_OUT.connect(lp); lp.connect(comp); comp.connect(ACX.destination); return ACX; }
function tone(f0,f1,t0,dur,type="sine",vol=1){ const c=ACX, o=c.createOscillator(), g=c.createGain(); o.type=type;
  o.frequency.setValueAtTime(f0,t0); if(f1&&f1!==f0) o.frequency.exponentialRampToValueAtTime(f1,t0+dur*.8);
  g.gain.setValueAtTime(0,t0); g.gain.linearRampToValueAtTime(vol,t0+Math.min(.012,dur/4)); g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g); g.connect(SFX_OUT); o.start(t0); o.stop(t0+dur+.02); }
function sfx(kind){
  if(DB.settings.sounds===false) return; const c=sfxCtx(); if(!c) return; if(c.state==="suspended") c.resume(); const t=c.currentTime+.01;
  if(kind==="tap"){ tone(720,560,t,.06,"sine",.5); }
  else if(kind==="ok"){ tone(659.3,0,t,.32,"triangle",.55); tone(987.8,0,t+.09,.42,"triangle",.5); tone(1975.5,0,t+.09,.25,"sine",.08); }
  else if(kind==="bad"){ tone(330,220,t,.22,"sine",.55); tone(165,110,t,.22,"sine",.25); }
  else if(kind==="fin"){ [523.3,659.3,784,1046.5].forEach((f,i)=>tone(f,0,t+i*.09,.45,"triangle",.45)); tone(2093,0,t+.36,.5,"sine",.07); }
}
document.addEventListener("click",e=>{ if(!inStudent()) return; const b=e.target.closest("button,.opt,.tile,.piece,.slot,.m-key,.lx-slot"); if(b&&!b.matches("[data-ok]")) sfx("tap"); });

/* Dibujos de color en toda la app: cada emoji que aparece en pantalla se cambia por su dibujo (Fluent Emoji),
   que se ve igual en todos los equipos. Si no hay dibujo, se queda el emoji. No se toca nada dentro de dibujos SVG ni de campos de texto. */
const EMO_RE=/\p{Extended_Pictographic}/u;
const SEG=window.Intl&&Intl.Segmenter?new Intl.Segmenter("es",{granularity:"grapheme"}):null;
function emoFile(g){ return EMO_FILE[g]||EMO_FILE[g.replace(/\uFE0F/g,"")]||EMO_FILE[g+"\uFE0F"]; }
function fluentize(root){
  if(!root) return; const nodes=[];
  if(root.nodeType===3){ const p=root.parentElement; if(p&&!p.closest("svg,textarea,select,option,script,style,[data-noemo]")) nodes.push(root); }
  else if(root.nodeType===1){
    if(root.closest("svg,textarea,select,option,script,style,[data-noemo]")) return;
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{ const p=n.parentElement; if(!p||p.closest("svg,textarea,select,option,script,style,[data-noemo]")) return NodeFilter.FILTER_REJECT; return EMO_RE.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP; }});
    let n; while((n=w.nextNode())) nodes.push(n);
  }
  nodes.forEach(n=>{
    const s=n.nodeValue; if(!s||!EMO_RE.test(s)||!n.parentNode) return;
    const parts=SEG?[...SEG.segment(s)].map(x=>x.segment):Array.from(s);
    if(!parts.some(g=>EMO_RE.test(g)&&emoFile(g))) return;
    const frag=document.createDocumentFragment(); let buf="";
    parts.forEach(g=>{ const f=EMO_RE.test(g)&&emoFile(g);
      if(f){ if(buf){ frag.appendChild(document.createTextNode(buf)); buf=""; } const im=document.createElement("img"); im.className="fe"; im.src="img/emoji/"+f; im.alt=g; im.draggable=false; frag.appendChild(im); }
      else buf+=g; });
    if(buf) frag.appendChild(document.createTextNode(buf));
    n.parentNode.replaceChild(frag,n);
  });
}
new MutationObserver(ms=>{ for(const m of ms){ if(m.type==="characterData") fluentize(m.target); else m.addedNodes.forEach(fluentize); } })
  .observe(document.body,{childList:true,subtree:true,characterData:true});

/* Mascotas de las áreas: búho (Leer), liebre (Escuchar), ardilla (Escribir), pulpo (Matemáticas), tortuga (Geometría).
   Posturas: normal, celebra, pista. No salen en el aspecto Sensible. */
const MASCOT_NAME={lectura:"el búho",escucha:"la liebre",escritura:"la ardilla",mates:"el pulpo",geo:"la tortuga"};
// Versión «viva» (parpadea, da un saltito o celebra) fuera de los ejercicios; quieta con movimiento reducido.
// La de pista sale durante el ejercicio y por eso no se mueve.
function mascota(area,pose="normal",cls=""){ if(!MASCOT_NAME[area]||sensible()) return ""; const vivo=pose!=="pista"&&!calmMotion()?"-vivo":""; return `<img class="masc ${cls}" src="img/mascotas/${area}-${pose}${vivo}.svg" alt="" draggable="false">`; }
function mascotHint(text){
  const area=S.area; const im=mascota(area,"pista","masc-h"); if(!im) return;
  document.querySelectorAll(".hint-owl").forEach(x=>x.remove());
  const d=document.createElement("div"); d.className="hint-owl"; d.innerHTML=`<div class="masc-bub">${esc(text)}</div>${im}`; document.body.appendChild(d);
  setTimeout(()=>{ d.classList.add("out"); setTimeout(()=>d.remove(),calmMotion()?0:350); },3600);
}
function toast(msg){
  document.querySelectorAll(".toast").forEach(x=>x.remove());     // un aviso cada vez, sin amontonarse
  const t=document.createElement("div"); t.className="toast"; t.setAttribute("role","status"); t.textContent=msg; document.body.appendChild(t);
  setTimeout(()=>{ t.classList.add("out"); setTimeout(()=>t.remove(),calmMotion()?0:220); },2700);
}
function modal(html,onMount,cls=""){
  const bg=document.createElement("div"); bg.className="modal-bg"; bg.setAttribute("role","dialog"); bg.setAttribute("aria-modal","true");
  bg.innerHTML=`<div class="modal ${cls}">${html}</div>`;
  document.body.appendChild(bg);
  const close=()=>{ if(bg.classList.contains("closing")) return; bg.classList.add("closing"); setTimeout(()=>bg.remove(),calmMotion()?0:170); };
  bg.addEventListener("click",e=>{ if(e.target===bg) close(); });
  if(onMount) onMount(bg.firstElementChild,close);
  return close;
}
function confirmBox(text,okLabel,onOk){
  modal(`<h3>${esc(text)}</h3><div class="row end"><button class="btn" data-x>Cancelar</button><button class="btn danger" data-ok>${esc(okLabel)}</button></div>`,
    (m,close)=>{ m.querySelector("[data-x]").onclick=close; m.querySelector("[data-ok]").onclick=()=>{close();onOk();}; });
}
function celebrate(fin){
  sfx(fin?"fin":"ok");
  const mode=DB.settings.celebration||"confeti";
  if(mode==="nada" || sensible()) return;
  const reduced=window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(mode==="check" || reduced){
    const d=document.createElement("div"); d.className="bigcheck"; d.innerHTML=`<div>${ICON.check}</div>`; document.body.appendChild(d);
    setTimeout(()=>d.remove(),1300); return;
  }
  const c=document.createElement("div"); c.className="celebrate";
  const colors=["#F6C945","#8E6DE0","#5CC48A","#F08AA8","#6AB0F5","#FF9F5A"];
  const n=plus()?70:40;
  for(let i=0;i<n;i++){
    const s=document.createElement("i"); const round=i%4===0, w=round?9:7+Math.random()*6;
    s.className="cf"; s.style.cssText=`left:${Math.random()*100}vw;width:${w}px;height:${round?w:w*1.7}px;border-radius:${round?"50%":"2px"};background:${pick(colors)};`+
      `--dx:${((Math.random()*2-1)*16).toFixed(1)}vw;--rot:${Math.round((Math.random()*2-1)*900)}deg;--flip:${Math.round(360+Math.random()*720)}deg;`+
      `animation-duration:${(1.9+Math.random()*1.3).toFixed(2)}s;animation-delay:${(Math.random()*.35).toFixed(2)}s`;
    c.appendChild(s);
  }
  document.body.appendChild(c); setTimeout(()=>c.remove(),3800);
}
// Pizarra baja: ajuste de la clase; dentro de una actividad, su botón la cambia solo mientras se está en ella (no se guarda)
function lowOn(g){ if(!g) return false; return S.curAct&&S.lowOv!=null?S.lowOv:!!g.low; }
function lowBtn(){ const g=S.groupId&&byId(DB.groups,S.groupId); if(!g||!S.curAct||!inStudent()) return "";
  const on=lowOn(g); return `<button class="iconbtn lowbtn ${on?"on":""}" data-lowbtn aria-pressed="${on}" aria-label="Pizarra baja en esta actividad" title="Pizarra baja en esta actividad">${ICON.lower}</button>`; }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-lowbtn]"); if(!b) return;
  const g=byId(DB.groups,S.groupId); if(!g||!S.curAct) return;
  const on=!lowOn(g); S.lowOv=on; applyLook();
  b.classList.toggle("on",on); b.setAttribute("aria-pressed",on);
  toast(on?"Pizarra baja activada en esta actividad":"Pizarra baja desactivada en esta actividad"); });
function applyLook(){
  const st=inStudent()?student():null;
  document.body.classList.toggle("grande", !!(st && st.helps && st.helps.grande));
  document.body.classList.toggle("sensible", !!sensible());
  document.body.classList.toggle("plus", plus());
  const g=S.groupId&&DB.groups.find(x=>x.id===S.groupId);
  document.body.classList.toggle("low", lowOn(g));   // «Pizarra baja»: lo que toca el alumno, en la mitad inferior
}
function topBar(title,back,right=""){
  const st=inStudent()?student():null;
  return `<div class="top">
    ${back?`<button class="iconbtn" data-back aria-label="Volver">${ICON.back}</button>`:""}
    <h1>${(()=>{ const k=String(title).indexOf(" · "); return `<span class="tt">${k>0?`<small class="crumb">${title.slice(0,k)}</small><span class="ttl">${title.slice(k+3)}</span>`:`<span class="ttl">${title}</span>`}</span>`; })()}${lowBtn()}</h1>
    ${st?`<div class="who"><span class="av">${avIcon(st.avatar)}</span><span class="nm">${esc(st.name)}</span></div>`:""}
    ${right}
  </div>`;
}
function bindBack(fn){ const b=app.querySelector("[data-back]"); if(b) b.onclick=()=>{ NAV_DIR="back"; fn(); }; }
// Dibujo de una palabra: pictograma si está activado y descargado; si no, emoji
function hasImg(word){ return PICTO.has(word) && (DB.settings.pictos!=="emoji" || (DB.settings.ownImages||[]).includes(word)); }
function pic(word,emoji,cls="emoji"){
  if(hasImg(word)) return `<img class="${cls.replace(/\bemoji\b/,"picto")}" src="${PICTO.urls[word]}" alt="${esc(word)}" draggable="false">`;
  return `<span class="${cls}" role="img" aria-label="${esc(word)}">${emoji||""}</span>`;
}
function dots(i,n){ return `<div class="progress-dots" role="progressbar" aria-label="Progreso de la ronda" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}">${Array.from({length:n},(_,k)=>`<span class="${k<i?"on":k===i?"cur":""}"></span>`).join("")}</div>`; }

function toggleFullscreen(){
  try{
    if(document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>toast("Este navegador no permite pantalla completa aquí"));
  }catch(e){}
}
// Pizarra: si hay otro dedo (o la palma) apoyado, los toques no cuentan; tampoco los toques dobles muy seguidos en el mismo sitio
let touchesDown=0, ignoreUntil=0, lastClick={t:0,x:-99,y:-99};
document.addEventListener("pointerdown",e=>{ if(e.pointerType==="touch"){ touchesDown++; if(!e.isPrimary||touchesDown>1) ignoreUntil=Date.now()+500; } },true);
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,e=>{ if(e.pointerType==="touch") touchesDown=Math.max(0,touchesDown-1); },true));
document.addEventListener("click",e=>{ const now=Date.now();
  const dbl=now-lastClick.t<350&&Math.abs(e.clientX-lastClick.x)<30&&Math.abs(e.clientY-lastClick.y)<30&&e.target.closest(".opt,.btn,.tile,.piece,.slot,.turn")&&!e.target.closest(".g-arr");   // las flechas del robot sí se pulsan seguidas
  if(now<ignoreUntil||dbl){ e.stopImmediatePropagation(); e.preventDefault(); return; }
  lastClick={t:now,x:e.clientX,y:e.clientY}; },true);
// Pizarra: una pulsación larga equivale al botón derecho; no abrir menús ni arrastrar imágenes (salvo en campos de texto)
document.addEventListener("contextmenu",e=>{ if(!e.target.closest("input,textarea,select,#report")) e.preventDefault(); });
document.addEventListener("dragstart",e=>{ if(!e.target.closest("input,textarea")) e.preventDefault(); });
// Si nadie toca la pantalla durante un rato, vuelve a «¿Quién eres?» para que el siguiente no juegue con el nombre del anterior
let lastTouch=Date.now();
["pointerdown","keydown"].forEach(t=>document.addEventListener(t,()=>{ lastTouch=Date.now(); },true));
setInterval(()=>{ const m=DB&&DB.settings?(DB.settings.idleMin??5):5; if(!m||!S.studentId||S.teacherId) return;
  if(Date.now()-lastTouch<m*60000) return;
  lastTouch=Date.now(); try{ speechSynthesis.cancel(); }catch(e){} flushPending(); S.turns=null; screenStudents(); },15000);
document.addEventListener("fullscreenchange",()=>{ const b=document.querySelector("[data-fs]"); if(b) b.innerHTML=document.fullscreenElement?ICON.shrink:ICON.expand; });

/* Desplegables propios: los nativos sacan de pantalla completa en algunos navegadores */
function enhanceSelect(sel){
  if(sel.dataset.enh) return; sel.dataset.enh="1";
  const b=document.createElement("button"); b.type="button"; b.className="cselect "+(sel.className||"");
  const paint=()=>{ const o=sel.options[sel.selectedIndex]; b.innerHTML=`<span>${esc(o?o.text:"")}</span>${ICON.chevron}`; };
  paint(); sel.style.display="none"; sel.after(b);
  b.onclick=e=>{
    e.preventDefault();
    const opts=[...sel.options];
    const bg=document.createElement("div"); bg.className="cs-bg";
    bg.innerHTML=`<div class="cs-list" role="listbox">${opts.map((o,i)=>`<button type="button" data-i="${i}" class="${i===sel.selectedIndex?"on":""}">${esc(o.text)}</button>`).join("")}</div>`;
    document.body.appendChild(bg);
    const list=bg.firstElementChild; const r=b.getBoundingClientRect();
    const below=window.innerHeight-r.bottom; list.style.minWidth=r.width+"px";
    list.style.left=Math.min(r.left,window.innerWidth-list.offsetWidth-8)+"px";
    if(below>list.offsetHeight+8||below>window.innerHeight/2) list.style.top=(r.bottom+4)+"px"; else list.style.bottom=(window.innerHeight-r.top+4)+"px";
    bg.onclick=ev=>{ const t=ev.target.closest("[data-i]"); if(t){ sel.selectedIndex=+t.dataset.i; paint(); sel.dispatchEvent(new Event("change",{bubbles:true})); } bg.remove(); };
  };
  new MutationObserver(paint).observe(sel,{attributes:true,childList:true});
}
new MutationObserver(()=>document.querySelectorAll("select:not([data-enh])").forEach(enhanceSelect)).observe(document.body,{childList:true,subtree:true});

/* Puerta con PIN (cualquier docente) */
function pinGate(title,onOk){
  if(!DB.teachers.length) return onOk();
  let pin="";
  modal(`<h3 style="text-align:center">${esc(title)}</h3><div class="pin-dots">${"<span></span>".repeat(4)}</div>
    <div class="keypad">${[1,2,3,4,5,6,7,8,9,"⌫",0,"✕"].map(k=>`<button data-k="${k}">${k}</button>`).join("")}</div>`,(m,close)=>{
    const dd=m.querySelectorAll(".pin-dots span"); const paint=()=>dd.forEach((d,i)=>d.classList.toggle("on",i<pin.length));
    m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{
      const k=b.dataset.k; if(k==="✕") return close(); if(k==="⌫"){pin=pin.slice(0,-1);paint();return;}
      pin+=k; paint();
      if(pin.length===4){ const t=DB.teachers.find(x=>x.pin===pin); if(t){close();onOk(t);} else {toast("PIN incorrecto");pin="";setTimeout(paint,200);} }
    });
  });
}

