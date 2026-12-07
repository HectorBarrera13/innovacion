/* ============================================================
   Raíz Fresca · Prototipo navegable (PWA estática, datos mock)
   Vistas V1–V15 según la Especificación de la interfaz.
   ============================================================ */

/* ---------------- Estado ---------------- */
const S = {
  demo: "nuevo",              // "nuevo" (flujo A) | "activo" (Daniela, día 12)
  offline: false,             // simulación de sin conexión
  agua: { modo: null, zona: null, ph: "", dureza: "", ec: "", error: null,
          fuente: null, tratamiento: null, paso: 1, origen: null },
  w: { paso: 1, modo: null, lugar: null, area: "", luz: 6, tarde: false,
       altura: null, presupuesto: null, reciclado: false, dedicacion: null,
       cultivos: ["lechuga", "cilantro"] },
  mes: new Date().getMonth() + 1,     // mes del veredicto (demo de estacionalidad)
  filtro: "mes",                      // filtro de la home de cultivos
  dx: { paso: 1, donde: null, como: null, tiempo: null },
  loginError: null,
  showForm: false,
  ultimaMedicion: { ...RF_DATA.ultimaMedicion },
  mediciones: [...RF_DATA.mediciones],
  tareas: RF_DATA.tareas.map(t => ({ ...t })),
  registroCosecha: false
};

const TABS = [
  { hash: "#/v7",  ic: "sun",      txt: "Hoy" },
  { hash: "#/v8",  ic: "sprout",   txt: "Mi cultivo" },
  { hash: "#/v11", ic: "stethoscope", txt: "Diagnóstico" },
  { hash: "#/v17", ic: "leaf",     txt: "Cultivos" },
  { hash: "#/v15", ic: "user",     txt: "Perfil", maqueta: true }
];
const TAB_HASHES = TABS.map(t => t.hash);

/* ---------------- Utilidades ---------------- */
const $screen = document.getElementById("screen");
const $nav = document.getElementById("bottom-nav");
const $offline = document.getElementById("offline-banner");

function go(hash) { location.hash = hash; window.scrollTo(0, 0); }
const enFrame = f => (window.requestAnimationFrame ? window.requestAnimationFrame(f) : setTimeout(f, 16));
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); clearTimeout(toast._o);
  enFrame(() => enFrame(() => t.classList.add("visible")));
  toast._t = setTimeout(() => {
    t.classList.remove("visible");
    toast._o = setTimeout(() => (t.hidden = true), 240);
  }, 2600);
}

