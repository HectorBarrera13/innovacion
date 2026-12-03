/* ============================================================
   Raíz Fresca · Prototipo navegable (PWA estática, datos mock)
   Vistas V1–V15 según la Especificación de la interfaz.
   ============================================================ */

/* ---------------- Estado ---------------- */
const S = {
  demo: "nuevo",              // "nuevo" (flujo A) | "activo" (Daniela, día 12)
  offline: false,             // simulación de sin conexión
  agua: { modo: null, zona: null, ph: "", dureza: "", ec: "", error: null },
  w: { paso: 1, lugar: null, area: "", luz: 6, tarde: false, presupuesto: null,
       reciclado: false, cultivos: ["lechuga", "cilantro"] },
  dx: { paso: 1, donde: null, como: null, tiempo: null },
  loginError: null,
  showForm: false,
  ultimaMedicion: { ...RF_DATA.ultimaMedicion },
  mediciones: [...RF_DATA.mediciones],
  tareas: RF_DATA.tareas.map(t => ({ ...t })),
  registroCosecha: false
};

const TABS = [
  { hash: "#/v7",  ic: "sun",         txt: "Hoy" },
  { hash: "#/v8",  ic: "sprout",      txt: "Mi cultivo" },
  { hash: "#/v11", ic: "stethoscope", txt: "Diagnóstico" },
  { hash: "#/v13", ic: "globe",       txt: "Impacto", maqueta: true },
  { hash: "#/v15", ic: "user",        txt: "Perfil",  maqueta: true }
];
const TAB_HASHES = TABS.map(t => t.hash);

/* ---------------- Utilidades ---------------- */
const $screen = document.getElementById("screen");
const $nav = document.getElementById("bottom-nav");
const $offline = document.getElementById("offline-banner");

function go(hash) { location.hash = hash; window.scrollTo(0, 0); }
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => (t.hidden = true), 2600);
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function flujoHeader(titulo, atras = "#/v7", paso = null, atrasAct = null) {
  return `<div class="flow-header">
    ${atrasAct
      ? `<button class="back" data-act="${atrasAct}" aria-label="Volver">${icon("chevron-left", 20)}</button>`
      : `<button class="back" data-go="${atras}" aria-label="Volver">${icon("chevron-left", 20)}</button>`}
    <div><div class="eyebrow">Raíz Fresca</div><h2 class="titulo" style="margin:0">${titulo}</h2></div>
    ${paso ? `<span class="chip gris steps">${paso}</span>` : ""}
  </div>`;
}
function maquetaBanner(vista) {
  return `<div class="maqueta-tag">${icon("sparkle", 14)} Función planificada — ${vista} es maqueta, no está en el prototipo</div>`;
}

/* Semáforos: ícono + texto, no solo color (accesibilidad §8) */
function semPh(v) {
  const r = RF_DATA.rangos.ph;
  if (v >= r.okMin && v <= r.okMax) return { cls: "ok", ic: "check-circle", txt: "En rango", detalle: "Tus plantas pueden absorber bien los nutrientes." };
  if (v >= r.atMin && v <= r.atMax) return { cls: "atencion", ic: "alert-triangle", txt: "Atención", detalle: "Está saliendo del rango ideal, obsérvalo y mide de nuevo mañana." };
  return { cls: "fuera", ic: "x-circle", txt: "Fuera de rango", detalle: v > r.atMax
    ? "pH alto: en agua dura es común. Agrega reductor de pH gota a gota hasta 6.0 y vuelve a medir en 30 minutos."
    : "pH bajo: agrega agua fresca o solución con pH alto y mide de nuevo en 30 minutos." };
}
function semTemp(v) {
  const r = RF_DATA.rangos.temp;
  if (v <= r.okMax) return { cls: "ok", ic: "check-circle", txt: "En rango", detalle: "La solución está a buena temperatura." };
  if (v <= r.atMax) return { cls: "atencion", ic: "alert-triangle", txt: "Atención", detalle: "El agua tibia pierde oxígeno: da sombra al contenedor y renueva un poco de agua al atardecer." };
  return { cls: "fuera", ic: "x-circle", txt: "Fuera de rango", detalle: "Muy caliente: mueve el sistema a la sombra más fresca y renueva 30% de la solución hoy." };
}
function semNivel(v) {
  if (v >= RF_DATA.rangos.nivel.okMin) return { cls: "ok", ic: "check-circle", txt: "En rango", detalle: "Nivel suficiente." };
  if (v >= 30) return { cls: "atencion", ic: "alert-triangle", txt: "Atención", detalle: "Repondrá agua mañana temprano para que las raíces no queden al aire." };
  return { cls: "fuera", ic: "x-circle", txt: "Fuera de rango", detalle: "Muy bajo: agrega agua hoy mismo, las raíces podrían secarse." };
}
const semHTML = (s, label, valor) =>
  `<div class="semaforo ${s.cls}"><span class="sem-ic">${icon(s.ic, 20)}</span><span>${label}: <strong>${valor}</strong> — ${s.txt}</span></div>
   <p class="small sem-det" style="margin-top:2px">${s.detalle}</p>`;

/* ---------------- Gráfica pH / temperatura (V8) ---------------- */
function grafiaMediciones() {
  const d = S.mediciones, W = 340, H = 150, PL = 30, PB = 22;
  const x = i => PL + (i * (W - PL - 10)) / (d.length - 1);
  const yPh = v => PB + ((8 - v) * (H - PB - 14)) / (8 - 4);
  const yT = v => PB + ((35 - v) * (H - PB - 14)) / (35 - 20);
  const bandaY1 = yPh(6.5), bandaY2 = yPh(5.5);
  const ptsPh = d.map((m, i) => `${x(i)},${yPh(m.ph)}`).join(" ");
  const ptsT = d.map((m, i) => `${x(i)},${yT(m.tempSol)}`).join(" ");
  return `<svg class="grafica" viewBox="0 0 ${W} ${H}" role="img"
      aria-label="Gráfica de pH y temperatura de los últimos días. pH subió de 6.4 a 7.2.">
    <rect class="banda-ok" x="${PL}" y="${bandaY1}" width="${W - PL - 10}" height="${bandaY2 - bandaY1}"></rect>
    <line class="eje" x1="${PL}" y1="${H - 6}" x2="${W - 6}" y2="${H - 6}"></line>
    <text x="2" y="${yPh(7)}">7</text><text x="2" y="${yPh(6)}">6</text><text x="2" y="${yPh(5)}">5</text>
    <polyline class="serie-ph" points="${ptsPh}"></polyline>
    <polyline class="serie-temp" points="${ptsT}"></polyline>
    ${d.map((m, i) => `<circle cx="${x(i)}" cy="${yPh(m.ph)}" r="3.5"><title>Día ${m.dia}: pH ${m.ph}</title></circle>`).join("")}
    ${d.map((m, i) => `<circle class="temp" cx="${x(i)}" cy="${yT(m.tempSol)}" r="3"><title>Día ${m.dia}: ${m.tempSol} °C</title></circle>`).join("")}
    ${d.map((m, i) => `<text x="${x(i) - 8}" y="${H - 6}">d${m.dia}</text>`).join("")}
    <text x="${W - 92}" y="12" fill="#2F6B40">— pH</text>
    <text x="${W - 52}" y="12" fill="#8A6114">--- °C</text>
  </svg>`;
}

