import fs from "node:fs";
import { createRequire } from "node:module";
import { C } from "./gen.mjs";
import { horizontal, vertical, logotipo, simbolo, avatar, favicon, onda, P } from "./final.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const OUT = process.argv[2] || "final";
const vbW = (s) => +s.match(/viewBox="[^"]*?([\d.]+) ([\d.]+)"/)[1];
const vbH = (s) => +s.match(/viewBox="[^"]*?([\d.]+) ([\d.]+)"/)[2];
const b64 = (s) => "data:image/svg+xml;base64," + Buffer.from(s).toString("base64");
const img = (s, st = "") => `<img src="${b64(s)}" style="${st}">`;

// ---------- elemento gráfico: patrón de ondas amortiguadas
function patron(w, h, bg, c1, c2, filas = 6) {
  let g = `<rect width="${w}" height="${h}" fill="${bg}"/>`;
  for (let i = 0; i < filas; i++) {
    const y = (h / filas) * (i + 0.5), x0 = (i % 2) * w * 0.18 - w * 0.05;
    g += onda(x0, y, w * 0.9, h / filas * 0.9, c1, c2, 0.32).svg;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${g}</svg>`;
}

// ---------- aplicaciones (bocetos)
const H = horizontal(P.color), HO = horizontal(P.oscuro), V = vertical(P.color), VO = vertical(P.oscuro), VB = vertical(P.blanco);
const camiseta = `<svg viewBox="0 0 400 420" style="width:100%"><path d="M120,20 L160,10 Q200,40 240,10 L280,20 L380,80 L340,150 L300,125 L300,410 L100,410 L100,125 L60,150 L20,80 Z" fill="#141414"/>
<image href="${b64(VO)}" x="132" y="82" width="136" height="${136 * vbH(VO) / vbW(VO)}"/></svg>`;
const perfil = `<div class="perfil"><div class="av">${img(avatar(C.negro, P.color), "width:100%;border-radius:50%")}</div>
<div><b>monoschok.suspensiones</b><br><span>Monoshock y suspensión de motos · Garantía 1 año</span>
<div class="stats"><span><b>—</b> publicaciones</span><span><b>—</b> seguidores</span></div></div></div>`;
const tarjeta = `<div class="tarjetas"><div class="tj" style="background:${C.negro}">${img(avatar(C.negro, P.color, 0.62), "height:100%")}</div>
<div class="tj" style="background:#fff;flex-direction:column;align-items:flex-start;padding:22px">${img(H, "width:70%")}<small style="margin-top:14px;color:#555">Nombre del asesor · Cargo<br>WhatsApp 000 000 0000 · Ciudad</small></div></div>`;
const letrero = `<div class="letrero">${img(HO, "height:70%")}</div>`;
const sticker = `<svg viewBox="0 0 300 300" style="width:200px"><circle cx="150" cy="150" r="146" fill="#fff"/><circle cx="150" cy="150" r="134" fill="${C.rojo}"/>
<image href="${b64(simbolo(P.blanco))}" x="55" y="22" width="190" height="190"/>
<g transform="translate(0,0)">${onda(96, 246, 108, 62, "#fff", "#fff", 0.45).svg}</g></svg>`;
const portada = `<div style="position:relative;border-radius:10px;overflow:hidden"><div style="background:${C.negro}">${img(patron(1500, 500, C.negro, C.rojo, "#2a2b2c"), "width:100%;display:block;-webkit-mask-image:radial-gradient(ellipse 42% 62% at 50% 50%,transparent 70%,#000 100%);mask-image:radial-gradient(ellipse 42% 62% at 50% 50%,transparent 70%,#000 100%)")}</div>
<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">${img(HO, "height:62%")}</div></div>`;

// ---------- área de respeto: x = diámetro del ojo inferior (84 unidades)
const W = vbW(H), xPct = (84 / W) * 100;
const respeto = `<div style="display:inline-block;border:2px dashed ${C.rojo};padding:${xPct * 0.62}%;position:relative;width:62%">${img(H, "width:100%;display:block;outline:1px solid #ccc")}
<span class="x" style="top:4px;left:50%">x</span><span class="x" style="left:6px;top:45%">x</span></div>`;

const incorrecto = (lbl, st, bg = "#fff", s = H) => `<div class="mal"><div style="background:${bg}">${img(s, `width:80%;${st}`)}</div><span>✕ ${lbl}</span></div>`;
const swatch = (hex, n, rgb, cmyk, uso, emo, txt = "#fff") => `<div class="sw"><div style="background:${hex};color:${txt};${hex === "#FFFFFF" ? "border:1px solid #ddd" : ""}">${hex}</div><b>${n}</b><span>RGB ${rgb} · CMYK ${cmyk}</span><span>${uso}</span><p>${emo}</p></div>`;

const ff = (n, f, w) => `@font-face{font-family:'${n}';font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync("fonts/" + f).toString("base64")})}`;
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Monoschok Suspensiones · Manual de marca</title><style>${ff("Anton","Anton-Regular.ttf",400)}${ff("Barlow Condensed","BarlowCondensed-SemiBold.ttf",600)}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#ededed;color:#111}
.hero{background:${C.negro};color:#fff;padding:70px 70px 60px;position:relative;overflow:hidden}
.hero h1{margin:30px 0 10px;font-size:15px;letter-spacing:4px;color:#8a8d8f;font-weight:600}.hero p{max-width:820px;font-size:19px;line-height:1.6;color:#cfcfcf}.hero p b{color:#fff}
section{background:#fff;margin:26px 50px;padding:38px 44px;border-radius:16px}
h2{margin:0 0 4px;font-size:26px}h2 small{display:block;color:${C.rojo};font-size:13px;letter-spacing:3px;margin-bottom:6px}
.lead{color:#555;font-size:16px;line-height:1.6;max-width:1000px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px}.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.card{border-radius:12px;padding:30px;display:flex;align-items:center;justify-content:center;min-height:200px;border:1px solid #e6e6e6;flex-direction:column}
.card img{max-width:100%;max-height:170px}.card small{margin-top:12px;color:#888;font-size:12px}
.sw div{height:100px;border-radius:12px;display:flex;align-items:flex-end;padding:12px;font:600 14px monospace}.sw b{display:block;margin-top:10px;font-size:16px}.sw span{display:block;font-size:12px;color:#777;margin-top:3px}.sw p{font-size:14px;line-height:1.45;color:#333}
.prop{display:flex;height:36px;border-radius:8px;overflow:hidden;margin-top:18px;font:600 12px sans-serif;color:#fff}.prop div{display:flex;align-items:center;padding-left:10px}
.idea{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:20px}.idea div{background:#f6f6f6;border-radius:12px;padding:22px;font-size:15px;line-height:1.5}.idea b{display:block;font-size:17px;margin-bottom:6px}
.x{position:absolute;color:${C.rojo};font:700 14px monospace;background:#fff;padding:0 4px}
.tipo{font-size:15px;line-height:1.6}.tipo .big{font-size:64px;line-height:1;margin:10px 0}
.mal div{height:150px;border-radius:10px;display:flex;align-items:center;justify-content:center;border:1px solid #e6e6e6;overflow:hidden}.mal span{display:block;margin-top:8px;color:${C.rojo};font-weight:600;font-size:14px}
.perfil{display:flex;gap:22px;align-items:center;background:#fafafa;border-radius:12px;padding:26px;border:1px solid #e6e6e6}.perfil .av{width:120px;flex:none}.perfil span{color:#666;font-size:14px}.stats{display:flex;gap:18px;margin-top:8px}
.tarjetas{display:flex;gap:14px}.tj{width:50%;aspect-ratio:1.75;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,.15);overflow:hidden}
.letrero{background:${C.negro};height:190px;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px rgba(0,0,0,.25);border-bottom:10px solid ${C.rojo}}
.lbl{font-size:13px;color:#888;margin:8px 0 0}
footer{text-align:center;color:#888;font-size:13px;padding:20px 0 40px}
</style></head><body>
<div class="hero">${img(patron(1600, 600, C.negro, C.rojo, "#1e1f20"), "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.6;-webkit-mask-image:linear-gradient(180deg,transparent 84%,#000 90%);mask-image:linear-gradient(180deg,transparent 84%,#000 90%)")}
<div style="position:relative">${img(HO, "height:190px")}<h1>MANUAL DE IDENTIDAD · 2026</h1>
<p>El cliente llega con <b>rabia y desconfianza</b>: la moto rebota, bota aceite, se siente insegura. Se va con <b>confianza y ganas de rodar</b>. Esta marca cuenta ese cambio sin necesidad de leerla: un <b>¡shock!</b> que se convierte en <b>calma</b>.</p></div></div>

<section><h2><small>01 · LA IDEA</small>Un golpe que se vuelve calma</h2>
<div class="idea"><div><b>¡El símbolo es un “!”</b>El monoshock visto de frente: el resorte que se angosta hacia abajo es el cuerpo del signo y el ojo inferior es el punto. Es la sorpresa del cliente: “¡quedó como nueva!”.</div>
<div><b>La onda amortiguada</b>Bajo el nombre, los golpes rojos se van apagando hasta quedar en una línea gris y plana. Es literalmente lo que hace una suspensión sana: absorbe el bache y devuelve el control.</div>
<div><b>MONO + SCHOK</b>El nombre se parte en dos colores: “MONO” firme en negro (o blanco), “SCHOK” en rojo. El rojo siempre marca la emoción y la acción, nunca el relleno.</div></div></section>

<section><h2><small>02 · LOGO PRINCIPAL</small>Versiones</h2>
<p class="lead">La horizontal es la principal. Usa la vertical en formatos cuadrados o altos (historias, camisetas, empaques) y el símbolo solo cuando el espacio es pequeño o la marca ya está presente.</p>
<div class="g2"><div class="card">${img(H)}<small>Horizontal · color</small></div><div class="card" style="background:${C.negro}">${img(HO)}<small>Horizontal · sobre negro</small></div>
<div class="card">${img(V, "max-height:260px")}<small>Vertical · color</small></div><div class="card" style="background:${C.negro}">${img(VO, "max-height:260px")}<small>Vertical · sobre negro</small></div></div>
<div class="g4" style="margin-top:18px"><div class="card">${img(simbolo(P.color))}<small>Símbolo</small></div><div class="card" style="background:${C.rojo}">${img(simbolo(P.blanco))}<small style="color:#fff">Símbolo sobre rojo</small></div>
<div class="card">${img(horizontal(P.negro))}<small>1 tinta negra (sellos, grabado, fax)</small></div><div class="card" style="background:#000">${img(horizontal(P.blanco))}<small>1 tinta blanca (vinilo, bordado)</small></div></div></section>

<section><h2><small>03 · COLOR</small>Cada color, una emoción</h2>
<div class="g4">${swatch(C.rojo, "Rojo Shock", "225 6 0", "0 100 100 0", "Pantone aprox. 2347 C", "Pasión, adrenalina, urgencia. Es el “¡shock!”: se usa poco y con intención.")}
${swatch(C.negro, "Negro Asfalto", "17 17 17", "60 40 40 100", "Negro enriquecido en impresión", "Fuerza, autoridad y respaldo de un taller serio.")}
${swatch(C.nardo, "Gris Nardo", "107 110 112", "4 2 0 56", "Pantone aprox. Cool Gray 10 C", "Precisión e ingeniería: metal mecanizado, el torno, el acabado premium.")}
${swatch("#FFFFFF", "Blanco", "255 255 255", "0 0 0 0", "Papel o fondo limpio", "Limpieza, honestidad y garantía: el trabajo se muestra antes de cobrar.", "#999")}</div>
<div class="prop"><div style="width:50%;background:${C.negro}">Negro 50%</div><div style="width:25%;background:#fff;color:#999;border:1px solid #ddd">Blanco 25%</div><div style="width:15%;background:${C.nardo}">Nardo 15%</div><div style="width:10%;background:${C.rojo}">Rojo 10%</div></div>
<p class="lbl">Proporción recomendada en piezas: el rojo es el acento que dispara la emoción; si lo pones en todo, deja de gritar.</p></section>

<section><h2><small>04 · TIPOGRAFÍA</small>Dos familias, gratis y de uso comercial libre</h2>
<div class="g2 tipo"><div><b>Anton</b> · títulos y precios<div class="big" style="font-family:Anton,Impact,sans-serif">MONOSCHOK 2026</div>Condensada, pesada, de cartel. Siempre en mayúsculas. Licencia OFL (Google Fonts).</div>
<div><b>Barlow Condensed</b> · subtítulos y textos<div class="big" style="font-family:'Barlow Condensed',sans-serif;font-weight:600;letter-spacing:6px;font-size:44px">SUSPENSIONES</div>Técnica y limpia. Semibold para subtítulos espaciados; Regular para textos largos. Licencia OFL (Google Fonts).</div></div>
<p class="lbl">En el logo las letras ya están convertidas a trazos: no hace falta tener las fuentes instaladas para usarlo.</p></section>

<section><h2><small>05 · CONSTRUCCIÓN</small>Área de respeto y tamaño mínimo</h2>
<div class="g2" style="align-items:center"><div style="text-align:center">${respeto}</div>
<div class="lead"><b>x</b> = el diámetro del ojo inferior del monoshock (el punto del “!”). Deja al menos <b>1 x</b> libre alrededor del logo: ningún texto, borde ni foto entra en esa zona.<br><br>
<b>Tamaño mínimo</b><br>· Horizontal: 64 px de alto en pantalla / 40 mm de ancho impreso.<br>· Vertical: 120 px de alto / 25 mm.<br>· Símbolo: 24 px / 6 mm. Por debajo de eso usa el ícono de app (versión simplificada con 4 espiras).<br><br>
Bajo esos tamaños la onda y “SUSPENSIONES” dejan de leerse: usa solo el símbolo.</div></div></section>

<section><h2><small>06 · ELEMENTO GRÁFICO</small>La onda amortiguada</h2>
<p class="lead">La onda sale del logo y se vuelve el sello de la marca: fondos de portadas, separadores en publicaciones, cintas en videos (el golpe entra por la izquierda y se calma hacia la derecha, nunca al revés).</p>
${img(patron(1600, 360, C.negro, C.rojo, "#2a2b2c", 4), "width:100%;border-radius:12px")}
<div class="g2" style="margin-top:18px">${img(patron(800, 200, "#fff", C.rojo, "#d6d7d8", 2), "width:100%;border-radius:12px;border:1px solid #e6e6e6")}${img(patron(800, 200, C.rojo, "#fff", "#ff5a52", 2), "width:100%;border-radius:12px")}</div></section>

<section><h2><small>07 · APLICACIONES</small>Así se ve en la calle</h2>
<div class="g2"><div>${perfil}<p class="lbl">Perfil en redes: avatar negro con el símbolo, pensado para el recorte circular.</p></div>
<div>${tarjeta}<p class="lbl">Tarjeta de presentación: frente negro con el símbolo, reverso blanco con el logo horizontal.</p></div>
<div>${letrero}<p class="lbl">Letrero del local: fondo negro con cinta roja inferior.</p></div>
<div style="display:flex;gap:18px;align-items:center"><div style="width:52%">${camiseta}</div><div>${sticker}<p class="lbl">Camiseta negra con la vertical en el pecho y sticker para casco o tanque.</p></div></div></div>
<div style="margin-top:18px">${portada}<p class="lbl">Portada de YouTube / Facebook con el patrón de ondas.</p></div>
<div class="g4" style="margin-top:18px"><div class="card" style="background:#f6f6f6">${img(favicon(), "width:120px")}<small>Ícono de app / favicon</small></div>
<div class="card" style="background:#f6f6f6">${img(avatar(C.rojo, P.blanco), "width:120px;border-radius:50%")}<small>Avatar alterno rojo</small></div>
<div class="card" style="background:#f6f6f6">${img(avatar(C.negro, P.color), "width:120px;border-radius:50%")}<small>Avatar principal</small></div>
<div class="card" style="background:#f6f6f6">${img(simbolo(P.color), "width:120px")}<small>Marca de agua en videos</small></div></div></section>

<section><h2><small>08 · USOS INCORRECTOS</small>Lo que nunca se hace</h2>
<div class="g4">${incorrecto("No estirar ni aplastar", "transform:scaleX(1.45);width:60%")}${incorrecto("No rotar", "transform:rotate(-12deg)")}
${incorrecto("No cambiar los colores", "filter:hue-rotate(140deg)")}${incorrecto("No poner sombras ni efectos", "filter:drop-shadow(6px 6px 3px rgba(0,0,0,.6))")}
${incorrecto("No usar la versión color sobre rojo", "", C.rojo)}${incorrecto("No usar fondos sin contraste", "", C.nardo, horizontal(P.oscuro))}
${incorrecto("No poner sobre fotos cargadas", "", "url(" + b64(patron(400, 200, "#555", "#999", "#777", 5)) + ") center/cover")}${incorrecto("No invertir el orden de la onda", "transform:scaleX(-1)")}</div></section>
<footer>Monoschok Suspensiones · Manual de identidad · Logo vectorial con letras en trazos · Archivos en svg/ y png/</footer>
</body></html>`;

fs.writeFileSync(`${OUT}/manual.html`, html);

// ---------- exportar PNG
const br = await chromium.launch();
const page = await br.newPage();
const shot = async (svg, w, file, bg = null) => {
  const h = Math.round(w * vbH(svg) / vbW(svg));
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<html><body style="margin:0;background:${bg || "transparent"}"><img src="${b64(svg)}" style="width:${w}px;height:${h}px;display:block"></body></html>`);
  await page.waitForTimeout(60);
  await page.screenshot({ path: `${OUT}/png/${file}`, omitBackground: !bg });
};
fs.mkdirSync(`${OUT}/png`, { recursive: true });
for (const v of ["color", "oscuro", "negro", "blanco"]) {
  await shot(horizontal(P[v]), 2400, `horizontal-${v}.png`);
  await shot(vertical(P[v]), 1600, `vertical-${v}.png`);
  await shot(logotipo(P[v]), 2000, `logotipo-${v}.png`);
  if (v !== "oscuro") for (const z of [512, 1024, 2048]) await shot(simbolo(P[v]), z, `simbolo-${v}-${z}.png`);
}
await shot(avatar(C.negro, P.color), 1080, "avatar-redes-negro-1080.png");
await shot(avatar(C.rojo, P.blanco), 1080, "avatar-redes-rojo-1080.png");
for (const z of [32, 180, 512, 1024]) await shot(favicon(), z, `icono-app-${z}.png`);
await shot(patron(2560, 1440, C.negro, C.rojo, "#2a2b2c", 7), 2560, "fondo-ondas-2560x1440.png");
// portada 2560x1440 (YouTube) con logo
await page.setViewportSize({ width: 2560, height: 1440 });
await page.setContent(`<html><body style="margin:0">${portada.replace("border-radius:10px", "")}</body></html>`);
await page.waitForTimeout(150); await page.screenshot({ path: `${OUT}/png/portada-2560x1440.png` });
// manual completo
await page.setViewportSize({ width: 1400, height: 900 });
await page.goto("file://" + fs.realpathSync(`${OUT}/manual.html`));
await page.waitForTimeout(400);
await page.screenshot({ path: `${OUT}/manual.png`, fullPage: true });
await br.close();
console.log("ok", fs.readdirSync(`${OUT}/png`).length, "png");
