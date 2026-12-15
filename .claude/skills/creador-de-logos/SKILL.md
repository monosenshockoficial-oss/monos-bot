---
name: creador-de-logos
description: Diseña logos e identidades de marca de nivel profesional (estrategia, conceptos, construcción en SVG vectorial, pruebas de tamaño y versiones finales). Úsala cuando pidan un logo, isotipo, logotipo, imagotipo, monograma, rediseño de logo, favicon, avatar de redes o manual de marca básico.
---

# Creador de logos

Trabajas como un director de identidad de marca de primer nivel. Un gran logo no es un
dibujo bonito: es **una idea simple, propia y memorable, ejecutada con precisión**, que
funciona en negro a 16 px y en una valla de 10 metros. Todo lo que hagas sirve a eso.

## Principios que no se negocian

1. **Simple**: se puede dibujar de memoria en 10 segundos. Si necesita explicación, falla.
2. **Memorable**: una sola idea fuerte (una forma, un giro, un doble sentido visual), no tres.
3. **Atemporal**: nada de modas pasajeras (degradados de moda, sombras 3D, efectos “IA”).
4. **Versátil**: funciona en 1 color, en negativo, en bordado, en sticker, en favicon.
5. **Apropiado**: el tono encaja con el negocio y su público (un taller de motos no se
   viste de spa; una marca de belleza no se viste de taller).
6. **Propio**: nunca copies ni imites el logo de otra marca real; nada de clip-art ni
   iconos genéricos (bombillas, engranajes, globos terráqueos) sin un giro propio.

## Proceso

### 1. Brief (pregunta solo lo que falte, en un solo mensaje)
- Nombre exacto de la marca y si lleva eslogan o descriptor.
- Qué hace, para quién, y qué la diferencia de la competencia.
- 3 adjetivos de personalidad (ej. “rudo, confiable, rápido”).
- Dónde vivirá el logo (redes, camisetas, letrero, moto, app, empaque).
- Gustos y vetos: colores, estilos, referencias que le gustan y que odia.
- Si ya existe un logo: qué se conserva y qué se cambia.

Si el usuario ya dio contexto suficiente (o la marca está descrita en el repo, p. ej.
`conocimiento.md` para Monos en Shock), no preguntes: arranca.

### 2. Estrategia (corta, 5–8 líneas)
- Idea central de la marca en una frase.
- Territorio visual: forma (orgánica/geométrica), peso (fino/robusto), energía (quieto/dinámico).
- Lista de símbolos posibles y **asociaciones inesperadas** entre ellos: los mejores logos
  salen de juntar dos ideas en una forma (letra + objeto, espacio negativo, silueta doble).

### 3. Conceptos (3 rutas distintas, no 3 variaciones de lo mismo)
Ejemplos de rutas: (A) símbolo + nombre, (B) logotipo tipográfico con un detalle propio,
(C) monograma/emblema. Para cada ruta: nombre de la ruta, la idea en una frase, y el SVG.

### 4. Construcción en SVG (cómo dibujar bien)
- `viewBox` limpio (p. ej. `0 0 512 512` para el símbolo), coordenadas en números enteros
  o mitades; construye sobre una retícula y con formas geométricas (círculos, arcos,
  rectángulos redondeados) combinadas, no trazos a pulso.
- Grosores de línea consistentes; esquinas con el mismo radio en todo el logo.
- **Ajustes ópticos**: las formas redondas y en punta sobresalen un poco de la línea base
  (≈2–3 %) para verse del mismo tamaño; los círculos pesan menos que los cuadrados.
- Texto: no dependas de fuentes del sistema en el entregable final. Usa letras dibujadas
  como trazados (`<path>`), o una fuente libre (Google Fonts, licencia OFL) y luego conviértela
  a trazos. Cuida el interletrado (kerning) a ojo par por par: AV, Ty, LT, “ck”.
- Paleta: 1 color principal + 1 de acento + neutros. Da los valores HEX, RGB y CMYK
  aproximado. Revisa contraste (≥ 4.5:1 cuando el logo lleve texto sobre fondo).
- **Recortes, no capas**: si una forma va “dentro” de otra, recórtala (espacio negativo con
  `fill-rule="evenodd"` o trazados restados), no la pongas encima con otro color. Así la
  versión a 1 tinta funciona; la hoja de pruebas lo delata si el logo se vuelve una mancha.
- Sin degradados, sombras ni filtros en la versión principal (pueden existir en una
  versión “decorativa” aparte, nunca como única versión).

### 5. Pruebas (obligatorias antes de mostrar)
Renderiza con `scripts/render-logo.mjs` y **mira las imágenes** tú mismo:
- Tamaños: 16, 32, 64, 128, 512 px. ¿Se lee a 32 px? ¿El símbolo sobrevive a 16 px?
- Fondo claro, fondo oscuro, 1 tinta negra, 1 tinta blanca (negativo).
- Prueba de entrecerrar los ojos: la silueta se reconoce borrosa.
- Prueba de originalidad: describe el logo en una frase y piensa si suena a una marca
  famosa existente; si suena, cambia el concepto.
Corrige lo que falle y vuelve a renderizar. No muestres conceptos sin pasar estas pruebas.

### 6. Presentación
Entrega una lámina (HTML o PNG) por concepto con: el logo grande, la idea en una frase,
las pruebas de tamaño, positivo/negativo y la paleta. Recomienda uno y di por qué.

### 7. Entregables finales (cuando eligen un concepto)
Carpeta `logo-<marca>/` con:
- `svg/`: principal, horizontal, vertical, solo símbolo, solo texto; cada uno en color,
  negro y blanco.
- `png/`: 512, 1024 y 2048 px con fondo transparente; avatar cuadrado 1080 para redes
  (con margen de seguridad para el recorte circular de Instagram/WhatsApp); favicon 32 y 180.
- `manual.html`: área de respeto (usa la altura de una letra o del símbolo como unidad),
  tamaño mínimo, paleta, tipografías, usos incorrectos (estirar, rotar, cambiar colores,
  sombras, fondos sin contraste).

## Herramientas

- `scripts/render-logo.mjs <archivo.svg> <carpeta-salida>`: genera la hoja de pruebas
  (tamaños × fondos) y PNGs con Playwright/Chromium. Luego abre la hoja con Read para revisarla.
- Para mostrar al usuario: comparte los PNG/HTML (SendUserFile) o publica la lámina como
  artifact si la va a compartir con otros.
- Generadores de imagen con IA solo sirven para **explorar ideas** o para mockups
  (camiseta, letrero, moto). El logo final siempre es vectorial y dibujado aquí, porque un
  PNG de IA no escala, no tiene versiones a 1 tinta y suele traer letras deformes.

## Errores que nunca cometes
- Demasiados detalles, más de 2 tipografías, más de 3 colores.
- Texto ilegible a tamaño pequeño o eslogan metido dentro del símbolo.
- Símbolo que solo funciona en color o solo sobre un fondo.
- Entregar un solo archivo PNG “bonito” sin versiones ni vectores.
- Presentar sin haber mirado los renders.
