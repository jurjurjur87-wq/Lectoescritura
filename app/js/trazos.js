"use strict";
/* =========================================================
   TRAZOS DE LAS LETRAS (imprenta y mayúsculas)
   Cada letra es una lista de trazos en el orden en que se escriben.
   Cada trazo es una lista de puntos en la dirección correcta.
   Unidades: 0 = línea superior, 50 = línea media, 100 = línea base,
   140 = línea inferior (letras con palo hacia abajo).
   ========================================================= */
const TRAZOS = (() => {
  const P = (...pts) => pts;                                     // polilínea
  const arc = (cx, cy, rx, ry, a0, a1) => {                      // ángulos en grados (0 = derecha, 90 = abajo)
    const n = Math.max(6, Math.ceil(Math.abs(a1 - a0) / 5)), out = [];
    for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
    return out;
  };
  const S = (...parts) => parts.flat();                          // une partes en un trazo
  const dot = (x, y) => [[x, y]];

  const low = {
    a: { w: 50, s: [arc(25, 75, 25, 25, -40, -400), P([50, 50], [50, 100])] },
    b: { w: 50, s: [P([0, 0], [0, 100]), arc(25, 75, 25, 25, 180, 540)] },
    c: { w: 45, s: [arc(25, 75, 25, 25, -45, -315)] },
    d: { w: 50, s: [arc(25, 75, 25, 25, -40, -400), P([50, 0], [50, 100])] },
    e: { w: 50, s: [S(P([2, 75], [50, 75]), arc(25, 75, 25, 25, 0, -315))] },
    f: { w: 44, s: [S(arc(36, 16, 14, 14, -30, -180), P([22, 16], [22, 100])), P([8, 50], [38, 50])] },
    g: { w: 50, s: [arc(25, 75, 25, 25, -40, -400), S(P([50, 50], [50, 118]), arc(29, 118, 21, 21, 0, 165))] },
    h: { w: 44, s: [P([0, 0], [0, 100]), S(arc(22, 72, 22, 22, 180, 360), P([44, 72], [44, 100]))] },
    i: { w: 0, s: [P([0, 50], [0, 100]), dot(0, 28)] },
    j: { w: 36, s: [S(P([36, 50], [36, 120]), arc(18, 120, 18, 18, 0, 170)), dot(36, 28)] },
    k: { w: 42, s: [P([0, 0], [0, 100]), P([40, 50], [2, 78], [42, 100])] },
    l: { w: 0, s: [P([0, 0], [0, 100])] },
    m: { w: 64, s: [P([0, 50], [0, 100]), S(arc(16, 68, 16, 16, 180, 360), P([32, 68], [32, 100])), S(arc(48, 68, 16, 16, 180, 360), P([64, 68], [64, 100]))] },
    n: { w: 44, s: [P([0, 50], [0, 100]), S(arc(22, 70, 22, 22, 180, 360), P([44, 70], [44, 100]))] },
    o: { w: 50, s: [arc(25, 75, 25, 25, -90, -450)] },
    p: { w: 50, s: [P([0, 50], [0, 140]), arc(25, 75, 25, 25, 180, 540)] },
    q: { w: 50, s: [arc(25, 75, 25, 25, -40, -400), P([50, 50], [50, 140])] },
    r: { w: 34, s: [P([0, 50], [0, 100]), arc(20, 72, 20, 20, 180, 305)] },
    s: { w: 38, s: [S(arc(23, 62, 14, 12, -25, -270), arc(23, 87, 15, 13, -90, 155))] },
    t: { w: 32, s: [S(P([15, 18], [15, 88]), arc(27, 88, 12, 12, 180, 90)), P([2, 50], [32, 50])] },
    u: { w: 44, s: [S(P([0, 50], [0, 78]), arc(22, 78, 22, 22, 180, 0), P([44, 78], [44, 50])), P([44, 50], [44, 100])] },
    v: { w: 44, s: [P([0, 50], [22, 100], [44, 50])] },
    w: { w: 60, s: [P([0, 50], [14, 100], [30, 62], [46, 100], [60, 50])] },
    x: { w: 42, s: [P([0, 50], [42, 100]), P([42, 50], [0, 100])] },
    y: { w: 44, s: [P([0, 50], [25, 98]), P([44, 50], [12, 140])] },
    z: { w: 44, s: [P([0, 50], [42, 50], [0, 100], [44, 100])] },
  };
  low["ñ"] = { w: 44, s: [...low.n.s, P([6, 38], [12, 32], [18, 32], [26, 37], [32, 37], [38, 31])] };

  const up = {
    A: { w: 70, s: [P([35, 0], [0, 100]), P([35, 0], [70, 100]), P([13, 64], [57, 64])] },
    B: { w: 54, s: [P([0, 0], [0, 100]), S(P([0, 0], [26, 0]), arc(26, 24, 22, 24, -90, 90), P([26, 48], [0, 48])), S(P([0, 48], [30, 48]), arc(30, 74, 24, 26, -90, 90), P([30, 100], [0, 100]))] },
    C: { w: 86, s: [arc(48, 50, 48, 50, -40, -320)] },
    D: { w: 66, s: [P([0, 0], [0, 100]), S(P([0, 0], [22, 0]), arc(22, 50, 44, 50, -90, 90), P([22, 100], [0, 100]))] },
    E: { w: 54, s: [P([0, 0], [0, 100]), P([0, 0], [54, 0]), P([0, 50], [44, 50]), P([0, 100], [54, 100])] },
    F: { w: 54, s: [P([0, 0], [0, 100]), P([0, 0], [54, 0]), P([0, 50], [44, 50])] },
    G: { w: 96, s: [arc(48, 50, 48, 50, -40, -360), P([58, 50], [96, 50])] },
    H: { w: 64, s: [P([0, 0], [0, 100]), P([64, 0], [64, 100]), P([0, 50], [64, 50])] },
    I: { w: 0, s: [P([0, 0], [0, 100])] },
    J: { w: 44, s: [S(P([44, 0], [44, 74]), arc(22, 74, 22, 26, 0, 180))] },
    K: { w: 58, s: [P([0, 0], [0, 100]), P([56, 0], [2, 56]), P([20, 40], [58, 100])] },
    L: { w: 50, s: [P([0, 0], [0, 100], [50, 100])] },
    M: { w: 80, s: [P([0, 100], [0, 0], [40, 70], [80, 0], [80, 100])] },
    N: { w: 64, s: [P([0, 100], [0, 0], [64, 100], [64, 0])] },
    O: { w: 96, s: [arc(48, 50, 48, 50, -90, -450)] },
    P: { w: 52, s: [P([0, 0], [0, 100]), S(P([0, 0], [28, 0]), arc(28, 26, 24, 26, -90, 90), P([28, 52], [0, 52]))] },
    Q: { w: 96, s: [arc(48, 50, 48, 50, -90, -450), P([56, 72], [92, 104])] },
    R: { w: 58, s: [P([0, 0], [0, 100]), S(P([0, 0], [28, 0]), arc(28, 26, 24, 26, -90, 90), P([28, 52], [0, 52])), P([24, 52], [58, 100])] },
    S: { w: 60, s: [S(arc(30, 25, 26, 25, -25, -270), arc(30, 74, 30, 26, -90, 150))] },
    T: { w: 64, s: [P([0, 0], [64, 0]), P([32, 0], [32, 100])] },
    U: { w: 64, s: [S(P([0, 0], [0, 62]), arc(32, 62, 32, 38, 180, 0), P([64, 62], [64, 0]))] },
    V: { w: 70, s: [P([0, 0], [35, 100], [70, 0])] },
    W: { w: 90, s: [P([0, 0], [22, 100], [45, 30], [68, 100], [90, 0])] },
    X: { w: 62, s: [P([0, 0], [62, 100]), P([62, 0], [0, 100])] },
    Y: { w: 64, s: [P([0, 0], [32, 50]), P([64, 0], [32, 50]), P([32, 50], [32, 100])] },
    Z: { w: 64, s: [P([0, 0], [62, 0], [0, 100], [64, 100])] },
  };
  up["Ñ"] = { w: 64, s: [...up.N.s, P([8, -14], [16, -21], [26, -21], [36, -15], [46, -15], [56, -22])] };

  const ACC = { "á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u", "Á": "A", "É": "E", "Í": "I", "Ó": "O", "Ú": "U" };
  function glyph(ch) {
    if (ch === " ") return { w: 30, s: [] };                         // espacio entre palabras
    if (low[ch]) return low[ch];
    if (up[ch]) return up[ch];
    if (ch === "ü" || ch === "Ü") {                                 // diéresis: dos puntos
      const g = glyph(ch === "ü" ? "u" : "U"), cx = g.w / 2, y = ch === "ü" ? 30 : -14;
      return { w: g.w, s: [...g.s, dot(cx - 9, y), dot(cx + 9, y)] };
    }
    const base = ACC[ch];
    if (!base) return null;
    const g = glyph(base), cx = g.w / 2, isUp = base === base.toUpperCase();
    let s = g.s;
    if (base === "i") s = [s[0]];                                   // la í no lleva punto
    const tilde = isUp ? P([cx + 9, -26], [cx - 4, -8]) : P([cx + 8, 24], [cx - 3, 40]);
    return { w: g.w, s: [...s, tilde] };
  }
  function supports(text) { return [...text].every(c => glyph(c)); }

  // Coloca el texto: devuelve los trazos ya desplazados y la caja que ocupan
  function layout(text, gap = 24) {
    let x = 0; const strokes = []; let minY = 0, maxY = 140, minX = Infinity, maxX = -Infinity;
    [...text].forEach((ch, i) => {
      const g = glyph(ch); if (!g) return;
      g.s.forEach(st => {
        const pts = st.map(([px, py]) => [px + x, py]);
        pts.forEach(([px, py]) => { minY = Math.min(minY, py); maxY = Math.max(maxY, py); minX = Math.min(minX, px); maxX = Math.max(maxX, px); });
        strokes.push({ pts, letter: i });
      });
      x += g.w + gap;
    });
    return { strokes, minX, maxX, minY, maxY };
  }
  return { glyph, supports, layout };
})();

