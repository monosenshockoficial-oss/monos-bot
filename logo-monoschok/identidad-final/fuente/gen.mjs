import fs from "node:fs";
import opentype from "opentype.js";
const F = (f) => opentype.loadSync(new URL(`./fonts/${f}`, import.meta.url).pathname);
export const anton = F("Anton-Regular.ttf"), barlow = F("BarlowCondensed-SemiBold.ttf");

export const C = { rojo: "#E10600", negro: "#111111", nardo: "#6B6E70", blanco: "#FFFFFF" };

// texto -> path; devuelve {d, w}
export function text(font, str, size, x, y, track = 0) {
  let cx = x, d = "";
  const glyphs = font.stringToGlyphs(str);
  glyphs.forEach((g, i) => {
    d += g.getPath(cx, y, size).toPathData(2);
    cx += (g.advanceWidth / font.unitsPerEm) * size + track;
    if (i < glyphs.length - 1) cx += (font.getKerningValue(g, glyphs[i + 1]) / font.unitsPerEm) * size;
  });
  return { d, w: cx - x - track };
}
const ring = (cx, cy, R, r) =>
  `M${cx - R},${cy}a${R},${R} 0 1,0 ${2 * R},0a${R},${R} 0 1,0 ${-2 * R},0Z M${cx - r},${cy}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`;

// ---------- Símbolo A: el monoshock es un signo de exclamación (¡shock!)
export function simboloA(ink = C.nardo, acc = C.rojo) {
  // espiras del resorte que se angostan hacia abajo: el cuerpo del signo "!"
  const coils = [204, 178, 152, 126, 100, 74].map((w, i) => {
    const y = 172 + i * 36;
    return `<line x1="${256 - w / 2}" y1="${y + 9}" x2="${256 + w / 2}" y2="${y - 9}" stroke="${acc}" stroke-width="22" stroke-linecap="round"/>`;
  }).join("");
  return `<g>
<path fill-rule="evenodd" fill="${ink}" d="${ring(256, 62, 44, 17)}"/>
<rect x="242" y="98" width="28" height="30" fill="${ink}"/>
<rect x="180" y="124" width="152" height="24" rx="8" fill="${ink}"/>
<rect x="224" y="374" width="64" height="20" rx="6" fill="${ink}"/>
${coils}
<path fill-rule="evenodd" fill="${acc}" d="${ring(256, 448, 42, 15)}"/>
</g>`;
}

// ---------- Símbolo C: tuerca hexagonal (taller) con una M hecha resorte
export function simboloC(ink = C.nardo, acc = C.rojo) {
  const R = 224, pts = [...Array(6)].map((_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(256 + R * Math.cos(a)).toFixed(1)},${(256 + R * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return `<g>
<polygon points="${pts}" fill="none" stroke="${ink}" stroke-width="30" stroke-linejoin="round"/>
<polyline points="150,350 150,170 203,298 256,206 309,298 362,170 362,350" fill="none" stroke="${acc}" stroke-width="34" stroke-linejoin="round" stroke-linecap="round"/>
</g>`;
}

// ---------- Logotipo: MONO (tinta) + SCHOK (rojo) / SUSPENSIONES (nardo)
function wordmark(x, y, ink, acc, sub, size = 150) {
  const a = text(anton, "MONO", size, x, y);
  const b = text(anton, "SCHOK", size, x + a.w + 4, y);
  const total = a.w + 4 + b.w;
  const sSize = size * 0.36;
  // ajusta el tracking para que SUSPENSIONES mida lo mismo que MONOSCHOK
  const raw = text(barlow, "SUSPENSIONES", sSize, 0, 0).w;
  const track = (total - raw) / 11;
  const s = text(barlow, "SUSPENSIONES", sSize, x, y + sSize * 1.45, track);
  return { svg: `<path fill="${ink}" d="${a.d}"/><path fill="${acc}" d="${b.d}"/><path fill="${sub}" d="${s.d}"/>`, w: total, h: size * 0.9 + sSize * 1.45 };
}

const wrap = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>`;

// Ruta A: símbolo ¡shock! + nombre (horizontal)
export function rutaA(dark = false) {
  const ink = dark ? C.blanco : C.negro;
  const wm = wordmark(470, 300, ink, C.rojo, C.nardo);
  return wrap(`0 0 ${470 + wm.w + 40} 512`, `<g>${simboloA(dark ? C.nardo : C.nardo)}</g>${wm.svg}`);
}

// Ruta B: logotipo con la línea "del golpe a la calma"
export function rutaB(dark = false) {
  const ink = dark ? C.blanco : C.negro;
  const wm = wordmark(40, 190, ink, C.rojo, C.nardo);
  const y = 268, x0 = 40, x1 = 40 + wm.w;
  // baches (rojo) que se vuelven línea plana (nardo): la suspensión absorbe el golpe
  // onda amortiguada: el golpe se va apagando hasta quedar plano (lo que hace un amortiguador)
  const L = 260, pts = [];
  for (let t = 0; t <= L; t += 2) pts.push(`${(x0 + t).toFixed(1)},${(y - 38 * Math.exp(-t / 70) * Math.sin((2 * Math.PI * t) / 62)).toFixed(1)}`);
  const spikes = pts.join(" ");
  const body = wm.svg.replace(/(d="[^"]*")\/><path fill="#6B6E70"/, "$1/><path fill=\"#6B6E70\"")
    + `<polyline points="${spikes}" fill="none" stroke="${C.rojo}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>`
    + `<line x1="${x0 + L}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.nardo}" stroke-width="10" stroke-linecap="round"/>`;
  // mueve SUSPENSIONES debajo de la línea
  return wrap(`0 0 ${x1 + 40} 360`, body.replace(/<path fill="#6B6E70" d="([^"]*)"\/>/, (m, d) => `<g transform="translate(0,${y - 190 + 10})"><path fill="#6B6E70" d="${d}"/></g>`));
}

// Ruta C: emblema tuerca + nombre debajo (vertical)
export function rutaC(dark = false) {
  const ink = dark ? C.blanco : C.negro;
  const wm = wordmark(0, 0, ink, C.rojo, C.nardo, 120);
  const W = Math.max(512, wm.w) + 80, ox = (W - wm.w) / 2;
  return wrap(`0 0 ${W} 760`, `<g transform="translate(${(W - 512) / 2},0)">${simboloC()}</g><g transform="translate(${ox},650)">${wm.svg}</g>`);
}

if ((process.argv[1] || "").endsWith("gen.mjs")) {
  fs.mkdirSync("svg", { recursive: true });
  const out = {
    "A-simbolo": wrap("0 0 512 512", simboloA()),
    "C-simbolo": wrap("0 0 512 512", simboloC()),
    "A-claro": rutaA(), "A-oscuro": rutaA(true),
    "B-claro": rutaB(), "B-oscuro": rutaB(true),
    "C-claro": rutaC(), "C-oscuro": rutaC(true),
  };
  for (const [k, v] of Object.entries(out)) fs.writeFileSync(`svg/${k}.svg`, v);
  console.log(Object.keys(out).join(" "));
}
