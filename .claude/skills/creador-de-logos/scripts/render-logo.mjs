// Hoja de pruebas de un logo SVG: tamaños x fondos (claro, oscuro, negro 1 tinta, blanco negativo)
// y PNGs transparentes en 512/1024/2048. Uso: node render-logo.mjs logo.svg carpeta-salida
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); }
catch { ({ chromium } = await import("playwright")); }

const [, , svgPath, outDir = "logo-render"] = process.argv;
if (!svgPath) { console.error("Uso: node render-logo.mjs logo.svg carpeta-salida"); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const svg = fs.readFileSync(svgPath, "utf8");
const b64 = (s) => "data:image/svg+xml;base64," + Buffer.from(s).toString("base64");
// versión a 1 tinta: pinta todo con el color dado (rellenos y trazos)
const mono = (color) => svg
  .replace(/fill="(?!none)[^"]*"/g, `fill="${color}"`)
  .replace(/stroke="(?!none)[^"]*"/g, `stroke="${color}"`)
  .replace(/(fill|stroke)\s*:\s*(?!none)[^;"]+/g, `$1:${color}`)
  .replace(/<svg\b/, `<svg style="color:${color}"`);

const sizes = [16, 32, 64, 128, 512];
const rows = [
  ["Fondo claro", "#ffffff", svg],
  ["Fondo oscuro", "#111111", svg],
  ["1 tinta negra", "#ffffff", mono("#000000")],
  ["Negativo blanco", "#000000", mono("#ffffff")],
];
const html = `<!doctype html><html><body style="margin:0;font:14px system-ui;background:#ddd">
${rows.map(([label, bg, s]) => `<div style="display:flex;align-items:flex-end;gap:28px;padding:24px;background:${bg};color:${bg === "#ffffff" ? "#333" : "#ccc"}">
<div style="width:130px">${label}</div>
${sizes.map((z) => `<div style="text-align:center"><img src="${b64(s)}" style="height:${z}px;width:auto;display:block;margin:0 auto 6px"><small>${z}px</small></div>`).join("")}
</div>`).join("")}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
await page.setContent(html);
await page.waitForTimeout(200);
const sheet = path.join(outDir, "hoja-de-pruebas.png");
await page.screenshot({ path: sheet, fullPage: true });

for (const z of [512, 1024, 2048]) {
  await page.setViewportSize({ width: z, height: z });
  await page.setContent(`<html><body style="margin:0;background:transparent"><img src="${b64(svg)}" style="width:${z}px;height:${z}px;object-fit:contain"></body></html>`);
  await page.waitForTimeout(100);
  await page.screenshot({ path: path.join(outDir, `logo-${z}.png`), omitBackground: true });
}
await browser.close();
console.log("Listo:", sheet, "y logo-512/1024/2048.png en", outDir);