/* ============================================================
   VISTAS
   ============================================================ */

/* ---------- V1. Bienvenida y registro (Prototipo) ---------- */
function v1() {
  const err = S.loginError;
  return `<div class="screen-inner center" style="padding-top:26px">
    ${logoPlant(112)}
    <div class="brand">Raíz Fresca</div>
    <p class="subtitle">Cultiva en casa, sin ser experto</p>
    <div class="puntos-valores" style="text-align:left">
      <div class="punto-valor"><span class="pv-ic">${icon("compass")}</span> Diseño guiado para tu espacio y tu agua</div>
      <div class="punto-valor"><span class="pv-ic">${icon("clipboard")}</span> Cuidado diario con tareas claras</div>
      <div class="punto-valor"><span class="pv-ic">${icon("stethoscope")}</span> Diagnóstico cuando algo se ve mal</div>
    </div>
    <button class="btn primario" data-act="crear-cuenta">Crear cuenta</button>
    <button class="btn contorno" data-go="#/v2">Iniciar sesión</button>
    ${err ? `<div class="error-card" role="alert">${err}</div>` : ""}
    <div id="form-cuenta" ${S.showForm ? "" : "hidden"}>
      <label class="campo" for="email">Correo</label>
      <input type="email" id="email" placeholder="tucorreo@ejemplo.com" autocomplete="email" class="${err ? "invalido" : ""}" value="${esc((S.login || {}).email || "")}">
      <label class="campo" for="pass">Contraseña</label>
      <input type="password" id="pass" placeholder="Mínimo 8 caracteres" autocomplete="new-password" value="${esc((S.login || {}).pass || "")}">
      <div class="checkbox-fila">
        <input type="checkbox" id="consent" ${(S.login || {}).consent ? "checked" : ""}>
        <label for="consent">Acepto el <a href="#" data-act="privacidad">aviso de privacidad</a>. Tus datos solo se usan para tus recomendaciones y no se comparten sin tu permiso.</label>
      </div>
      <button class="btn primario" data-act="registrarse">Crear cuenta y continuar</button>
    </div>
    <p class="small muted mt16">¿Solo quieres curiosear? <a href="#" data-act="ver-daniela">Ver la app como Daniela (cultivo en día 12)</a></p>
  </div>`;
}

/* ---------- V2. Zona y agua (Prototipo) ---------- */
function v2() {
  const a = S.agua;
  let detalle = "";
  if (a.modo === "zona" && a.zona) {
    const z = RF_DATA.zonas.find(z => z.id === a.zona);
    detalle = `<div class="info-card">
      <strong>Perfil de agua de ${esc(z.nombre)}</strong><br>
      Dureza: ${z.dureza} · pH típico: ${z.phTipico}${z.sarro ? ` · ${icon("alert-triangle", 14)} riesgo de sarro en tuberías y depósitos` : ""}
      <p class="small" style="margin-top:6px">${RF_DATA.aguaPerfil.nota}</p>
    </div>`;
  }
  if (a.modo === "listo") {
    const z = RF_DATA.zonas.find(z => z.id === a.zona);
    detalle = `<div class="info-card">${icon("check-circle", 16)} <strong>Perfil de agua cargado.</strong> ${z ? esc(z.nombre) : "Tiras reactivas"} · usaremos estos datos para tus recomendaciones. Puedes cambiarlo cuando quieras desde Perfil.</div>`;
  }
  if (a.modo === "tiras") {
    detalle = `<label class="campo" for="f-ph">pH del agua</label>
      <input type="number" id="f-ph" step="0.1" min="0" max="14" value="${a.ph}" placeholder="ej. 7.4">
      <label class="campo" for="f-dureza">Dureza (ppm de calcio)</label>
      <input type="number" id="f-dureza" step="10" min="0" max="800" value="${a.dureza}" placeholder="ej. 250">
      <p class="ya-ayuda">¿No tienes tiras de dureza? Mide con las de acuario o deja este paso y elige una zona.</p>
      <label class="campo" for="f-ec">Conductividad EC (opcional, µS/cm)</label>
      <input type="number" id="f-ec" step="10" min="0" max="2000" value="${a.ec}" placeholder="si tienes medidor">
      ${a.error ? `<div class="error-card" role="alert">${a.error}</div>` : ""}
      <button class="btn chip-btn mt8" data-act="guardar-tiras">Guardar mi perfil de agua</button>`;
  }
  const puedeContinuar = (a.modo === "zona" && a.zona) || a.modo === "listo";
  return `${flujoHeader("Tu zona y tu agua", "#/v1", "Paso 1 de 2")}
    <p>La app conoce el agua de tu región para darte recomendaciones locales. No necesitas sensores.</p>
    <button class="opcion ${a.modo === "zona" ? "seleccionado" : ""}" data-act="modo-zona">
      <span class="emoji">${icon("map-pin", 24)}</span><span class="txt"><strong>Elegir mi zona</strong><span>Rápido: usamos el perfil de agua de tu municipio</span></span>
    </button>
    ${a.modo === "zona" ? `<select id="sel-zona" aria-label="Elige tu zona" style="margin-bottom:12px">
      <option value="">Selecciona tu zona…</option>
      ${RF_DATA.zonas.map(z => `<option value="${z.id}" ${a.zona === z.id ? "selected" : ""}>${esc(z.nombre)}</option>`).join("")}
    </select>` : ""}
    <button class="opcion ${a.modo === "tiras" ? "seleccionado" : ""}" data-act="modo-tiras">
      <span class="emoji">${icon("flask", 24)}</span><span class="txt"><strong>Tengo tiras reactivas</strong><span>Ingresa tus propias medidas de pH y dureza</span></span>
    </button>
    ${detalle}
    <div class="info-card"><strong>¿Por qué importa el agua dura?</strong><br>El sureste tiene agua con mucho calcio. Aunque tu solución tenga nutrientes, el pH alto los "bloquea": la planta pasa hambre con la mesa puesta.</div>
    <div class="spacer"></div>
    ${!a.modo ? `<p class="small muted">Elige una opción para continuar.</p>` : ""}
    ${a.modo === "zona" && !a.zona ? `<p class="small muted">Selecciona tu zona para ver su perfil de agua.</p>` : ""}
    <button class="btn primario ${puedeContinuar ? "" : "deshabilitado"}" ${puedeContinuar ? 'data-go="#/v3"' : "disabled"}>Continuar</button>`;
}