/* Barra de progreso que crece desde el valor anterior (transición entre pasos) */
let progresoPrevio = 0;
function barraProgreso(pct, attrs = "") {
  const html = `<div class="progress"${attrs}><div style="width:${pct}%;--desde:${progresoPrevio}%"></div></div>`;
  progresoPrevio = pct;
  return html;
}
/* Agrupa los botones principales en la zona del pulgar (barra fija abajo) */
const acciones = html => `<div class="acciones">${html}</div>`;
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
    <text class="ley-ph" x="${W - 92}" y="12">— pH</text>
    <text class="ley-temp" x="${W - 52}" y="12">--- °C</text>
  </svg>`;
}

/* ============================================================
   VISTAS
   ============================================================ */

/* ---------- V1. Bienvenida y registro (Prototipo) ---------- */
function v1() {
  const err = S.loginError;
  /* Pantalla de registro: el logo rebota y sube, y solo queda el formulario */
  if (S.showForm) {
    return `<div class="screen-inner registro">
    <button class="back" data-act="cerrar-form" aria-label="Volver a la bienvenida">${icon("chevron-left", 20)}</button>
    <div class="registro-hero">
      <div class="hero-logo">${logoPlant(72)}</div>
      <div class="brand">Crea tu cuenta</div>
      <p class="subtitle">Cultiva en casa, sin ser experto</p>
    </div>
    <div id="form-cuenta">
      <label class="campo" for="email">Correo</label>
      <input type="email" id="email" placeholder="tucorreo@ejemplo.com" autocomplete="email" class="${err ? "invalido" : ""}" value="${esc((S.login || {}).email || "")}">
      <label class="campo" for="pass">Contraseña</label>
      <input type="password" id="pass" placeholder="Mínimo 8 caracteres" autocomplete="new-password" value="${esc((S.login || {}).pass || "")}">
      <div class="checkbox-fila">
        <input type="checkbox" id="consent" ${(S.login || {}).consent ? "checked" : ""}>
        <label for="consent">Acepto el <a href="#" data-act="privacidad">aviso de privacidad</a>. Tus datos solo se usan para tus recomendaciones y no se comparten sin tu permiso.</label>
      </div>
      ${err ? `<div class="error-card" role="alert">${err}</div>` : ""}
    </div>
    <div class="spacer"></div>
    <div class="registro-pie">
      <button class="btn primario" data-act="registrarse">Crear cuenta y continuar</button>
      <p class="small muted center mt16">¿Ya tienes cuenta? <a href="#" data-go="#/v2">Iniciar sesión</a></p>
      <p class="small muted center">¿Solo quieres curiosear? <a href="#" data-act="ver-daniela">Ver la app como Daniela (cultivo en día 12)</a></p>
    </div>
  </div>`;
  }
  return `<div class="screen-inner center bienvenida" style="padding-top:20px">
    <div class="hero-logo">${logoPlant(104)}</div>
    <div class="brand">Raíz Fresca</div>
    <p class="subtitle">Cultiva en casa, sin ser experto</p>
    <div class="puntos-valores" style="text-align:left">
      <div class="punto-valor"><span class="pv-ic">${icon("compass")}</span> Diseño guiado para tu espacio y tu agua</div>
      <div class="punto-valor"><span class="pv-ic">${icon("clipboard")}</span> Cuidado diario con tareas claras</div>
      <div class="punto-valor"><span class="pv-ic">${icon("stethoscope")}</span> Diagnóstico cuando algo se ve mal</div>
    </div>
    <button class="btn primario" data-act="crear-cuenta">Crear cuenta</button>
    <button class="btn contorno" data-go="#/v2">Iniciar sesión</button>
    <p class="small muted mt16">¿Solo quieres curiosear? <a href="#" data-act="ver-daniela">Ver la app como Daniela (cultivo en día 12)</a></p>
  </div>`;
}

/* ---------- V2. Zona y agua (Prototipo) ---------- */
/* Las tiras cuentan también después de guardarlas (modo "listo") */
const usaTiras = a => a.modo === "tiras" || (a.modo === "listo" && a.origen === "tiras");
const aguaLista = a => (a.modo === "zona" && !!a.zona) || a.modo === "listo";

/* ---------- V2. Zona y agua, en cuatro pantallas (Prototipo) ----------
   1 · cómo conocemos tu agua   2 · zona o tiras   3 · de dónde sale   4 · qué le haces + resultado */
function v2() {
  const a = S.agua;
  const paso = a.paso || 1;
  const ef = RF_MOTOR.durezaEfectiva(
    { zonaId: a.zona, durezaCustom: a.dureza && usaTiras(a) ? gradoDureza(a.dureza) : null,
      fuente: a.fuente, tratamiento: a.tratamiento }, S.mes);
  let cuerpo = "", puede = true, aviso = "", siguiente = `data-act="agua-next"`, txtSiguiente = "Siguiente";

  if (paso === 1) {
    const selZona = a.modo === "zona" || (a.modo === "listo" && a.origen !== "tiras") ? "seleccionado" : "";
    const selMedidas = usaTiras(a) ? "seleccionado" : "";
    cuerpo = `<h3 class="sub">¿Cómo conocemos tu agua?</h3>
      <p class="muted">La app conoce el agua de tu región para darte recomendaciones locales. No necesitas sensores.</p>
      <button class="opcion ${selZona}" data-act="modo-zona">
        <span class="emoji">${icon("map-pin", 24)}</span><span class="txt"><strong>Elegir mi zona</strong><span>Rápido: usamos el perfil de agua de tu municipio</span></span>
      </button>
      <button class="opcion ${selMedidas}" data-act="modo-tiras">
        <span class="emoji">${icon("flask", 24)}</span><span class="txt"><strong>Tengo tiras reactivas</strong><span>Ingresa tus propias medidas de pH y dureza</span></span>
      </button>
      <div class="info-card"><strong>¿Por qué importa el agua dura?</strong><br>El sureste tiene agua con mucho calcio. Aunque tu solución tenga nutrientes, el pH alto los "bloquea": la planta pasa hambre con la mesa puesta.</div>`;
    puede = !!a.modo;
    if (!puede) aviso = "Elige una opción para continuar.";
  } else if (paso === 2 && !usaTiras(a)) {
    const z = RF_DATA.zonas.find(z => z.id === a.zona);
    cuerpo = `<h3 class="sub">¿En qué zona vives?</h3>
      <select id="sel-zona" aria-label="Elige tu zona">
        <option value="">Selecciona tu zona…</option>
        ${RF_DATA.zonas.map(z => `<option value="${z.id}" ${a.zona === z.id ? "selected" : ""}>${esc(z.nombre)}</option>`).join("")}
      </select>
      ${z ? `<div class="info-card aparece">
        <strong>Perfil de agua de ${esc(z.nombre)}</strong><br>
        Dureza de la red: ${z.dureza} · pH típico: ${z.phTipico}${z.sarro ? ` · ${icon("alert-triangle", 14)} riesgo de sarro en tuberías y depósitos` : ""}
        <p class="small" style="margin-top:6px">${RF_DATA.aguaPerfil.nota}</p>
      </div>` : `<p class="ya-ayuda">Usamos el perfil de agua de tu municipio: dureza, pH típico y riesgo de sarro.</p>`}`;
    puede = !!a.zona;
    if (!puede) aviso = "Selecciona tu zona para ver su perfil de agua.";
  } else if (paso === 2) {
    cuerpo = `<h3 class="sub">Tus medidas con tiras reactivas</h3>
      ${a.modo === "listo" ? `<div class="info-card">${icon("check-circle", 16)} <strong>Perfil de agua cargado.</strong> Tiras reactivas · usaremos estos datos para tus recomendaciones. Puedes cambiarlo cuando quieras desde Perfil.</div>` : ""}
      <label class="campo" for="f-ph">pH del agua</label>
      <input type="number" id="f-ph" step="0.1" min="0" max="14" value="${a.ph}" placeholder="ej. 7.4">
      <label class="campo" for="f-dureza">Dureza (ppm de calcio)</label>
      <input type="number" id="f-dureza" step="10" min="0" max="800" value="${a.dureza}" placeholder="ej. 250">
      <p class="ya-ayuda">¿No tienes tiras de dureza? Mide con las de acuario o regresa y elige una zona.</p>
      <label class="campo" for="f-ec">Conductividad EC (opcional, µS/cm)</label>
      <input type="number" id="f-ec" step="10" min="0" max="2000" value="${a.ec}" placeholder="si tienes medidor">
      ${a.error ? `<div class="error-card" role="alert">${a.error}</div>` : ""}`;
    siguiente = `data-act="guardar-tiras"`; txtSiguiente = "Guardar y seguir";
  } else if (paso === 3) {
    cuerpo = `<div class="eyebrow mt8">¿Qué agua vas a usar y qué le haces?</div>
      <h3 class="sub" style="margin-top:6px">¿De dónde sale el agua que vas a usar?</h3>
      ${RF_DATA.fuentes.map(f => `<button class="opcion compacta ${a.fuente === f.id ? "seleccionado" : ""}" data-act="fuente" data-id="${f.id}">
        <span class="txt"><strong>${esc(f.texto)}</strong><span>${esc(f.nota)}</span></span></button>`).join("")}`;
    if (!a.fuente) aviso = "Si no lo sabes, puedes seguir: usaremos el perfil de tu zona.";
  } else {
    cuerpo = `<div class="eyebrow mt8">¿Qué agua vas a usar y qué le haces?</div>
      <h3 class="sub" style="margin-top:6px">¿Le haces algo antes de usarla?</h3>
      <div class="opcion-grid compacta">
        ${RF_DATA.tratamientos.map(t => `<button class="opcion ${a.tratamiento === t.id ? "seleccionado" : ""}" data-act="tratamiento" data-id="${t.id}">
          <span class="txt"><strong>${esc(t.texto)}</strong></span></button>`).join("")}
      </div>
      <div class="card plana resultado-agua">
        <div class="fila-dato"><span>Dureza efectiva para el cálculo</span>
          <strong class="${ef.grado === "Baja" ? "ok" : ef.grado === "Media" ? "dorado" : "fuera"}">${ef.grado}${ef.cambio ? " (ajustada por tu tratamiento)" : ""}</strong></div>
        ${ef.nota ? `<p class="small muted">${esc(ef.nota)}</p>` : ""}
        ${a.fuente === "cisterna" ? `<p class="small">La cisterna es estacional: de junio a octubre está llena de lluvia y tu agua sale blanda; en abril vuelve el sarro. El veredicto se calcula con el mes de hoy (${RF_MOTOR.NOMBRE_MES[S.mes]}).</p>` : ""}
      </div>
      ${a.tratamiento === "reposo" ? `<div class="warn-card">${icon("alert-triangle", 16)} El agua reposada quita el cloro, pero <strong>no ablanda</strong>: el sarro sigue ahí. No te va a cambiar la recomendación.</div>` : ""}`;
    puede = aguaLista(a);
    siguiente = `data-go="#/v3"`; txtSiguiente = "Continuar";
  }

  return `${flujoHeader("Tu zona y tu agua", "#/v1", "Paso 1 de 2", paso > 1 ? "agua-back" : null)}
    ${barraProgreso((paso / 4) * 100, ` role="progressbar" aria-label="Avance del perfil de agua" aria-valuenow="${paso}" aria-valuemax="4"`)}
    ${cuerpo}
    <div class="spacer"></div>
    ${acciones(`${aviso ? `<p class="small muted" role="status">${aviso}</p>` : ""}
    <div class="btn-fila">
      ${paso > 1 ? `<button class="btn contorno" data-act="agua-back">Atrás</button>` : ""}
      <button class="btn primario ${puede ? "" : "deshabilitado"}" ${puede ? siguiente : "disabled"}>${txtSiguiente}</button>
    </div>`)}`;
}

function gradoDureza(ppm) {
  const n = parseFloat(ppm);
  if (isNaN(n)) return null;
  return n < 100 ? "Baja" : n < 200 ? "Media" : n < 300 ? "Alta" : "Muy alta";
}

/* ---------- V3. Diseño guiado con puerta de modo (Prototipo) ---------- */
const PASOS_WIZARD = modo => ["lugar", "luz", "altura", "presupuesto", "dedicacion",
  ...(modo === "B" ? [] : ["cultivos"])];

function v3() {
  const w = S.w;

  /* Paso 0 — la pregunta puerta: los dos puntos de entrada del proyecto */
  if (!w.modo) {
    return `${flujoHeader("Diseño guiado", "#/v2", "Antes de empezar")}
      <h3 class="sub">¿Ya sabes qué quieres sembrar?</h3>
      <button class="opcion ${w.modo === "A" ? "seleccionado" : ""}" data-act="modo" data-id="A">
        <span class="emoji">🥬</span><span class="txt"><strong>Sí, ya lo tengo claro</strong>
        <span>Diseñamos el sistema alrededor de tus cultivos</span></span></button>
      <button class="opcion ${w.modo === "C" ? "seleccionado" : ""}" data-act="modo" data-id="C">
        <span class="emoji">🤔</span><span class="txt"><strong>Tengo uno en mente, pero escucho opciones</strong>
        <span>Tu preferencia pesa, pero no manda</span></span></button>
      <button class="opcion ${w.modo === "B" ? "seleccionado" : ""}" data-act="modo" data-id="B">
        <span class="emoji">🌱</span><span class="txt"><strong>No sé todavía — dime qué puedo sembrar</strong>
        <span>Primero el sistema para tu espacio y tu agua; el cultivo es el resultado</span></span></button>
      <div class="info-card">${icon("compass", 16)} Esta pregunta cambia el orden de lo que importa:
        si no sabes qué sembrar, el espacio y el agua pesan más que la compatibilidad de cultivos.</div>
      <div class="spacer"></div>
      ${acciones(`<button class="btn primario" data-act="w-next">Empezar</button>`)}`;
  }

  const pasos = PASOS_WIZARD(w.modo);
  const paso = Math.min(w.paso, pasos.length);
  const clave = pasos[paso - 1];
  let cuerpo = "", puede = true;

  if (clave === "lugar") {
    cuerpo = `<h3 class="sub">¿Dónde vas a cultivar?</h3>
      <div class="opcion-grid">
        ${RF_DATA.lugares.map(l => `<button class="opcion ${w.lugar === l.id ? "seleccionado" : ""}" data-act="lugar" data-id="${l.id}">
          <span class="emoji">${icon(l.ic, 24)}</span><span class="txt"><strong>${l.texto}</strong></span></button>`).join("")}
      </div>
      <label class="campo" for="f-area">Área aproximada (m²)</label>
      <input type="number" id="f-area" min="0.2" max="100" step="0.5" value="${w.area}" placeholder="ej. 1">
      <p class="ya-ayuda">Truco: una mesa pequeña ≈ 0.5 m². Un lugar para dos sillas ≈ 2 m².</p>`;
    puede = !!w.lugar && parseFloat(w.area) > 0;
  } else if (clave === "luz") {
    cuerpo = `<h3 class="sub">¿Cuántas horas de sol directo recibe?</h3>
      <input type="range" id="f-luz" min="0" max="10" step="1" value="${w.luz}" aria-label="Horas de sol directo">
      <p class="center"><strong style="font-size:26px" id="luz-val">${w.luz} h</strong> de sol directo al día</p>
      <p class="ya-ayuda">Cuenta el sol que toca las hojas sin ventana de por medio. Si no sabes: sombra corta al mediodía ≈ 5–6 h.</p>
      <div class="checkbox-fila"><input type="checkbox" id="f-tarde" ${w.tarde ? "checked" : ""}>
        <label for="f-tarde">Por la tarde ya no le da sol (hay sombra de edificio o árbol)</label></div>`;
  } else if (clave === "altura") {
    cuerpo = `<h3 class="sub">¿Tienes una pared o columna libre?</h3>
      <button class="opcion ${w.altura === "ninguna" ? "seleccionado" : ""}" data-act="altura" data-id="ninguna">
        <span class="emoji">${icon("minus", 24)}</span><span class="txt"><strong>Ninguna</strong><span>Solo mesa, piso o barandal</span></span></button>
      <button class="opcion ${w.altura === "mesa" ? "seleccionado" : ""}" data-act="altura" data-id="mesa">
        <span class="emoji">${icon("table", 24)}</span><span class="txt"><strong>~0.8 m sobre una mesa</strong><span>Alcanza la torre de mesa</span></span></button>
      <button class="opcion ${w.altura === "alta" ? "seleccionado" : ""}" data-act="altura" data-id="alta">
        <span class="emoji">${icon("building", 24)}</span><span class="txt"><strong>~1.5 m de pared libre</strong><span>Habilita la torre vertical completa</span></span></button>
      <p class="ya-ayuda">Aquí se descarta o vuelve la torre: es la variable de espacio vertical.</p>`;
    puede = !!w.altura;
  } else if (clave === "presupuesto") {
    cuerpo = `<h3 class="sub">¿Cuánto quieres gastar para empezar?</h3>
      ${RF_DATA.presupuestos.map(p => `<button class="opcion ${w.presupuesto === p.id ? "seleccionado" : ""}" data-act="presupuesto" data-id="${p.id}">
        <span class="emoji">${icon("wallet", 24)}</span><span class="txt"><strong>${p.texto}</strong></span></button>`).join("")}
      <div class="checkbox-fila"><input type="checkbox" id="f-reciclado" ${w.reciclado ? "checked" : ""}>
        <label for="f-reciclado">Prefiero usar materiales reciclados que tengo en casa</label></div>
      <p class="ya-ayuda">Con menos de $300 la bomba y el arranque sacan de la mesa NFT y torre: te lo diremos con el costo enfrente.</p>`;
    puede = !!w.presupuesto;
  } else if (clave === "dedicacion") {
    cuerpo = `<h3 class="sub">¿Cuánto tiempo al día le puedes dedicar?</h3>
      <button class="opcion ${w.dedicacion === "baja" ? "seleccionado" : ""}" data-act="dedicacion" data-id="baja">
        <span class="emoji">${icon("clock", 24)}</span><span class="txt"><strong>5 minutos o menos</strong>
        <span>Revisar de paso, sin rutinas largas</span></span></button>
      <button class="opcion ${w.dedicacion === "alta" ? "seleccionado" : ""}" data-act="dedicacion" data-id="alta">
        <span class="emoji">${icon("clipboard", 24)}</span><span class="txt"><strong>15 minutos o más</strong>
        <span>Me gusta revisar flujo, temperatura y limpieza</span></span></button>
      <p class="ya-ayuda">La dedicación es un filtro <em>blando</em>: si cambia tu semana, el veredicto cambia con ella.</p>`;
    puede = !!w.dedicacion;
  } else {
    cuerpo = `<h3 class="sub">¿Qué te gustaría cosechar?</h3>
      <p class="muted">Puedes elegir varios. Lo que marques aquí define la compatibilidad en el cálculo.</p>
      <div class="opcion-grid cultivos-grid">${RF_DATA.cultivos.map(c => {
        const sel = w.cultivos.includes(c.id);
        return `<button class="opcion ${sel ? "seleccionado" : ""}" data-act="crop-toggle" data-id="${c.id}">
          <span class="emoji">${c.emoji}</span><span class="txt"><strong>${c.nombre}</strong>
          <span>${c.dificultad} · ${c.ciclo}${c.meses !== "todo" ? " · temporada " + temporadaTexto(c.meses) : ""}</span></span>
          ${sel ? '<span class="chip">✓ elegido</span>' : ""}</button>`;
      }).join("")}</div>
      <div class="card plana mt16"><strong>Resumen</strong>
        <div class="fila-dato"><span>Modo</span><strong>${w.modo === "A" ? "Sé qué sembrar" : w.modo === "B" ? "No sé qué sembrar" : "Preferencia blanda"}</strong></div>
        <div class="fila-dato"><span>Lugar</span><strong>${esc((RF_DATA.lugares.find(l => l.id === w.lugar) || {}).texto || "—")} · ${esc(w.area || "—")} m²</strong></div>
        <div class="fila-dato"><span>Luz</span><strong>${w.luz} h${w.tarde ? " (sin sol de tarde)" : ""}</strong></div>
        <div class="fila-dato"><span>Altura libre</span><strong>${esc((RF_DATA.alturas.find(a => a.id === w.altura) || {}).texto || "—")}</strong></div>
        <div class="fila-dato"><span>Presupuesto</span><strong>${esc((RF_DATA.presupuestos.find(p => p.id === w.presupuesto) || {}).texto || "—")}${w.reciclado ? " · reciclado" : ""}</strong></div>
        <div class="fila-dato"><span>Dedicación</span><strong>${w.dedicacion === "baja" ? "≤5 min/día" : w.dedicacion === "alta" ? "15+ min/día" : "—"}</strong></div>
        <div class="fila-dato"><span>Agua</span><strong>${esc((RF_DATA.zonas.find(z => z.id === S.agua.zona) || {}).nombre || "tiras reactivas")} · ${esc(S.agua.fuente || "sin definir")}</strong></div>
        <div class="fila-dato"><span>Cultivos</span><strong>${w.cultivos.map(id => (RF_DATA.cultivos.find(c => c.id === id) || {}).nombre).join(", ") || "—"}</strong></div>
      </div>`;
    puede = w.cultivos.length > 0;
  }

  const esUltimo = paso === pasos.length;
  return `${flujoHeader("Diseño guiado", paso === 1 ? "#/v2" : null, `Paso ${paso} de ${pasos.length}`, paso === 1 ? null : "w-back")}
    ${barraProgreso((paso / pasos.length) * 100, ` role="progressbar" aria-valuenow="${paso}" aria-valuemax="${pasos.length}"`)}
    ${cuerpo}
    <div class="spacer"></div>
    ${acciones(`${!puede ? `<p class="small muted" role="status">Completa este paso para continuar.</p>` : ""}
    <div class="btn-fila">
      ${paso > 1 ? `<button class="btn contorno" data-act="w-back">Atrás</button>` : ""}
      <button class="btn primario ${puede ? "" : "deshabilitado"}" data-act="w-next" ${puede ? "" : "disabled"}>${esUltimo ? "Ver mi recomendación" : "Siguiente"}</button>
    </div>`)}`;
}

function temporadaTexto(meses) {
  if (!meses || meses === "todo") return "todo el año";
  const N = RF_MOTOR.NOMBRE_MES;
  return `${N[meses[0]]}–${N[meses[meses.length - 1]]}`;
}

/* Entradas del algoritmo desde el estado del wizard (V3 + V2) */
function entradasWizard() {
  const w = S.w;
  return {
    modo: w.modo || "A", cultivos: w.cultivos, lugar: w.lugar || "balcon",
    area: parseFloat(w.area) || 1, altura: w.altura || "ninguna", luz: w.luz, tarde: w.tarde,
    presupuesto: w.presupuesto || "p2", reciclado: w.reciclado, dedicacion: w.dedicacion || "alta",
    agua: { zonaId: S.agua.zona, durezaCustom: usaTiras(S.agua) ? gradoDureza(S.agua.dureza) : null,
            fuente: S.agua.fuente, tratamiento: S.agua.tratamiento }
  };
}

/* ---------- V4. Veredicto en 3 niveles (Prototipo) ---------- */
function v4() {
  const entradas = entradasWizard();
  const r = RF_MOTOR.recomendar(entradas, S.mes);

  const otras = [4, 7, 12].filter(m => m !== S.mes)
    .map(m => ({ m, g: RF_MOTOR.durezaEfectiva(entradas.agua, m).grado }));
  const salta = otras.find(o => o.g !== r.agua.grado);

  const selectorMes = `<div class="card plana">
    <strong>Demo de estacionalidad del veredicto</strong>
    <p class="small muted">Mismo perfil, otro mes: si tu agua viene de la cisterna, en temporada de lluvia sale blanda y cambian las cuentas.</p>
    <div class="chip-fila">
      ${[4, 7, 12].map(m => `<button class="btn chip-btn ${S.mes === m ? "seleccionado" : ""}"
        data-act="mes" data-id="${m}" aria-pressed="${S.mes === m}">${RF_MOTOR.NOMBRE_MES[m]}</button>`).join("")}
    </div>
    <div class="fila-dato"><span>Agua usada en el cálculo</span><strong>${r.agua.grado}${r.agua.nota ? " · " + esc(r.agua.nota) : ""}</strong></div>
    ${salta ? `<p class="small">En ${RF_MOTOR.NOMBRE_MES[salta.m]} tu agua saldría <strong>${salta.g.toLowerCase()}</strong>: vuelve a tocar la ${salta.g === "Baja" ? "torre o NFT" : "raíz flotante o la subirrigación"}.</p>` : ""}
  </div>`;

  const tarjetaOptima = () => {
    const t = r.optimo;
    return `<div class="card destacada">
      <div class="eyebrow">✅ Óptimo</div>
      <div class="card-titulo titulo-optimo">${icon(t.tecnica.ic, 22)} ${t.tecnica.plantas} plantas · ${esc(t.tecnica.nombre)}</div>
      <div class="mt8">
        <span class="chip">${esc(e.reciclado ? t.tecnica.costoReciclado : t.tecnica.costo)}</span>
        <span class="chip">${esc(t.tecnica.dificultad)}</span>
        <span class="chip">${esc(t.tecnica.huella)}</span>
        ${r.confianza === "baja" ? '<span class="chip rojo">Confianza baja</span>' : ""}
      </div>
      <h3 class="sub" style="margin-top:14px">Por qué te lo recomendamos</h3>
      ${t.razones.map(x => `<p class="razon">${icon("check", 17)} ${esc(x)}</p>`).join("")}
      ${t.tecnica.riesgo ? `<div class="warn-card">${icon("alert-triangle", 16)} <strong>Su punto débil:</strong> ${esc(t.tecnica.riesgo)}</div>` : ""}
      <h3 class="sub">Qué puedes sembrar con este sistema</h3>
      ${listaCultivos(t.cultivos)}
      <div class="btn-fila mt16">
        <button class="btn contorno" data-go="#/v5">Ver detalle y materiales</button>
        <button class="btn fantasma" data-act="comparar">Comparar sistemas</button>
      </div>
    </div>`;
  };

  const tarjetaPosible = p => `<div class="card plana">
    <div class="card-titulo">${icon(p.tecnica.ic, 19)} ${esc(p.tecnica.nombre)}</div>
    <p class="small"><span class="chip dorado">Puedes, pero…</span> ${esc(p.porqueNo)}.</p>
    <p class="small muted">${esc(p.tecnica.riesgo || p.tecnica.nota)} · ${esc(e.reciclado ? p.tecnica.costoReciclado : p.tecnica.costo)}</p>
    <div class="mt8">${p.cultivos.slice(0, 3).map(x => `<span class="chip gris">${x.c.emoji} ${esc(x.c.nombre)}</span>`).join("") || '<span class="small muted">sin cultivos compatibles</span>'}</div>
    ${p.oferta ? `<p class="small">${esc(p.oferta)}</p>` : ""}
  </div>`;

  const tarjetaDescarte = d => `<div class="card plana apagada">
    <div class="card-titulo">${icon("x", 18)} ${esc(d.tecnica.nombre)} <span class="chip ${d.tipo === "duro" ? "rojo" : "gris"}">${d.tipo === "duro" ? "no puede aquí" : "ahora no"}</span></div>
    <p class="small">${esc(d.frase)}</p>
    ${d.oferta ? `<p class="small razon">${icon("refresh", 14)} ${esc(d.oferta)}</p>` : ""}
  </div>`;

  const e = entradas;
  return `${flujoHeader("Tu sistema recomendado", "#/v3")}
    <div class="franja">${icon("compass", 16)} ${esc(r.franja)}</div>
    ${r.empate ? `<div class="card destacada">
      <div class="eyebrow">🤝 Empate</div>
      <p><strong>${esc(r.empate[0].nombre)}</strong> y <strong>${esc(r.empate[1].nombre)}</strong> quedan igual de cerca.
      Decide por cultivo: el que más quieras sembrar define cuál conviene.</p>
    </div>` : (r.optimo ? tarjetaOptima() : `<div class="warn-card">Ninguna técnica pasó los filtros; empezamos por raíz flotante con confianza baja y ajustamos tus respuestas.</div>`)}
    ${selectorMes}
    ${r.posibles.length ? `<h3 class="sub">🟡 Puedes, pero…</h3>${r.posibles.map(tarjetaPosible).join("")}` : ""}
    ${r.descartadas.length ? `<h3 class="sub">⛔ Lo que no puede ir aquí</h3>${r.descartadas.map(tarjetaDescarte).join("")}` : ""}
    ${e.modo === "A" ? "" : `<h3 class="sub">Cultivos sugeridos para ${RF_MOTOR.NOMBRE_MES[S.mes]}</h3>${listaCultivos(r.cultivos_sugeridos)}`}
    <div class="info-card">${icon("shield", 16)} Los costos y rangos de este prototipo son <strong>ilustrativos</strong>: la calibración fina se valida con fuente técnica y con el piloto.</div>
    <div class="spacer"></div>
    ${acciones(`<button class="btn primario" data-act="empezar-cultivo">Empezar este cultivo</button>`)}`;
}

function listaCultivos(items) {
  if (!items || !items.length) return '<p class="muted small">Aún no hay cultivos compatibles con estas respuestas.</p>';
  return `<div class="mt8">${items.map(x => `<button class="chip cultivo-chip" data-go="#/v6/${x.c.id}">
      ${x.c.emoji} ${esc(x.c.nombre)}${x.compat === 1 ? "" : " · con condiciones"}${x.enTemporada ? "" : " · fuera de temporada"}
    </button>`).join("")}</div>`;
}

/* ---------- V5. Detalle del sistema y materiales (Prototipo) ---------- */
function v5() {
  const r = RF_MOTOR.recomendar(entradasWizard(), S.mes);
  const tec = (r.optimo && r.optimo.tecnica) || RF_DATA.tecnicas[0];
  const det = RF_DATA.materialesPorTecnica[tec.id] || RF_DATA.materialesPorTecnica.dwc;
  const total = det.materiales.reduce((s, m) => s + m.costo, 0);
  return `${flujoHeader("Tu sistema, paso a paso", "#/v4")}
    <div class="card verde-oscuro center">
      <div class="sistema-hero">${logoPlant(92, true)}</div>
      <h3 class="sub">${esc(tec.nombre)}</h3>
      <p class="small texto-claro">${esc(det.resumen)}</p>
    </div>
    <div class="chip-fila">
      <span class="chip">${esc(tec.huella)}</span>
      <span class="chip">${esc(tec.altura)}</span>
      <span class="chip">${tec.plantas} plantas</span>
      <span class="chip">${esc(tec.dificultad)}</span>
    </div>
    <h3 class="sub">Lista de materiales</h3>
    <div class="grupo">${det.materiales.map(m => `<div class="fila-dato">
      <span>${esc(m.item)}${m.alternativo ? `<br><em class="small muted">${icon("recycle", 13)} reciclado: ${esc(m.alternativo)}</em>` : ""}${m.nota ? ` <span class="chip gris">${m.nota}</span>` : ""}</span>
      <strong>$${m.costo}</strong></div>`).join("")}
    <div class="fila-dato"><span><strong>Total estimado (híbrido, ilustrativo)</strong></span><strong class="total">$${total}</strong></div></div>
    <p class="small muted">${tec.id === "dwc" || tec.id === "sub" ? "Este sistema no requiere bomba de aire." : "Este sistema requiere bomba: entra en el costo llave en mano."}</p>
    <h3 class="sub">Montaje</h3>
    ${det.montaje.map((p, i) => `<div class="tarea"><input type="checkbox" id="m${i}">
      <label class="txt" for="m${i}"><strong>${i + 1}.</strong> ${esc(p)}</label></div>`).join("")}
    ${tec.id === "sub" ? `<div class="info-card">${icon("droplet", 16)} <strong>Costra de sales:</strong> deja 15 mm de perlita limpia en la superficie. Si se ve blanco, lixivias con agua sola hasta que escurra limpia.</div>` : ""}
    <div class="info-card">${icon("shield", 16)} <strong>Uso seguro:</strong> al manejar solución nutritiva y reductor de pH usa guantes, etiqueta los envases y guárdalos lejos de niños y mascotas.</div>
    <div class="btn-fila mt16">
      <button class="btn contorno" data-act="guardar-lista">Guardar lista</button>
      <button class="btn fantasma" data-act="compartir">Compartir</button>
    </div>
    ${acciones(`<button class="btn primario" data-act="empezar-cultivo">Empezar este cultivo</button>`)}`;
}

/* ---------- V6. Ficha de cultivo (Prototipo) ---------- */
function v6(cropId) {
  if (!cropId) return v17();
  const c = RF_DATA.cultivos.find(c => c.id === cropId);
  if (!c) return v17();
  const r = RF_MOTOR.recomendar(entradasWizard(), S.mes);
  const ganadora = (r.optimo && r.optimo.id) || (r.empate && r.empate[0].id) || null;
  const enTemporada = c.meses === "todo" || c.meses.includes(S.mes);
  return `${flujoHeader(c.nombre, "#/v17")}
    <div class="card center"><div class="ficha-hero" aria-hidden="true">${c.emoji}</div>
      <div class="mt8">
        <span class="chip ${c.apto ? "" : "rojo"}">${esc(c.idoneidad)}</span>
        <span class="chip ${enTemporada ? "" : "dorado"}">${enTemporada ? "en temporada" : "fuera de temporada"}</span>
      </div></div>
    ${c.aviso ? `<div class="warn-card">${icon("alert-triangle", 17)} ${esc(c.aviso)}</div>` : ""}
    <div class="grupo"><div class="fila-dato"><span>Ciclo aproximado</span><strong>${esc(c.ciclo)}</strong></div>
    <div class="fila-dato"><span>Luz necesaria</span><strong>${esc(c.luz)}</strong></div>
    <div class="fila-dato"><span>Temperatura</span><strong>${esc(c.temp)}</strong></div>
    <div class="fila-dato"><span>Dificultad</span><strong>${esc(c.dificultad)}</strong></div>
    <div class="fila-dato"><span>Ventana de siembra (sureste)</span><strong>${c.meses === "todo" ? "todo el año" : temporadaTexto(c.meses)}</strong></div>
    <div class="fila-dato"><span>Tolerancia al calor</span><strong>${esc(c.tolerancia_calor)}</strong></div></div>
    <h3 class="sub">En cada sistema</h3>
    <div class="grupo">${RF_DATA.tecnicas.map(t => {
      const v = c.compat[t.id];
      const etiqueta = v === 1 ? "óptima" : v === 0.5 ? "con condiciones" : "no";
      return `<div class="fila-dato"><span>${icon(t.ic, 16)} ${esc(t.nombre)}${t.id === ganadora ? ' <span class="chip">tu sistema</span>' : ""}</span>
        <strong class="${v === 1 ? "ok" : v === 0.5 ? "dorado" : "fuera"}">${etiqueta}</strong></div>`;
    }).join("")}</div>
    <div class="info-card">${icon("sun", 16)} <strong>En el sureste:</strong> ${esc(c.sureste)}</div>
    <div class="spacer"></div>
    ${acciones(`<button class="btn primario" data-act="agregar-cultivo" data-id="${c.id}">Agregar a mi plan</button>`)}
    <button class="btn fantasma" data-go="#/v17">Volver a cultivos</button>`;
}

/* ---------- V17. Home de cultivos (Prototipo) ---------- */
function v17() {
  const filtro = S.filtro;
  const r = RF_MOTOR.recomendar(entradasWizard(), S.mes);
  const ganadora = (r.optimo && r.optimo.id) || (r.empate && r.empate[0].id) || "dwc";
  const enTemporada = c => c.meses === "todo" || c.meses.includes(S.mes);

  const FILTROS = [
    { id: "mes", texto: `${RF_MOTOR.NOMBRE_MES[S.mes]}` },
    { id: "facil", texto: "Fáciles" },
    { id: "mistema", texto: "Van en tu sistema" },
    { id: "calor", texto: "Aguantan calor" },
    { id: "todos", texto: "Todos" }
  ];
  let lista = RF_DATA.cultivos.slice();
  if (filtro === "mes") lista = lista.filter(enTemporada);
  if (filtro === "facil") lista = lista.filter(c => c.dificultad === "Fácil");
  if (filtro === "mistema") lista = lista.filter(c => c.compat[ganadora] >= 1);
  if (filtro === "calor") lista = lista.filter(c => c.tolerancia_calor === "alta");

  return `${flujoHeader("Cultivos", "#/v7")}
    <p>Qué sembrar en Mérida según la temporada y tu sistema. Los datos son ilustrativos: el catálogo validado se confirma con fuente técnica.</p>
    <div class="chip-fila desliza">
      ${FILTROS.map(f => `<button class="btn chip-btn ${filtro === f.id ? "seleccionado" : ""}"
        data-act="filtro" data-id="${f.id}">${esc(f.texto)}</button>`).join("")}
    </div>
    <div class="grid-cultivos">
      ${lista.map(c => {
        const t = enTemporada(c);
        const compat = c.compat[ganadora];
        return `<a class="tarjeta-cultivo" href="#/v6/${c.id}">
          <span class="emoji">${c.emoji}</span>
          <strong>${esc(c.nombre)}</strong>
          <span class="small muted">${esc(c.ciclo)} · ${esc(c.dificultad)}</span>
          <span class="linea-chips">
            <span class="chip ${t ? "" : "dorado"}">${t ? "temporada" : "fuera"}</span>
            <span class="chip ${compat >= 1 ? "" : compat === 0.5 ? "dorado" : "rojo"}">${compat >= 1 ? "va en tu sistema" : compat === 0.5 ? "con condiciones" : "no va"}</span>
          </span>
        </a>`;
      }).join("") || `<p class="muted">Ningún cultivo del filtro en ${RF_MOTOR.NOMBRE_MES[S.mes]}: prueba "Todos".</p>`}
    </div>
    <div class="info-card">${icon("info", 16)} Ordenados por compatibilidad con <strong>${esc((RF_DATA.tecnicas.find(t => t.id === ganadora) || {}).nombre)}</strong> y por ventana de siembra de <strong>${RF_MOTOR.NOMBRE_MES[S.mes]}</strong>. Cambia el mes desde el veredicto (V4).</div>`;
}

/* ---------- V7. Hoy (Prototipo) ---------- */
function v7() {
  if (S.demo === "nuevo") {
    return `<div class="center empty-state">
      <div class="hero-logo">${logoPlant(100)}</div>
      <h2 class="titulo">Aún no tienes cultivo activo</h2>
      <p class="subtitle">En 5 minutos diseñamos tu sistema según tu espacio, tu luz y tu agua.</p>
      <button class="btn primario mt24" data-go="#/v2">Empezar con el diseño guiado</button>
      <p class="small muted mt16">O explora los <a href="#" data-go="#/v17">cultivos de la temporada</a>.</p>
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
    <div class="avance">${barraProgreso(Math.round((S.tareas.filter(t => t.hecha).length / Math.max(1, S.tareas.length)) * 100),
      ` role="progressbar" aria-label="Tareas completadas" aria-valuenow="${S.tareas.filter(t => t.hecha).length}" aria-valuemax="${S.tareas.length}"`)}
      <span class="small muted">${pendientes ? `${pendientes} pendiente${pendientes > 1 ? "s" : ""}` : "completo"}</span></div>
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
    return `<div class="center empty-state"><div class="hero-logo">${logoPlant(100)}</div>
      <h2 class="titulo">Sin cultivo todavía</h2>
      <p class="subtitle">Cuando completes el diseño guiado, aquí verás tu sistema y su historial.</p>
      <button class="btn primario mt24" data-go="#/v2">Crear mi primer cultivo</button></div>`;
  }
  const d = RF_DATA.cultivo, m = S.ultimaMedicion;
  const sPh = semPh(m.ph), sT = semTemp(m.tempSol);
  return `${flujoHeader("Mi cultivo", "#/v7")}
    <div class="card verde-oscuro">
      <div class="card-titulo">${icon("leaf", 19)} ${esc(d.nombre)}</div>
      <p class="small">${esc(d.sistema)} · ${esc(d.espacio)} · Día ${d.dia} de ~${d.cicloTotal}</p>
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
    <div class="card plana">${S.mediciones.length ? grafiaMediciones() : `<p class="muted">Aún no hay mediciones registradas.</p>`}</div>
    <button class="btn fantasma" data-act="nuevo-cultivo">Nuevo cultivo</button>
    <div class="spacer"></div>
    ${acciones(`<div class="btn-fila">
      <button class="btn secundario" data-go="#/v10">Registrar medición</button>
      <button class="btn primario" data-act="cosecha">Registrar cosecha</button>
    </div>`)}`;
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
      ${barraProgreso(paso * 33)}
      <h3 class="sub">${titulo}</h3>
      ${opciones.map(o => `<button class="opcion ${dx[key] === o.id ? "seleccionado" : ""}" data-act="dx" data-key="${key}" data-id="${o.id}">
        <span class="emoji">${o.swatch ? `<span class="swatch" style="background:${o.swatch}"></span>` : icon(o.ic || "info", 24)}</span><span class="txt"><strong>${o.texto}</strong></span></button>`).join("")}
      <div class="spacer"></div>
      ${acciones(`${!dx[key] ? `<p class="small muted">Elige una opción para continuar.</p>` : ""}
      <button class="btn primario ${dx[key] ? "" : "deshabilitado"}" ${dx[key] ? `data-act="dx-next"` : "disabled"}>
        ${paso === 3 ? "Ver posible causa" : "Siguiente"}</button>`)}`;
  }
  /* Resultado */
  const ctx = {
    agua: { zonaId: S.agua.zona, durezaCustom: usaTiras(S.agua) ? gradoDureza(S.agua.dureza) : null,
            fuente: S.agua.fuente, tratamiento: S.agua.tratamiento },
    ph: S.ultimaMedicion.ph, tempSol: S.ultimaMedicion.tempSol
  };
  const r = RF_MOTOR.diagnosticar({ donde: dx.donde, como: dx.como, tiempo: dx.tiempo }, ctx, S.mes);
  return `${flujoHeader("Resultado del diagnóstico", "#/v7")}
    <div class="card ${r.confianza === "baja" ? "" : "destacada"}">
      <div class="eyebrow">Causa probable</div>
      <h3 class="sub" style="margin-top:4px">${esc(r.causa)}</h3>
      <span class="chip ${r.confianza === "alta" ? "" : r.confianza === "media" ? "dorado" : "rojo"}">
        Confianza ${r.confianza}</span>
      ${r.confianza !== r.confianza_original ? `<span class="chip gris">bajó por llevar más de un mes</span>` : ""}
      ${r.confianza === "baja" ? `<div class="warn-card" style="margin:12px 0 0">${icon("alert-triangle", 16)} No estamos seguros. ¿El problema apareció tras un cambio de clima o de nutriente? <button class="btn chip-btn" data-act="dx-extra">Sí, agregar ese dato</button></div>` : ""}
    </div>
    <div class="card plana">
      <div class="eyebrow">Qué tuvo en cuenta</div>
      <div class="fila-dato"><span>Agua efectiva de tu zona</span><strong>${esc(r.contexto.dureza_efectiva)}</strong></div>
      ${r.contexto.ph ? `<div class="fila-dato"><span>Último pH registrado</span><strong>${r.contexto.ph}</strong></div>` : ""}
      ${r.contexto.tempSol ? `<div class="fila-dato"><span>Última temperatura de solución</span><strong>${r.contexto.tempSol} °C</strong></div>` : ""}
      ${r.contexto.agua_nota ? `<p class="small muted">${esc(r.contexto.agua_nota)}</p>` : ""}
      <p class="small">Cambia el perfil de agua o registra una medición y la causa puede ser otra: por eso medimos antes de gastar.</p>
    </div>
    <h3 class="sub">Qué hacer, en orden</h3>
    ${r.acciones.map((a, i) => `<div class="tarea"><span class="chip gris" style="flex:none">${i + 1}</span><span class="txt">${esc(a)}</span></div>`).join("")}
    ${r.nota ? `<div class="info-card">${esc(r.nota)}</div>` : ""}
    ${r.acotacion ? `<div class="info-card">${icon("clock", 16)} ${esc(r.acotacion)}</div>` : ""}
    ${r.extra ? `<div class="warn-card">${esc(r.extra)}</div>` : ""}
    ${r.seguridad ? `<div class="warn-card">${icon("shield", 16)} <strong>${esc(r.seguridad)}</strong></div>` : ""}
    <div class="info-card">${icon("shield", 16)} <strong>Verifica antes de aplicar cambios grandes.</strong> ${esc(r.aviso)}</div>
    <button class="btn fantasma" data-go="#/v12">${icon("camera", 17)} Probar con foto (función planificada)</button>
    <button class="btn fantasma" data-act="dx-reset">${icon("refresh", 16)} Hacer otro diagnóstico</button>
    <div class="spacer"></div>
    ${acciones(`<div class="btn-fila">
      <button class="btn primario" data-act="dx-a-plan">Agregar al plan</button>
      <button class="btn contorno" data-go="#/v9">Ver guía</button>
    </div>`)}`;
}
function buscarDiag(donde, como) {
  /* Compatibilidad: el motor (js/motor.js) es la fuente; esto solo queda
     para el histórico de datos del bundle. */
  return RF_MOTOR.diagnosticar({ donde, como, tiempo: "semana" },
    { agua: { zonaId: S.agua.zona }, ph: S.ultimaMedicion.ph, tempSol: S.ultimaMedicion.tempSol }, S.mes);
}

/* ---------- V12. Diagnóstico por foto (Maqueta) ---------- */
function v12(fase = "cam") {
  const base = `${flujoHeader("Diagnóstico por foto", "#/v11")}${maquetaBanner("Diagnóstico por foto")}`;
  if (fase === "cam") return `${base}
    <div class="cam" id="cam">
      <video id="cam-video" playsinline muted autoplay aria-hidden="true"></video>
      <div class="marco">${icon("leaf", 40)}</div>
      <p class="guia" id="cam-guia">Toma la hoja con luz natural, sin sombra de tu mano</p>
      <button class="disparo" data-act="foto-tomar" aria-label="Tomar foto"></button>
    </div>
    <label class="btn contorno" for="foto-archivo">${icon("camera", 18)} Subir una foto</label>
    <input type="file" id="foto-archivo" accept="image/*" hidden>
    <button class="btn fantasma" data-act="foto-borrosa">Simular foto borrosa</button>`;
  if (fase === "borrosa") return `${base}
    <div class="cam"><div class="marco" style="filter:blur(5px)">${icon("leaf", 40)}</div>
      <p class="guia">La foto salió borrosa y no podemos analizarla bien.</p>
      <button class="disparo" data-go="#/v12" aria-label="Intentar de nuevo"></button></div>
    <div class="warn-card">Consejo: apoya el codo o usa el temporizador; con la mano temblando salen borrosas.</div>
    <button class="btn primario" data-go="#/v12">Intentar de nuevo</button>`;
  /* resultado */
  const f = RF_DATA.diagFoto;
  return `${base}
    <div class="cam" style="aspect-ratio:16/10;max-height:200px">
      ${S.foto ? `<img class="foto-tomada" src="${S.foto}" alt="Tu foto de la hoja">` : `<div class="photo-thumb">${icon("leaf", 44)}</div>`}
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

