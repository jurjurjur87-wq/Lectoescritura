/* Lectoescritura · Datos: lo que se guarda en este equipo (docentes, clases, alumnado, registros y ajustes).
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
"use strict";
/* =========================================================
   DATOS (se guardan en este equipo)
   ========================================================= */
const LS_KEY = "lectoescritura.v1";
const DEFAULT_SETTINGS = {celebration:"confeti", praise:true, look:"plus", pictos:"auto", ownImages:[], lock:false, fixedGroup:null, lastBackup:null, lastAutoBackup:null};
function blankDB(){ return {version:1,teachers:[],groups:[],students:[],records:[],custom:{words:[],phrases:[]},settings:Object.assign({},DEFAULT_SETTINGS)}; }
function loadDB(){
  try{ const s=localStorage.getItem(LS_KEY); if(s){ const d=JSON.parse(s); const r=Object.assign(blankDB(),d); r.settings=Object.assign({},DEFAULT_SETTINGS,d.settings||{}); if(d.settings&&d.settings.sensible&&!d.settings.look) r.settings.look="sensible"; delete r.settings.sensible;
      if(!r.settings.pv){ r.settings.pictos="auto"; r.settings.pv=2; }   // los pictogramas pasan a usarse solos si están descargados
      return r; } }catch(e){}
  return blankDB();
}
let DB = loadDB();
DB.custom = Object.assign({words:[],phrases:[]}, DB.custom||{});
const lvlOf = (st,area)=> (st.cfg&&st.cfg[area]) || 1;
// Un alumno tiene su clase principal (group) y puede estar también en otras (extra), por ejemplo en PT.
// Es el mismo alumno: comparte niveles, ayudas y progreso en todas sus clases.
const inGroup=(s,gid)=>s.group===gid||(s.extra||[]).includes(gid);
const classesOf=s=>[s.group,...(s.extra||[])].map(id=>byId(DB.groups,id)).filter(Boolean);
// Niveles y tipo de letra por clase: en su clase principal están en cfg; en las demás, en cfgBy[clase]
const cfgFor=(s,gid)=>(gid&&gid!==s.group&&s.cfgBy&&s.cfgBy[gid])||s.cfg;
function setCfg(s,gid,cfg){ if(!gid||gid===s.group) s.cfg=cfg; else { s.cfgBy=s.cfgBy||{}; s.cfgBy[gid]=cfg; } }
const viewIn=(s,gid)=>Object.assign({},s,{cfg:cfgFor(s,gid)});        // el alumno tal como está en una clase
// cambia la clase principal sin perder los niveles de cada clase
function rehome(s,newHome){ if(newHome===s.group) return; const by=Object.assign({},s.cfgBy||{});
  by[s.group]=s.cfg; s.cfg=by[newHome]||s.cfg; delete by[newHome]; s.group=newHome; s.extra=(s.extra||[]).filter(x=>x!==newHome); s.cfgBy=by; }
/* Palabras y frases propias del docente: se añaden a las listas comunes */
function applyCustom(){
  for(let i=WORDS.length-1;i>=0;i--) if(WORDS[i].c) WORDS.splice(i,1);
  for(let i=PHRASES.length-1;i>=0;i--) if(PHRASES[i].c) PHRASES.splice(i,1);
  DB.custom.words.filter(w=>w.on!==false).forEach(w=>WORDS.push({w:w.w,s:w.s,e:w.e||"🖼️",c:true}));
  DB.custom.phrases.filter(f=>f.on!==false).forEach(f=>PHRASES.push({t:f.t,e:f.e||"🖼️",k:f.k,c:true}));
}
applyCustom();
let storageOK = true;
/* Los registros de progreso van a IndexedDB (sin el límite de ~5 MB de localStorage) y se guardan de uno en uno.
   El resto (docentes, clases, alumnado, ajustes) sigue en localStorage. Si IndexedDB falla, todo sigue en localStorage. */
