/* Humo de vistas: renderiza cada pantalla con el DOM mínimo y verifica que
   ninguna reviente y que el veredicto muestre los tres niveles.
   No sustituye una prueba E2E: es el candado barato contra referencias rotas. */

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const r = dirname(dirname(fileURLToPath(import.meta.url)));
const leer = f => readFileSync(join(r, "js", f), "utf8");

function elementoFalso() {
  const el = {
    innerHTML: "", textContent: "", hidden: false, value: "", scrollTop: 0, checked: false,
    dataset: {}, style: {}, classList: { toggle() {}, add() {}, remove() {}, contains: () => false },
    addEventListener() {}, focus() {}, scrollIntoView() {}, querySelector: () => null,
    querySelectorAll: () => [], setAttribute() {}, closest: () => null
  };
  return el;
}
function entorno() {
  const doc = {
    getElementById: () => elementoFalso(),
    querySelector: () => null, querySelectorAll: () => [],
    addEventListener() {}, createElement: elementoFalso, body: elementoFalso()
  };
  const win = { addEventListener() {}, scrollTo() {}, location: { hash: "#/v1" } };
  const codigo = `${leer("icons.js")}\n${leer("data.js")}\n${leer("motor.js")}\n${leer("app.js")}`;
  const factory = new Function("document", "window", "navigator", "location", "setTimeout", "clearTimeout",
    `${codigo}\n;return { S, TABS, RUTAS, ACCIONES, PASOS_WIZARD, entradasWizard, temporadaTexto, gradoDureza,` +
    ` v1,v2,v3,v4,v5,v6,v7,v8,v9,v10,v11,v12,v13,v14,v15,v17, render };`);
  const app = factory(doc, win, { onLine: true }, win.location, setTimeout, clearTimeout);
  return app;
}

/** deja el estado como si el usuario hubiera terminado el wizard */
function wizard(app, x = {}) {
  Object.assign(app.S.w, {
    paso: 6, modo: "A", lugar: "balcon", area: "1", luz: 6, tarde: false,
    altura: "ninguna", presupuesto: "p2", reciclado: false, dedicacion: "alta",
    cultivos: ["lechuga", "cilantro"]
  }, x);
  Object.assign(app.S.agua, { modo: "listo", zona: "merida", fuente: "llave", tratamiento: null }, x.agua || {});
  app.S.mes = x.mes || 12;
}

test("todas las rutas del router renderizan sin error", () => {
  const app = entorno();
  wizard(app);
  const casos = [["v1", []], ["v2", []], ["v3", []], ["v4", []], ["v5", []], ["v6", []], ["v6", ["lechuga"]],
                 ["v7", []], ["v8", []], ["v9", []], ["v10", []], ["v11", []], ["v12", []],
                 ["v13", []], ["v14", []], ["v15", []], ["v17", []]];
  for (const [nombre, params] of casos) {
    const fn = app.RUTAS[nombre];
    assert.ok(fn, `la ruta ${nombre} no está registrada`);
    const html = fn(params);
    assert.equal(typeof html, "string", `${nombre} no devolvió HTML`);
    assert.ok(html.length > 60, `${nombre} produjo una vista vacía`);
  }
});

test("V4 muestra los tres niveles del veredicto y sus razones", () => {
  const app = entorno();
  wizard(app);
  const html = app.v4();
  assert.match(html, /Óptimo/);
  assert.match(html, /Puedes, pero/);
  assert.match(html, /Lo que no puede ir aquí/);
  assert.match(html, /Por qué te lo recomendamos/);
  assert.match(html, /Raíz flotante/, "con balcón de 1 m², agua dura y $500 gana raíz flotante");
  assert.match(html, /Empieza por|Para balcón/i, "debe existir la franja en lenguaje llano");
  assert.match(html, /ilustrativos/, "el prototipo declara que los números son ilustrativos");
});

test("V4 · la estacionalidad del agua cambia el cálculo (la demo del pitch)", () => {
  const app = entorno();
  wizard(app, { agua: { modo: "listo", zona: "merida", fuente: "cisterna", tratamiento: null } });
  app.S.mes = 4; const abril = app.v4();
  app.S.mes = 7; const julio = app.v4();
  assert.notEqual(abril, julio, "el veredicto debe cambiar con el mes");
  assert.match(abril, /abril/);
  assert.match(julio, /julio/);
});

test("V3 arranca con la pregunta puerta y los pasos dependen del modo", () => {
  const app = entorno();
  app.S.w.modo = null;
  assert.match(app.v3(), /¿Ya sabes qué quieres sembrar\?/);
  assert.match(app.v3(), /No sé todavía/);

  app.S.w.modo = "B"; app.S.w.paso = 1;
  assert.equal(app.PASOS_WIZARD("B").length, 5, "el Modo B no pregunta cultivos: son la salida");
  app.S.w.modo = "A";
  assert.equal(app.PASOS_WIZARD("A").length, 6);
  app.S.w.paso = 3;
  assert.match(app.v3(), /pared o columna libre/, "E5 altura libre debe preguntarse");
  app.S.w.paso = 5;
  assert.match(app.v3(), /cuánto tiempo al día/i, "E8 dedicación debe preguntarse");
});