/* ---------- V3. Diseño guiado, 4 pasos (Prototipo) ---------- */
function v3() {
  const w = S.w, paso = w.paso;
  let cuerpo = "", puede = true, aviso = "";
  if (paso === 1) {
    cuerpo = `<h3 class="sub">¿Dónde vas a cultivar?</h3>
      <div class="opcion-grid">
        ${RF_DATA.lugares.map(l => `<button class="opcion ${w.lugar === l.id ? "seleccionado" : ""}" data-act="lugar" data-id="${l.id}">
          <span class="emoji">${icon(l.ic, 24)}</span><span class="txt"><strong>${l.texto}</strong></span></button>`).join("")}
      </div>
      <label class="campo" for="f-area">Área aproximada (m²)</label>
      <input type="number" id="f-area" min="0.2" max="100" step="0.5" value="${w.area}" placeholder="ej. 1">
      <p class="ya-ayuda">Truco: una mesa pequeña ≈ 0.5 m². Un lugar para dos sillas ≈ 2 m².</p>`;
    puede = !!w.lugar && parseFloat(w.area) > 0;
  } else if (paso === 2) {
    cuerpo = `<h3 class="sub">¿Cuántas horas de sol directo recibe?</h3>
      <input type="range" id="f-luz" min="0" max="10" step="1" value="${w.luz}" aria-label="Horas de sol directo">
      <p class="center"><strong style="font-size:26px" id="luz-val">${w.luz} h</strong> de sol directo al día</p>
      <p class="ya-ayuda">Cuenta el sol que toca las hojas sin ventana de por medio. Si no sabes: sombra corta al mediodía ≈ 5–6 h.</p>
      <div class="checkbox-fila"><input type="checkbox" id="f-tarde" ${w.tarde ? "checked" : ""}>
        <label for="f-tarde">Por la tarde ya no le da sol (hay sombra de edificio o árbol)</label></div>`;
  } else if (paso === 3) {
    cuerpo = `<h3 class="sub">¿Cuánto quieres gastar para empezar?</h3>
      ${RF_DATA.presupuestos.map(p => `<button class="opcion ${w.presupuesto === p.id ? "seleccionado" : ""}" data-act="presupuesto" data-id="${p.id}">
        <span class="emoji">${icon("wallet", 24)}</span><span class="txt"><strong>${p.texto}</strong></span></button>`).join("")}
      <div class="checkbox-fila"><input type="checkbox" id="f-reciclado" ${w.reciclado ? "checked" : ""}>
        <label for="f-reciclado">Prefiero usar materiales reciclados que tengo en casa</label></div>`;
    puede = !!w.presupuesto;
  } else {
    cuerpo = `<h3 class="sub">¿Qué te gustaría cosechar?</h3>
      <p class="muted">Puedes elegir varios.</p>
      ${[["lechuga", "🥬"], ["cilantro", "🌿"], ["albahaca", "🍃"], ["chile", "🌶️"]].map(([id, e]) => {
        const c = RF_DATA.cultivos.find(c => c.id === id);
        const sel = w.cultivos.includes(id);
        return `<button class="opcion ${sel ? "seleccionado" : ""}" data-act="crop-toggle" data-id="${id}">
          <span class="emoji">${e}</span><span class="txt"><strong>${c.nombre}</strong><span>${c.dificultad} · ${c.ciclo}</span></span>
          ${sel ? '<span class="chip">✓ elegido</span>' : ""}</button>`;
      }).join("")}
      <div class="card plana mt16"><strong>Resumen</strong>
        <div class="fila-dato"><span>Lugar</span><strong>${esc((RF_DATA.lugares.find(l => l.id === w.lugar) || {}).texto || "—")} · ${esc(w.area || "—")} m²</strong></div>
        <div class="fila-dato"><span>Luz</span><strong>${w.luz} h${w.tarde ? " (sin sol de tarde)" : ""}</strong></div>
        <div class="fila-dato"><span>Presupuesto</span><strong>${esc((RF_DATA.presupuestos.find(p => p.id === w.presupuesto) || {}).texto || "—")}${w.reciclado ? " · reciclado" : ""}</strong></div>
        <div class="fila-dato"><span>Cultivos</span><strong>${w.cultivos.map(c => RF_DATA.cultivos.find(x => x.id === c).nombre).join(", ") || "—"}</strong></div>
      </div>`;
    puede = w.cultivos.length > 0;
  }
  return `${flujoHeader("Diseño guiado", paso === 1 ? "#/v2" : null, `Paso ${paso} de 4`, paso === 1 ? null : "w-back")}
    <div class="progress" role="progressbar" aria-valuenow="${paso}" aria-valuemax="4"><div style="width:${paso * 25}%"></div></div>
    ${cuerpo}
    <div class="spacer"></div>
    ${!puede ? `<p class="small muted" role="status">Completa este paso para continuar.</p>` : ""}
    <div class="btn-fila">
      ${paso > 1 ? `<button class="btn contorno" data-act="w-back">Atrás</button>` : ""}
      <button class="btn primario ${puede ? "" : "deshabilitado"}" ${puede ? `data-act="w-next"` : "disabled"}>${paso === 4 ? "Ver mi recomendación" : "Siguiente"}</button>
    </div>`;
}

/* ---------- V4. Resultado (Prototipo) ---------- */
function v4() {
  const sp = RF_DATA.sistemaPrincipal;
  return `${flujoHeader("Tu sistema recomendado", "#/v3")}
    <div class="card destacada">
      <div class="card-titulo" style="font-size:19px">${icon("sprout", 22)} ${esc(sp.nombre)}</div>
      <div class="mt8">
        <span class="chip">${sp.costo}</span>
        <span class="chip">${sp.dificultad}</span>
        <span class="chip">${sp.espacio}</span>
      </div>
      <h3 class="sub" style="margin-top:14px">Por qué te lo recomendamos</h3>
      ${sp.razones.map(r => `<p class="razon">${icon("check", 17)} ${esc(r)}</p>`).join("")}
    </div>
    <h3 class="sub">También podrías usar</h3>
    ${RF_DATA.sistemasAlternativos.map(s => `<div class="card plana">
      <div class="card-titulo">${esc(s.nombre)}</div>
      <p class="small muted">${esc(s.nota)} · ${s.costo} · dificultad ${s.dificultad}</p>
    </div>`).join("")}
    <h3 class="sub">Cultivos sugeridos para tu clima</h3>
    <div class="mt8">
      ${S.w.cultivos.length ? S.w.cultivos.map(id => {
        const c = RF_DATA.cultivos.find(c => c.id === id);
        return `<span class="chip" style="margin:0 6px 6px 0">${c.emoji} ${c.nombre} · ${c.idoneidad}</span>`;
      }).join("") : '<p class="muted">Elegiste no sembrar aún: puedes hacerlo después desde el catálogo.</p>'}
    </div>
    <div class="spacer mt16"></div>
    <div class="btn-fila">
      <button class="btn contorno" data-go="#/v5">Ver detalle</button>
      <button class="btn fantasma" data-act="comparar">Comparar sistemas</button>
    </div>
    <button class="btn primario" data-act="empezar-cultivo">Empezar este cultivo</button>`;
}