const REC={ok:false, persisted:new Set()};
async function initRecords(){
  try{
    const rows=await IDB.values("records");
    const fromLS=DB.records||[];
    if(fromLS.length){                                    // paso único: lo que había en localStorage se traslada
      const have=new Set(rows.map(r=>r.id)); const add=fromLS.filter(r=>r&&r.id&&!have.has(r.id));
      if(add.length) await IDB.putMany("records",add.map(r=>[r.id,r]));
      rows.push(...add);
    }
    rows.sort((a,b)=>a.t-b.t);
    const home={}; DB.students.forEach(st=>home[st.id]=st.group); const fix=rows.filter(r=>!r.g&&home[r.st]);
    if(fix.length){ fix.forEach(r=>r.g=home[r.st]); await IDB.putMany("records",fix.map(r=>[r.id,r])); }
    DB.records=rows; REC.persisted=new Set(rows.map(r=>r.id)); REC.ok=true;
    save();                                               // localStorage queda solo con lo ligero
  }catch(e){ REC.ok=false; }
}
function syncRecords(){
  const recs=DB.records; const fresh=[];
  for(let i=recs.length-1;i>=0&&!REC.persisted.has(recs[i].id);i--) fresh.push(recs[i]);
  if(recs.length-fresh.length!==REC.persisted.size){       // se han borrado registros (alumno, clase o todo): se reescribe
    REC.persisted=new Set(recs.map(r=>r.id));
    IDB.replaceAll("records",recs.map(r=>[r.id,r])).catch(()=>toast("No se ha podido guardar el progreso"));
    return;
  }
  if(!fresh.length) return;
  fresh.forEach(r=>REC.persisted.add(r.id));
  IDB.putMany("records",fresh.map(r=>[r.id,r])).catch(()=>{ fresh.forEach(r=>REC.persisted.delete(r.id)); toast("No se ha podido guardar el progreso"); });
}
function save(){
  try{ localStorage.setItem(LS_KEY,JSON.stringify(REC.ok?Object.assign({},DB,{records:[]}):DB)); storageOK=true; }
  catch(e){ if(storageOK) toast("No se ha podido guardar en este equipo"); storageOK=false; }
  if(REC.ok) syncRecords();
}
const uid = ()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const byId = (arr,id)=>arr.find(x=>x.id===id);
const shuffle = a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick = a=>a[Math.floor(Math.random()*a.length)];
const esc = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const stripAcc = s=>s.toLowerCase().replace(/[áàä]/g,"a").replace(/[éèë]/g,"e").replace(/[íìï]/g,"i").replace(/[óòö]/g,"o").replace(/[úùü]/g,"u");
const wordOf = w=>WORDS.find(x=>x.w===w);

function defaultCfg(){ return {lectura:1,escritura:1,escucha:1,mates:1,geo:1,font:(DB&&DB.settings&&DB.settings.font)||"cursiva"}; }   // letra general: escolar por defecto
function defaultHelps(){ return {grande:false,tol:"media",lenta:false,calma:false,picto:true,pista:true,ronda:6}; }

/* Estado de la sesión */
const S = {groupId:null, studentId:null, demo:false, demoLevels:null, teacherId:null, tTab:"grupos", tGroup:null, tStudent:null};
function student(){
  if(S.demo){
    const g=byId(DB.groups,S.groupId);
    const d={id:"demo",name:"Toda la clase",avatar:"👩‍🏫",cfg:Object.assign(defaultCfg(),g?g.defaults:{}),helps:defaultHelps(),letters:null};
    if(S.demoLevels) Object.assign(d.cfg,S.demoLevels);
    return d;
  }
  const s=byId(DB.students,S.studentId);
  return s&&S.groupId&&S.groupId!==s.group&&s.cfgBy&&s.cfgBy[S.groupId] ? viewIn(s,S.groupId) : s;
}
const inStudent = ()=>!!(S.studentId||S.demo);
function enabledLetters(st){ return (st.letters && st.letters.length) ? st.letters : LETTERS; }
function fontOf(st){ return FONTS[st.cfg.font]||FONTS[DB.settings.font||"cursiva"]; }
function show(st,text){ return fontOf(st).transform(text); }
// Texto para mostrar: en letra escolar se dibuja con los mismos trazos que se enseñan
function txt(st,text){ const t=show(st,text); return st.cfg.font==="cursiva" ? ESCOLAR.html(t) : esc(t); }
function sensible(){ return DB.settings.look==="sensible" || !!(inStudent() && student() && student().helps.calma); }
function plus(){ return DB.settings.look==="plus" && !sensible(); }

/* Ejercicio en curso: si se abandona sin terminarlo bien, se guarda como fallo */
function startPending(info){ flushPending(); S.pending=Object.assign({tries:0,touched:false,t0:performance.now()},info); }
function flushPending(){
  const p=S.pending; S.pending=null;
  if(!p||S.demo||!S.studentId) return;
  const tries=p.getTries?p.getTries():p.tries;
  if(!(tries>0||p.touched)) return;
  const item=p.ref?p.ref.key:p.item; if(!item) return;
  // el abandono cuenta como un intento más, además de los avisos recibidos
  DB.records.push({id:uid(),st:S.studentId,g:S.groupId,t:Date.now(),area:p.area,lvl:p.lvl,act:p.act,item,tries:tries+1,acc:0,ms:Math.round(performance.now()-p.t0),fail:true});
  save();
}
window.addEventListener("pagehide",flushPending);
function record(area,lvl,item,tries,acc,ms,act){
  S.pending=null;
  if(S.demo) return;
  DB.records.push({id:uid(),st:S.studentId,g:S.groupId,t:Date.now(),area,lvl,act,item,tries,acc:Math.round(acc),ms:Math.round(ms)});
  save();
}

