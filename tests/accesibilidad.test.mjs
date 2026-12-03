/* Accesibilidad verificable sin navegador.
   La accesibilidad es parte del argumento del proyecto (semáforo con patrón triple,
   PWA para teléfonos modestos, panel para escuelas). Estas pruebas sostienen la
   autoevaluación WCAG 2.1 AA y rompen el build si alguien cambia la paleta. */

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const raiz = dirname(dirname(fileURLToPath(import.meta.url)));
const css = readFileSync(join(raiz, "css", "styles.css"), "utf8");
const html = readFileSync(join(raiz, "index.html"), "utf8");
const app = readFileSync(join(raiz, "js", "app.js"), "utf8");
const icons = readFileSync(join(raiz, "js", "icons.js"), "utf8");

/* ---------- utilidades de contraste (WCAG 2.1) ---------- */
function luminancia(hex) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a, b) {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
const paleta = Object.fromEntries(
  [...css.matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})/g)].map(([, k, v]) => [k, v])
);
function resolver(valor) {
  const m = valor.trim().match(/var\(--([a-z-]+)\)/);
  if (m) return paleta[m[1]];
  const hex = valor.trim().match(/#[0-9A-Fa-f]{6}/);
  return hex ? hex[0] : null;
}
function reglas(selectors) {
  const salida = {};
  for (const s of selectors) {
    const escape = s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = css.match(new RegExp(`${escape}\\s*\\{([^}]*)\\}`));
    if (!m) continue;
    const fondo = m[1].match(/background(?:-color)?:\s*([^;]+);/);
    const color = m[1].match(/(?:^|[;\s])color:\s*([^;]+);/);
    if (fondo && color) salida[s] = [color[1], fondo[1]];
  }
  return salida;
}

/* ---------- contraste de los componentes que llevan texto ---------- */
test("los chips, el semáforo y los botones cumplen AA (≥ 4.5:1) sobre su fondo", () => {
  const pares = reglas([
    ".chip", ".chip.dorado", ".chip.rojo", ".chip.gris",
    ".semaforo.ok", ".semaforo.atencion", ".semaforo.fuera",
    ".btn.primario", ".error-card", ".info-card", ".warn-card",
  ]);
  assert.ok(Object.keys(pares).length >= 6, "no se encontraron las reglas de color esperadas");
  const fallan = [];
  for (const [sel, [fg, bg]] of Object.entries(pares)) {
    const c = resolver(fg), f = resolver(bg);
    if (!c || !f) continue;                 // degradado o transparente: fuera de esta prueba
    const razon = contraste(c, f);
    if (razon < 4.5) fallan.push(`${sel}: ${razon.toFixed(2)}:1`);
  }
  assert.deepEqual(fallan, [], `contraste insuficiente para texto normal:\n  ${fallan.join("\n  ")}`);
});

test("el estado nunca se comunica solo con color (patrón triple del semáforo)", () => {
  const semaforo = app.match(/class="semaforo \$\{[^}]+\}"[\s\S]{0,260}/);
  assert.ok(semaforo, "no se encontró el marcador del semáforo");
  const bloque = semaforo[0];
  assert.match(bloque, /\$\{icon\(s\.ic/, "el semáforo debe incluir ícono");
  assert.match(bloque, /\$\{label\}|\$\{valor\}/, "el semáforo debe nombrar el dato");
  assert.match(bloque, /\$\{s\.txt\}/, "el semáforo debe decir el estado en palabras");
});

test("los íconos son decorativos y no duplican información para el lector de pantalla", () => {
  const fn = icons.match(/function icon\([\s\S]*?\n\}/);
  assert.ok(fn, "no se encontró la función icon()");
  assert.match(fn[0], /aria-hidden="true"/, "los íconos SVG deben marcarse aria-hidden");
});

test("los controles solo-ícono tienen etiqueta accesible", () => {
  const botonesSoloIcono = [...app.matchAll(/<button class="[^"]*(?:back|disparo|ir|icon-btn)[^"]*"([^>]*)>/g)];
  assert.ok(botonesSoloIcono.length >= 3, "no se encontraron los controles de ícono");
  const sinLabel = botonesSoloIcono.filter(m => !/aria-label=/.test(m[1]));
  assert.deepEqual(sinLabel.map(m => m[0]), [],
    "botones de ícono sin aria-label:\n  " + sinLabel.map(m => m[0]).join("\n  "));
});

test("el documento base declara idioma, título y zoom permitidos", () => {
  assert.match(html, /<html lang="es">/, "falta el idioma del documento");
  assert.match(html, /<title>[^<]+<\/title>/, "falta el título");
  const viewport = html.match(/name="viewport" content="([^"]+)"/);
  assert.ok(viewport, "falta la meta viewport");
  assert.doesNotMatch(viewport[1], /user-scalable\s*=\s*no|maximum-scale\s*=\s*1/,
    "no se debe impedir el zoom del usuario (WCAG 1.4.4)");
});

test("el contenido dinámico y los avisos tienen regiones semánticas", () => {
  assert.match(html, /<main[^>]*id="screen"[^>]*aria-live="polite"/, "la pantalla dinámica debe ser aria-live");
  assert.match(html, /id="toast"[^>]*role="status"|role="status"[^>]*id="toast"/, "el aviso transitorio necesita role=status");
  assert.match(app, /role="alert"/, "los errores y el modo sin conexión deben usar role=alert");
  assert.match(html, /<nav[^>]*aria-label="[^"]+"/, "la navegación necesita nombre accesible");
});

test("la navegación muestra texto además del ícono", () => {
  const nav = app.match(/class="ico"[\s\S]{0,120}/);
  assert.ok(nav, "no se encontró el render de las pestañas");
  assert.match(nav[0], /aria-hidden="true"[\s\S]*\$\{t\.txt\}/, "cada pestaña debe tener texto visible");
  assert.match(app, /aria-current="page"/, "la pestaña activa debe marcarse aria-current");
});