/* ---------- V5. Detalle del sistema y materiales (Prototipo) ---------- */
function v5() {
  const total = RF_DATA.materiales.reduce((s, m) => s + m.costo, 0);
  return `${flujoHeader("Tu sistema, paso a paso", "#/v4")}
    <div class="card verde-oscuro center">
      <div style="display:flex;justify-content:center;padding:6px 0">${logoPlant(92)}</div>
      <h3 class="sub" style="color:#fff;margin:6px 0 0">Raíz flotante (Kratky)</h3>
      <p class="small" style="color:#C9D3C4">Las raíces cuelgan en la solución nutritiva; sin bombas ni electricidad.
      Agua → raíz → hoja, todo en un contenedor.</p>
    </div>
    <h3 class="sub">Lista de materiales</h3>
    ${RF_DATA.materiales.map(m => `<div class="fila-dato">
      <span>${esc(m.item)}${m.alternativo ? `<br><em class="small muted">${icon("recycle", 13)} reciclado: ${esc(m.alternativo)}</em>` : ""}${m.nota ? ` <span class="chip gris">${m.nota}</span>` : ""}</span>
      <strong>$${m.costo}</strong></div>`).join("")}
    <div class="fila-dato"><span><strong>Total estimado</strong></span><strong style="color:var(--verde)">$${total}</strong></div>
    ${RF_DATA.materiales.some(m => m.item.includes("bomba")) ? "" : `<p class="small muted">Este sistema no requiere bomba de aire.</p>`}
    <h3 class="sub">Montaje</h3>
    ${RF_DATA.montaje.map((p, i) => `<div class="tarea"><input type="checkbox" id="m${i}">
      <label class="txt" for="m${i}"><strong>${i + 1}.</strong> ${esc(p)}</label></div>`).join("")}
    <div class="info-card">${icon("shield", 16)} <strong>Uso seguro:</strong> al manejar solución nutritiva y reductor de pH usa guantes, etiqueta los envases y guárdalos lejos de niños y mascotas.</div>
    <div class="btn-fila mt16">
      <button class="btn contorno" data-act="guardar-lista">Guardar lista</button>
      <button class="btn fantasma" data-act="compartir">Compartir</button>
    </div>
    <button class="btn primario" data-act="empezar-cultivo">Empezar este cultivo</button>`;
}

/* ---------- V6. Catálogo y ficha (Prototipo) ---------- */
function v6(cropId) {
  if (!cropId) {
    return `${flujoHeader("Catálogo de cultivos", "#/v7")}
      ${RF_DATA.cultivos.map(c => `<button class="opcion" data-go="#/v6/${c.id}">
        <span class="emoji">${c.emoji}</span>
        <span class="txt"><strong>${c.nombre}</strong><span>${c.ciclo} · ${c.dificultad}</span></span>
        <span class="chip ${c.apto ? "" : "rojo"}">${c.idoneidad}</span></button>`).join("")}`;
  }
  const c = RF_DATA.cultivos.find(c => c.id === cropId);
  if (!c) return v6();
  return `${flujoHeader(c.nombre, "#/v6")}
    <div class="card center"><div style="font-size:52px">${c.emoji}</div>
      <div class="mt8"><span class="chip ${c.apto ? "" : "rojo"}">${c.idoneidad} en tu sistema</span></div></div>
    ${!c.apto ? `<div class="warn-card">${icon("alert-triangle", 17)} No lo recomendamos para tu raíz flotante y tu clima. Si aun así lo intentas, usa solo una maceta de prueba.</div>` : ""}
    <div class="fila-dato"><span>Ciclo aproximado</span><strong>${c.ciclo}</strong></div>
    <div class="fila-dato"><span>Luz necesaria</span><strong>${c.luz}</strong></div>
    <div class="fila-dato"><span>Temperatura</span><strong>${c.temp}</strong></div>
    <div class="fila-dato"><span>Dificultad</span><strong>${c.dificultad}</strong></div>
    <div class="info-card">${icon("sun", 16)} <strong>En el sureste:</strong> ${esc(c.sureste)}</div>
    <button class="btn primario" data-act="agregar-cultivo" data-id="${c.id}">Agregar a mi cultivo</button>`;
}

/* ---------- V7. Hoy (Prototipo) ---------- */
function v7() {
  if (S.demo === "nuevo") {
    return `<div class="center empty-state" style="padding-top:34px">
      ${logoPlant(100)}
      <h2 class="titulo">Aún no tienes cultivo activo</h2>
      <p class="subtitle">En 5 minutos diseñamos tu sistema según tu espacio, tu luz y tu agua.</p>
      <button class="btn primario mt24" data-go="#/v2">Empezar con el diseño guiado</button>
      <p class="small muted mt16">O explora el catálogo <a href="#" data-go="#/v6">de cultivos</a>.</p>
    </div>`;
  }
  const d = RF_DATA.cultivo;
  const pendientes = S.tareas.filter(t => !t.hecha).length;
  const done = pendientes === 0;
  return `<div class="flow-header">
      <div><div class="eyebrow">Hola, ${esc(RF_DATA.usuario.nombre)} · ${esc(RF_DATA.usuario.zona)}</div>
      <h2 class="titulo" style="margin:0">Hoy es el Día ${d.dia}</h2></div>
      <button class="btn chip-btn icon-btn" data-go="#/v6" aria-label="Catálogo de cultivos">${icon("book", 19)}</button>
    </div>
    <div class="warn-card">${icon("sun", 17)} <strong>${esc(RF_DATA.clima.consejo)}</strong> — hoy ${RF_DATA.clima.temp} °C.</div>
    ${S.offline ? `<div class="error-card" role="alert">${icon("wifi-off", 17)} Estás sin conexión. La aplicación sigue abierta y puedes medir y diagnosticar; la persistencia local se activa en el siguiente hito del prototipo.</div>` : ""}
    ${done ? `<div class="info-card">${icon("sparkles", 17)} <strong>¡Todo listo por hoy!</strong> Tu lechuga te lo agradece. Mañana: revisar nivel de agua otra vez.</div>` : ""}
    <h3 class="sub">Tareas de hoy (${S.tareas.filter(t => t.hecha).length}/${S.tareas.length})</h3>
    ${S.tareas.map(t => `<div class="tarea ${t.hecha ? "hecha" : ""}">
      <input type="checkbox" id="${t.id}" ${t.hecha ? "checked" : ""} data-act="toggle-tarea" data-id="${t.id}" aria-label="${esc(t.texto)}">
      <span class="tic">${icon(t.ic, 18)}</span>
      <label class="txt" for="${t.id}">${esc(t.texto)}${t.ajustadaPorCalor ? ' <span class="chip dorado">Ajustado por calor</span>' : ""}</label>
      ${t.accion ? `<button class="ir" data-go="#/v10" aria-label="Abrir registro de medición">${icon("chevron-right", 18)}</button>` : ""}
    </div>`).join("")}
    <div class="card plana">
      <div class="card-titulo">${icon("sprout", 19)} ${esc(d.nombre)} · ${esc(d.sistema)}</div>
      <p class="small muted">Etapa: <strong>${esc(d.etapa)}</strong> · Próximo hito: ${esc(d.proximoHito)}</p>
      <div class="timeline" style="margin-bottom:0">
        <div class="punto hecho"><span class="circ">${icon("check", 15)}</span>Siembra</div><div class="linea llena"></div>
        <div class="punto actual"><span class="circ">${icon("sprout", 15)}</span>Crecimiento</div><div class="linea"></div>
        <div class="punto"><span class="circ">${icon("basket", 15)}</span>Cosecha</div>
      </div>
    </div>
    <button class="btn contorno" data-go="#/v11">${icon("stethoscope", 18)} Algo se ve mal — diagnosticar</button>`;
}

