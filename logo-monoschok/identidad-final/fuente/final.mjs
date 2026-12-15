// Identidad final MONOSCHOK SUSPENSIONES: símbolo ¡shock! + onda amortiguada
import fs from "node:fs";
import { text, anton, barlow, simboloA, C } from "./gen.mjs";

export const NOMBRE_A = "MONO", NOMBRE_B = "SCHOK", SUB = "SUSPENSIONES";
const CAP_A = 1760 / 2048, CAP_B = 0.70;

// onda amortiguada: el golpe (rojo) se apaga hasta quedar plano (gris): lo que hace una suspensión sana
export function onda(x0, y, w, size, colGolpe, colCalma, frac = 0.36) {
  const L = w * frac, amp = size * 0.2, per = L / 4.3, tau = L / 3.6, sw = size * 0.07;
  const pts = [];
  for (let t = 0; t <= L; t += L / 160)
    pts.push(`${(x0 + t).toFixed(1)},${(y - amp * Math.exp(-t / tau) * Math.sin((2 * Math.PI * t) / per)).toFixed(1)}`);
  return { svg: `<polyline points="${pts.join(" ")}" fill="none" stroke="${colGolpe}" stroke-width="${sw.toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<line x1="${(x0 + L).toFixed(1)}" y1="${y}" x2="${(x0 + w).toFixed(1)}" y2="${y}" stroke="${colCalma}" stroke-width="${sw.toFixed(1)}" stroke-linecap="round"/>`, amp, sw };
}

// bloque de texto: MONOSCHOK / onda / SUSPENSIONES; origen arriba a la izquierda
export function bloque(p, size = 170, conOnda = true) {
  const capA = size * CAP_A, gapNombre = size * 0.035;
  const a = text(anton, NOMBRE_A, size, 0, capA);
  const b = text(anton, NOMBRE_B, size, a.w + gapNombre, capA);
  const w = a.w + gapNombre + b.w;
  let y = capA, out = `<path fill="${p.ink}" d="${a.d}"/><path fill="${p.acc}" d="${b.d}"/>`;
  if (conOnda) {
    const yo = y + size * 0.42;
    const o = onda(0, yo, w, size, p.acc, p.sub);
    out += o.svg; y = yo + size * 0.12;
  } else y += size * 0.1;
  const sSize = size * 0.42, capS = sSize * CAP_B;
  const raw = text(barlow, SUB, sSize, 0, 0).w;
  const track = (w - raw) / (SUB.length - 1);
  const s = text(barlow, SUB, sSize, 0, y + size * 0.2 + capS, track);
  out += `<path fill="${p.sub}" d="${s.d}"/>`;
  return { svg: out, w, h: y + size * 0.2 + capS };
}

// paletas por versión
export const P = {
  color:   { ink: C.negro,  acc: C.rojo,   sub: C.nardo, simInk: C.nardo, simAcc: C.rojo },
  oscuro:  { ink: C.blanco, acc: C.rojo,   sub: C.nardo, simInk: C.nardo, simAcc: C.rojo },
  negro:   { ink: "#000",   acc: "#000",   sub: "#000",  simInk: "#000",  simAcc: "#000" },
  blanco:  { ink: "#fff",   acc: "#fff",   sub: "#fff",  simInk: "#fff",  simAcc: "#fff" },
};
// el símbolo ocupa x 154..358, y 18..490 dentro de su caja de 512
const SIM = { x: 150, y: 14, w: 212, h: 480 };
const sim = (p, x, y, h) => {
  const k = h / SIM.h;
  return `<g transform="translate(${(x - SIM.x * k).toFixed(2)},${(y - SIM.y * k).toFixed(2)}) scale(${k.toFixed(4)})">${simboloA(p.simInk, p.simAcc)}</g>`;
};
const svg = (w, h, body, pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-pad} ${(w + 2 * pad).toFixed(1)} ${(h + 2 * pad).toFixed(1)}">${body}</svg>`;

export function horizontal(p) {
  const b = bloque(p), H = 480, k = H / SIM.h, sw = SIM.w * k, gap = 70;
  const ty = (H - b.h) / 2 + 4;
  return svg(sw + gap + b.w, H, sim(p, 0, 0, H) + `<g transform="translate(${sw + gap},${ty.toFixed(1)})">${b.svg}</g>`, 30);
}
export function vertical(p) {
  const b = bloque(p), H = 480, k = H / SIM.h, sw = SIM.w * k, W = Math.max(b.w, sw);
  return svg(W, H + 80 + b.h, sim(p, (W - sw) / 2, 0, H) + `<g transform="translate(${(W - b.w) / 2},${H + 80})">${b.svg}</g>`, 30);
}
export function logotipo(p) { const b = bloque(p); return svg(b.w, b.h, b.svg, 20); }
export function simbolo(p) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${simboloA(p.simInk, p.simAcc)}</svg>`; }

// avatar y favicon: el símbolo dentro de un fondo, con margen para el recorte circular
export function avatar(fondo, p, escala = 0.72) {
  const H = 1080 * escala, k = H / SIM.h, sw = SIM.w * k;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080"><rect width="1080" height="1080" fill="${fondo}"/>${sim(p, (1080 - sw) / 2, (1080 - H) / 2, H)}</svg>`;
}
export function favicon() {
  // a tamaños mínimos el resorte se simplifica a 4 espiras más gruesas para que no se empaste
  const coils = [190, 150, 110, 70].map((w, i) => {
    const y = 184 + i * 52;
    return `<line x1="${256 - w / 2}" y1="${y + 10}" x2="${256 + w / 2}" y2="${y - 10}" stroke="#fff" stroke-width="38" stroke-linecap="round"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="${C.rojo}"/>
<circle cx="256" cy="92" r="42" fill="#fff"/><circle cx="256" cy="92" r="15" fill="${C.rojo}"/>
<rect x="176" y="128" width="160" height="30" rx="10" fill="#fff"/>${coils}
<circle cx="256" cy="430" r="44" fill="#fff"/><circle cx="256" cy="430" r="16" fill="${C.rojo}"/></svg>`;
}

if ((process.argv[1] || "").endsWith("final.mjs")) {
  const out = process.argv[2] || "final";
  fs.mkdirSync(`${out}/svg`, { recursive: true });
  const files = {};
  for (const v of ["color", "oscuro", "negro", "blanco"]) {
    files[`horizontal-${v}`] = horizontal(P[v]);
    files[`vertical-${v}`] = vertical(P[v]);
    files[`logotipo-${v}`] = logotipo(P[v]);
    if (v !== "oscuro") files[`simbolo-${v}`] = simbolo(P[v]);
  }
  files["avatar-negro"] = avatar(C.negro, P.color);
  files["avatar-rojo"] = avatar(C.rojo, P.blanco);
  files["favicon"] = favicon();
  for (const [k, v] of Object.entries(files)) fs.writeFileSync(`${out}/svg/${k}.svg`, v);
  console.log(Object.keys(files).length, "svg");
}
