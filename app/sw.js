// Permite usar la app sin conexión una vez abierta (tablet / PC con la versión web)
const CACHE = "lectoescritura-v82";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./css/estilos.css",
  "./js/banco.js", "./js/contenidos.js", "./js/trazos.js", "./js/medios.js", "./js/tonica.js", "./js/mates.js", "./js/geometria.js", "./js/geometria2.js", "./js/geometria3.js", "./js/nuevas.js", "./js/nuevas2.js", "./js/nuevas3.js", "./js/iconos.js", "./js/app.js",
  "./fonts/andika.woff2", "./fonts/andika-bold.woff2", "./fonts/playwrite-es.woff2", "./fonts/inter-400.woff2", "./fonts/inter-600.woff2", "./fonts/inter-700.woff2",
  "./pictos/barra.png", "./pictos/arcoiris.png", "./pictos/tacon.png", "./pictos/satelite.png", "./pictos/ponerse.png", "./pictos/angulo.png", "./pictos/dalmata.png", "./pictos/telon.png", "./pictos/mastil.png", "./pictos/totem.png", "./pictos/crater.png", ...["el","la","los","las","un","una","en","por","con","al","se"].map(k => `./pictos/fn-${k}.svg`), "./img/colegio.svg", ...["a-button-blood-type.svg", "abacus.svg", "anchor.svg", "ant.svg", "artist-palette.svg", "balance-scale.svg", "bar-chart.svg", "basket.svg", "black-nib.svg", "blue-square.svg", "brick.svg", "bullseye.svg", "butterfly.svg", "card-index-dividers.svg", "chart-increasing.svg", "chequered-flag.svg", "clapper-board.svg", "clapping-hands.svg", "clipboard.svg", "closed-book.svg", "coin.svg", "compass.svg", "cookie.svg", "counterclockwise-arrows-button.svg", "crayon.svg", "crescent-moon.svg", "deciduous-tree.svg", "detective.svg", "ear.svg", "egg.svg", "eyes.svg", "framed-picture.svg", "gem-stone.svg", "green-square.svg", "headphone.svg", "heavy-equals-sign.svg", "hollow-red-circle.svg", "ice.svg", "input-latin-letters.svg", "input-latin-lowercase.svg", "input-latin-uppercase.svg", "input-numbers.svg", "joker.svg", "label.svg", "lady-beetle.svg", "large-blue-diamond.svg", "link.svg", "linked-paperclips.svg", "lion.svg", "loudspeaker.svg", "magnifying-glass-tilted-left.svg", "magnifying-glass-tilted-right.svg", "man-with-bunny-ears.svg", "memo.svg", "musical-note.svg", "nine-oclock.svg", "one-oclock.svg", "open-book.svg", "package.svg", "page-facing-up.svg", "page-with-curl.svg", "pen.svg", "pencil.svg", "person-raising-hand.svg", "pizza.svg", "plus.svg", "puzzle-piece.svg", "railway-track.svg", "rainbow.svg", "red-apple.svg", "red-question-mark.svg", "red-triangle-pointed-down.svg", "red-triangle.svg", "repeat-button.svg", "robot.svg", "rocket.svg", "round-pushpin.svg", "school.svg", "scissors.svg", "shopping-cart.svg", "shuffle-tracks-button.svg", "speaking-head.svg", "sponge.svg", "star.svg", "straight-ruler.svg", "studio-microphone.svg", "sunflower.svg", "thinking-face.svg", "thread.svg", "three-oclock.svg", "triangular-ruler.svg", "trophy.svg", "tropical-fish.svg", "vertical-traffic-light.svg", "wavy-dash.svg", "world-map.svg", "writing-hand.svg"].map(f => `./img/emoji/${f}`)];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Red primero (para recibir las actualizaciones), pero si la red tarda más de 4 s o falla, se usa la copia guardada
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(new Promise(resolve => {
    let done = false;
    const fromCache = () => caches.match(e.request, { ignoreSearch: true });
    const timer = setTimeout(() => fromCache().then(c => { if (c && !done) { done = true; resolve(c); } }), 4000);
    // «no-cache»: se pregunta siempre al servidor si hay versión nueva (si no, GitHub deja usar la copia del navegador
    // hasta 10 minutos y los cambios recién publicados no llegaban al recargar)
    const req = e.request.mode === "navigate" ? new Request(e.request.url, { cache: "no-cache" }) : new Request(e.request, { cache: "no-cache" });
    fetch(req).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); if (!done) { done = true; clearTimeout(timer); resolve(r); } return; }
      // Si el servidor responde con error (p. ej. la web ya no existe: 404), se sigue usando la copia guardada
      fromCache().then(c => { if (!done) { done = true; clearTimeout(timer); resolve(c || r); } });
    }).catch(() => fromCache().then(c => { if (!done) { done = true; clearTimeout(timer); resolve(c || Response.error()); } }));
  }));
});