/* Cámara real para la demostración del diagnóstico por foto (el análisis sigue simulado) */
let flujoCamara = null;
function detenerCamara() {
  if (flujoCamara) { flujoCamara.getTracks().forEach(t => t.stop()); flujoCamara = null; }
}
async function iniciarCamara() {
  const video = document.getElementById("cam-video"), cam = document.getElementById("cam");
  const guia = document.getElementById("cam-guia");
  if (!video || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (guia) guia.textContent = "Tu navegador no deja abrir la cámara aquí: sube una foto o toca el botón para simular.";
    return;
  }
  try {
    const flujo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    if (!document.body.contains(video)) { flujo.getTracks().forEach(t => t.stop()); return; }  // ya cambió de pantalla
    detenerCamara(); flujoCamara = flujo;
    video.srcObject = flujo;
    cam.classList.add("en-vivo");
    if (guia) guia.textContent = "Centra la hoja en el recuadro y toca el botón";
  } catch {
    if (guia) guia.textContent = "No pudimos abrir la cámara (permiso denegado o sin cámara): sube una foto o toca el botón para simular.";
  }
}
function analizarFoto() {
  detenerCamara();
  const cam = document.querySelector(".cam");
  if (cam) {
    cam.classList.remove("en-vivo");
    cam.classList.add("analizando");
    cam.innerHTML = S.foto
      ? `<img class="foto-tomada" src="${S.foto}" alt="Tu foto de la hoja"><div class="escaneo"></div>
         <p class="guia guia-analisis">${icon("search", 16)} Analizando la foto…</p>`
      : `<div class="marco analyzing">${icon("search", 40)}</div><p class="guia">Analizando la foto…</p>`;
  }
  setTimeout(() => { if (location.hash.startsWith("#/v12")) go("#/v12/resultado"); }, S.foto ? 2200 : 1200);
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
        <span class="chip dorado">Precio por definir</span></div>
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
    <div class="grupo"><div class="fila-dato"><span>Zona</span><strong>${esc(RF_DATA.usuario.zona)}</strong></div>
    <div class="fila-dato"><span>Dureza</span><strong>${esc(RF_DATA.aguaPerfil.dureza)} · pH típico ${RF_DATA.aguaPerfil.phTipico}</strong></div></div>
    <button class="btn chip-btn mt8" data-go="#/v2">Cambiar perfil de agua</button>
    <h3 class="sub">Notificaciones</h3>
    <div class="grupo"><div class="fila-dato"><span>Tareas diarias (7:30)</span><button class="btn chip-btn seleccionado" data-act="toggle-switch">Activadas</button></div>
    <div class="fila-dato"><span>Alerta de calor alto</span><button class="btn chip-btn seleccionado" data-act="toggle-switch">Activadas</button></div></div>
    <h3 class="sub">Demo del prototipo</h3>
    <div class="grupo"><div class="fila-dato"><span>Ver como usuario nuevo (estado vacío)</span>
      <button class="btn chip-btn ${S.demo === "nuevo" ? "seleccionado" : ""}" data-act="demo-nuevo">${S.demo === "nuevo" ? "Activado" : "Activar"}</button></div>
    <div class="fila-dato"><span>Simular sin conexión</span>
      <button class="btn chip-btn ${S.offline ? "seleccionado" : ""}" data-act="toggle-offline">${S.offline ? "Activada" : "Desactivada"}</button></div></div>
    <h3 class="sub">Privacidad</h3>
    <p class="small muted">Tus datos de cultivo y agua se usan solo para tus recomendaciones. Puedes borrar tu cuenta cuando quieras.</p>
    <button class="btn contorno mt16" data-go="#/v1">Cerrar sesión</button>`;
}

/* ============================================================
   ROUTER
   ============================================================ */
const RUTAS = {
  v1, v2, v3, v4,
  v5, v7, v8, v10, v11, v13, v14, v15, v17,
  v6: p => v6(p[0]),
  v9: p => v9(parseInt(p[0] ?? 3, 10)),
  v12: p => v12(p[0] || "cam")
};

/* Transiciones: solo se anima cuando cambia la vista (ruta o paso de un flujo),
   no cuando se re-pinta la misma vista al elegir una opción. */
let vistaPrevia = null, eraPestana = false, direccion = null;
/* Historial propio de pantallas: «‹» regresa a la pantalla de la que viniste */
const pila = [];
const baseRuta = h => (h || "").split("/").slice(0, 2).join("/");
function registrarRuta(h) {
  const tope = pila[pila.length - 1];
  if (tope === h) return;
  if (pila[pila.length - 2] === h) { pila.pop(); return; }          // regreso
  if (tope && baseRuta(tope) === baseRuta(h)) { pila[pila.length - 1] = h; return; }  // misma vista, otra subruta
  pila.push(h);
  if (pila.length > 40) pila.shift();
}
function claveVista(nombre) {
  return location.hash + (nombre === "v3" ? `|${S.w.modo}|${S.w.paso}` : "") + (nombre === "v11" ? `|${S.dx.paso}` : "")
    + (nombre === "v7" || nombre === "v8" ? `|${S.demo}` : "") + (nombre === "v1" ? `|${S.showForm}` : "")
    + (nombre === "v2" ? `|${S.agua.paso}` : "");
}
function render() {
  const parts = (location.hash || "#/v1").replace("#/", "").split("/");
  const nombre = parts[0] || "v1";
  const fn = RUTAS[nombre] || v1;
  registrarRuta(location.hash || "#/v1");
  detenerCamara();
  // al entrar a V2 se empieza por la primera pantalla; al volver desde el diseño guiado, por la última
  if (nombre === "v2" && !(vistaPrevia || "").startsWith("#/v2"))
    S.agua.paso = (vistaPrevia || "").startsWith("#/v3") && aguaLista(S.agua) ? 4 : 1;
  const html = fn(parts.slice(1));
  const conNav = TAB_HASHES.includes("#/" + nombre);
  const clave = claveVista(nombre);
  const cambio = clave !== vistaPrevia;
  $screen.innerHTML = html;
  $screen.classList.toggle("no-nav", !conNav);
  if (cambio) {
    $screen.classList.remove("anim", "atras", "tab");
    void $screen.offsetWidth;                       // reinicia la animación
    $screen.classList.add("anim");
    if (direccion === "atras") $screen.classList.add("atras");
    else if (conNav && eraPestana && !direccion) $screen.classList.add("tab");
  } else {
    $screen.classList.remove("anim", "atras", "tab");
  }
  $nav.classList.toggle("cambio", cambio);
  vistaPrevia = clave; eraPestana = conNav; direccion = null;
  $nav.hidden = !conNav;
  $offline.hidden = !S.offline && navigator.onLine;
  if (conNav) {
    $nav.innerHTML = TABS.map(t => `<a href="${t.hash}" class="${location.hash.startsWith(t.hash) ? "activo" : ""}"
      ${location.hash.startsWith(t.hash) ? 'aria-current="page"' : ""}>
      <span class="ico" aria-hidden="true">${icon(t.ic, 21)}</span><span>${t.txt}</span>
      ${t.maqueta ? '<span class="mini-tag">maqueta</span>' : ""}</a>`).join("");
  }
  if (nombre === "v12" && (parts[1] || "cam") === "cam") { S.foto = null; iniciarCamara(); }
  // al cambiar de vista se vuelve arriba; al re-pintar la misma se conserva el scroll
  if (cambio) { $screen.scrollTop = 0; window.scrollTo(0, 0); $screen.classList.remove("desplazada"); }
}

/* ============================================================
   ACCIONES (delegación de eventos)
   ============================================================ */
const ACCIONES = {
  "crear-cuenta": () => {
    S.showForm = true; S.loginError = null; render();
    // el foco espera a que termine la animación de entrada
    setTimeout(() => { const e = document.getElementById("email"); if (e) e.focus({ preventScroll: true }); }, 520);
  },
  "nuevo-cultivo": () => { S.w.modo = null; S.w.paso = 1; go("#/v3"); },
  "cerrar-form": () => { S.showForm = false; S.loginError = null; render(); },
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
  "modo-zona": () => { S.agua.modo = "zona"; S.agua.origen = "zona"; render(); },
  "modo-tiras": () => { S.agua.modo = "tiras"; S.agua.origen = "tiras"; S.agua.error = null; render(); },
  "agua-next": () => { S.agua.paso = Math.min(4, (S.agua.paso || 1) + 1); render(); },
  "agua-back": () => { S.agua.paso = Math.max(1, (S.agua.paso || 1) - 1); S.agua.error = null; render(); },
  "guardar-tiras": () => {
    const ph = parseFloat(document.getElementById("f-ph").value);
    const du = parseFloat(document.getElementById("f-dureza").value);
    if (isNaN(ph) || ph < 0 || ph > 14) { S.agua.error = "El pH debe estar entre 0 y 14. Revisa la tira: si no cambia de color, mide con agua del grifo directo."; }
    else if (isNaN(du) || du < 0 || du > 800) { S.agua.error = "La dureza debe estar entre 0 y 800 ppm. Si no tienes tiras de dureza, usa la opción de zona."; }
    else { S.agua.modo = "listo"; S.agua.origen = "tiras"; S.agua.ph = ph; S.agua.dureza = du; S.agua.error = null; S.agua.paso = 3; }
    render();
  },
  "guardar-zona": () => { S.agua.modo = "listo"; render(); },
  "modo": (el) => { S.w.modo = el.dataset.id; S.w.paso = 1; if (el.dataset.id === "B") S.w.cultivos = []; render(); },
  "lugar": (el) => { S.w.lugar = el.dataset.id; render(); },
  "presupuesto": (el) => { S.w.presupuesto = el.dataset.id; render(); },
  "altura": (el) => { S.w.altura = el.dataset.id; render(); },
  "dedicacion": (el) => { S.w.dedicacion = el.dataset.id; render(); },
  "fuente": (el) => { S.agua.fuente = S.agua.fuente === el.dataset.id ? null : el.dataset.id; render(); },
  "tratamiento": (el) => { S.agua.tratamiento = S.agua.tratamiento === el.dataset.id ? null : el.dataset.id; render(); },
  "mes": (el) => { S.mes = parseInt(el.dataset.id, 10); render(); },
  "filtro": (el) => { S.filtro = el.dataset.id; render(); },
  "crop-toggle": (el) => {
    const id = el.dataset.id;
    S.w.cultivos = S.w.cultivos.includes(id) ? S.w.cultivos.filter(c => c !== id) : [...S.w.cultivos, id];
    render();
  },
  "w-next": () => {
    const pasos = PASOS_WIZARD(S.w.modo);
    if (pasos[S.w.paso - 1] === "lugar") {
      S.w.area = (document.getElementById("f-area") || {}).value ?? S.w.area;
    }
    if (S.w.paso >= pasos.length) { go("#/v4"); return; }
    S.w.paso = Math.min(pasos.length, S.w.paso + 1); render();
  },
  "w-back": () => {
    if (S.w.paso > 1) { S.w.paso -= 1; render(); }
    else { S.w.modo = null; render(); }          // regresa a la pregunta puerta
  },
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
  "foto-tomar": async () => {
    // si la cámara está encendida, se captura el cuadro real; si no, se simula como antes
    const video = document.getElementById("cam-video");
    // la cámara puede estar arrancando (permiso recién aceptado): se espera hasta 1.5 s a que dé imagen
    if (video && flujoCamara && !video.videoWidth)
      await new Promise(r => { video.addEventListener("loadeddata", r, { once: true }); setTimeout(r, 1500); });
    if (video && video.videoWidth) {
      const c = document.createElement("canvas");
      const lado = Math.min(720, video.videoWidth);
      c.width = lado; c.height = Math.round(lado * video.videoHeight / video.videoWidth);
      c.getContext("2d").drawImage(video, 0, 0, c.width, c.height);
      S.foto = c.toDataURL("image/jpeg", 0.85);
    }
    analizarFoto();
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

const esAtras = el => el.classList.contains("back") || ["w-back", "dx-back", "agua-back"].includes(el.dataset.act)
  || /^(Volver|Atrás)/.test((el.textContent || "").trim());
document.addEventListener("click", e => {
  const nav = e.target.closest("[data-go]");
  if (nav) {
    e.preventDefault(); direccion = esAtras(nav) ? "atras" : "adelante";
    // la flecha de regreso vuelve a la pantalla anterior real; si no hay, al destino por defecto
    const destino = nav.classList.contains("back") && pila.length > 1 ? pila[pila.length - 2] : nav.dataset.go;
    go(destino); return;
  }
  const act = e.target.closest("[data-act]");
  if (act && ACCIONES[act.dataset.act]) {
    e.preventDefault();
    if (esAtras(act)) direccion = "atras";
    const { act: nombre, id } = act.dataset, clave = vistaPrevia;
    ACCIONES[nombre](act);
    // si la vista se re-pintó, devuelve el foco al mismo control y marca el cambio
    if (!document.body.contains(act) && vistaPrevia === clave) {
      const nuevo = document.querySelector(`[data-act="${nombre}"]${id ? `[data-id="${id}"]` : ""}`);
      if (nuevo) {
        nuevo.classList.add("recien");
        // solo si la acción no movió el foco a otro campo (p. ej., el correo al crear cuenta)
        if (!document.activeElement || document.activeElement === document.body) nuevo.focus({ preventScroll: true });
      }
    }
  }
});
/* Capturas de inputs que viven entre renders */
function refrescarBotonPaso1() {
  const btn = document.querySelector('[data-act="w-next"]');
  if (!btn || !S.w.modo) return;
  if (PASOS_WIZARD(S.w.modo)[S.w.paso - 1] !== "lugar") return;
  const ok = !!S.w.lugar && parseFloat(S.w.area) > 0;
  btn.disabled = !ok;
  btn.classList.toggle("deshabilitado", !ok);
  const aviso = document.querySelector(".acciones [role=status]");
  if (aviso) aviso.hidden = ok;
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
  if (e.target.id === "foto-archivo" && e.target.files && e.target.files[0]) {
    const lector = new FileReader();
    lector.onload = () => { S.foto = lector.result; analizarFoto(); };
    lector.readAsDataURL(e.target.files[0]);
  }
  if (e.target.id === "sel-zona") { S.agua.zona = e.target.value || null; render(); }
  if (e.target.id === "f-tarde") S.w.tarde = e.target.checked;
  if (e.target.id === "f-reciclado") S.w.reciclado = e.target.checked;
});
window.addEventListener("hashchange", render);
/* sombra del encabezado solo cuando hay contenido debajo de él */
function marcarScroll() { $screen.classList.toggle("desplazada", ($screen.scrollTop || window.scrollY) > 4); }
$screen.addEventListener("scroll", marcarScroll, { passive: true });
window.addEventListener("scroll", marcarScroll, { passive: true });
window.addEventListener("offline", () => { $offline.hidden = false; });
window.addEventListener("online", () => { if (!S.offline) $offline.hidden = true; });

/* Marco de escritorio: iconos de la barra de estado y panel de presentación */
const $status = document.getElementById("status-icons");
if ($status) $status.innerHTML = `<svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg>
  <svg width="26" height="12" viewBox="0 0 26 12" aria-hidden="true"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="17" height="8" rx="1.6" fill="currentColor"/><rect x="23.5" y="4" width="1.8" height="4" rx=".9" fill="currentColor" opacity=".5"/></svg>`;
const $desk = document.getElementById("desk-info");
if ($desk) $desk.innerHTML = `<div class="hero-logo">${logoPlant(84)}</div>
  <h1>Raíz Fresca</h1>
  <p class="lema">Cultiva en casa, sin ser experto.</p>
  <ul>
    <li><span class="pv-ic">${icon("droplet", 18)}</span> Recomendaciones según el agua de tu zona</li>
    <li><span class="pv-ic">${icon("sun", 18)}</span> Tareas ajustadas al calor del sureste</li>
    <li><span class="pv-ic">${icon("wifi-off", 18)}</span> Funciona sin sensores y sin conexión</li>
  </ul>
  <p class="nota">Prototipo navegable con datos ilustrativos. Pensado para el teléfono: aquí se muestra dentro de un marco.</p>`;

/* El marco de escritorio escala completo (misma proporción) para caber en cualquier monitor */
function ajustarMarco() {
  const raiz = document.documentElement;
  if (!raiz || !window.matchMedia) return;
  if (!window.matchMedia("(min-width: 760px) and (min-height: 480px)").matches) { raiz.style.removeProperty("--escala"); return; }
  const conPanel = window.innerWidth >= 1100;
  const porAlto = (window.innerHeight - 84) / (844 + 24);                      // 24 = bisel
  const porAncho = (window.innerWidth - (conPanel ? 320 + 140 : 0) - 64) / (390 + 24);
  raiz.style.setProperty("--escala", Math.max(0.55, Math.min(1.15, porAlto, porAncho)).toFixed(3));
}
ajustarMarco();
window.addEventListener("resize", ajustarMarco);

/* Iniciar en el flujo A (primer uso) */
if (!location.hash) location.hash = "#/v1";
render();
