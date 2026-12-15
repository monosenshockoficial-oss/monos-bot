// Ilustración original de un monoshock con depósito (piggyback), vista lateral, en colores de marca
import fs from "node:fs";
import { createRequire } from "node:module";
import { text, anton, barlow, C } from "./gen.mjs";
import { horizontal, vertical, P } from "./final.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

const T = {
  rojo: C.rojo, rojoOsc: "#8F0400", rojoClaro: "#FF3B30",
  nardo: C.nardo, nardoOsc: "#46484A", nardoClaro: "#A3A6A8", plata: "#D8DADC", negro: "#151515", negro2: "#2A2A2A",
};

// caja: 0 0 1200 440. Ojo izquierdo en (95,300), ojo derecho en (1100,300): por ahí entra y sale la onda.
export const OJO_IZQ = { x: 95, y: 300 }, OJO_DER = { x: 1100, y: 300 };
export function monoshock() {
  const p = [];
  // --- espiras traseras del resorte (detrás del cuerpo)
  const x0 = 324, paso = 80, n = 7, yT = 226, yB = 374;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * paso;
    p.push(`<line x1="${x + paso / 2}" y1="${yB}" x2="${x + paso}" y2="${yT}" stroke="${T.rojoOsc}" stroke-width="30" stroke-linecap="round"/>`);
  }
  // --- horquilla izquierda (ojo) y cabeza
  p.push(`<path d="M40,300 a55,55 0 0 1 55,-55 h95 v110 h-95 a55,55 0 0 1 -55,-55Z" fill="${T.nardoClaro}"/>`);
  p.push(`<path d="M95,355 a55,55 0 0 1 -53,-40 h148 v40Z" fill="${T.nardo}"/>`);
  p.push(`<circle cx="95" cy="300" r="34" fill="${T.nardo}"/><circle cx="95" cy="300" r="24" fill="${T.negro}"/><circle cx="95" cy="300" r="12" fill="${T.nardoOsc}"/>`);
  p.push(`<rect x="180" y="230" width="100" height="140" rx="16" fill="${T.nardoClaro}"/><rect x="180" y="320" width="100" height="50" rx="16" fill="${T.nardo}"/>`);
  // --- puente al depósito
  p.push(`<path d="M196,236 L250,136 L318,136 L276,236Z" fill="${T.nardoClaro}"/><path d="M250,136 L318,136 L304,160 L262,160Z" fill="${T.nardo}"/>`);
  // --- depósito (piggyback) con la marca
  p.push(`<rect x="250" y="40" width="430" height="120" rx="22" fill="${T.negro}"/>`);
  p.push(`<rect x="262" y="50" width="380" height="14" rx="7" fill="${T.negro2}"/>`);
  p.push(`<rect x="640" y="40" width="40" height="120" rx="14" fill="${T.nardo}"/><rect x="646" y="46" width="10" height="108" rx="5" fill="${T.nardoClaro}"/>`);
  p.push(`<rect x="300" y="40" width="12" height="120" fill="${T.rojo}"/><rect x="318" y="40" width="4" height="120" fill="${T.rojo}"/>`);
  const fs_ = 58, a = text(anton, "MONO", fs_, 0, 0), b = text(anton, "SCHOK", fs_, 0, 0);
  const tw = a.w + 3 + b.w, tx = 330 + (306 - tw) / 2, ty = 100 + fs_ * 0.43;
  p.push(`<path fill="#fff" d="${text(anton, "MONO", fs_, tx, ty).d}"/><path fill="${T.rojo}" d="${text(anton, "SCHOK", fs_, tx + a.w + 3, ty).d}"/>`);
  // perilla de ajuste
  p.push(`<rect x="214" y="56" width="44" height="88" rx="12" fill="${T.negro}"/>` +
    [0, 1, 2, 3, 4].map((i) => `<rect x="${220 + i * 8}" y="62" width="4" height="76" rx="2" fill="${T.negro2}"/>`).join(""));
  // --- cuerpo del amortiguador
  p.push(`<rect x="270" y="248" width="520" height="104" rx="10" fill="${T.nardoOsc}"/><rect x="270" y="258" width="520" height="22" fill="${T.nardo}"/>`);
  // collar de precarga con muescas
  p.push(`<rect x="276" y="216" width="40" height="168" rx="8" fill="${T.nardoClaro}"/>` +
    [0, 1, 2].map((i) => `<rect x="${282 + i * 12}" y="216" width="6" height="22" fill="${T.nardo}"/>`).join(""));
  // vástago
  p.push(`<rect x="780" y="281" width="200" height="38" fill="${T.plata}"/><rect x="780" y="285" width="200" height="8" fill="#fff"/>`);
  // tope de goma y asiento inferior del resorte
  p.push(`<rect x="900" y="250" width="34" height="100" rx="8" fill="${T.negro}"/><rect x="934" y="222" width="34" height="156" rx="8" fill="${T.nardoClaro}"/>`);
  // --- espiras delanteras del resorte (encima del cuerpo)
  for (let i = 0; i < n; i++) {
    const x = x0 + i * paso;
    p.push(`<line x1="${x}" y1="${yT}" x2="${x + paso / 2}" y2="${yB}" stroke="${T.rojo}" stroke-width="34" stroke-linecap="round"/>`);
    p.push(`<line x1="${x + 6}" y1="${yT + 6}" x2="${x + paso / 2 - 10}" y2="${yB - 40}" stroke="${T.rojoClaro}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`);
  }
  // --- horquilla derecha
  p.push(`<path d="M968,255 h97 a45,45 0 0 1 0,90 h-97Z" fill="${T.plata}"/><path d="M968,322 h97 a45,45 0 0 0 40,-22 a45,45 0 0 1 -40,45 h-97Z" fill="${T.nardoClaro}"/>`);
  p.push(`<circle cx="1100" cy="300" r="26" fill="${T.nardoClaro}"/><circle cx="1100" cy="300" r="15" fill="${T.negro}"/>`);
  return p.join("");
}

