/* Pruebas de contrato del contenido de `js/data.js`.
   El dominio de Raíz Fresca vive en el contenido calibrado: si una clave de
   diagnóstico, un rango del semáforo o un perfil de zona se rompe, la app
   muestra recomendaciones sin fundamento. Estas pruebas corren en CI. */

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const fuente = readFileSync(join(raiz, "js", "data.js"), "utf8");
const D = new Function(`${fuente}\n;return RF_DATA;`)();

const DUREZAS = ["Baja", "Media", "Alta", "Muy alta"];
const CONFIANZAS = ["alta", "media", "baja"];

test("el catálogo de la app está presente y cada cultivo tiene ficha completa", () => {
  assert.ok(Array.isArray(D.cultivos) && D.cultivos.length >= 4, "cultivos debe traer varias entradas");
  const ids = new Set();
  for (const c of D.cultivos) {
    for (const campo of ["id", "nombre", "ciclo", "temp", "dificultad", "sureste"]) {
      assert.ok(c[campo], `${c.id ?? "(sin id)"} carece de "${campo}"`);
    }
    assert.equal(typeof c.apto, "boolean", `${c.id}: "apto" debe ser booleano`);
    assert.ok(!ids.has(c.id), `id de cultivo duplicado: ${c.id}`);
    ids.add(c.id);
    assert.match(c.sureste, /sureste/i, `${c.id}: la nota debe explicar la condición local`);
  }
});

test("los lugares, presupuestos y zonas usan identificadores estables", () => {
  for (const l of D.lugares) assert.ok(l.id && l.texto && l.ic, "lugar incompleto");
  assert.deepEqual(D.lugares.map(l => l.id), ["interior", "balcon", "patio", "azotea"]);
  for (const p of D.presupuestos) assert.ok(p.id && p.texto, "presupuesto incompleto");
  assert.equal(D.presupuestos.length, 4);
});

test("los perfiles de agua por zona son coherentes con el semáforo de sarro", () => {
  assert.ok(D.zonas.length >= 4, "faltan zonas");
  for (const z of D.zonas) {
    assert.ok(z.id && z.nombre, "zona sin id ni nombre");
    assert.ok(DUREZAS.includes(z.dureza), `${z.id}: dureza fuera de vocabulario (${z.dureza})`);
    assert.ok(z.phTipico > 5 && z.phTipico < 9.5, `${z.id}: pH típico fuera de rango físico`);
    assert.equal(typeof z.sarro, "boolean");
    if (z.dureza === "Alta" || z.dureza === "Muy alta") {
      assert.equal(z.sarro, true, `${z.id}: dureza ${z.dureza} debe marcar riesgo de sarro`);
    }
    if (z.dureza === "Baja") {
      assert.equal(z.sarro, false, `${z.id}: dureza baja no puede marcar sarro`);
    }
  }
});

test("el semáforo tiene bandas ordenadas y solapadas por severidad", () => {
  const { ph, temp, nivel } = D.rangos;
  assert.ok(ph.atMin <= ph.okMin && ph.okMax <= ph.atMax, "pH: la banda advertida debe contener a la buena");
  assert.ok(temp.okMax < temp.atMax, "temperatura: el umbral crítico debe ser mayor que el bueno");
  assert.ok(nivel.okMin > 0 && nivel.okMin < 100, "nivel: porcentaje fuera de rango");
});

test("el árbol de diagnóstico declara opciones completas y sin duplicados", () => {
  const donde = D.diag.donde.map(o => o.id);
  const como = D.diag.como.map(o => o.id);
  const tiempo = D.diag.tiempo.map(o => o.id);
  for (const [nombre, lista] of [["donde", donde], ["como", como], ["tiempo", tiempo]]) {
    assert.ok(lista.length >= 3, `diag.${nombre} incompleto`);
    assert.equal(new Set(lista).size, lista.length, `diag.${nombre} tiene ids duplicados`);
  }
  assert.ok(donde.includes("raices"), "el árbol debe cubrir raíces (pudrición)");
  assert.ok(como.includes("amarillas"), "el árbol debe cubrir clorosis");
});