/* ---------- V8. Mi cultivo (Prototipo) ---------- */
function v8() {
  if (S.demo === "nuevo") {
    return `<div class="center empty-state" style="padding-top:34px">${logoPlant(100)}
      <h2 class="titulo">Sin cultivo todavía</h2>
      <p class="subtitle">Cuando completes el diseño guiado, aquí verás tu sistema y su historial.</p>
      <button class="btn primario mt24" data-go="#/v2">Crear mi primer cultivo</button></div>`;
  }
  const d = RF_DATA.cultivo, m = S.ultimaMedicion;
  const sPh = semPh(m.ph), sT = semTemp(m.tempSol);
  return `${flujoHeader("Mi cultivo", "#/v7")}
    <div class="card verde-oscuro">
      <div class="card-titulo" style="color:#fff">${icon("leaf", 19)} ${esc(d.nombre)}</div>
      <p class="small" style="color:#C9D3C4">${esc(d.sistema)} · ${esc(d.espacio)} · Día ${d.dia} de ~${d.cicloTotal}</p>
      <div class="timeline" style="margin-bottom:0">
        <div class="punto hecho"><span class="circ">${icon("check", 15)}</span>Siembra</div><div class="linea llena"></div>
        <div class="punto actual"><span class="circ">${icon("sprout", 15)}</span>Crecim.</div><div class="linea"></div>
        <div class="punto"><span class="circ">${icon("basket", 15)}</span>Cosecha</div>
      </div>
    </div>
    <h3 class="sub">Última medición (día ${m.dia})</h3>
    <div class="card plana">
      ${semHTML(sPh, "pH", m.ph)}
      ${semHTML(sT, "Temp. solución", m.tempSol + " °C")}
      ${S.mediciones.length === 1 ? '<p class="small muted">Primera medición: el historial se construye midiendo cada 2–3 días.</p>' : ""}
    </div>
    <h3 class="sub">Historial</h3>
    ${S.mediciones.length ? grafiaMediciones() : `<p class="muted">Aún no hay mediciones registradas.</p>`}
    <div class="spacer"></div>
    <div class="btn-fila">
      <button class="btn secundario" data-go="#/v10">Registrar medición</button>
      <button class="btn primario" data-act="cosecha">Registrar cosecha</button>
    </div>
    <button class="btn fantasma" data-go="#/v3">Nuevo cultivo</button>`;
}

/* ---------- V9. Plan de cuidado (Prototipo) ---------- */
function v9(diaActivo = 3) {
  const g = RF_DATA.guiaTarea;
  return `${flujoHeader("Plan de cuidado", "#/v7")}
    <p class="muted">Tu semana de cultivo. Al abrir una tarea ves qué hacer, por qué y cómo.</p>
    <div class="cal" role="tablist">
      ${RF_DATA.plan.map((d, i) => `<button class="dia ${i === diaActivo ? "activo" : ""} ${i === 3 ? "hoy" : ""}" data-go="#/v9/${i}" role="tab" aria-selected="${i === diaActivo}">
        <strong>${d.dia}</strong>${d.tareas.length} tarea${d.tareas.length > 1 ? "s" : ""}
        <span class="puntos">${d.tareas.map(t => `<i title="${esc(t.texto)}"></i>`).join("")}</span>
      </button>`).join("")}
    </div>
    ${RF_DATA.plan[diaActivo].tareas.map(t => `<div class="card ${t.ajustadaPorCalor ? "destacada" : "plana"}">
      <div class="card-titulo">${icon(t.ic, 19)} ${esc(t.texto)}
        ${t.ajustadaPorCalor ? '<span class="chip dorado">Ajustado por calor</span>' : ""}</div>
      <p class="small"><strong>¿Qué?</strong> ${esc(g.que)}</p>
      <p class="small"><strong>¿Por qué?</strong> ${esc(g.porque)}</p>
      <p class="small"><strong>¿Cómo?</strong> ${esc(g.como)}</p>
      <div class="info-card">${icon("shield", 16)} ${esc(g.seguridad)}</div>
      <div class="btn-fila">
        <button class="btn secundario" data-act="plan-hecha">Marcar como hecha</button>
        <button class="btn contorno" data-act="plan-posponer">Posponer</button>
      </div>
    </div>`).join("")}
    <button class="btn fantasma" data-go="#/v7">Volver a Hoy</button>`;
}

/* ---------- V10. Registrar medición (Prototipo) ---------- */
function v10() {
  return `${flujoHeader("Registrar medición", "#/v8", "Día " + RF_DATA.cultivo.dia)}
    <div id="form-med">
      <label class="campo" for="m-ph">pH de la solución</label>
      <input type="number" id="m-ph" step="0.1" min="0" max="14" placeholder="ej. 6.2" value="7.2">
      <p class="ya-ayuda">Rango válido 0–14. Rango ideal para hojas de verdeo: 5.5–6.5 (ilustrativo, confirmar con fuente técnica).</p>
      <label class="campo" for="m-temp">Temperatura de la solución (°C)</label>
      <input type="number" id="m-temp" step="0.5" min="5" max="45" placeholder="ej. 25" value="28">
      <label class="campo" for="m-nivel">Nivel de agua (%) del recipiente</label>
      <input type="number" id="m-nivel" step="5" min="0" max="100" placeholder="ej. 70" value="55">
      <p class="small muted" style="margin-top:8px">${icon("info", 14)} Mide a la misma hora, preferente por la mañana.</p>
      <button class="btn primario mt16" data-act="guardar-medicion">Guardar y ver resultado</button>
    </div>
    <div id="res-med" hidden></div>`;
}
function resultadoMedicion(res) {
  const box = document.getElementById("res-med");
  const form = document.getElementById("form-med");
  box.innerHTML = res.error
    ? `<div class="error-card" role="alert">${icon("alert-triangle", 17)} ${esc(res.error)}</div>
       <button class="btn contorno" data-act="otra-med">Corregir valores</button>`
    : `${semHTML(res.ph, "pH", res.phV)}
       ${semHTML(res.temp, "Temperatura", res.tempV + " °C")}
       ${semHTML(res.nivel, "Nivel de agua", res.nivelV + "%")}
       <div class="info-card">${icon("pin", 16)} <strong>Sugerencia de hoy:</strong> por el pH alto, aplica reductor hasta 6.0 y <strong>vuelve a medir en 30 minutos</strong>, no antes.</div>
       <button class="btn primario" data-go="#/v7">Listo — volver a Hoy</button>`;
  box.hidden = false; form.hidden = !!res.error ? false : true;
  if (!res.error) box.scrollIntoView({ behavior: "smooth" });
}

