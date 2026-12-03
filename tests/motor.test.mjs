/* Casos de prueba del algoritmo — corresponden a la tabla §6 de la especificación
   interna (12 de selección A1–B0/C1–C3 y 4 de diagnóstico D1–D4), con los valores
   ilustrativos del bundle público. Corren en CI: node --test */

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const r = dirname(dirname(fileURLToPath(import.meta.url)));
const datos = readFileSync(join(r, "js", "data.js"), "utf8");
const motor = readFileSync(join(r, "js", "motor.js"), "utf8");
const M = new Function(`${datos}\n${motor}\n;return RF_MOTOR;`)();

const aguaDura = { zonaId: "merida" };
const aguaMuyDura = { zonaId: "progreso" };
const aguaBlanda = { zonaId: "tapachula" };

const base = {
  modo: "A", cultivos: [], lugar: "balcon", area: 1, altura: "ninguna", luz: 6,
  tarde: false, presupuesto: "p2", reciclado: false, dedicacion: "alta", agua: aguaDura
};
const E = (x) => ({ ...base, ...x, agua: { ...base.agua, ...(x.agua || {}) } });

/** id → entrada evaluada (óptimo o posible), para afirmar sobre el ranking */
const evaluadas = res => Object.fromEntries(
  [res.optimo, ...res.posibles].filter(Boolean).map(s => [s.id, s]));
/** quién gana: el óptimo, o los empatados si el veredicto declara empate */
const ganadores = res => res.optimo ? [res.optimo.id] : (res.empate || []).map(t => t.id);

/* ============ SELECCIÓN ============ */

test("A1 · balcón 1 m², lechuga y cilantro, agua dura, $500: gana raíz flotante", () => {
  const res = M.recomendar(E({ cultivos: ["lechuga", "cilantro"] }), 12);
  assert.equal(res.optimo?.id, "dwc");
  assert.ok(res.optimo.razones.length >= 2, "el veredicto debe traer razones generadas");
  const torre = res.descartadas.find(d => d.id === "torre");
  assert.equal(torre?.tipo, "duro", "la torre debe caer por altura con motivo duro");
});

test("A2 · patio con jitomate grande: solo subirrigación sobrevive al filtro de categoría", () => {
  const res = M.recomendar(E({ lugar: "patio", area: 2, cultivos: ["jitomate"], presupuesto: "p3" }), 11);
  assert.equal(res.optimo?.id, "sub");
  assert.deepEqual(["dwc", "nft", "torre"], res.descartadas.map(d => d.id).sort());
  assert.match(res.descartadas[0].frase, /sustrato|pesa|húmedo/i);
});

test("A3 · pared libre de 1.8 m y 5 minutos al día: la torre no puede ganar por dedicación", () => {
  const res = M.recomendar(E({ area: 0.5, altura: "alta", cultivos: ["albahaca"], dedicacion: "baja", presupuesto: "p4" }), 4);
  assert.ok(["dwc", "sub"].includes(res.optimo?.id), `ganó ${res.optimo?.id} con dedicación baja`);
});

test("A4 · 1.5 m², presupuesto amplio y 15 min: NFT o torre entran en la conversación", () => {
  const res = M.recomendar(E({ area: 1.5, cultivos: ["lechuga", "fresa"], presupuesto: "p4", altura: "mesa" }), 11);
  const ev = evaluadas(res);
  assert.ok(ev.nft || ev.torre, "con área y presupuesto amplios, NFT o torre debían evaluarse");
  assert.ok(ganadores(res).length >= 1, "el veredicto debe cerrar una recomendación");
});

test("B1 · azotea, agua muy dura, 5 min, 'no sé qué sembrar': cultivos como salida", () => {
  const res = M.recomendar(E({ modo: "B", lugar: "azotea", area: 2, agua: aguaMuyDura,
    dedicacion: "baja", presupuesto: "p3" }), 5);
  assert.ok(ganadores(res).every(id => ["dwc", "sub"].includes(id)),
    `en azotea sin dedicación no puede ganar ${ganadores(res)}`);

  assert.ok(res.cultivos_sugeridos.length >= 3, "el Modo B debe entregar cultivos sugeridos");
  assert.ok(res.cultivos_sugeridos.every(x => x.compat > 0), "los cultivos sugeridos deben ser compatibles con la técnica ganadora");
  assert.ok(res.cultivos_sugeridos.some(c => c.c.tolerancia_calor === "alta"),
    "en mayo la lista debe favorecer los cultivos de calor");
});

test("B2 · el usuario elige jitomate desde una 'Posible': se promueve sustrato", () => {
  const res = M.recomendar(E({ modo: "A", lugar: "azotea", area: 2, cultivos: ["jitomate"],
    agua: aguaMuyDura, dedicacion: "alta", presupuesto: "p3" }), 5);
  assert.equal(res.optimo?.id, "sub");
});

