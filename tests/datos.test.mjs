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
/* Las reglas de confianza del diagnóstico se prueban contra el motor en motor.test.mjs */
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

test("las técnicas existen, declaran perfil completo y los pesos suman 1", () => {
  assert.equal(D.tecnicas.length, 4, "el catálogo de técnicas es de cuatro");
  const ejes = ["calor", "sarro", "espacio", "costo", "dedicacion", "rendimiento"];
  for (const t of D.tecnicas) {
    assert.ok(t.id && t.nombre && t.ic && t.costo && t.costoReciclado, `técnica ${t.id} incompleta`);
    for (const e of ejes) assert.equal(typeof t.perfil[e], "number", `${t.id}: falta el eje ${e}`);
    assert.ok(t.riesgo, `${t.id}: toda técnica debe declarar su punto débil`);
    assert.ok(D.materialesPorTecnica[t.id], `${t.id}: falta la lista de materiales`);
  }
  for (const modo of ["A", "B", "C"]) {
    const suma = Object.values(D.pesos[modo]).reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(suma - 1) < 1e-6, `pesos del modo ${modo} suman ${suma}`);
    assert.ok(modo === "B" || D.pesos[modo].compatibilidad_cultivos > 0,
      `los modos A y C puntúan cultivos; B no`);
  }
});

test("los tratamientos de agua dicen qué corrigen y con qué letra chica", () => {
  assert.ok(D.tratamientos.length >= 5);
  const ids = D.tratamientos.map(t => t.id);
  for (const id of ["ninguno", "reposo", "acidificar", "hervir", "osmosis"]) assert.ok(ids.includes(id), `falta ${id}`);
  for (const t of D.tratamientos) {
    assert.equal(typeof t.efecto, "number", `${t.id}: efecto inválido`);
    assert.ok(t.efecto <= 0, `${t.id}: un tratamiento no puede endurecer el agua`);
    if (t.id === "reposo") assert.match(t.letra, /NO ablanda/i, "el reposo debe declararse honesto");
    if (t.id === "osmosis") assert.match(t.letra, /desperdicio/, "la ósmosis debe decir su costo hídrico");
  }
  assert.ok(D.fuentes.some(f => f.id === "cisterna"), "la cisterna de lluvia es la fuente regional: debe estar");
});

test("el catálogo ampliado trae categorías, ventana de siembra y compatibilidades", () => {
  const CATS = ["hoja", "hierba", "fruto_ligero", "fruto_pesado", "raiz", "lenoso"];
  assert.ok(D.cultivos.length >= 12, `catálogo demasiado corto: ${D.cultivos.length}`);
  const tec = D.tecnicas.map(t => t.id);
  for (const c of D.cultivos) {
    assert.ok(CATS.includes(c.categoria), `${c.id}: categoría inválida (${c.categoria})`);
    assert.ok(["alta", "media", "baja"].includes(c.tolerancia_calor), `${c.id}: tolerancia al calor inválida`);
    if (c.meses !== "todo") {
      assert.ok(Array.isArray(c.meses) && c.meses.every(m => m >= 1 && m <= 12), `${c.id}: ventana de siembra inválida`);
    }
    assert.deepEqual(Object.keys(c.compat).sort(), [...tec].sort(), `${c.id}: la matriz debe cubrir las 4 técnicas`);
    for (const v of Object.values(c.compat)) assert.ok([0, 0.5, 1].includes(v), `${c.id}: valor de matriz inválido`);
  }
  /* reglas que el algoritmo necesita del catálogo */
  assert.ok(D.cultivos.some(c => c.categoria === "raiz" && c.compat.dwc === 0), "la raíz exige sustrato");
  assert.ok(D.cultivos.some(c => c.categoria === "fruto_pesado"), "debe existir fruto pesado para el filtro duro");
  assert.ok(D.cultivos.some(c => c.categoria === "lenoso"), "debe existir hierba leñosa para el filtro duro");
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
  assert.ok(donde.includes("tallo"), "el árbol debe cubrir el tallo (el caso de confianza baja)");
  assert.ok(como.includes("amarillas"), "el árbol debe cubrir clorosis");
  assert.deepEqual(tiempo, ["pocos", "semana", "mucho"], "S3 alimenta la modulación del diagnóstico");
});

test("el catálogo de la home cubre las cuatro combinaciones que filtran el veredicto", () => {
  const hoja = D.cultivos.filter(c => c.categoria === "hoja").length;
  assert.ok(hoja >= 4, "el sureste siembra hoja casi todo el año: faltan hojas");
  assert.ok(D.cultivos.filter(c => c.meses === "todo").length >= 4, "debe haber cultivos de todo el año");
  assert.ok(D.cultivos.filter(c => c.meses !== "todo" && c.meses.includes(12)).length >= 3,
    "diciembre debe ofrecer variedad: es la ventana fresca");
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