/* =========================================================
   LETRA ESCOLAR (enlazada): minúsculas como trazos continuos
   Cada letra tiene: entrada (desde la línea base), cuerpo y salida.
   Las palabras se escriben de un solo trazo; los puntos, tildes y
   cruces se hacen al final.
   ========================================================= */
const ESCOLAR = (() => {
  // Minúsculas escolares: esqueleto de cada letra
  // recorrido en el orden en que se escribe. m: trazo principal; m2: segundo trazo (x);
  // x: trazos finales (puntos, tilde, rayas); lift: la letra siguiente empieza un trazo nuevo (q).
  const D = {"a":{"m":[[6.1,99.7],[10.8,94.1],[18.8,78.2],[23.5,73.8],[26.1,68.1],[29.8,62.6],[34.7,57.9],[41.9,54.7],[47.6,54.0],[53.0,54.8],[57.6,56.7],[61.8,60.6],[57.6,56.7],[54.7,55.3],[52.4,54.6],[45.9,54.2],[40.7,55.0],[36.3,56.9],[33.3,59.0],[29.4,63.2],[26.1,68.1],[24.1,72.8],[23.8,76.0],[24.6,83.8],[25.6,87.5],[29.2,93.4],[30.3,94.5],[34.9,97.2],[37.9,98.2],[41.3,98.7],[45.8,98.7],[49.5,98.1],[51.9,97.2],[56.6,94.4],[61.5,89.7],[64.9,87.4],[65.7,85.2],[66.3,80.1],[66.3,68.9],[65.7,63.8],[67.2,56.6],[65.7,63.6],[66.3,68.6],[66.3,80.0],[65.7,85.6],[66.8,93.3],[68.7,96.6],[71.2,98.5],[73.7,99.3],[76.0,99.2],[78.1,98.4],[82.4,94.5],[92.6,81.1]],"x":[]},"b":{"m":[[6.1,99.7],[11.2,93.6],[18.6,79.2],[23.1,75.0],[24.9,63.2],[25.8,61.7],[28.7,59.9],[30.0,57.9],[35.4,44.6],[38.5,34.4],[40.1,27.0],[40.0,19.1],[38.7,13.2],[37.1,10.3],[35.2,8.7],[33.2,8.2],[29.5,8.6],[27.4,9.9],[25.3,12.8],[24.0,19.6],[24.0,57.2],[24.8,63.0],[23.4,75.0],[24.6,78.7],[25.0,82.0],[27.2,88.6],[29.9,92.4],[34.9,97.0],[38.4,98.6],[41.8,99.4],[46.2,99.3],[49.4,98.5],[53.9,95.4],[58.1,90.5],[60.5,85.1],[61.2,80.0],[61.0,76.0],[59.6,73.6],[59.8,70.2],[59.0,65.8],[56.7,60.0],[53.4,56.3],[51.1,54.8],[47.4,54.6],[44.9,55.8],[44.0,57.8],[43.9,59.8],[45.9,64.8],[49.2,68.9],[53.7,72.6],[60.0,74.7],[63.0,78.8],[69.2,80.5],[74.4,79.5]],"x":[]},"c":{"m":[[5.4,100.0],[10.8,93.9],[18.8,77.2],[23.5,73.8],[26.1,66.3],[29.5,61.2],[34.9,56.7],[39.7,54.4],[44.2,53.6],[48.7,54.3],[52.9,56.7],[54.7,59.6],[56.5,60.7],[55.4,60.3],[52.9,56.7],[51.3,55.6],[48.7,54.3],[44.2,53.6],[39.7,54.4],[35.9,56.1],[29.5,61.2],[26.1,66.3],[24.2,70.8],[23.7,73.8],[24.0,80.4],[24.8,85.3],[26.1,88.5],[28.2,91.7],[31.4,94.8],[35.6,97.5],[39.4,99.0],[47.4,98.8],[54.8,95.7],[62.2,90.7],[67.8,84.3],[71.1,79.2],[72.3,78.6],[73.1,78.8]],"x":[]},"d":{"m":[[6.1,99.7],[11.1,93.6],[16.8,82.3],[20.4,76.5],[21.8,75.3],[24.5,74.2],[25.5,74.3],[26.4,75.7],[26.7,71.5],[29.5,65.9],[31.7,63.2],[35.6,59.0],[39.6,55.9],[42.2,54.8],[48.1,53.3],[51.0,53.3],[57.1,55.2],[63.6,59.8],[66.5,61.1],[63.6,59.8],[57.1,55.2],[51.1,53.3],[48.3,53.3],[42.3,54.8],[37.8,57.1],[34.3,60.3],[29.8,65.4],[26.6,72.1],[26.2,81.0],[28.1,87.6],[29.5,90.9],[35.2,97.0],[38.0,98.7],[43.6,99.7],[50.2,99.3],[53.2,98.5],[57.6,96.1],[66.8,87.4],[67.5,85.7],[68.3,79.5],[68.3,73.4],[67.1,62.7],[67.6,57.9],[67.6,11.0],[68.0,8.8],[67.6,11.8],[67.6,57.5],[67.1,62.7],[68.3,73.1],[68.3,79.8],[67.3,86.2],[66.3,88.3],[68.0,89.4],[69.2,92.7],[70.8,95.3],[72.9,97.2],[75.9,98.1],[79.8,97.8],[81.5,97.0],[85.3,93.5],[93.6,80.4]],"x":[]},"e":{"m":[[5.4,100.0],[6.6,97.6],[10.5,93.1],[18.2,78.2],[19.9,76.4],[22.4,75.1],[24.6,72.5],[26.9,72.0],[37.0,72.8],[45.9,71.8],[48.7,70.8],[51.6,67.8],[53.0,64.4],[53.5,60.8],[53.2,58.2],[52.2,56.1],[49.3,54.0],[46.9,53.2],[42.5,52.9],[39.2,53.7],[34.9,55.6],[31.4,58.2],[27.8,63.5],[23.9,73.8],[24.7,84.3],[25.5,86.7],[27.7,91.3],[32.0,95.4],[35.5,97.3],[41.4,98.4],[49.5,97.7],[55.3,96.0],[60.2,93.2],[66.8,87.4],[71.1,82.3],[72.4,80.1]],"x":[]},"f":{"m":[[5.4,100.0],[10.4,93.5],[18.9,77.2],[24.5,72.0],[25.3,68.9],[25.8,61.5],[26.9,59.6],[28.8,57.9],[30.4,55.2],[36.0,38.7],[37.5,31.0],[38.0,21.8],[37.2,14.8],[35.8,10.5],[33.2,7.7],[30.3,6.8],[27.2,7.4],[25.4,9.2],[23.9,12.5],[22.8,21.7],[22.8,44.1],[24.1,56.4],[25.8,60.8],[24.8,72.1],[25.3,76.6],[25.3,122.0],[24.7,130.8],[23.9,134.0],[21.8,139.0],[19.6,141.6],[17.2,142.6],[14.4,141.9],[11.6,139.6],[8.9,134.7],[8.1,132.3],[8.0,124.5],[10.0,117.9],[13.1,110.3],[18.9,101.6],[20.2,100.2],[24.5,97.4],[26.1,92.7],[30.9,90.3],[39.1,84.8],[43.3,81.4]],"x":[]},"g":{"m":[[6.7,99.7],[8.2,97.1],[12.0,92.8],[18.3,79.8],[19.5,78.3],[23.2,75.5],[26.9,66.8],[29.8,62.6],[33.7,58.7],[39.9,55.1],[46.7,53.9],[54.6,55.2],[62.4,60.9],[58.1,57.4],[54.0,54.9],[47.4,53.9],[40.5,54.9],[35.7,57.2],[30.3,62.0],[26.7,67.2],[24.4,72.2],[23.8,77.2],[25.0,84.4],[26.4,88.9],[28.8,93.1],[31.0,95.3],[35.8,98.2],[39.9,99.3],[46.3,99.3],[51.0,98.0],[55.1,95.8],[60.8,90.6],[64.5,88.1],[65.5,86.7],[66.3,81.4],[66.3,68.9],[65.6,63.3],[66.3,68.6],[66.3,81.1],[65.6,86.4],[66.5,90.7],[66.1,96.4],[66.3,129.2],[64.8,136.1],[62.4,140.1],[60.1,141.7],[57.1,141.8],[54.8,140.8],[53.0,138.6],[51.0,134.5],[50.3,131.5],[50.3,123.4],[51.1,119.7],[53.7,113.7],[60.6,101.6],[62.2,99.8],[65.5,97.6],[67.1,92.3],[72.3,89.2],[81.6,79.9],[83.1,79.1],[84.3,79.2]],"x":[]},"h":{"m":[[5.4,100.0],[6.1,98.6],[10.0,94.1],[16.2,81.8],[20.3,74.6],[22.3,73.3],[25.7,72.4],[26.7,73.0],[26.7,74.9],[28.5,64.5],[29.6,63.0],[33.3,60.2],[36.2,55.9],[37.0,53.7],[37.8,49.1],[42.5,35.0],[43.3,28.3],[43.3,22.5],[42.5,14.8],[40.5,9.9],[37.5,7.2],[35.3,6.7],[33.5,7.0],[31.9,7.7],[29.1,10.2],[27.1,14.6],[26.6,17.0],[26.0,26.2],[26.0,32.2],[26.6,37.8],[26.6,58.7],[28.2,64.5],[26.6,76.6],[26.6,97.1],[26.6,76.9],[28.3,64.6],[29.2,63.3],[32.8,60.6],[36.6,55.5],[38.1,54.9],[46.8,53.0],[50.3,53.2],[55.2,55.4],[59.4,59.9],[61.8,66.2],[62.4,70.0],[61.3,82.6],[62.2,88.7],[64.0,94.1],[66.7,96.9],[69.2,97.7],[71.3,97.7],[73.4,97.2],[75.7,95.8],[79.0,91.6],[86.9,79.5]],"x":[]},"i":{"m":[[5.4,100.0],[9.7,94.9],[18.6,78.8],[25.3,69.9],[26.2,67.9],[30.5,64.5],[31.8,55.8],[33.7,51.2],[31.8,55.8],[30.7,64.5],[32.4,69.2],[32.4,72.8],[31.7,76.0],[31.7,84.3],[32.4,87.2],[32.4,91.3],[34.3,95.2],[36.9,97.6],[38.8,98.4],[42.9,98.4],[46.2,97.5],[49.9,93.9],[58.7,79.5]],"x":[[[32.8,32.6]]]},"j":{"m":[[6.1,99.7],[11.5,92.4],[17.9,79.2],[24.4,67.8],[28.4,63.4],[29.2,57.3],[28.7,63.8],[29.8,68.0],[29.4,74.3],[29.8,84.5],[29.0,97.0],[29.8,101.6],[29.8,130.1],[27.6,138.1],[25.7,140.9],[23.9,142.4],[21.8,142.7],[18.6,141.4],[16.7,139.6],[14.2,134.4],[13.2,130.8],[13.1,125.5],[14.7,118.8],[16.6,113.2],[19.9,107.5],[24.3,100.8],[27.5,98.5],[28.7,97.1],[29.5,91.3],[30.0,90.2],[31.4,89.1],[34.7,87.5],[40.4,82.7]],"x":[[[29.4,33.5]]]},"k":{"m":[[6.1,99.7],[11.1,93.6],[16.2,83.4],[19.8,77.4],[21.3,76.0],[24.1,74.7],[25.7,74.6],[26.6,75.9],[26.6,67.0],[27.0,65.2],[31.0,61.7],[33.9,57.0],[38.1,47.2],[39.8,42.1],[42.3,29.6],[43.2,22.3],[41.7,14.4],[40.5,11.9],[38.2,9.5],[35.2,8.4],[32.3,8.6],[30.4,9.3],[28.2,11.4],[25.9,15.8],[25.3,19.0],[25.3,59.8],[26.6,66.0],[26.6,71.2],[26.3,72.9],[25.1,74.3],[26.3,75.4],[26.6,77.2],[25.3,83.7],[25.3,97.9],[25.3,82.7],[27.1,75.9],[28.5,74.9],[32.0,73.8],[33.7,72.7],[41.2,65.2],[47.3,60.4],[54.3,53.4],[47.3,60.4],[41.2,65.2],[33.7,72.7],[27.1,75.8],[26.6,77.9],[27.6,80.4],[30.3,81.4],[37.0,81.4],[43.2,82.4],[47.0,83.6],[50.0,85.3],[52.2,87.3],[59.0,97.1],[61.3,98.3],[64.4,98.6],[68.7,97.6],[70.8,95.9],[76.8,86.8],[80.8,79.8]],"x":[]},"l":{"m":[[6.4,100.0],[6.8,98.4],[11.3,93.3],[18.4,78.2],[19.3,77.0],[22.8,75.0],[25.6,69.5],[29.7,61.8],[32.1,58.7],[36.1,51.3],[38.5,45.2],[40.1,40.4],[41.3,36.2],[41.3,33.0],[42.6,27.2],[42.6,19.2],[41.2,13.1],[40.1,11.2],[37.8,8.8],[34.3,8.0],[30.4,8.8],[26.6,12.5],[24.8,17.9],[24.0,22.1],[24.0,40.0],[24.0,61.5],[24.0,74.0],[24.0,89.7],[24.7,94.2],[26.4,97.8],[27.9,99.1],[31.1,100.0],[34.0,100.0],[37.2,98.8],[41.1,95.2],[48.4,80.4]],"x":[]},"m":{"m":[[7.1,100.0],[9.0,98.1],[12.2,93.3],[19.9,77.2],[24.2,71.2],[29.3,62.2],[33.3,58.4],[34.9,57.7],[40.1,58.0],[42.2,59.9],[43.2,62.5],[43.3,66.3],[44.2,68.9],[43.3,73.7],[43.3,100.1],[43.3,73.7],[44.1,69.6],[45.2,68.2],[48.7,66.5],[55.1,59.7],[60.6,56.5],[66.3,56.5],[70.2,58.4],[73.1,61.5],[75.9,68.3],[75.3,72.8],[75.4,100.1],[75.3,72.8],[76.2,68.6],[80.4,66.2],[84.0,61.5],[90.4,56.7],[93.9,56.0],[98.1,56.5],[101.6,58.4],[105.2,62.8],[107.4,70.8],[107.4,92.0],[108.3,96.2],[109.3,97.8],[111.5,99.6],[114.7,100.6],[119.2,99.3],[122.5,94.6],[130.0,81.5],[130.5,81.0],[132.1,81.1]],"x":[]},"n":{"m":[[5.4,100.0],[6.8,96.8],[10.1,93.3],[24.0,66.0],[29.2,58.3],[35.3,54.2],[38.5,54.3],[41.7,56.4],[43.5,60.9],[44.0,65.1],[45.2,67.6],[44.6,71.2],[44.6,97.8],[44.6,71.2],[45.3,67.9],[49.4,65.0],[53.9,59.9],[58.3,56.1],[64.7,53.6],[69.6,54.2],[73.1,55.6],[77.6,59.6],[79.7,62.8],[80.5,70.5],[80.4,90.7],[81.5,94.9],[84.3,97.5],[87.5,98.4],[90.4,98.4],[93.6,97.1],[97.3,93.3],[104.8,79.5]],"x":[]},"\u00f1":{"m":[[7.4,99.9],[11.4,95.4],[21.3,75.5],[29.5,61.8],[31.7,59.3],[36.6,56.3],[40.1,56.6],[43.5,59.2],[45.1,64.3],[45.2,66.9],[46.5,69.8],[45.8,75.2],[45.9,100.0],[45.8,75.2],[46.7,69.8],[51.0,66.9],[55.4,61.8],[59.9,58.0],[64.7,56.1],[66.7,55.7],[70.8,56.3],[74.7,57.9],[78.5,61.4],[81.0,65.0],[81.8,72.6],[81.7,92.8],[82.6,96.7],[84.9,99.2],[88.8,100.5],[92.3,100.4],[94.9,99.2],[98.9,94.8],[106.1,81.6]],"x":[[[49.4,34.5],[52.9,31.2],[56.1,30.1],[60.3,30.7],[73.4,34.8],[78.2,34.2],[81.7,31.0]]]},"o":{"m":[[6.1,99.7],[11.5,92.4],[18.6,78.0],[20.9,76.2],[24.0,75.7],[24.5,73.0],[29.5,63.9],[33.6,59.1],[38.3,55.9],[41.0,54.8],[45.8,53.9],[49.0,53.8],[43.0,54.3],[39.9,55.1],[33.6,59.1],[28.8,64.8],[26.4,69.0],[24.1,74.8],[24.8,82.3],[26.8,88.0],[30.3,92.8],[35.7,97.1],[38.6,98.2],[42.8,98.7],[48.7,98.7],[51.7,98.1],[56.6,95.3],[61.5,90.2],[63.5,86.9],[64.7,83.3],[65.7,76.6],[64.7,68.5],[61.9,61.4],[59.5,59.5],[56.8,59.7],[55.7,60.9],[55.4,62.4],[55.5,65.3],[56.3,67.6],[59.1,71.2],[64.6,74.1],[66.6,77.8],[67.5,78.4],[70.6,78.8],[74.8,78.8],[77.9,78.2]],"x":[]},"p":{"m":[[5.4,100.0],[6.1,98.6],[9.1,95.6],[10.4,93.5],[17.8,78.7],[21.6,72.5],[24.0,69.8],[27.5,67.3],[28.1,65.7],[29.2,57.3],[28.2,65.1],[28.4,66.7],[29.7,70.0],[29.2,74.5],[29.2,139.0],[29.2,74.1],[29.8,69.3],[30.7,67.3],[34.9,64.7],[38.4,60.6],[41.2,58.3],[47.0,54.7],[49.5,54.1],[53.4,54.2],[56.5,55.0],[60.1,57.1],[61.9,58.8],[63.5,61.3],[65.0,67.3],[65.1,88.0],[65.8,92.8],[67.9,96.5],[70.9,98.1],[76.0,97.9],[79.1,96.2],[83.3,90.2],[88.8,79.8]],"x":[]},"q":{"m":[[5.4,100.0],[10.4,93.5],[18.3,78.2],[19.5,76.8],[22.4,75.0],[24.0,73.4],[26.3,68.4],[30.5,61.6],[34.7,57.6],[41.6,54.3],[46.9,53.6],[50.3,54.1],[55.4,56.1],[58.9,58.9],[56.0,56.5],[53.2,54.9],[46.5,53.6],[39.4,55.0],[34.8,57.5],[31.3,60.7],[26.3,68.4],[24.0,73.8],[24.7,78.0],[24.4,81.6],[25.5,84.0],[26.7,89.1],[28.0,91.3],[31.6,95.1],[34.2,97.1],[38.7,99.0],[42.8,99.7],[46.3,99.2],[52.2,97.0],[56.7,94.2],[61.0,89.7],[63.2,88.9],[64.7,89.3],[64.2,86.5],[65.4,81.3],[65.1,70.0],[64.4,64.4],[65.1,57.1],[64.4,64.1],[65.1,69.9],[65.4,81.8],[64.2,86.5],[65.1,91.7],[65.1,140.1]],"x":[[[66,120],[74,120]]],"lift":1},"r":{"m":[[5.4,100.0],[9.5,95.2],[12.4,90.7],[17.9,78.8],[24.4,66.7],[24.8,64.4],[27.0,60.3],[27.5,57.7],[28.3,56.4],[29.6,55.6],[31.4,55.4],[34.6,56.7],[46.2,56.1],[50.3,57.4],[52.1,59.0],[52.9,60.9],[52.9,64.4],[51.6,67.3],[51.5,69.6],[49.0,78.8],[49.0,90.1],[51.0,95.2],[53.5,97.2],[56.7,98.8],[62.8,99.0],[67.4,96.2],[69.8,92.6],[76.6,78.8]],"x":[]},"s":{"m":[[5.4,100.0],[9.4,95.2],[12.6,90.2],[19.2,76.7],[24.6,71.2],[34.9,57.7],[36.9,56.5],[38.5,56.3],[40.5,57.6],[49.1,67.1],[52.2,71.6],[54.1,76.7],[54.2,84.8],[53.8,87.1],[51.6,91.3],[47.4,95.8],[45.6,97.3],[41.9,98.7],[37.3,99.0],[33.5,98.2],[30.5,97.0],[26.5,94.4],[30.6,97.1],[35.3,98.7],[39.9,99.0],[43.5,98.2],[46.6,96.7],[50.0,93.3],[54.7,86.4],[59.8,83.6],[64.4,79.5]],"x":[]},"t":{"m":[[6.1,99.7],[11.4,93.1],[17.8,80.3],[25.1,69.1],[30.8,58.1],[34.8,54.7],[35.5,53.2],[36.9,44.7],[36.9,10.7],[36.9,44.3],[35.7,53.4],[36.9,59.0],[36.9,87.3],[38.1,93.4],[39.9,96.3],[44.6,98.8],[48.8,99.2],[54.0,97.9],[55.5,97.0],[58.6,93.9],[65.4,81.4]],"x":[[[21.8,37.5],[57.1,39.7]]]},"u":{"m":[[6.4,100.0],[6.6,98.8],[9.0,97.4],[11.4,93.6],[19.7,77.2],[22.4,74.4],[23.9,71.8],[28.3,68.4],[29.2,64.7],[29.8,55.7],[29.8,59.3],[28.5,67.6],[30.4,71.2],[30.4,85.9],[31.1,89.1],[34.6,94.6],[37.5,97.4],[40.7,99.1],[44.2,99.7],[47.8,99.4],[54.2,96.3],[60.6,90.1],[62.3,87.2],[66.4,84.1],[67.6,76.6],[67.6,55.0],[67.6,76.6],[66.6,84.0],[67.6,86.5],[68.5,92.3],[72.4,97.1],[77.2,98.7],[81.4,97.4],[86.8,92.0],[93.9,80.1]],"x":[]},"v":{"m":[[5.4,100.0],[9.5,95.2],[11.4,92.0],[21.3,72.1],[23.3,69.6],[24.8,65.7],[27.7,60.6],[31.4,56.7],[35.3,54.2],[40.1,54.5],[42.7,56.4],[44.0,58.7],[44.6,60.9],[44.6,79.8],[45.3,85.3],[46.7,89.4],[49.7,93.9],[54.2,97.5],[58.0,99.0],[63.1,99.4],[67.3,98.8],[70.5,97.1],[74.3,93.9],[78.3,87.2],[80.3,77.7],[79.1,73.9],[78.5,67.0],[74.0,57.4],[71.2,54.7],[69.1,54.3],[67.5,55.4],[65.7,58.7],[65.8,62.2],[67.4,66.7],[68.5,68.3],[73.7,73.3],[78.0,74.3],[81.5,76.6],[85.6,78.3],[93.6,78.8]],"x":[]},"w":{"m":[[5.4,100.0],[9.5,95.2],[11.4,92.0],[17.9,78.2],[22.8,69.9],[26.2,62.8],[31.4,56.1],[35.3,54.2],[39.7,54.3],[41.7,55.4],[43.5,57.7],[44.4,59.9],[44.6,79.8],[45.2,84.9],[46.7,89.4],[50.6,94.8],[53.8,97.3],[58.0,99.0],[66.7,99.0],[69.6,97.7],[74.3,93.9],[78.8,87.9],[79.1,85.9],[77.9,76.9],[77.9,58.7],[78.6,54.4],[77.9,58.7],[77.9,76.9],[79.1,85.9],[78.8,88.6],[84.9,95.2],[88.1,97.5],[91.3,99.0],[94.9,99.6],[100.6,98.8],[104.2,97.0],[107.1,94.6],[111.7,86.9],[113.8,78.1],[112.5,73.7],[111.9,67.3],[107.6,57.7],[104.2,54.5],[102.4,54.3],[100.8,55.4],[99.3,57.7],[99.0,60.6],[100.6,65.7],[103.2,69.9],[107.7,73.3],[111.6,74.0],[114.6,76.3],[120.5,78.3],[126.9,78.8]],"x":[]},"x":{"m":[[5.4,100.0],[9.4,95.2],[12.6,90.2],[19.2,76.7],[24.6,71.2],[34.9,57.7],[36.9,56.5],[38.5,56.3],[40.5,57.6],[49.1,67.1],[52.2,71.6],[54.1,76.7],[54.2,84.8],[53.8,87.1],[51.6,91.3],[47.4,95.8],[45.6,97.3],[41.9,98.7],[37.3,99.0],[33.5,98.2],[30.5,97.0],[26.5,94.4],[30.6,97.1],[35.3,98.7],[39.9,99.0],[43.5,98.2],[46.6,96.7],[50.0,93.3],[53.4,88.0],[54.6,80.0],[55.4,73.0],[57.6,66.5],[61.4,60.6],[66.8,56.0],[73.2,53.8],[79.6,54.4],[84.6,57.0],[87.4,60.6],[88.6,61.6],[87.2,60.8],[84.6,57.0],[79.6,54.4],[73.2,53.8],[66.8,56.0],[61.4,60.6],[57.6,66.5],[55.4,73.0],[54.8,80.0],[55.6,86.5],[58.6,92.4],[63.6,96.6],[70.0,98.8],[77.0,98.6],[83.4,96.4],[89.4,92.0],[94.4,86.0],[98.6,79.6]],"x":[]},"y":{"m":[[5.4,100.0],[10.0,94.1],[21.7,70.8],[25.3,66.6],[26.6,58.3],[25.6,66.6],[27.2,71.3],[27.3,81.7],[28.5,87.0],[30.6,91.3],[33.3,94.1],[35.2,95.3],[39.3,96.7],[44.2,95.8],[49.9,92.5],[56.7,85.5],[59.7,83.3],[60.5,81.9],[60.6,57.3],[60.6,81.7],[61.6,88.1],[60.9,96.2],[61.2,100.5],[61.2,131.6],[60.7,134.3],[58.6,139.0],[57.0,140.6],[55.1,141.5],[52.0,141.7],[50.1,141.0],[48.2,139.1],[46.0,135.4],[44.6,128.2],[44.6,123.4],[45.5,118.4],[51.3,107.0],[55.1,100.8],[56.3,99.5],[59.3,98.0],[60.4,96.8],[61.5,89.9],[62.1,88.5],[73.1,80.4]],"x":[]},"z":{"m":[[5.4,100.0],[11.1,93.3],[18.1,78.6],[22.1,72.1],[32.7,56.6],[34.3,55.4],[37.0,55.3],[42.9,57.1],[51.2,57.9],[61.4,57.4],[63.2,58.1],[63.8,59.4],[61.8,63.5],[53.6,72.0],[51.3,78.3],[50.6,77.3],[48.9,76.6],[46.1,76.9],[44.6,77.8],[42.2,83.5],[38.2,87.8],[35.2,92.1],[34.5,94.3],[35.4,95.7],[42.5,95.9],[47.7,96.6],[57.0,99.0],[63.7,99.0],[66.8,98.4],[73.2,95.4],[79.2,90.9],[82.7,86.4],[85.9,80.4]],"x":[[[35,80],[48,78]]]}};
  const ACC = { "á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u" };
  function glyph(ch) {
    if (D[ch]) return D[ch];
    if (ch === "ü") {                                                    // diéresis: dos puntos
      const g = D.u, xs = g.m.filter(p => p[1] >= 50 && p[1] <= 100).map(p => p[0]);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2 + 6;
      return Object.assign({}, g, { x: [[[cx - 10, 36]], [[cx + 10, 36]]] });
    }
    const base = ACC[ch]; if (!base) return null;
    const g = D[base];
    const xs = g.m.filter(p => p[1] >= 50 && p[1] <= 100).map(p => p[0]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2 + 6;
    const keep = base === "i" ? [] : (g.x || []);                         // la í lleva tilde y no punto
    return Object.assign({}, g, { x: [...keep, [[cx + 7, 30], [cx - 4, 44]]] });
  }
  const supports = t => [...t].every(c => c === " " || glyph(c));
  function layout(text) {
    let mains = [], extras = []; let cur = [], end = null, nextX = 0; const out = [];
    const flushWord = () => { if (cur.length) mains.push(cur); cur = [];
      out.push(...mains.filter(m => m.length).map(m => ({ pts: m, letter: 0 })), ...extras); mains = []; extras = []; };
    [...text].forEach((ch, i) => {
      if (ch === " ") {                                                  // entre palabras: se levanta el lápiz
        const lastX = end ? end[0] : nextX; flushWord(); end = null; nextX = lastX + 42; return;
      }
      const g = glyph(ch); if (!g) return;
      let ox, from = 0;
      if (!end) ox = nextX - g.m[0][0];
      else {
        // la salida de la letra anterior enlaza con la subida de la siguiente a la misma altura
        const lim = Math.ceil(g.m.length * .4);
        from = g.m.findIndex((p, j) => j > 0 && j < lim && p[1] <= end[1] + 1);
        if (from < 0) from = 0;
        ox = end[0] + 3 - g.m[from][0];
      }
      const mv = p => [p[0] + ox, p[1]];
      cur.push(...g.m.slice(from).map(mv));
      if (g.m2) { mains.push(cur); cur = g.m2.map(mv); }
      (g.x || []).forEach(s => extras.push({ pts: s.map(mv), letter: i }));
      end = cur[cur.length - 1];
      if (g.lift) { mains.push(cur); cur = []; end = null; nextX = Math.max(...g.m.map(p => p[0] + ox), ...(g.x || []).flat().map(p => p[0] + ox)) + 6; }
    });
    flushWord();
    const strokes = out;
    let minX = Infinity, maxX = -Infinity, minY = 0, maxY = 140;
    strokes.forEach(s => s.pts.forEach(([x, y]) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }));
    return { strokes, minX, maxX, minY, maxY };
  }
  // Dibuja una palabra como SVG en línea, con la misma letra que el trazado
  const K = .009, cache = {};
  function svgWord(word) {
    if (cache[word]) return cache[word];
    const Lw = layout(word), pad = 6, x0 = Lw.minX - pad, x1 = Lw.maxX + pad;
    const d = Lw.strokes.map(s => s.pts.length === 1 ? `M${s.pts[0][0].toFixed(1)} ${s.pts[0][1].toFixed(1)}l.1 0` : "M" + s.pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L")).join("");
    return cache[word] = `<svg class="esc-w" viewBox="${x0.toFixed(1)} -30 ${(x1 - x0).toFixed(1)} 180" style="width:${((x1 - x0) * K).toFixed(3)}em;height:${(180 * K).toFixed(3)}em" aria-hidden="true"><path d="${d}"/></svg>`;
  }
  // Texto completo: las palabras en minúscula se dibujan; signos, con la fuente
  function html(text) {
    const escH = t => t.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    return `<span class="esc-t" role="img" aria-label="${escH(text)}">` + text.split(/([a-zñáéíóúü]+)/).map(part => {
      if (!part) return "";
      if (/^[a-zñáéíóúü]+$/.test(part) && supports(part)) return svgWord(part);
      return `<span class="esc-o">${escH(part)}</span>`;
    }).join("") + `</span>`;
  }
  return { glyph, supports, layout, svgWord, html };
})();

/* =========================================================
   PREESCRITURA: caminos para repasar antes de las letras
   (coordenadas de la pauta: 0 arriba, 100 línea base, 140 abajo)
   ========================================================= */
const PRE = (() => {
  const R = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const P = {
    verticales: { name: "Palos", icon: "｜", s: [0, 1, 2, 3, 4, 5].map(i => [[20 + i * 60, 20], [20 + i * 60, 100]]) },
    horizontales: { name: "Caminos", icon: "—", s: [30, 65, 100].map(y => [[0, y], [340, y]]) },
    diagonales: { name: "Toboganes", icon: "⟋", s: [0, 1, 2, 3, 4].map(i => [[10 + i * 70, 20], [60 + i * 70, 100]]) },
    picos: { name: "Montañas", icon: "⋀", s: [R(0, 8, 8, t => [t * 50, t % 2 ? 25 : 100])] },
    ondas: { name: "Olas", icon: "〰", s: [R(0, 1, 90, t => [t * 400, 62 - 30 * Math.sin(t * Math.PI * 6)])] },
    almenas: { name: "Castillo", icon: "⊓", s: [[[0, 100], [0, 40], [45, 40], [45, 100], [90, 100], [90, 40], [135, 40], [135, 100], [180, 100], [180, 40], [225, 40], [225, 100], [270, 100], [270, 40], [315, 40], [315, 100]]] },
    puentes: { name: "Puentes", icon: "⌒", s: [R(0, 1, 90, t => { const k = t * 4, f = k - Math.floor(Math.min(k, 3.999)); return [t * 360, 100 - 70 * Math.sin(Math.PI * f)]; })] },
    cunas: { name: "Cunas", icon: "◡", s: [R(0, 1, 90, t => { const k = t * 4, f = k - Math.floor(Math.min(k, 3.999)); return [t * 360, 30 + 70 * Math.sin(Math.PI * f)]; })] },
    bucles: { name: "Bucles", icon: "ℓ", s: [R(0, 1, 140, t => { const a = t * Math.PI * 2 * 4; return [10 + t * 300 - 22 * Math.sin(a), 70 - 30 * Math.sin(a + Math.PI / 2) * -1]; })] },
    circulos: { name: "Ruedas", icon: "○", s: [0, 1, 2, 3].map(i => R(0, 1, 40, t => { const a = -Math.PI / 2 - t * Math.PI * 2; return [50 + i * 90 + 32 * Math.cos(a), 62 + 32 * Math.sin(a)]; })) },
    espiral: { name: "Caracol", icon: "🌀", s: [R(0, 1, 120, t => { const a = t * Math.PI * 2 * 2.6; const r = 4 + t * 44; return [70 + r * Math.cos(-a), 62 + r * Math.sin(-a)]; })] },
    muelles: { name: "Muelles", icon: "➰", s: [R(0, 1, 140, t => { const a = t * Math.PI * 2 * 5; return [20 + t * 320 + 18 * Math.cos(a + Math.PI), 62 + 26 * Math.sin(a + Math.PI) * -1]; })] }
  };
  function layout(id) {
    const p = P[id]; const strokes = p.s.map(pts => ({ pts: pts.map(([x, y]) => [x, y]), letter: 0 }));
    let minX = Infinity, maxX = -Infinity; strokes.forEach(s => s.pts.forEach(([x]) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); }));
    return { strokes, minX, maxX, minY: 0, maxY: 140 };
  }
  return { list: Object.keys(P), info: id => P[id], layout };
})();