test("el veredicto siempre entrega óptimo o empate, nunca ambos vacíos", () => {
  for (const e of [E({}), E({ modo: "B", area: 0.3, altura: "ninguna", presupuesto: "p1" }),
                   E({ modo: "C", cultivos: ["lechuga", "jitomate"] })]) {
    const res = M.recomendar(e, 12);
    assert.ok(res.optimo || res.empate, "veredicto sin salida: " + JSON.stringify(e));
    assert.ok(res.franja && res.franja.length > 20, "falta la franja en lenguaje llano");
  }
});

test("A-imposible · 0.3 m² con $250: queda raíz flotante y cada descarte trae su '¿y si…?'", () => {
  const res = M.recomendar(E({ area: 0.3, presupuesto: "p1", cultivos: ["lechuga"] }), 12);
  assert.equal(res.optimo?.id, "dwc");
  const d = res.descartadas.map(x => x.id);
  assert.ok(d.includes("nft") && d.includes("torre"), "NFT y torre debían quedar fuera: " + d);
  assert.ok(res.descartadas.every(x => x.frase), "todo descarte debe explicar su motivo");
  assert.ok(res.descartadas.some(x => x.oferta), "al menos un descarte blando debe ofrecer la salida");
});

test("B1-reciclado · marcar reciclado mejora el eje de costo de raíz flotante", () => {
  const comun = E({ lugar: "azotea", area: 2, dedicacion: "baja", presupuesto: "p2", agua: aguaMuyDura });
  const reciclado = E({ lugar: "azotea", area: 2, dedicacion: "baja", presupuesto: "p2", reciclado: true, agua: aguaMuyDura });
  const sin = evaluadas(M.recomendar(comun, 5)).dwc;
  const con = evaluadas(M.recomendar(reciclado, 5)).dwc;
  assert.ok(con.aportes.costo.valor > sin.aportes.costo.valor, "reciclar debe bajar el costo evaluado");
  assert.ok(ganadores(M.recomendar(reciclado, 5)).length >= 1);
});

test("el veredicto de empate se anuncia como empate, no como recomendación forzada", () => {
  const res = M.recomendar(E({ modo: "B", area: 2, luz: 5, lugar: "patio", presupuesto: "p3",
    dedicacion: "alta", agua: aguaBlanda }), 1);
  if (!res.empate) {
    assert.ok(res.optimo, "debe haber óptimo o empate");
    assert.ok(res.franja.includes(res.optimo.tecnica.corto), "la franja nombra al ganador");
  } else {
    assert.equal(res.optimo, null);
    assert.match(res.franja, /empate|decide por cultivo/i);
    assert.equal(res.empate.length, 2);
  }
});

test("B0 · interior anula el eje de calor para todas las técnicas", () => {
  const res = M.recomendar(E({ lugar: "interior", area: 2, luz: 2, modo: "B", presupuesto: "p3" }), 5);
  for (const t of res.posibles.concat(res.optimo || []).filter(Boolean)) {
    assert.ok(!t.aportes || t.aportes.calor.valor >= (t.tecnica?.perfil?.calor ?? 0),
      "en interior el calor no debe penalizar");
  }
});

test("C1 · agua estacional: la torre vuelve en julio y se cae en abril (el caso del pitch)", () => {
  const e = E({ modo: "B", area: 1.5, altura: "alta", lugar: "patio", presupuesto: "p4",
    dedicacion: "alta", agua: { fuente: "cisterna", zonaId: "merida" } });
  const julio = M.durezaEfectiva(e.agua, 7), abril = M.durezaEfectiva(e.agua, 4);
  assert.equal(julio.grado, "Baja");
  assert.equal(abril.grado, "Alta");
  assert.equal(abril.estacional, true);

  const g = res => res.optimo ? [res.optimo.id] : (res.empate || []).map(t => t.id);
  const rJulio = M.recomendar(e, 7), rAbril = M.recomendar(e, 4);
  assert.ok(g(rJulio).includes("torre"), "en julio la torre debe estar arriba: " + g(rJulio));
  assert.ok(!g(rAbril).includes("torre"), "en abril, con la cisterna baja, la torre no puede ganar: " + g(rAbril));
  const torre = r => (r.optimo?.id === "torre" ? r.optimo : r.posibles.find(p => p.id === "torre"));
  assert.ok(torre(rJulio).aportes.sarro.valor > torre(rAbril).aportes.sarro.valor);
  assert.match(rJulio.franja, /julio/); assert.match(rAbril.franja, /abril/);

  // y sin cisterna el fenómeno no ocurre: la variable que decide es el agua, no el mes
  const llave = M.recomendar({ ...e, agua: { fuente: "llave", zonaId: "merida" } }, 7);
  assert.ok(!g(llave).includes("torre"), "con agua de llave en julio la torre no debería ganar");
});

test("C2 · ósmosis: dureza efectiva baja, pero la letra chica aparece en las razones", () => {
  const ef = M.durezaEfectiva({ zonaId: "progreso", tratamiento: "osmosis" }, 4);
  assert.equal(ef.grado, "Baja");
  assert.match(ef.nota, /desperdicio|remineralizar/, "la ósmosis nunca es silenciosa: 3–4 L y remineralización");
  const res = M.recomendar(E({ modo: "B", area: 1.5, altura: "alta", presupuesto: "p4",
    agua: { zonaId: "progreso", tratamiento: "osmosis" } }), 4);
  assert.ok(res.optimo.razones.join(" ").match(/sarro|ósmosis|desperdicio/i));
});