/* ---------- V11. Diagnóstico por síntomas (Prototipo) ---------- */
function v11() {
  const dx = S.dx;
  if (dx.paso <= 3) {
    const paso = dx.paso;
    const [key, titulo, opciones] = [
      paso === 1 ? ["donde", "¿Dónde se ve el problema?", RF_DATA.diag.donde] :
      paso === 2 ? ["como", "¿Cómo se ve?", RF_DATA.diag.como] :
                   ["tiempo", "¿Cuánto tiempo lleva?", RF_DATA.diag.tiempo]
    ][0];
    const atras = paso === 1 ? "#/v7" : null;
    return `${flujoHeader("Diagnóstico por síntomas", atras, `Pregunta ${paso} de 3`, paso === 1 ? null : "dx-back")}
      <div class="progress"><div style="width:${paso * 33}%"></div></div>
      <h3 class="sub">${titulo}</h3>
      ${opciones.map(o => `<button class="opcion ${dx[key] === o.id ? "seleccionado" : ""}" data-act="dx" data-key="${key}" data-id="${o.id}">
        <span class="emoji">${o.swatch ? `<span class="swatch" style="background:${o.swatch}"></span>` : icon(o.ic || "info", 24)}</span><span class="txt"><strong>${o.texto}</strong></span></button>`).join("")}
      <div class="spacer"></div>
      ${!dx[key] ? `<p class="small muted">Elige una opción para continuar.</p>` : ""}
      <button class="btn primario ${dx[key] ? "" : "deshabilitado"}" ${dx[key] ? `data-act="dx-next"` : "disabled"}>
        ${paso === 3 ? "Ver posible causa" : "Siguiente"}</button>`;
  }
  /* Resultado */
  const r = buscarDiag(dx.donde, dx.como);
  return `${flujoHeader("Resultado del diagnóstico", "#/v7")}
    <div class="card ${r.confianza === "baja" ? "" : "destacada"}">
      <div class="eyebrow">Causa probable</div>
      <h3 class="sub" style="margin-top:4px">${esc(r.causa)}</h3>
      <span class="chip ${r.confianza === "alta" ? "" : r.confianza === "media" ? "dorado" : "rojo"}">
        Confianza ${r.confianza}</span>
      ${r.confianza === "baja" ? `<div class="warn-card" style="margin:12px 0 0">${icon("alert-triangle", 16)} No estamos seguros. ¿El problema apareció tras un cambio de clima o de nutriente? <button class="btn chip-btn" data-act="dx-extra">Sí, agregar ese dato</button></div>` : ""}
    </div>
    <h3 class="sub">Qué hacer, en orden</h3>
    ${r.acciones.map((a, i) => `<div class="tarea"><span class="chip gris" style="flex:none">${i + 1}</span><span class="txt">${esc(a)}</span></div>`).join("")}
    ${r.nota ? `<div class="info-card">${esc(r.nota)}</div>` : ""}
    ${r.extra ? `<div class="warn-card">${esc(r.extra)}</div>` : ""}
    <div class="info-card">${icon("shield", 16)} <strong>Verifica antes de aplicar cambios grandes.</strong> Este diagnóstico orienta, no reemplaza a una persona experta.</div>
    <div class="btn-fila">
      <button class="btn primario" data-act="dx-a-plan">Agregar al plan</button>
      <button class="btn contorno" data-go="#/v9">Ver guía</button>
    </div>
    <button class="btn fantasma" data-go="#/v12">${icon("camera", 17)} Probar con foto (función planificada)</button>
    <button class="btn fantasma" data-act="dx-reset">${icon("refresh", 16)} Hacer otro diagnóstico</button>`;
}
function buscarDiag(donde, como) {
  const R = RF_DATA.diagResultados;
  return R[`${donde}|${como}`] || R[`*|${como}`] || {
    causa: "No logramos identificarlo con claridad", confianza: "baja",
    acciones: ["Mide pH y temperatura hoy", "Toma una foto clara y pruébala en el diagnóstico por foto", "Observa 2–3 días sin cambiar nada más"],
    extra: "Con esta confianza baja, te recomendamos consultar a un especialista de un vivero o centro de extensión de tu municipio."
  };
}

/* ---------- V12. Diagnóstico por foto (Maqueta) ---------- */
function v12(fase = "cam") {
  const base = `${flujoHeader("Diagnóstico por foto", "#/v11")}${maquetaBanner("Diagnóstico por foto")}`;
  if (fase === "cam") return `${base}
    <div class="cam">
      <div class="marco">${icon("leaf", 40)}</div>
      <p class="guia">Toma la hoja con luz natural, sin sombra de tu mano</p>
      <button class="disparo" data-act="foto-tomar" aria-label="Tomar foto"></button>
    </div>
    <button class="btn contorno" data-act="foto-borrosa">Simular foto borrosa</button>`;
  if (fase === "borrosa") return `${base}
    <div class="cam"><div class="marco" style="filter:blur(5px)">${icon("leaf", 40)}</div>
      <p class="guia">La foto salió borrosa y no podemos analizarla bien.</p>
      <button class="disparo" data-act="foto-tomar" aria-label="Intentar de nuevo"></button></div>
    <div class="warn-card">Consejo: apoya el codo o usa el temporizador; con la mano temblando salen borrosas.</div>
    <button class="btn primario" data-act="foto-tomar">Intentar de nuevo</button>`;
  /* resultado */
  const f = RF_DATA.diagFoto;
  return `${base}
    <div class="cam" style="aspect-ratio:16/10;max-height:200px">
      <div class="photo-thumb">${icon("leaf", 44)}</div>
      <p class="guia">Hoja analizada ${icon("check", 15)}</p>
    </div>
    <div class="card destacada">
      <div class="eyebrow">Causa posible (análisis por IA)</div>
      <h3 class="sub" style="margin:4px 0">${esc(f.causa)}</h3>
      <span class="chip dorado">Confianza ${f.confianza}</span>
      <h3 class="sub">Acciones</h3>
      ${f.acciones.map((a, i) => `<p>${i + 1}. ${esc(a)}</p>`).join("")}
      <div class="info-card">${icon("check-circle", 16)} ${esc(f.nota)}</div>
    </div>
    <div class="btn-fila">
      <button class="btn primario" data-go="#/v7">Agregar al plan</button>
      <button class="btn contorno" data-go="#/v11">Mejorar con síntomas</button>
    </div>`;
}

/* ---------- V13. Impacto (Maqueta) ---------- */
function v13() {
  const im = RF_DATA.impacto;
  const maxKg = Math.max(...im.cosechasPorMes.map(m => m.kg));
  return `${flujoHeader("Impacto", "#/v7")}${maquetaBanner("Impacto")}
    <p class="muted">Lo que tu cultivo ha logrado (valores de ejemplo).</p>
    <div class="opcion-grid" style="grid-template-columns:1fr 1fr 1fr">
      <div class="card center stat-card" style="margin:0"><span class="stat-ic verde">${icon("basket", 26)}</span><strong class="stat-num">${im.cosechaKg} kg</strong><br><span class="small muted">cosecha estimada</span></div>
      <div class="card center stat-card" style="margin:0"><span class="stat-ic verde">${icon("droplet", 26)}</span><strong class="stat-num">${im.litrosAhorrados} L</strong><br><span class="small muted">agua ahorrada</span></div>
      <div class="card center stat-card" style="margin:0"><span class="stat-ic verde">${icon("truck", 26)}</span><strong class="stat-num">${im.kmEvitados} km</strong><br><span class="small muted">transporte evitado</span></div>
    </div>
    ${S.registroCosecha ? `<div class="info-card mt16">${icon("sparkles", 16)} ¡Cosecha del día 40 sumada! Se actualizó tu barra de octubre.</div>` : ""}
    <p class="small muted mt8">${esc(im.referencia)}</p>
    <h3 class="sub">Tus cosechas por mes</h3>
    <div class="card plana"><div class="barras">
      ${im.cosechasPorMes.map(m => `<div class="barra"><div style="height:${Math.round((m.kg / maxKg) * 96)}px" title="${m.kg} kg"></div><span>${m.mes}</span><span class="small">${m.kg} kg</span></div>`).join("")}
    </div></div>
    <div class="info-card">${icon("globe", 16)} ${esc(im.ods)}</div>
    <button class="btn primario" data-act="compartir">Compartir mi logro</button>
    <button class="btn fantasma" data-go="#/v8">Volver a mi cultivo</button>`;
}

