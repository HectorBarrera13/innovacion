/* ============================================================
   Raíz Fresca · Motor de decisión (prototipo)
   ------------------------------------------------------------
   Implementación DE DEMOSTRACIÓN de los algoritmos del proyecto:
   selección de técnica (filtros → puntuación → veredicto en 3 niveles,
   con razones generadas) y diagnóstico por síntomas con contexto.

   Los pesos, umbrales y textos de este archivo son VALORES ILUSTRATIVOS
   para que el prototipo navegable muestre el comportamiento. La calibración
   regional validada (ponderaciones reales, perfiles de agua por zona y tabla
   completa de causas) es acervo interno del proyecto y no se publica aquí.
   ============================================================ */

const RF_MOTOR = (() => {
  const D = () => RF_DATA;                       // contenido del bundle
  const GRADOS = ["Baja", "Media", "Alta", "Muy alta"];
  const MESES_LLUVIA = [6, 7, 8, 9, 10];         // jun–oct: la cisterna está llena
  const NOMBRE_MES = ["", "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  const up = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- E10: el agua como estrategia, no como destino ---------- */
  function durezaEfectiva(agua, mes) {
    const base = agua.zonaId
      ? (D().zonas.find(z => z.id === agua.zonaId) || {}).dureza
      : (agua.durezaCustom || "Media");
    let idx = GRADOS.indexOf(base);
    let nota = null, estacional = false;

    if (agua.fuente === "cisterna") {
      // lluvia acumulada: blanda en temporada, dura cuando la cisterna baja
      if (MESES_LLUVIA.includes(mes)) { idx = 0; nota = "agua de lluvia en cisterna: casi sin sarro"; }
      else { idx = Math.max(idx, 2); estacional = true; nota = "cisterna baja en esta época: vuelve el agua dura"; }
    }
    const t = D().tratamientos.find(x => x.id === agua.tratamiento);
    if (t) { idx = Math.max(0, idx + t.efecto); if (t.letra && !nota) nota = t.letra; }
    if (agua.fuente === "garrafon") idx = 0;
    if (agua.fuente === "osmosis" || agua.tratamiento === "osmosis") idx = 0;
    if (agua.fuente === "garrafon" && !nota) nota = "agua de garrafón: casi sin sarro, pero el costo pesa cada mes";
    if ((agua.fuente === "osmosis" || agua.tratamiento === "osmosis") && !nota)
      nota = "ósmosis: sin sarro, a cambio de 3–4 L de desperdicio por litro útil y remineralizar";

    return { grado: GRADOS[Math.min(idx, 3)], nota, estacional,
      cambio: GRADOS.indexOf(base) !== Math.min(idx, 3) };
  }

  /* ---------- Fase 1: filtros duros ---------- */
  const CATS = ["hoja", "hierba", "fruto_ligero", "fruto_pesado", "raiz", "lenoso"];

  function filtrar(candidatas, e, motivos) {
    const cats = new Set(e.cultivos.map(id => (D().cultivos.find(c => c.id === id) || {}).categoria).filter(Boolean));
    const drop = (ids, tipo, frase, oferta) => {
      ids.forEach(id => { if (candidatas.includes(id)) motivos[id] = { tipo, frase, oferta }; });
      candidatas = candidatas.filter(t => !ids.includes(t));
      return candidatas;
    };

    if (e.modo !== "B") {
      if (cats.has("raiz")) candidatas = drop(["dwc", "nft", "torre"], "duro",
        "El rábano y la zanahoria necesitan sustrato profundo: solo la subirrigación los sostiene.",
        "¿Y si siembras la hoja en raíz flotante y la raíz en una maceta con mecha?");
      if (cats.has("fruto_pesado")) candidatas = drop(["dwc", "nft", "torre"], "duro",
        "El jitomate grande pesa mojado: en canales o torre se cae y rompe el cuello de la raíz.");
      if (cats.has("lenoso")) candidatas = drop(["dwc", "nft"], "duro",
        "Romero y orégano quieren la raíz seca y aireada: en solución continua se pudren.");
    }
    if (e.area < 0.8) candidatas = drop(["nft"], "duro",
      `Tus canales necesitan ~0.80 m corridos y tu espacio tiene ${e.area} m².`,
      "Con ese área, la torre vertical aprovecha la pared en su lugar.");
    if (e.altura === "ninguna") candidatas = drop(["torre"], "duro",
      "La torre pide una pared libre: 0.8 m sobre mesa o 1.5 m de pie.",
      "¿Y si liberas una pared de la cocina? Con eso la torre vuelve a ser opción.");
    if (e.presupuesto === "p1") candidatas = drop(["nft", "torre"], "duro",
      "Menos de $300 no alcanza: la bomba y el arranque suman ~$450 por sí solos.",
      "Por $300 sí alcanza: raíz flotante con tu bote reciclado, o subirrigación con cubeta.");
    if (e.dedicacion === "baja") candidatas = drop(["nft", "torre"], "blando",
      "Estos sistemas hay que verificarlos 15 min al día: flujo, temperatura y limpieza de boquillas.",
      "¿Y si los domingos sí tienes 20 minutos? Entonces la torre vuelve a la mesa.");
    if (e.area < 0.35) candidatas = drop(["sub"], "blando",
      "La subirrigación ocupa 0.35 m² por planta.",
      "Con 1 planta cabe: solo una maceta con mecha.");
    return candidatas;
  }

  /* ---------- Fase 2: ejes ---------- */
  function ejeCalor(t, e) {
    let v = t.perfil.calor;
    // la película delgada de agua del NFT es lo que sufre primero en patio/azotea
    if ((e.lugar === "azotea" || e.lugar === "patio") && t.id === "nft") v -= 1;
    // sol de tarde sin sombra: castiga los sistemas de agua circulante delgada y la columna expuesta
    if (e.luz > 8 && !e.tarde && (t.id === "nft" || t.id === "torre")) v -= 1;
    if (e.lugar === "interior") v += 1;
    return Math.max(0, Math.min(5, v));
  }
  function ejeSarro(t, ef) {
    let v = t.perfil.sarro;
    if (ef.grado === "Muy alta" && (t.id === "torre" || t.id === "nft")) v -= 1.5;
    else if (ef.grado === "Alta" && (t.id === "torre" || t.id === "nft")) v -= 1;
    return Math.max(0, Math.min(5, v));
  }
  function ejeEspacio(t, e) {
    let v = t.perfil.espacio;
    if (e.area < 0.5) { if (t.id === "sub") v -= 2; }
    if (e.area <= 1.5 && e.altura !== "ninguna" && t.id === "torre") v += 1;   // la pared trabaja
    if (e.area >= 2) { if (t.id === "nft" || t.id === "sub") v += 1; }
    return Math.max(0, Math.min(5, v));
  }
  function ejeCosto(t, e) {
    const br = { p1: 300, p2: 600, p3: 1000, p4: 99999 }[e.presupuesto] || 600;
    const tope = parseInt((e.reciclado ? t.costoReciclado : t.costo).split("–")[1] || "0", 10);
    let v = br >= tope ? 5 : br >= tope * 0.8 ? 4 : br >= tope * 0.6 ? 2 : 0;
    if (e.presupuesto === "p4") v = 5;
    if (e.reciclado && (t.id === "dwc" || t.id === "sub")) v = 5;
    return v;
  }
  function ejeCompat(t, e) {
    if (e.modo === "B" || !e.cultivos.length) return null;
    const vals = e.cultivos.map(id => (D().cultivos.find(c => c.id === id) || {}).compat?.[t.id] ?? 0);
    if (vals.some(v => v === 0)) return 0;
    return vals.every(v => v === 1) ? 5 : 3;
  }
  function ejeDedicacion(t, e) {
    if (e.dedicacion !== "baja") return 5;
    return (t.id === "dwc" || t.id === "sub") ? 5 : 1;
  }

  function score(t, e, ef, pesos) {
    const ejes = {
      compatibilidad_cultivos: ejeCompat(t, e),
      espacio: ejeEspacio(t, e),
      calor: ejeCalor(t, e),
      sarro: ejeSarro(t, ef),
      costo: ejeCosto(t, e),
      dedicacion: ejeDedicacion(t, e),
      rendimiento: t.perfil.rendimiento
    };
    let total = 0, aportes = {};
    for (const [k, peso] of Object.entries(pesos)) {
      const v = ejes[k];
      if (v === null || v === undefined) continue;
      const a = peso * v;
      aportes[k] = { valor: v, peso, aporte: +a.toFixed(3) };
      total += a;
    }
    return { id: t.id, total: +total.toFixed(3), aportes };
  }

  /* ---------- Generador de razones (nunca escritas a mano) ---------- */
  function razones(t, e, ef, sc, otras) {
    const out = [];
    const nom = (D().tecnicas.find(x => x.id === t.id) || {}).corto || t.nombre;
    const orden = Object.entries(sc.aportes).sort((a, b) => b[1].aporte - a[1].aporte);
    for (const [eje, info] of orden) {
      if (info.peso < 0.09) continue;
      if (eje === "calor" && info.valor >= 4)
        out.push(`Tu ${D().lugares.find(l => l.id === e.lugar)?.texto?.toLowerCase() || "espacio"} calienta rápido: ${nom} aguanta mejor la solución fría.`);
      else if (eje === "calor" && info.valor <= 2)
        out.push(`Ojo con el calor: ${nom} pierde puntos porque el agua del sistema sube de 30 °C al mediodía.`);
      else if (eje === "sarro")
        out.push(ef.grado === "Baja"
          ? `Tu agua termina saliendo ${ef.grado.toLowerCase()}${ef.nota ? ` (${ef.nota})` : ""}: el sarro deja de ser un problema para ${nom}.`
          : `Con agua ${ef.grado.toLowerCase()}, ${nom} ${info.valor >= 4 ? "casi no sufre de sarro" : "necesita limpieza y descalcificante seguido"}.`);
      else if (eje === "compatibilidad_cultivos" && info.valor === 5)
        out.push(`Cubre todos tus cultivos: ${e.cultivos.map(id => D().cultivos.find(c => c.id === id)?.nombre).join(", ")}.`);
      else if (eje === "compatibilidad_cultivos" && info.valor === 3)
        out.push(`Cubre lo principal; alguno de tus cultivos entra solo con condiciones.`);
      else if (eje === "espacio" && e.area <= 1)
        out.push(`Cabe en ${e.area} m² sin despejar la casa.`);
      else if (eje === "costo" && info.valor >= 4)
        out.push(`Dentro de tu presupuesto: ${e.reciclado ? t.costoReciclado : t.costo} llave en mano${e.reciclado ? " usando lo que ya tienes en casa" : " en kit híbrido"}.`);
      else if (eje === "dedicacion" && e.dedicacion === "baja" && info.valor === 5)
        out.push(`Con 5 minutos al día alcanza: no depende de bomba ni de verificar flujo.`);
      else if (eje === "rendimiento" && info.valor === 5)
        out.push(`Es la que más plantas te da por metro cuadrado.`);
      if (out.length >= 3) break;
    }
    if (!out.length) out.push(`${nom} es la suma de tus respuestas: ninguna otra técnica junta espacio, calor y agua en tu caso.`);
    return out.slice(0, 3);
  }

  /* ---------- cultivos recomendados por técnica (Modo B es la salida) ---------- */
  function cultivosDe(tecnicaId, e, mes) {
    const toler = { alta: 2, media: 1, baja: 0 };
    return D().cultivos
      .map(c => ({ c, compat: c.compat[tecnicaId] ?? 0, enTemporada: c.meses === "todo" || c.meses.includes(mes) }))
      .filter(x => x.compat > 0)
      .sort((a, b) => (b.compat - a.compat)
        || (Number(b.enTemporada) - Number(a.enTemporada))
        || (toler[b.c.tolerancia_calor] - toler[a.c.tolerancia_calor])
        || (a.c.dificultad === "Fácil" ? -1 : 1))
      .slice(0, 5);
  }

  /* ---------- Algoritmo completo ---------- */
  function recomendar(e, mes) {
    const motivos = {};
    let candidatas = D().tecnicas.map(t => t.id);
    candidatas = filtrar(candidatas, e, motivos);

    let confianza = "alta";
    if (!candidatas.length) {                        // relajación en orden
      const e2 = { ...e, dedicacion: "alta" };
      candidatas = filtrar(D().tecnicas.map(t => t.id), e2, motivos).length
        ? filtrar(D().tecnicas.map(t => t.id), e2, motivos) : ["dwc"];
      confianza = "baja";
    }

    const ef = durezaEfectiva(e.agua || {}, mes);
    const pesos = D().pesos[e.modo] || D().pesos.A;
    const ranked = candidatas
      .map(id => score(D().tecnicas.find(t => t.id === id), e, ef, pesos))
      .sort((a, b) => b.total - a.total);

    const UMBRAL_EMPATE = 0.08;   // ~1.6 % del máximo: solo empates reales
    let optimo = null, empate = null;
    if (ranked.length && (!ranked[1] || (ranked[0].total - ranked[1].total) >= UMBRAL_EMPATE)) optimo = ranked[0];
    else if (ranked.length >= 2) {
      empate = ranked.slice(0, 2).map(s => D().tecnicas.find(t => t.id === s.id));
    }

    const posibles = (empate ? ranked.slice(0, 3) : ranked.slice(1, 3)).map(sc => {
      const t = D().tecnicas.find(x => x.id === sc.id);
      const peor = Object.entries(sc.aportes).sort((a, b) => (a[1].aporte / a[1].peso) - (b[1].aporte / b[1].peso))[0];
      const porqueNo = {
        calor: "el calor de tu espacio le pesa: la solución se calienta y la raíz sufre",
        sarro: "el sarro de tu agua le tapan boquillas y distribuidores",
        costo: "se sale de tu presupuesto",
        espacio: "necesita más metro cuadrado del que tienes",
        dedicacion: "te pide más de 15 minutos al día",
        compatibilidad_cultivos: "no cubre alguno de los cultivos que pediste",
        rendimiento: "rinde menos por m²"
      }[peor?.[0]] || "pierde en el balance de tus respuestas";
      return { ...sc, tecnica: t, porqueNo, ejePerdido: peor?.[0] || null,
        cultivos: cultivosDe(sc.id, e, mes),
        oferta: sc.id === "torre" && e.altura === "ninguna" ? "¿Y si le liberas una pared de 1.5 m?" : null };
    });

    const descartadas = D().tecnicas
      .filter(t => t.id !== (optimo?.id || "") && !posibles.some(p => p.id === t.id))
      .map(t => ({ id: t.id, tecnica: t, ...(motivos[t.id] || { tipo: "blando",
        frase: "Queda lejos del balance de tus respuestas: pierde en varios ejes a la vez." }) }));

    const tOpt = optimo ? D().tecnicas.find(t => t.id === optimo.id) : null;
    return {
      modo: e.modo, mes,
      optimo: optimo ? { ...optimo, tecnica: tOpt,
        razones: razones(tOpt, e, ef, optimo), cultivos: cultivosDe(optimo.id, e, mes) } : null,
      empate,
      posibles, descartadas, agua: ef, confianza,
      franja: franja(optimo ? tOpt : null, e, ef, mes, empate),
      cultivos_sugeridos: (() => {
        const g = optimo ? optimo.id : (empate ? empate[0].id : (posibles[0] || {}).id);
        return cultivosDe(g || "dwc", e, mes);
      })()
    };
  }

  function franja(t, e, ef, mes, empate) {
    const lugar = (D().lugares.find(l => l.id === e.lugar) || {}).texto || "tu espacio";
    const base = `${lugar.toLowerCase()} de ${e.area} m² con agua ${ef.grado.toLowerCase()}`;
    if (empate) return `Para ${base}, en ${NOMBRE_MES[mes]} hay un empate entre ${empate[0].corto} y ${empate[1].corto}: decide por cultivo.`;
    if (!t) return `Para ${base} no encontramos una técnica clara: empecemos por ${D().tecnicas[0].corto} con confianza baja.`;
    const est = ef.estacional ? ` (veredicto de ${NOMBRE_MES[mes]}: con la cisterna baja)`
      : ef.grado === "Baja" && ef.nota ? ` (veredicto de ${NOMBRE_MES[mes]}: ${ef.nota})` : "";
    return `Para ${base}${est}, lo más seguro es ${t.corto || t.nombre.toLowerCase()}.`;
  }

  /* ---------- §5.7 Motor de diagnóstico ---------- */
  function diagnosticar(dx, ctx, mes) {
    const { donde, como, tiempo } = dx;
    const agua = ctx.agua || {};       // { zonaId | durezaCustom, fuente, tratamiento }
    const ef = durezaEfectiva(agua, mes || new Date().getMonth() + 1);
    const dura = ef.grado === "Alta" || ef.grado === "Muy alta";
    const ph = Number(ctx.ph || 0), temp = Number(ctx.tempSol || 0);

    let base = null;
    if (donde === "tallo") {
      base = { causa: "No logramos identificarlo con claridad", confianza: "baja",
        acciones: ["Toca el tallo: si está blando o aguado, es pudrición del cuello", "Mide pH y temperatura hoy",
          "Toma una foto clara y pruébala en el diagnóstico por foto"],
        extra: "Con el tallo afectado conviene preguntar pronto: un vivero o el centro de extensión de tu municipio lo resuelve en una visita." };
    }
    if (donde && como && donde !== "tallo") {
      if (donde === "hojas-nuevas" && como === "amarillas") {
        base = dura || ph > 6.8
          ? { causa: "Posible falta de hierro bloqueada por el pH", confianza: "media",
              acciones: [ph ? `Tu último pH fue ${ph}: por arriba de 6.8 el hierro no se absorbe aunque esté en la solución` : "Mide el pH antes de comprar nada",
                "Baja el pH a 6.0 con el reductor y espera 30 minutos",
                "Si en 5–7 días no mejora, aplica quelato de hierro a media dosis"],
              nota: `Tu agua sale ${ef.grado.toLowerCase()} (${ef.nota || "perfil de tu zona"}): es el cuadro clásico de agua dura.` }
          : { causa: "Falta de nitrógeno o solución agotada", confianza: "media",
              acciones: ["Revisa cuándo renovaste la solución por última vez", "Renueva 30% de la solución", "Aplica nutriente completo a media dosis"],
              nota: `Con agua ${ef.grado.toLowerCase()} el hierro suele quedar descartado como culpable.` };
      }
      else if (donde === "hojas-viejas" && como === "amarillas")
        base = { causa: "Falta de nitrógeno o raíz agotada", confianza: "media",
          acciones: ["Mira si el agua está turbia o huele mal", "Renueva 30% de la solución", "Aplica nutriente completo a media dosis"] };
      else if (donde === "raices" && como === "oscuras")
        base = { causa: "Posible pudrición de raíz (falta de oxígeno)", confianza: "alta",
          acciones: ["Saca la planta y recorta las raíces marrones o blandas", "Renueva toda la solución",
            temp > 26 ? `Tu solución marcó ${temp} °C en el último registro: ahí cae el oxígeno — da sombra al contenedor` : "Baja la temperatura del agua: sombra en el contenedor"],
          seguridad: "Desinfecta la tijera con alcohol antes y después de cortar." };
      else if (como === "manchas")
        base = { causa: "Humedad retenida en la hoja (honguedad)", confianza: "media",
          acciones: ["Separa las hojas y quita las más afectadas", "Ventila: no riegues las hojas al atardecer", "Mide pH y EC: el exceso de nutriente también mancha"] };
      else if (como === "flacidez")
        base = tiempo === "pocos"
          ? { causa: "Golpe de calor o trasplante reciente", confianza: "media",
              acciones: ["Da sombra de 12 a 15 h hoy mismo", "Revisa el nivel y la temperatura de la solución", "Observa 24 h antes de cambiar algo más"] }
          : { causa: "Raíz comprometida o riego insuficiente", confianza: "baja",
              acciones: ["Mide pH y temperatura hoy", "Revisa las raíces de color y textura", "Toma una foto clara y pruébala en el diagnóstico por foto"] };
      else if (como === "puntas")
        base = { causa: "Ambiente muy seco o exceso de nutrientes", confianza: "baja",
          acciones: ["Rocía agua en las hojas al amanecer", "Reduce la dosis de nutriente a la mitad", "Observa 3 días antes de cambiar más cosas"],
          extra: "Con confianza baja, te sugerimos llevar una foto clara a un especialista de tu centro de extensión o vivero de confianza." };
    }
    if (!base) {
      base = (como === "oscuras")
        ? { causa: "Tejido dañado: puede ser pudrición o quemadura por nutriente", confianza: "baja",
            acciones: ["Revisa las raíces", "Renueva la solución", "Mide pH y temperatura"] }
        : { causa: "No logramos identificarlo con claridad", confianza: "baja",
            acciones: ["Mide pH y temperatura hoy", "Toma una foto clara y pruébala en el diagnóstico por foto", "Observa 2–3 días sin cambiar nada más"],
            extra: "Con esta confianza baja, te recomendamos consultar a un especialista de un vivero o centro de extensión de tu municipio." };
    }

    /* S3 modula la confianza y el orden de acciones, no la causa */
    const niveles = ["baja", "media", "alta"];
    let i = niveles.indexOf(base.confianza);
    const original = base.confianza;
    if (tiempo === "mucho") {
      if (i > 0) i -= 1;
      if (!base.acciones.some(a => /renueva/i.test(a)))
        base.acciones.unshift("Renueva la solución completa: con más de un mes, el nutriente gastado y el sarro acumulado pesan más que un ajuste fino");
      base.acotacion = "Lleva más de un mes: primero renovamos, después ajustamos.";
    } else if (tiempo === "pocos") {
      base.acotacion = "Apareció en pocos días: casi siempre es algo del día (calor, pH, trasplante) y no del sistema.";
    }
    base.confianza = niveles[i];
    base.confianza_original = original;
    base.contexto = { dureza_efectiva: ef.grado, ph, tempSol: temp, agua_nota: ef.nota };
    base.aviso = "Este diagnóstico orienta, no reemplaza a una persona experta.";
    return base;
  }

  return { durezaEfectiva, recomendar, cultivosDe, diagnosticar, NOMBRE_MES, MESES_LLUVIA, GRADOS };
})();