test("toda respuesta del diagnóstico apunta a sintomas reales y declara confianza", () => {
  const donde = new Set(D.diag.donde.map(o => o.id));
  const como = new Set(D.diag.como.map(o => o.id));
  const claves = Object.keys(D.diagResultados);
  assert.ok(claves.length >= 3, "el árbol de causas quedó vacío");
  for (const clave of claves) {
    const [parte, sintoma] = clave.split("|");
    assert.equal(clave.split("|").length, 2, `${clave}: la clave debe ser "donde|como"`);
    assert.ok(parte === "*" || donde.has(parte), `${clave}: "donde" no existe en el árbol`);
    assert.ok(como.has(sintoma), `${clave}: "como" no existe en el árbol`);
    const r = D.diagResultados[clave];
    assert.ok(r.causa, `${clave}: sin causa`);
    assert.ok(CONFIANZAS.includes(r.confianza), `${clave}: confianza inválida (${r.confianza})`);
    assert.ok(Array.isArray(r.acciones) && r.acciones.length >= 2, `${clave}: faltan acciones en orden`);
    for (const a of r.acciones) assert.ok(a.length > 10, `${clave}: acción demasiado vaga`);
  }
});

test("la confianza baja existe como salida diseñada del diagnóstico", () => {
  const conBaja = Object.entries(D.diagResultados).filter(([, r]) => r.confianza === "baja");
  assert.ok(conBaja.length >= 1, "el árbol debe tener al menos una salida de confianza baja");
  const conComodin = Object.keys(D.diagResultados).filter(k => k.startsWith("*|"));
  assert.ok(conComodin.length >= 1, "debe existir un comodín para combinaciones no catalogadas");
});

test("el diagnóstico por foto declara su nivel de confianza", () => {
  assert.ok(D.diagFoto.causa, "diagFoto sin causa");
  assert.ok(CONFIANZAS.includes(D.diagFoto.confianza), "diagFoto sin confianza válida");
  assert.ok(Array.isArray(D.diagFoto.acciones) && D.diagFoto.acciones.length >= 1);
});

test("las tareas diarias y la medición de ejemplo son consistentes con los rangos", () => {
  assert.ok(D.tareas.length >= 3, "el plan diario debe traer varias tareas");
  for (const t of D.tareas) {
    assert.ok(t.id && t.texto && t.tipo, `tarea ${t.id ?? "?"} incompleta`);
    assert.ok(t.ic, `${t.id}: la tarea debe tener ícono (el texto no es el único canal)`);
    assert.equal(typeof t.hecha, "boolean", `${t.id}: "hecha" debe ser booleana`);
  }
  assert.ok(D.tareas.some(t => t.accion === "medicion"),
    "el plan diario debe incluir la tarea de medir (Flujo B)");
  const m = D.ultimaMedicion;
  assert.ok(m.ph > 0 && m.ph < 14, "pH de ejemplo imposible");
  assert.ok(m.tempSol > 15 && m.tempSol < 45, "temperatura de solución de ejemplo imposible");
  const { ph, temp } = D.rangos;
  const phMalo = m.ph < ph.atMin || m.ph > ph.atMax;
  const tempMala = m.tempSol > temp.atMax;
  assert.ok(phMalo || tempMalo || m.nivel < D.rangos.nivel.okMin,
    "la medición de ejemplo debe ilustrar un estado de riesgo (el caso de la spec §6)");
});

test("el impacto no publica cifras sin referencia", () => {
  assert.ok(D.impacto.referencia, "impacto sin referencia de comparación");
  assert.ok(D.impacto.ods && /ODS/.test(D.impacto.ods), "impacto sin vínculo a ODS");
  assert.ok(D.impacto.cosechaKg > 0 && D.impacto.litrosAhorrados > 0);
});