/* ---------- V14. Planes (Maqueta) ---------- */
function v14() {
  return `${flujoHeader("Planes", "#/v15")}${maquetaBanner("Planes premium")}
    <div class="compara">
      <div class="col"><h3 class="sub" style="margin-top:0">Gratis</h3>
        <ul><li>Diseño guiado completo</li><li>Plan de cuidado básico</li><li>3 diagnósticos por mes</li></ul>
        <span class="chip">$0</span></div>
      <div class="col premium"><h3 class="sub" style="margin-top:0">Premium</h3>
        <ul><li>Diagnósticos con foto ilimitados</li><li>Métricas de impacto detalladas</li><li>Planes por temporada</li></ul>
        <span class="chip dorado">$ [COMPLETAR]</span></div>
    </div>
    <div class="warn-card">El precio se definirá con la disposición a pagar medida en la encuesta del proyecto.</div>
    <button class="btn fantasma" data-go="#/v15">Volver a Perfil</button>`;
}

/* ---------- V15. Perfil y ajustes (Maqueta) ---------- */
function v15() {
  return `${flujoHeader("Perfil y ajustes", "#/v7")}${maquetaBanner("Perfil")}
    <div class="card plana center">
      <div class="avatar">${icon("user", 30)}</div><strong>${esc(RF_DATA.usuario.nombre)}, ${RF_DATA.usuario.edad}</strong>
      <div class="mt8"><span class="chip">Plan ${esc(RF_DATA.usuario.plan)}</span> <a class="chip dorado" href="#/v14" style="text-decoration:none">Ver planes</a></div>
    </div>
    <h3 class="sub">Zona y agua (editable)</h3>
    <div class="fila-dato"><span>Zona</span><strong>${esc(RF_DATA.usuario.zona)}</strong></div>
    <div class="fila-dato"><span>Dureza</span><strong>${esc(RF_DATA.aguaPerfil.dureza)} · pH típico ${RF_DATA.aguaPerfil.phTipico}</strong></div>
    <button class="btn chip-btn mt8" data-go="#/v2">Cambiar perfil de agua</button>
    <h3 class="sub">Notificaciones</h3>
    <div class="fila-dato"><span>Tareas diarias (7:30)</span><button class="btn chip-btn seleccionado" data-act="toggle-switch">Activadas</button></div>
    <div class="fila-dato"><span>Alerta de calor alto</span><button class="btn chip-btn seleccionado" data-act="toggle-switch">Activadas</button></div>
    <h3 class="sub">Demo del prototipo</h3>
    <div class="fila-dato"><span>Ver como usuario nuevo (estado vacío)</span>
      <button class="btn chip-btn" data-act="demo-nuevo">${S.demo === "nuevo" ? "✓" : ""}</button></div>
    <div class="fila-dato"><span>Simular sin conexión</span>
      <button class="btn chip-btn ${S.offline ? "seleccionado" : ""}" data-act="toggle-offline">${S.offline ? "Activada" : "Desactivada"}</button></div>
    <h3 class="sub">Privacidad</h3>
    <p class="small muted">Tus datos de cultivo y agua se usan solo para tus recomendaciones. Puedes borrar tu cuenta cuando quieras.</p>
    <button class="btn contorno mt16" data-go="#/v1">Cerrar sesión</button>`;
}

/* ============================================================
   ROUTER
   ============================================================ */
const RUTAS = {
  v1, v2, v3, v4,
  v5, v7, v8, v10, v11,
  v6: p => v6(p[0]),
  v9: p => v9(parseInt(p[0] ?? 3, 10)),
  v12: p => v12(p[0] || "cam"),
  v13, v14, v15
};

function render() {
  const parts = (location.hash || "#/v1").replace("#/", "").split("/");
  const nombre = parts[0] || "v1";
  const fn = RUTAS[nombre] || v1;
  const html = fn(parts.slice(1));
  const conNav = TAB_HASHES.includes("#/" + nombre);
  $screen.innerHTML = html;
  $screen.classList.toggle("no-nav", !conNav);
  $nav.hidden = !conNav;
  $offline.hidden = !S.offline && navigator.onLine;
  if (conNav) {
    $nav.innerHTML = TABS.map(t => `<a href="${t.hash}" class="${location.hash.startsWith(t.hash) ? "activo" : ""}"
      ${location.hash.startsWith(t.hash) ? 'aria-current="page"' : ""}>
      <span class="ico" aria-hidden="true">${icon(t.ic, 21)}</span><span>${t.txt}</span>
      ${t.maqueta ? '<span class="mini-tag">maqueta</span>' : ""}</a>`).join("");
  }
  // restaurar foco/scrollo
  $screen.scrollTop = 0;
}

/* ============================================================
   ACCIONES (delegación de eventos)
   ============================================================ */