// baches rojos (entrada) y línea calma (salida)
function baches(x0, x1, y, amp, sw) {
  const pts = []; const L = x1 - x0;
  for (let t = 0; t <= L; t += 3) {
    const k = Math.min(1, (L - t) / (L * 0.25) + 0.15); // se acerca al ojo sin perder fuerza bruscamente
    pts.push(`${(x0 + t).toFixed(1)},${(y - amp * k * Math.sin(t / 26) * (0.65 + 0.35 * Math.sin(t / 61))).toFixed(1)}`);
  }
  return `<polyline points="${pts.join(" ")}" fill="none" stroke="${C.rojo}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
}
const calma = (x0, x1, y, sw) => `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${C.nardo}" stroke-width="${sw}" stroke-linecap="round"/>`;
const vb = (s) => s.match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
const embed = (svg, x, y, w) => { const [, , W, H] = vb(svg); return `<image href="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}" x="${x}" y="${y}" width="${w}" height="${(w * H / W).toFixed(1)}"/>`; };
const frase = (str, size, cx, y, col, track) => { const t = text(barlow, str, size, 0, 0, track); return `<path fill="${col}" d="${text(barlow, str, size, cx - t.w / 2, y, track).d}"/>`; };

// pieza horizontal 1920x1080: el golpe entra, el monoshock lo absorbe, sale la calma
export function piezaHorizontal() {
  const W = 1920, H = 1080, s = 0.9, sx = (W - 1200 * s) / 2, sy = 520;
  const y = sy + OJO_IZQ.y * s, sw = 12;
  const logo = horizontal(P.oscuro); const lw = 760;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.negro}"/>
${embed(logo, (W - lw) / 2, 110, lw)}
${baches(0, sx + OJO_IZQ.x * s - 40, y, 70, sw)}${calma(sx + OJO_DER.x * s + 30, W, y, sw)}
<g transform="translate(${sx},${sy}) scale(${s})">${monoshock()}</g>
${frase("ABSORBEMOS EL GOLPE", 44, W / 2, 1000, C.nardo, 14)}</svg>`;
}
// pieza vertical 1080x1350 (post): el monoshock de pie, como el "!" del símbolo
export function piezaVertical() {
  const W = 1080, H = 1350, s = 0.6, cxE = 540, topE = 200;
  const gx = cxE + OJO_IZQ.y * s, gy = topE - OJO_IZQ.x * s, botE = gy + OJO_DER.x * s;
  const pts = []; for (let t = 0; t <= topE - 36; t += 3) pts.push(`${(cxE - 64 * Math.sin(t / 22)).toFixed(1)},${t}`);
  const logo = horizontal(P.oscuro), lw = 600, [, , LW, LH] = vb(logo), lh = lw * LH / LW;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.negro}"/>
<polyline points="${pts.join(" ")}" fill="none" stroke="${C.rojo}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="${cxE}" y1="${botE + 30}" x2="${cxE}" y2="${H - lh - 70}" stroke="${C.nardo}" stroke-width="12" stroke-linecap="round"/>
<g transform="translate(${gx},${gy}) rotate(90) scale(${s})">${monoshock()}</g>
${embed(logo, (W - lw) / 2, H - lh - 40, lw)}</svg>`;
}

if ((process.argv[1] || "").endsWith("illus.mjs")) {
  const out = process.argv[2] || "illus"; fs.mkdirSync(out, { recursive: true });
  const files = {
    "monoshock-ilustracion": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 20 1120 390">${monoshock()}</svg>`,
    "pieza-horizontal-1920x1080": piezaHorizontal(),
    "pieza-post-1080x1350": piezaVertical(),
  };
  const br = await chromium.launch(); const page = await br.newPage();
  for (const [k, v] of Object.entries(files)) {
    fs.writeFileSync(`${out}/${k}.svg`, v);
    const [, , W, H] = vb(v), w = k.startsWith("monoshock") ? 2400 : W, h = Math.round(w * H / W);
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<body style="margin:0;background:transparent"><img src="data:image/svg+xml;base64,${Buffer.from(v).toString("base64")}" style="width:${w}px;height:${h}px;display:block"></body>`);
    await page.waitForTimeout(150); await page.screenshot({ path: `${out}/${k}.png`, omitBackground: true });
  }
  await br.close(); console.log("ok");
}
