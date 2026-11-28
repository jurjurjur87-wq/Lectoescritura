"use strict";
/* =========================================================
   SÍLABA TÓNICA
   Separación en sílabas según las normas ortográficas (diptongos, hiatos, grupos inseparables)
   y cálculo de la sílaba tónica y del tipo de palabra (aguda, llana, esdrújula).
   ========================================================= */
const TONICA = (() => {
  const STRONG = "aeoáéó", ACC = "áéíóú", WEAKACC = "íú";
  const isVowel = c => "aeiouáéíóúü".includes(c);
  const INSEP = new Set(["pl", "pr", "bl", "br", "cl", "cr", "dr", "tr", "fl", "fr", "gl", "gr", "kl", "kr"]);
  // Unidades: dígrafos (ch, ll, rr, qu/gu ante e-i) cuentan como una sola consonante
  function units(w) {
    const out = []; const c = [...w];
    for (let i = 0; i < c.length; i++) {
      const two = c[i] + (c[i + 1] || ""), next = c[i + 2] || "";
      if (two === "ch" || two === "ll" || two === "rr") { out.push({ t: two, v: false }); i++; continue; }
      if ((two === "qu" || two === "gu") && "eiéí".includes(next)) { out.push({ t: two, v: false }); i++; continue; }
      // «y» final tras vocal suena como vocal (rey, hoy, jersey); en otro sitio es consonante
      const v = isVowel(c[i]) || (c[i] === "y" && i === c.length - 1 && i > 0 && isVowel(c[i - 1]));
      out.push({ t: c[i], v });
    }
    return out;
  }
  // ¿Se separan estas dos vocales? (hiato: dos fuertes, o una débil con tilde)
  const hiatus = (a, b) => (STRONG.includes(a) && STRONG.includes(b)) || WEAKACC.includes(a) || WEAKACC.includes(b) || (a === b);
  function syllables(word) {
    const w = word.toLowerCase(), u = units(w);
    // núcleos: grupos de vocales que van juntas
    const nuc = [];
    for (let i = 0; i < u.length; i++) {
      if (!u[i].v) continue;
      let j = i; while (j + 1 < u.length && u[j + 1].v && !hiatus(u[j].t, u[j + 1].t)) j++;
      nuc.push([i, j]); i = j;
    }
    if (nuc.length <= 1) return [w];
    const cuts = [];
    for (let n = 0; n < nuc.length - 1; n++) {
      const a = nuc[n][1], b = nuc[n + 1][0], k = b - a - 1;
      const pair = k >= 2 ? u[b - 2].t + u[b - 1].t : "";
      let cut;
      if (k === 0) cut = b;
      else if (k === 1) cut = a + 1;
      else if (k === 2) cut = INSEP.has(pair) ? a + 1 : a + 2;
      else if (k === 3) cut = INSEP.has(pair) ? a + 2 : a + 3;
      else cut = a + 3;
      cuts.push(cut);
    }
    const out = []; let s = 0;
    cuts.concat(u.length).forEach(c => { out.push(u.slice(s, c).map(x => x.t).join("")); s = c; });
    return out;
  }
  // Índice de la sílaba tónica (0 = la primera)
  function stressIndex(word, syl) {
    syl = syl || syllables(word); const w = word.toLowerCase();
    const acc = syl.findIndex(s => [...s].some(ch => ACC.includes(ch)));
    if (acc >= 0) return acc;
    if (syl.length === 1) return 0;
    return /[aeiouns]$/.test(w) ? syl.length - 2 : syl.length - 1;
  }
  const KINDS = ["aguda", "llana", "esdrújula", "sobresdrújula"];
  function kind(word, syl) { syl = syl || syllables(word); return KINDS[Math.min(3, syl.length - 1 - stressIndex(word, syl))]; }
  // Palabras para la actividad: las del banco general (2 o más sílabas) y las del banco propio, sin repetir
  let cache = null;
  function words() {
    if (cache) return cache;
    const seen = new Set(), out = [];
    const add = (w, e) => { if (seen.has(w) || !/^[a-záéíóúüñ]+$/.test(w)) return; const s = syllables(w); if (s.length < 2) return;
      const k = kind(w, s); if (k === "sobresdrújula") return; seen.add(w); out.push({ w, s, e, t: stressIndex(w, s), k }); };
    (typeof BANCO_TONICA === "string" ? BANCO_TONICA : "").split(/[|\n]/).map(x => x.trim()).filter(Boolean).forEach(it => { const i = it.indexOf(" "); add(it.slice(0, i), it.slice(i + 1).trim()); });
    (typeof WORDS !== "undefined" ? WORDS : []).forEach(x => add(x.w, x.e));
    return (cache = out);
  }
  return { syllables, stressIndex, kind, words, KINDS };
})();
