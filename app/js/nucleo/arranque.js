/* Lectoescritura · Arranque: service worker, pantalla de bienvenida y carga de los datos.
   Parte del núcleo de la app (js/nucleo/): los archivos se cargan en el orden de index.html y comparten
   las mismas variables y funciones globales. */
/* =========================================================
   ARRANQUE
   ========================================================= */
if("serviceWorker" in navigator && (location.protocol==="https:"||/^(localhost|127\.0\.0\.1)$/.test(location.hostname))){ navigator.serviceWorker.register("sw.js").catch(()=>{});
  // cuando la app ya está a la vista, se terminan de guardar los dibujos para usarlos sin conexión
  setTimeout(()=>navigator.serviceWorker.ready.then(r=>r.active&&r.active.postMessage("guardar-dibujos")).catch(()=>{}),4000); }
if(DESKTOP && DESKTOP.onCloseRequest){
  DESKTOP.onCloseRequest(()=>{
    if(DB.settings.lock) pinGate("Para cerrar la aplicación, PIN de docente",()=>DESKTOP.confirmClose());
    else DESKTOP.confirmClose();
  });
}
// Pedir al navegador que no borre los datos aunque falte espacio
try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persisted().then(p=>{ if(!p) navigator.storage.persist(); }); }catch(e){}
// Pantalla de bienvenida al abrir la app (se quita sola en cuanto todo está listo, o al tocarla)
const SPLASH=(()=>{ const d=document.createElement("div"); d.className="splash"+(sensible()?" calm":""); d.setAttribute("aria-hidden","true"); const t0=Date.now();
  d.innerHTML=`<div class="sp-in"><img class="sp-icon" src="icon.svg" alt=""><div class="sp-name">Lectoescritura</div><div class="sp-sub">Leer · Escuchar · Escribir · Matemáticas · Geometría</div>
    ${sensible()?"":`<div class="sp-masc">${["escucha","lectura","escritura","mates","geo"].map(a=>`<img src="img/mascotas/${a}-normal.svg" alt="">`).join("")}</div>`}</div>`;
  document.body.appendChild(d);
  const hide=()=>{ if(d.classList.contains("out")) return; d.classList.add("out"); setTimeout(()=>d.remove(),calmMotion()?0:500); };
  d.onclick=hide; return { done:()=>setTimeout(hide,Math.max(0,1300-(Date.now()-t0))) }; })();
Promise.all([AUDIO.init(),PICTO.init(),initRecords(),initRecent()]).finally(()=>{ SPLASH.done();
  // los pictogramas incluidos en la app mandan, salvo que el docente haya elegido otro o puesto una foto
  for(const w in PICTO.BUILTIN) if(!(DB.settings.ownImages||[]).includes(w)&&!(DB.settings.pickedPictos||{})[w]) PICTO.urls[w]=PICTO.BUILTIN[w];
  screenGroups(); autoBackup(); });