test("C3 · sin tratamiento y agua muy dura: la torre pierde por sarro y ofrece el '¿y si…?'", () => {
  const res = M.recomendar(E({ modo: "B", area: 1.5, altura: "alta", lugar: "patio",
    presupuesto: "p4", agua: aguaMuyDura }), 4);
  const g = res.optimo ? [res.optimo.id] : (res.empate || []).map(t => t.id);
  assert.ok(!g.includes("torre"), "con agua muy dura la torre no puede ganar");
  const torre = res.posibles.find(p => p.id === "torre");
  assert.ok(torre, "la torre debía evaluarse (no descartarla de entrada: tiene altura)");
  assert.equal(torre.ejePerdido, "sarro");
  assert.match(torre.porqueNo, /sarro|boquillas|distribuidores/i);
});

/* ============ DIAGNÓSTICO ============ */

test("D1 · clorosis en hojas nuevas con agua dura: medir antes de comprar", () => {
  const dura = M.diagnosticar({ donde: "hojas-nuevas", como: "amarillas", tiempo: "semana" },
    { agua: aguaDura, ph: 7.2, tempSol: 28 }, 12);
  assert.match(dura.causa, /hierro/i);
  assert.equal(dura.confianza, "media");
  assert.match(dura.acciones[0], /pH|medir/i, "la primera acción debe ser medir, no gastar");
  assert.match(dura.nota, /dura|sarro/i);

  const blanda = M.diagnosticar({ donde: "hojas-nuevas", como: "amarillas", tiempo: "semana" },
    { agua: aguaBlanda, ph: 6.4, tempSol: 24 }, 12);
  assert.doesNotMatch(blanda.causa + (blanda.nota || ""), /agua dura/, "mismo síntoma, otra agua: otra hipótesis");
});

test("D2 · raíces oscuras con solución caliente: confianza alta y la razón cita la medición", () => {
  const r2 = M.diagnosticar({ donde: "raices", como: "oscuras", tiempo: "pocos" },
    { agua: aguaDura, ph: 6.6, tempSol: 31 }, 5);
  assert.equal(r2.confianza, "alta");
  assert.ok(r2.seguridad, "debe traer nota de seguridad (desinfectar la tijera)");
  assert.match(r2.acciones.join(" "), /31 °C/, "la temperatura medida debe entrar en la acción");
});

test("D3 · tallo afectado: el sistema no inventa causa y deriva a un experto", () => {
  const r3 = M.diagnosticar({ donde: "tallo", como: "flacidez", tiempo: "pocos" },
    { agua: aguaDura, ph: 6.5, tempSol: 27 }, 5);
  assert.equal(r3.confianza, "baja");
  assert.match(r3.acciones.join(" "), /foto|especialista|vivero|centro de extensión/i);
  assert.ok(r3.aviso, "el aviso de verificación es obligatorio");
});

test("D4 · el tiempo modula el orden de acciones sin cambiar la causa", () => {
  const corto = M.diagnosticar({ donde: "hojas-nuevas", como: "amarillas", tiempo: "pocos" },
    { agua: aguaDura, ph: 7.2, tempSol: 28 }, 12);
  const largo = M.diagnosticar({ donde: "hojas-nuevas", como: "amarillas", tiempo: "mucho" },
    { agua: aguaDura, ph: 7.2, tempSol: 28 }, 12);
  assert.match(corto.causa, /hierro/);
  assert.match(largo.causa, /hierro/, "S3 no cambia la causa");
  assert.ok(["media", "baja"].includes(largo.confianza) && largo.confianza !== "alta");
  assert.match(largo.acciones[0], /renueva/i, "con más de un mes, renovar la solución sube de prioridad");
});

test("toda salida del diagnóstico declara confianza y acciones en orden", () => {
  const donde = ["hojas-nuevas", "hojas-viejas", "raices", "tallo"];
  const como = ["amarillas", "manchas", "puntas", "flacidez", "oscuras"];
  let cubiertas = 0, total = 0;
  for (const d of donde) for (const c of como) {
    total++;
    const res = M.diagnosticar({ donde: d, como: c, tiempo: "semana" }, { agua: aguaDura, ph: 7, tempSol: 27 }, 12);
    assert.ok(res.causa, `${d}|${c}: sin causa`);
    assert.ok(["alta", "media", "baja"].includes(res.confianza), `${d}|${c}: confianza inválida`);
    assert.ok(res.acciones?.length >= 2, `${d}|${c}: faltan acciones`);
    assert.ok(res.contexto?.dureza_efectiva, `${d}|${c}: no consume el contexto del agua`);
    if (res.causa !== "No logramos identificarlo con claridad") cubiertas++;
  }
  assert.ok(cubiertas / total >= 0.6, `cobertura del árbol baja: ${cubiertas}/${total}`);
});