/* =========================================================
   MOTOR DE TRAZADO CON ORDEN Y DIRECCIÓN
   ========================================================= */
// Palma o manga apoyada en la pizarra: contacto muy grande. Solo dibuja un dedo (o el lápiz), uno cada vez.
const isPalm = e => e.pointerType === "touch" && (e.width > 50 || e.height > 50);
function createStrokeEngine(o) {
  // o: {text, guide, ink, demo (canvas), tol:{k}, colors, onProgress(p,msg), onSuccess(acc,errors), say}
  const L = (o.layout || TRAZOS.layout)(o.text);
  let W = 0, H = 0, u = 1, ox = 0, oy = 0;
  let strokes = [];          // {pts (px), samples, len}
  let cur = 0, k = 0, ink = [], doneInk = [], ignoring = false, active = null, errors = 0, devSum = 0, devN = 0;
  let finished = false, demoing = false, pulse = 0, raf = 0;
  const C = Object.assign({ ink: "#3C7DD9", done: "#2E9E5B", guide: "#E9E4F3", dots: "#8A819E", start: "#2E9E5B", future: "#CFC8DD", lines: ["#D9D2E6", "#8FB7F0", "#4E8FE8"] }, o.colors || {});
  const tk = (o.tol && o.tol.k) || 1, tkB = tk * (o.blank ? 1.4 : 1);   // sin modelo: más margen para salirse, pero el avance se mide igual

  function geometry() {
    const bw = Math.max(1, L.maxX - L.minX), bh = L.maxY - L.minY;
    u = Math.min(H * .84 / bh, W * .86 / bw, H / 120 * 1.15);
    ox = (W - bw * u) / 2 - L.minX * u;
    oy = (H - bh * u) / 2 - L.minY * u;
    strokes = L.strokes.map(s => {
      const pts = s.pts.map(([x, y]) => [ox + x * u, oy + y * u]);
      const samples = resample(pts, 2.5 * u);
      return { pts, samples };
    });
    window.__se = { strokes, get cur() { return cur; }, get k() { return k; } };
  }
  function resample(pts, step) {
    if (pts.length === 1) return [pts[0]];
    const out = [pts[0]]; let carry = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const d = Math.hypot(x1 - x0, y1 - y0);
      let t = step - carry;
      while (t <= d) { out.push([x0 + (x1 - x0) * t / d, y0 + (y1 - y0) * t / d]); t += step; }
      carry = d - (t - step);
    }
    const last = pts[pts.length - 1], lo = out[out.length - 1];
    if (Math.hypot(last[0] - lo[0], last[1] - lo[1]) > step * .3) out.push(last);
    return out;
  }
  // R decide cuánto avanza el trazo: no depende de la exigencia (si crece, en los tramos que suben y bajan por el mismo sitio se adelanta de más).
  // La exigencia solo cambia cuánto se puede uno salir (OFF) y lo cerca que hay que empezar (START).
  const R = () => 11 * u, OFF = () => 20 * u * tkB, START = () => 17 * u * tkB;
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  function path(ctx, pts) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    if (pts.length === 1) ctx.lineTo(pts[0][0] + .1, pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }
  function drawGuide() {
    const g = o.guide.getContext("2d"); g.clearRect(0, 0, W, H);
    g.lineCap = "round"; g.lineJoin = "round";
    // pauta
    [[0, C.lines[0], [10, 10]], [50, C.lines[1], [14, 10]], [100, C.lines[2], []], [140, C.lines[0], [10, 10]]].forEach(([y, c, d]) => {
      const Y = oy + y * u; g.beginPath(); g.setLineDash(d); g.strokeStyle = c; g.lineWidth = 3; g.moveTo(W * .03, Y); g.lineTo(W * .97, Y); g.stroke();
    });
    g.setLineDash([]);
    // camino de cada trazo
    if (!o.blank) {                       // en «copia» no se dibuja el modelo, solo la pauta y el punto de inicio
      strokes.forEach((s, i) => {
        g.strokeStyle = C.guide; g.lineWidth = 15 * u; path(g, s.pts);
      });
      strokes.forEach((s, i) => {
        g.setLineDash([.1, Math.max(7, 5 * u)]); g.lineWidth = Math.max(3, 2.6 * u);
        g.strokeStyle = i === cur && !finished ? C.dots : C.future; path(g, s.pts); g.setLineDash([]);
      });
    }
    if (!finished && !demoing && strokes[cur]) drawStart(g, strokes[cur], cur + 1);
  }
  function drawStart(g, s, n) {
    const [x, y] = s.samples[0]; const r = Math.max(10, 7 * u);
    // flecha de dirección
    if (s.samples.length > 3 && !o.blank) {
      const j = Math.min(s.samples.length - 1, Math.max(2, Math.round(s.samples.length * .3)));
      const a = s.samples[j], b = s.samples[Math.max(0, j - 2)]; const ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
      const sz = Math.max(9, 6 * u);
      g.save(); g.translate(a[0], a[1]); g.rotate(ang); g.fillStyle = C.start; g.globalAlpha = .85;
      g.beginPath(); g.moveTo(sz, 0); g.lineTo(-sz * .7, -sz * .75); g.lineTo(-sz * .7, sz * .75); g.closePath(); g.fill(); g.restore();
    }
    g.beginPath(); g.fillStyle = C.start; g.arc(x, y, r * (1 + .12 * Math.sin(pulse)), 0, Math.PI * 2); g.fill();
    g.fillStyle = "#fff"; g.font = `700 ${Math.round(r * 1.15)}px system-ui,sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(String(n), x, y + 1);
  }
  function drawInk() {
    const c = o.ink.getContext("2d"); c.clearRect(0, 0, W, H); c.lineCap = "round"; c.lineJoin = "round";
    c.lineWidth = Math.max(8, 7 * u);
    c.strokeStyle = C.done; doneInk.forEach(p => p.length && path(c, p));
    if (ink.length && !ignoring) { c.strokeStyle = C.ink; path(c, ink); }
  }
  function progress(msg) {
    const n = strokes.length || 1; const s = strokes[cur];
    const frac = finished ? 1 : (cur + (s ? Math.min(1, k / s.samples.length) : 0)) / n;
    o.onProgress && o.onProgress(frac, msg);
  }
  function pos(e) { const r = o.ink.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  let nearEnd = false;
  function down(e) {
    if (finished || demoing || active !== null || isPalm(e)) return;
    nearEnd = false;
    active = e.pointerId; try { o.ink.setPointerCapture(e.pointerId); } catch (_) { }
    const p = pos(e), s = strokes[cur];
    if (s.samples.length === 1) {                                     // punto (de la i, de la j)
      if (dist(p, s.samples[0]) < START() * 1.2) { doneInk.push([p]); return strokeDone(); }
      ignoring = true; return progress("Toca el punto verde");
    }
    if (dist(p, s.samples[0]) > START()) {
      ignoring = true; errors++;
      const backwards = dist(p, s.samples[s.samples.length - 1]) < START();
      progress(backwards ? "¡Al revés! Empieza en el punto verde" : "Empieza en el punto verde");
      o.say && o.say(backwards ? "Al revés. Empieza en el punto verde" : "Empieza en el punto verde");
      return;
    }
    ignoring = false; ink = [p]; k = 1; drawInk(); progress("");
  }
  function move(e) {
    if (e.pointerId !== active || ignoring || finished) return;
    const p = pos(e), s = strokes[cur], n = s.samples.length;
    const l = ink[ink.length - 1]; if (dist(p, l) < 2) return;
    ink.push(p);
    // avanza hasta la muestra más cercana dentro de la ventana (en empate, la más temprana: así funcionan los tramos que suben y bajan por el mismo sitio)
    let best = -1, bd = Infinity;
    for (let j = k; j < Math.min(n, k + 14); j++) { const d = dist(p, s.samples[j]); if (d < R() && d < bd - .5) { bd = d; best = j; } }
    if (best >= 0) k = best + 1;
    let m = Infinity; for (let j = Math.max(0, k - 8); j < Math.min(n, k + 16); j++) m = Math.min(m, dist(p, s.samples[j]));
    if (m > OFF()) {
      errors++; ignoring = true; ink = []; drawInk();
      progress("Te has salido del camino. Vuelve al punto verde"); o.say && o.say("Te has salido. Vuelve al punto verde");
      return;
    }
    devSum += Math.min(1, m / R()); devN++;
    if (k > n * .7 && dist(p, s.samples[n - 1]) < R() * .7) nearEnd = true;
    drawInk(); progress("");
  }
  function up(e) {
    if (e.pointerId !== active) return; active = null;
    if (ignoring) { ignoring = false; drawInk(); return; }
    const s = strokes[cur]; if (!s) return;
    // Hay que llegar al final del trazo (incluido el cabo de salida): antes bastaba con el 90 % del recorrido,
    // y en palabras largas de letra escolar ese 10 % que faltaba era justo la salida. Ahora el dedo tiene que
    // haber pasado cerca del punto final (a menos de medio grosor de camino).
    const reached = nearEnd && k >= s.samples.length * .85;
    if (reached) { doneInk.push(ink); ink = []; strokeDone(); }
    else { errors++; ink = []; drawInk(); progress("Sigue la flecha hasta el final"); o.say && o.say("Sigue hasta el final"); }
  }
  function strokeDone() {
    cur++; k = 0;
    if (cur >= strokes.length) {
      finished = true; drawGuide(); drawInk(); progress("");
      const dev = devN ? devSum / devN : 0;
      const acc = Math.max(20, Math.min(100, Math.round(100 - errors * 12 - dev * 30)));
      return o.onSuccess && o.onSuccess(acc, errors);
    }
    drawGuide(); drawInk(); progress("");
  }
  function animateStart() {
    cancelAnimationFrame(raf);
    const tick = () => { pulse += .12; if (!finished && !demoing) drawGuide(); raf = requestAnimationFrame(tick); };
    if (!o.still) raf = requestAnimationFrame(tick);
  }
  // Modelo animado: un lápiz recorre cada trazo en orden
  function demo() {
    if (demoing || !strokes.length) return Promise.resolve();
    demoing = true; drawGuide();
    const d = o.demo.getContext("2d"); const speed = 0.32 * u; // px por ms
    return new Promise(res => {
      let si = 0, t0 = performance.now();
      const lens = strokes.map(s => { let L = 0; for (let i = 1; i < s.pts.length; i++) L += dist(s.pts[i], s.pts[i - 1]); return Math.max(L, 1); });
      const step = now => {
        d.clearRect(0, 0, W, H); d.lineCap = "round"; d.lineJoin = "round";
        for (let i = 0; i < si; i++) { d.strokeStyle = "rgba(108,74,182,.55)"; d.lineWidth = Math.max(8, 7 * u); path(d, strokes[i].pts); }
        if (si >= strokes.length) { demoing = false; setTimeout(() => { d.clearRect(0, 0, W, H); drawGuide(); res(); }, 600); return; }
        const s = strokes[si], len = lens[si]; const dist0 = Math.max(0, Math.min(len, (now - t0) * speed));
        // recorte del trazo hasta dist0
        const part = [s.pts[0]]; let acc = 0, px = s.pts[0];
        for (let i = 1; i < s.pts.length; i++) { const dd = dist(s.pts[i], s.pts[i - 1]); if (acc + dd >= dist0) { const f = (dist0 - acc) / dd; px = [s.pts[i - 1][0] + (s.pts[i][0] - s.pts[i - 1][0]) * f, s.pts[i - 1][1] + (s.pts[i][1] - s.pts[i - 1][1]) * f]; part.push(px); break; } acc += dd; part.push(s.pts[i]); px = s.pts[i]; }
        d.strokeStyle = "rgba(108,74,182,.85)"; d.lineWidth = Math.max(8, 7 * u); path(d, part);
        // número del trazo y lápiz
        const r = Math.max(10, 7 * u); const st = s.pts[0];
        d.fillStyle = C.start; d.beginPath(); d.arc(st[0], st[1], r * .8, 0, Math.PI * 2); d.fill();
        d.fillStyle = "#fff"; d.font = `700 ${Math.round(r)}px system-ui,sans-serif`; d.textAlign = "center"; d.textBaseline = "middle"; d.fillText(String(si + 1), st[0], st[1] + 1);
        d.fillStyle = "#2B2340"; d.beginPath(); d.arc(px[0], px[1], Math.max(6, 4.5 * u), 0, Math.PI * 2); d.fill();
        if (dist0 >= len) { si++; t0 = now + 350; }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
  const ev = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]];
  ev.forEach(([n, f]) => o.ink.addEventListener(n, f));
  return {
    resize(w, h) {
      W = w; H = h; const dpr = window.devicePixelRatio || 1;
      [o.guide, o.ink, o.demo].forEach(c => { c.width = W * dpr; c.height = H * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
      // reescala la tinta ya hecha
      const old = strokes.length ? { u, ox, oy } : null;
      geometry();
      if (old) { const f = p => [ox + (p[0] - old.ox) / old.u * u, oy + (p[1] - old.oy) / old.u * u]; doneInk = doneInk.map(s => s.map(f)); ink = ink.map(f); }
      drawGuide(); drawInk(); progress("");
      if (!raf) animateStart();
    },
    clear() { if (finished) return; cur = 0; k = 0; ink = []; doneInk = []; ignoring = false; drawGuide(); drawInk(); progress(""); },
    demo, hasDemo: true,
    destroy() { cancelAnimationFrame(raf); ev.forEach(([n, f]) => o.ink.removeEventListener(n, f)); },
    get errors() { return errors; }, get finished() { return finished; }
  };
}

/* =========================================================
   MOTOR DE TRAZADO POR ZONAS (cursiva y cualquier fuente)
   Se comprueba que el dedo recorre toda la letra, zona a zona,
   sin salirse demasiado. No comprueba el orden de los trazos.
   ========================================================= */
/* =========================================================
   ESCRITURA LIBRE (copia, dictado, completa): sin camino que seguir.
   El niño escribe a su manera (en el orden y con los trazos que quiera) sobre la pauta y pulsa «He terminado».
   Se compara la FORMA: se ajusta lo escrito al tamaño y sitio del modelo (se perdona escribir más grande,
   más pequeño o desplazado) y se mira cuánto del modelo está cubierto y cuánto de lo escrito cae cerca del modelo,
   también letra a letra (por columnas) para que no falte ninguna.
   ========================================================= */
function createFreeEngine(o) {
  const L = (o.layout || TRAZOS.layout)(o.text);
  const C = Object.assign({ ink: "#3C7DD9", done: "#2E9E5B", hint: "#E3DDF0", lines: ["#D9D2E6", "#8FB7F0", "#4E8FE8"] }, o.colors || {});
  const tk = (o.tol && o.tol.k) || 1;
  let W = 0, H = 0, u = 1, ox = 0, oy = 0, target = [], strokes = [], cur = null, active = null, finished = false, tries = 0, hintOn = false, hintT = 0;
  const nLetters = Math.max(1, [...o.text].filter(c => c !== " ").length);
  function geometry() {
    const bw = Math.max(1, L.maxX - L.minX), bh = L.maxY - L.minY;
    u = Math.min(H * .84 / bh, W * .86 / bw, H / 120 * 1.15);
    ox = (W - bw * u) / 2 - L.minX * u; oy = (H - bh * u) / 2 - L.minY * u;
    target = L.strokes.map(s => s.pts.map(([x, y]) => [ox + x * u, oy + y * u]));
    window.__free = { target, text: o.text, get strokes() { return strokes; }, u };
  }
  const resample = (pts, step) => { if (!pts.length) return []; const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) { const a = out[out.length - 1], b = pts[i]; const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d < step) { if (i === pts.length - 1) out.push(b); continue; } const n = Math.floor(d / step);
      for (let j = 1; j <= n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); }
    return out; };
  const brush = () => Math.max(8, 7 * u);
  function line(ctx, pts) { if (!pts.length) return; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); if (pts.length === 1) ctx.lineTo(pts[0][0] + .1, pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
  function drawGuide() {
    const g = o.guide.getContext("2d"); g.clearRect(0, 0, W, H); g.lineCap = "round"; g.lineJoin = "round";
    [[0, C.lines[0], [10, 10]], [50, C.lines[1], [14, 10]], [100, C.lines[2], []], [140, C.lines[0], [10, 10]]].forEach(([y, c, d]) => {
      const Y = oy + y * u; g.beginPath(); g.setLineDash(d); g.strokeStyle = c; g.lineWidth = 3; g.moveTo(W * .03, Y); g.lineTo(W * .97, Y); g.stroke(); });
    g.setLineDash([]);
    if (hintOn) { g.strokeStyle = C.hint; g.lineWidth = 13 * u; target.forEach(s => line(g, s)); }
  }
  function drawInk() { const c = o.ink.getContext("2d"); c.clearRect(0, 0, W, H); c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = finished ? C.done : C.ink; c.lineWidth = brush(); strokes.forEach(s => line(c, s)); }
  const bbox = P => { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; P.forEach(([x, y]) => { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }); return { x0: a, y0: b, x1: c, y1: d, w: c - a, h: d - b, cx: (a + c) / 2, cy: (b + d) / 2 }; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function evaluate() {
    const step = 2.5 * u;
    const T = target.flatMap(s => resample(s, step)); let I = strokes.flatMap(s => resample(s, step));
    if (I.length < 4) return null;
    const tb = bbox(T), ib = bbox(I);
    // se ajusta al modelo: escala vertical (0,55×–1,8×) y horizontal algo libre respecto a la vertical
    const sy = clamp(tb.h / Math.max(ib.h, 8 * u), .55, 1.8), sx = clamp(tb.w / Math.max(ib.w, 8 * u), sy * .65, sy * 1.5);
    I = I.map(([x, y]) => [(x - ib.cx) * sx + tb.cx, (y - ib.cy) * sy + tb.cy]);
    const FC = window.__FREE_CFG || {}; const r = (FC.r || 10.5) * u * tk, r2 = r * r;
    // rejilla para buscar vecinos rápido
    const grid = (P) => { const G = new Map(); P.forEach(p => { const k = Math.floor(p[0] / r) + "," + Math.floor(p[1] / r); (G.get(k) || G.set(k, []).get(k)).push(p); }); return G; };
    const near = (G, p) => { const gx = Math.floor(p[0] / r), gy = Math.floor(p[1] / r);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const L2 = G.get((gx + a) + "," + (gy + b)); if (L2) for (const q of L2) if ((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 <= r2) return true; } return false; };
    // Ajuste fino letra a letra: cada columna (una por letra) puede moverse un poco por su cuenta,
    // porque los niños no separan las letras igual que el modelo
    const colOf = x => clamp(Math.floor((x - tb.x0) / Math.max(1, tb.w) * nLetters), 0, nLetters - 1);
    const TC = Array.from({ length: nLetters }, () => []), IC = Array.from({ length: nLetters }, () => []);
    T.forEach(p => TC[colOf(p[0])].push(p)); I.forEach(p => IC[colOf(p[0])].push(p));
    const cw = tb.w / nLetters;
    let hit = 0, good = 0, inkN = 0; const segs = [];
    for (let c = 0; c < nLetters; c++) {
      const Tc = TC[c]; if (!Tc.length) continue;
      // tinta que puede pertenecer a esta letra: su columna y medio vecino a cada lado
      const x0 = tb.x0 + c * cw - cw * .5, x1 = tb.x0 + (c + 1) * cw + cw * .5;
      const Ic = I.filter(p => p[0] >= x0 && p[0] <= x1);
      let best = null;
      for (let dx = -12; dx <= 12; dx += 4) for (let dy = -8; dy <= 8; dy += 4) {
        const S2 = Ic.map(([x, y]) => [x + dx * u, y + dy * u]); const G = grid(S2);
        let h = 0; Tc.forEach(p => { if (near(G, p)) h++; });
        const rec = h / Tc.length; if (!best || rec > best.rec) best = { rec, h, dx, dy };
      }
      hit += best.h; segs.push(best.rec);
      // precisión: la tinta propia de la columna, con el mismo desplazamiento, ¿cae cerca del modelo?
      const own = IC[c].map(([x, y]) => [x + best.dx * u, y + best.dy * u]); const GT = grid(T);
      own.forEach(p => { if (near(GT, p)) good++; }); inkN += own.length;
    }
    const recall = hit / T.length, precision = inkN ? good / inkN : 0;
    const minSeg = segs.length ? Math.min(...segs) : recall;
    window.__lastFree = { recall, precision, minSeg };
    return { recall, precision, minSeg, acc: Math.round(clamp((recall + precision) * 50 - (1 - minSeg) * 20, 20, 100)) };
  }
  function check(manual) {
    if (finished) return;
    if (!strokes.length) { if (manual) { o.onProgress(0, "Primero escribe en la pauta"); o.say && o.say("Primero escribe"); } return; }
    if (!manual) return;
    const R = evaluate(); if (!R) { o.onProgress(0, "Escribe un poco más grande"); return; }
    const FC = window.__FREE_CFG || {}; const need = FC.need || .88, seg = FC.seg || .6;
    if (R.recall >= need && R.precision >= need && R.minSeg >= seg) { finished = true; hintOn = false; drawGuide(); drawInk(); o.onProgress(1, ""); return o.onSuccess(R.acc, tries); }
    tries++;
    const frac = Math.min(1, Math.min(R.recall, R.precision) / need);
    if (R.minSeg < seg && R.recall >= .55) { o.onProgress(frac, "¡Casi! Falta una parte o una letra."); o.say && o.say("Casi. Falta una parte"); }
    else if (R.precision < need && R.recall >= need) { o.onProgress(frac, "Sobra algo. Borra y prueba otra vez."); o.say && o.say("Sobra algo. Prueba otra vez"); }
    else { o.onProgress(frac, "No se parece mucho. Mira el modelo y prueba otra vez."); o.say && o.say("Prueba otra vez"); }
  }
  const pos = e => { const r = o.ink.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function down(e) { if (finished || active !== null || isPalm(e)) return; active = e.pointerId; try { o.ink.setPointerCapture(e.pointerId); } catch (_) { } cur = [pos(e)]; strokes.push(cur); drawInk(); o.onProgress(Math.min(.9, strokes.length * .12), "Cuando acabes, pulsa «He terminado»"); }
  function move(e) { if (e.pointerId !== active || !cur) return; const p = pos(e), l = cur[cur.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 2) return; cur.push(p);
    const c = o.ink.getContext("2d"); c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = C.ink; c.lineWidth = brush(); c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(p[0], p[1]); c.stroke(); }
  function up(e) { if (e.pointerId !== active) return; active = null; cur = null; }
  const ev = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]];
  ev.forEach(([n, f]) => o.ink.addEventListener(n, f));
  return {
    resize(w, h) { const sx = W ? w / W : 1, sy = H ? h / H : 1; W = w; H = h; const dpr = window.devicePixelRatio || 1;
      [o.guide, o.ink, o.demo].forEach(c => { c.width = W * dpr; c.height = H * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
      strokes = strokes.map(s => s.map(([x, y]) => [x * sx, y * sy])); geometry(); drawGuide(); drawInk(); },
    clear() { if (finished) return; if (strokes.length) tries++; strokes = []; drawInk(); o.onProgress(0, ""); },
    // Pista: el modelo aparece unos segundos en la pauta, muy clarito (cuenta como un intento)
    hint() { if (finished) return; tries++; hintOn = true; drawGuide(); clearTimeout(hintT); hintT = setTimeout(() => { hintOn = false; drawGuide(); }, 3500); },
    check, hasDemo: false, demo() { return Promise.resolve(); },
    destroy() { clearTimeout(hintT); ev.forEach(([n, f]) => o.ink.removeEventListener(n, f)); },
    get errors() { return tries; }, get finished() { return finished; }
  };
}
function createCoverageEngine(o) {
  // o: {text, fontCss, guide, ink, demo, tol:{cover,cell,out,k}, colors, onProgress, onSuccess}
  const tol = o.tol; const text = o.text;
  const C = Object.assign({ ink: "#3C7DD9", done: "#2E9E5B", guide: "#F1ECFB", fill: "#D8D2E3", dots: "#7D7394", lines: ["#D9D2E6", "#8FB7F0", "#4E8FE8"] }, o.colors || {});
  let W = 0, H = 0, geo = null, strokes = [], cur = null, active = null, finished = false, tries = 0;
  const SC = .25; let glyphMask = null, corridorMask = null, glyphCount = 0;

  function computeGeo(ctx) {
    ctx.font = `100px ${o.fontCss}`;
    const ref = ctx.measureText("lhkbdHÁ"), refD = ctx.measureText("gjpqyñ"), m = ctx.measureText(text);
    const asc = ref.actualBoundingBoxAscent, desc = refD.actualBoundingBoxDescent;
    const width = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const fs = Math.min(H * .80 / ((asc + desc) / 100), W * .84 / (width / 100), H * 1.2);
    const kk = fs / 100;
    const xh = ctx.measureText("x").actualBoundingBoxAscent * kk;
    const base = (H - (asc + desc) * kk) / 2 + asc * kk;
    const x = (W - width * kk) / 2 + m.actualBoundingBoxLeft * kk;
    return { fs, base, x, xh, asc: asc * kk, desc: desc * kk };
  }
  function drawText(ctx, mode) {
    ctx.font = `${geo.fs}px ${o.fontCss}`; ctx.textBaseline = "alphabetic"; ctx.textAlign = "left"; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.fillStyle = "#000"; ctx.strokeStyle = "#000";
    if (mode === "corridor") { ctx.lineWidth = geo.fs * .13 * tol.k; ctx.strokeText(text, geo.x, geo.base); }
    ctx.fillText(text, geo.x, geo.base);
  }
  function drawGuide() {
    const g = o.guide.getContext("2d"); g.clearRect(0, 0, W, H);
    [[geo.base - geo.asc, C.lines[0], [10, 10]], [geo.base - geo.xh, C.lines[1], [14, 10]], [geo.base, C.lines[2], []], [geo.base + geo.desc, C.lines[0], [10, 10]]]
      .forEach(([y, c, d]) => { g.beginPath(); g.setLineDash(d); g.strokeStyle = c; g.lineWidth = 3; g.moveTo(W * .03, y); g.lineTo(W * .97, y); g.stroke(); });
    g.setLineDash([]);
    g.save(); g.fillStyle = C.guide; g.strokeStyle = C.guide; g.font = `${geo.fs}px ${o.fontCss}`; g.lineJoin = "round"; g.lineWidth = geo.fs * .13 * tol.k; g.strokeText(text, geo.x, geo.base); g.restore();
    g.font = `${geo.fs}px ${o.fontCss}`; g.fillStyle = C.fill; g.fillText(text, geo.x, geo.base);
    g.setLineDash([2, Math.max(6, geo.fs * .035)]); g.lineCap = "round"; g.strokeStyle = C.dots; g.lineWidth = Math.max(3, geo.fs * .018); g.strokeText(text, geo.x, geo.base); g.setLineDash([]);
    const sw = Math.max(1, Math.ceil(W * SC)), sh = Math.max(1, Math.ceil(H * SC));
    const mk = mode => { const c = document.createElement("canvas"); c.width = sw; c.height = sh; const x = c.getContext("2d"); x.scale(SC, SC); drawText(x, mode); return x.getImageData(0, 0, sw, sh).data; };
    glyphMask = mk("glyph"); corridorMask = mk("corridor");
    glyphCount = 0; for (let i = 3; i < glyphMask.length; i += 4) if (glyphMask[i] > 100) glyphCount++;
  }
  const brush = () => Math.max(10, geo.fs * .07);
  function strokePath(ctx, s) {
    if (!s.length) return; ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]);
    if (s.length === 1) ctx.lineTo(s[0][0] + .1, s[0][1]);
    for (let i = 1; i < s.length - 1; i++) { const mx = (s[i][0] + s[i + 1][0]) / 2, my = (s[i][1] + s[i + 1][1]) / 2; ctx.quadraticCurveTo(s[i][0], s[i][1], mx, my); }
    if (s.length > 1) ctx.lineTo(s[s.length - 1][0], s[s.length - 1][1]);
    ctx.stroke();
  }
  function drawInk() {
    const c = o.ink.getContext("2d"); c.clearRect(0, 0, W, H); c.lineCap = "round"; c.lineJoin = "round";
    c.strokeStyle = finished ? C.done : C.ink; c.lineWidth = brush(); strokes.forEach(s => strokePath(c, s));
  }
  function evaluate() {
    const sw = Math.ceil(W * SC), sh = Math.ceil(H * SC);
    const mk = lw => { const c = document.createElement("canvas"); c.width = sw; c.height = sh; const x = c.getContext("2d"); x.scale(SC, SC); x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#000"; x.lineWidth = lw; strokes.forEach(s => strokePath(x, s)); return x.getImageData(0, 0, sw, sh).data; };
    const wide = mk(geo.fs * .12 * tol.k), inkM = mk(brush());
    const cs = Math.max(2, Math.round(geo.fs * SC * .12)), cw = Math.ceil(sw / cs); const cg = {}, cc = {};
    let cov = 0, inkN = 0, out = 0;
    for (let i = 3; i < wide.length; i += 4) {
      const p = (i - 3) / 4;
      if (glyphMask[i] > 100) { const kk = Math.floor((p % sw) / cs) + cw * Math.floor(Math.floor(p / sw) / cs); cg[kk] = (cg[kk] || 0) + 1; if (wide[i] > 60) { cov++; cc[kk] = (cc[kk] || 0) + 1; } }
      if (inkM[i] > 100) { inkN++; if (corridorMask[i] < 60) out++; }
    }
    let cells = 0, ok = 0; const minPx = cs * cs * .15;
    for (const kk in cg) { if (cg[kk] < minPx) continue; cells++; if ((cc[kk] || 0) / cg[kk] >= .5) ok++; }
    const coverage = glyphCount ? cov / glyphCount : 0, outside = inkN ? out / inkN : 0, zones = cells ? ok / cells : 0;
    window.__last = { coverage, outside, zones };
    return { coverage, outside, zones, acc: Math.max(0, Math.min(100, (coverage + zones) * 50 - outside * 60)) };
  }
  function check(manual) {
    if (finished) return;
    if (!strokes.length) { if (manual) o.onProgress(0, "Primero repasa la letra con el dedo"); return; }
    const r = evaluate();
    const frac = Math.min(1, Math.min(r.coverage / tol.cover, r.zones / tol.cell));
    if (r.coverage >= tol.cover && r.zones >= tol.cell && r.outside <= tol.out) { finished = true; drawInk(); o.onProgress(1, ""); return o.onSuccess(Math.round(r.acc), tries); }
    if (manual) {
      tries++;
      if (r.outside > tol.out) { o.onProgress(frac, "Te has salido un poco. ¡Borra y prueba otra vez!"); o.say && o.say("Te has salido un poco. Prueba otra vez"); }
      else { o.onProgress(frac, "¡Casi! Te falta un trocito."); o.say && o.say("Casi. Te falta un trocito"); }
    } else o.onProgress(frac, "", r.outside > tol.out);
  }
  const pos = e => { const r = o.ink.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function down(e) { if (finished || active !== null || isPalm(e)) return; active = e.pointerId; try { o.ink.setPointerCapture(e.pointerId); } catch (_) { } cur = [pos(e)]; strokes.push(cur); drawInk(); }
  function move(e) {
    if (e.pointerId !== active || !cur) return; const p = pos(e), l = cur[cur.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 2) return; cur.push(p);
    const c = o.ink.getContext("2d"); c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = C.ink; c.lineWidth = brush(); c.beginPath(); c.moveTo(l[0], l[1]); c.lineTo(p[0], p[1]); c.stroke();
  }
  function up(e) { if (e.pointerId !== active) return; active = null; cur = null; drawInk(); check(false); }
  const ev = [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up]];
  ev.forEach(([n, f]) => o.ink.addEventListener(n, f));
  return {
    resize(w, h) {
      const sx = W ? w / W : 1, sy = H ? h / H : 1; W = w; H = h; const dpr = window.devicePixelRatio || 1;
      [o.guide, o.ink, o.demo].forEach(c => { c.width = W * dpr; c.height = H * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
      strokes = strokes.map(s => s.map(([x, y]) => [x * sx, y * sy]));
      geo = computeGeo(o.guide.getContext("2d")); window.__trace = { geo, text, font: o.fontCss, W, H };
      drawGuide(); drawInk();
    },
    clear() { if (finished) return; if (strokes.length) tries++; strokes = []; drawInk(); o.onProgress(0, ""); },
    check, hasDemo: false, demo() { return Promise.resolve(); },
    destroy() { ev.forEach(([n, f]) => o.ink.removeEventListener(n, f)); },
    get errors() { return tries; }, get finished() { return finished; }
  };
}