const ACCIONES = {
  "crear-cuenta": () => {
    S.showForm = true; S.loginError = null; render();
    document.getElementById("email").focus();
  },
  "ver-daniela": () => { S.demo = "activo"; go("#/v7"); },
  "registrarse": () => {
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("pass").value;
    const consent = document.getElementById("consent").checked;
    S.login = { email, pass, consent };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { S.loginError = "Ese correo no parece válido. Revisa que tenga forma de nombre@dominio.com"; }
    else if (pass.length < 8) { S.loginError = "La contraseña debe tener al menos 8 caracteres."; }
    else if (!consent) { S.loginError = "Necesitas aceptar el aviso de privacidad para continuar."; }
    else { S.showForm = false; go("#/v2"); return; }
    render();
  },
  "privacidad": () => toast("Avísalo: tus datos solo se usan para tus recomendaciones (demo)."),
  "modo-zona": () => { S.agua.modo = S.agua.modo === "zona" ? null : "zona"; render(); },
  "modo-tiras": () => { S.agua.modo = S.agua.modo === "tiras" ? null : "tiras"; S.agua.error = null; render(); },
  "guardar-tiras": () => {
    const ph = parseFloat(document.getElementById("f-ph").value);
    const du = parseFloat(document.getElementById("f-dureza").value);
    if (isNaN(ph) || ph < 0 || ph > 14) { S.agua.error = "El pH debe estar entre 0 y 14. Revisa la tira: si no cambia de color, mide con agua del grifo directo."; }
    else if (isNaN(du) || du < 0 || du > 800) { S.agua.error = "La dureza debe estar entre 0 y 800 ppm. Si no tienes tiras de dureza, usa la opción de zona."; }
    else { S.agua.modo = "listo"; S.agua.ph = ph; S.agua.dureza = du; S.agua.error = null; }
    render();
  },
  "guardar-zona": () => { S.agua.modo = "listo"; render(); },
  "lugar": (el) => { S.w.lugar = el.dataset.id; render(); },
  "presupuesto": (el) => { S.w.presupuesto = el.dataset.id; render(); },
  "crop-toggle": (el) => {
    const id = el.dataset.id;
    S.w.cultivos = S.w.cultivos.includes(id) ? S.w.cultivos.filter(c => c !== id) : [...S.w.cultivos, id];
    render();
  },
  "w-next": () => {
    if (S.w.paso === 1) { S.w.area = (document.getElementById("f-area") || {}).value ?? S.w.area; }
    if (S.w.paso === 4) { go("#/v4"); return; }
    S.w.paso = Math.min(4, S.w.paso + 1); render();
  },
  "w-back": () => { S.w.paso = Math.max(1, S.w.paso - 1); render(); },
  "empezar-cultivo": () => { S.demo = "activo"; S.w.paso = 1; toast("¡Cultivo iniciado! Día 1: siembra. Sigue el montaje de la lista."); go("#/v7"); },
  "comparar": () => toast("Tu raíz flotante gana en costo y simplicidad para 1 m². Compara a fondo en la vista Detalle."),
  "agregar-cultivo": () => toast("Agregado a tu plan de siembra"),
  "guardar-lista": () => toast("Lista guardada en tu teléfono (sin conexión funciona)."),
  "compartir": () => toast("Enlace del logro copiado (demo) — compártelo cuando quieras."),
  "toggle-tarea": (el) => {
    const t = S.tareas.find(t => t.id === el.dataset.id);
    t.hecha = el.checked; render();
  },
  "cosecha": () => {
    S.registroCosecha = true;
    toast("Cosecha registrada: sumaste 0.4 kg a tu impacto.");
    go("#/v13");
  },
  "guardar-medicion": () => {
    const phV = parseFloat(document.getElementById("m-ph").value);
    const tempV = parseFloat(document.getElementById("m-temp").value);
    const nivelV = parseFloat(document.getElementById("m-nivel").value);
    if (isNaN(phV) || phV < 0 || phV > 14 || isNaN(tempV) || tempV < 5 || tempV > 45 || isNaN(nivelV) || nivelV < 0 || nivelV > 100) {
      resultadoMedicion({ error: "Alguien de esos valores es imposible. Revisa: pH 0–14, temperatura 5–45 °C, nivel 0–100%." });
      return;
    }
    const res = { ph: semPh(phV), phV, temp: semTemp(tempV), tempV, nivel: semNivel(nivelV), nivelV };
    S.ultimaMedicion = { dia: RF_DATA.cultivo.dia, ph: phV, tempSol: tempV, nivel: nivelV };
    S.mediciones = [...S.mediciones.filter(m => m.dia !== RF_DATA.cultivo.dia), { dia: RF_DATA.cultivo.dia, ph: phV, tempSol: tempV }];
    resultadoMedicion(res);
  },
  "otra-med": () => render(),
  "dx": (el) => { S.dx[el.dataset.key] = el.dataset.id; render(); },
  "dx-back": () => { S.dx.paso = Math.max(1, S.dx.paso - 1); render(); },
  "dx-reset": () => { S.dx = { paso: 1, donde: null, como: null, tiempo: null }; render(); },
  "dx-next": () => { S.dx.paso = Math.min(4, S.dx.paso + 1); render(); },
  "dx-extra": () => { toast("Dato agregado: la causa probable puede cambiar con el clima reciente. Sigue los pasos conservadores."); },
  "dx-a-plan": () => {
    S.tareas.unshift({ id: "dx" + Date.now(), ic: "flask", texto: "Bajar pH a 6.0 y medir en 30 min", tipo: "agua", hecha: false, accion: "medicion" });
    toast("Agregado a las tareas de Hoy"); go("#/v7");
  },
  "foto-tomar": () => {
    const cam = document.querySelector(".cam");
    cam.innerHTML = `<div class="marco analyzing">${icon("search", 40)}</div><p class="guia">Analizando la foto…</p>`;
    setTimeout(() => go("#/v12/resultado"), 1200);
  },
  "foto-borrosa": () => go("#/v12/borrosa"),
  "plan-hecha": () => { toast("Tarea marcada como hecha"); go("#/v7"); },
  "plan-posponer": () => { toast("Pospuesta para mañana. El plan se ajustó solo."); go("#/v7"); },
  "toggle-switch": (el) => {
    el.classList.toggle("seleccionado");
    el.textContent = el.classList.contains("seleccionado") ? "Activadas" : "Pausadas";
  },
  "demo-nuevo": () => {
    S.demo = S.demo === "nuevo" ? "activo" : "nuevo";
    if (S.demo === "nuevo") S.tareas = RF_DATA.tareas.map(t => ({ ...t }));
    render(); toast(S.demo === "nuevo" ? "Vista de usuario nuevo (estado vacío). Vuelve a Perfil para regresar." : "Modo Daniela (día 12) activado.");
  },
  "toggle-offline": () => { S.offline = !S.offline; render(); }
};

document.addEventListener("click", e => {
  const nav = e.target.closest("[data-go]");
  if (nav) { e.preventDefault(); go(nav.dataset.go); return; }
  const act = e.target.closest("[data-act]");
  if (act && ACCIONES[act.dataset.act]) {
    e.preventDefault();
    ACCIONES[act.dataset.act](act);
  }
});
/* Capturas de inputs que viven entre renders */
function refrescarBotonPaso1() {
  const btn = document.querySelector('[data-act="w-next"]');
  if (!btn || S.w.paso !== 1) return;
  const ok = !!S.w.lugar && parseFloat(S.w.area) > 0;
  btn.disabled = !ok;
  btn.classList.toggle("deshabilitado", !ok);
}
document.addEventListener("input", e => {
  if (e.target.id === "f-area") { S.w.area = e.target.value; refrescarBotonPaso1(); }
  if (e.target.id === "f-luz") {
    S.w.luz = parseInt(e.target.value, 10);
    const lbl = document.getElementById("luz-val");
    if (lbl) lbl.textContent = S.w.luz + " h";
  }
  if (e.target.id === "f-ph") S.agua.ph = e.target.value;
  if (e.target.id === "f-dureza") S.agua.dureza = e.target.value;
  if (e.target.id === "f-ec") S.agua.ec = e.target.value;
});
document.addEventListener("change", e => {
  if (e.target.id === "sel-zona") { S.agua.zona = e.target.value || null; render(); }
  if (e.target.id === "f-tarde") S.w.tarde = e.target.checked;
  if (e.target.id === "f-reciclado") S.w.reciclado = e.target.checked;
});
window.addEventListener("hashchange", render);
window.addEventListener("offline", () => { $offline.hidden = false; });
window.addEventListener("online", () => { if (!S.offline) $offline.hidden = true; });

/* Iniciar en el flujo A (primer uso) */
if (!location.hash) location.hash = "#/v1";
render();