test("V2 pregunta qué haces con el agua y muestra la dureza efectiva", () => {
  const app = entorno();
  // la pregunta E10 y el resultado viven en la última pantalla del paso de agua
  Object.assign(app.S.agua, { modo: "zona", zona: "merida", fuente: "cisterna", tratamiento: "acidificar", paso: 4 });
  const html = app.v2();
  assert.match(html, /¿Qué agua vas a usar y qué le haces\?/);
  assert.match(html, /Dureza efectiva para el cálculo/);
  assert.match(html, /cisterna/i);
});

test("V17 es la home de cultivos con filtros", () => {
  const app = entorno();
  wizard(app);
  const html = app.v17();
  assert.match(html, /grid-cultivos/);
  assert.match(html, /Lechuga/);
  assert.match(html, /Cebollin|Cebollín/, "el catálogo ampliado debe verse");
  assert.match(html, /data-act="filtro"/, "los filtros son parte de la vista");
  app.S.filtro = "facil";
  assert.match(app.v17(), /Fáciles/);
});

test("la barra de navegación trae Cultivos y mantiene cinco destinos", () => {
  const app = entorno();
  assert.equal(app.TABS.length, 5);
  assert.ok(app.TABS.some(t => t.hash === "#/v17"), "Cultivos debe ser una pestaña");
  assert.ok(app.TABS.every(t => app.RUTAS[t.hash.replace("#/", "")]), "toda pestaña debe tener ruta");
});

test("V11 recorre los tres pasos y cierra con causa, confianza y contexto", () => {
  const app = entorno();
  wizard(app);
  Object.assign(app.S.dx, { paso: 1, donde: null, como: null, tiempo: null });
  assert.match(app.v11(), /¿Dónde se ve el problema\?/);
  Object.assign(app.S.dx, { paso: 4, donde: "hojas-nuevas", como: "amarillas", tiempo: "semana" });
  const html = app.v11();
  assert.match(html, /Causa probable/);
  assert.match(html, /Confianza (alta|media|baja)/);
  assert.match(html, /Qué tuvo en cuenta/, "debe decir qué datos usó (S4)");
  assert.match(html, /hierro/, "con agua dura de Mérida la hipótesis es hierro bloqueado");
  assert.match(html, /no reemplaza a una persona experta/);
});

test("las acciones del wizard avanzan y retroceden sin dejar pasos fantasma", () => {
  const app = entorno();
  const el = id => ({ dataset: { id }, classList: { toggle() {} }, textContent: "" });
  app.S.w.modo = null; app.S.w.paso = 1;
  app.ACCIONES["modo"](el("A"));
  assert.equal(app.S.w.modo, "A");
  assert.equal(app.S.w.paso, 1, "elegir modo reinicia el contador de pasos");
  app.S.w.lugar = "balcon"; app.S.w.area = "1";
  app.ACCIONES["altura"](el("alta"));
  assert.equal(app.S.w.altura, "alta");
  app.ACCIONES["mes"](el("7"));
  assert.equal(app.S.mes, 7, "el selector de mes del veredicto es accionable");
  app.ACCIONES["w-back"]();
  assert.equal(app.S.w.paso, 1, "en el primer paso no se sale del wizard");
});

test("ninguna vista imprime undefined o NaN, en los dos estados de la demo y sin conexión", () => {
  for (const demo of ["activo", "nuevo"]) {
    const app = entorno();
    app.S.demo = demo;
    if (demo === "activo") wizard(app);
    app.S.offline = true;
    const variantes = {
      v6: [[], ["lechuga"], ["espinaca"], ["inexistente"]],
      v9: [[], ["0"], ["3"], ["6"]],
      v12: [["cam"], ["borrosa"], ["resultado"]]
    };
    for (const [nombre, fn] of Object.entries(app.RUTAS)) {
      for (const p of (variantes[nombre] || [[]])) {
        const html = fn(p);
        assert.ok(html && html.length > 40, `${nombre}/${p.join("/")} (${demo}) quedó vacía`);
        assert.ok(!/>undefined|NaN|\[object Object\]/.test(html),
          `${nombre}/${p.join("/")} en modo ${demo} imprimió un valor roto`);
      }
    }
  }
});

test("el modo B entrega cultivos como salida, no como requisito", () => {
  const app = entorno();
  wizard(app, { modo: "B", cultivos: [], lugar: "azotea", area: "2", presupuesto: "p3", dedicacion: "baja" });
  const html = app.v4();
  assert.match(html, /Cultivos sugeridos para/, "el Modo B muestra la lista de cultivos del sistema");
  assert.match(html, /Óptimo|Empate/);
});
