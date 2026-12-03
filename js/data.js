/* ============================================================
   Raíz Fresca · Datos de ejemplo (todos ilustrativos)
   Basados en la Sección 6 de la Especificación de la interfaz.
   Rangos de pH/temperatura pendiente de confirmar con fuente técnica.
   ============================================================ */

const RF_DATA = {
  usuario: {
    nombre: "Daniela",
    edad: 29,
    zona: "Mérida, Yucatán",
    plan: "Gratis",
    consent: true
  },

  aguaPerfil: {
    dureza: "Alta",
    phTipico: 7.6,
    nota: "El agua dura de tu zona puede bloquear nutrientes como el hierro. Recomendamos ajuste inicial de pH.",
    advertencia: "Sarro: usa agua reposada o filtrada para la solución nutritiva."
  },

  cultivo: {
    nombre: "Lechuga y cilantro",
    sistema: "Raíz flotante (Kratky)",
    dia: 12,
    cicloTotal: 40,          // días aprox. a cosecha
    etapa: "Crecimiento de hojas",
    proximoHito: "Raleo o trasplante · Día 18",
    espacio: "Balcón de 1 m², 6 h de luz",
    presupuesto: 500
  },

  clima: {
    temp: 32,
    sensacion: "Calor alto",
    consejo: "Calor alto: da sombra al mediodía"
  },

  /* Tareas del día (V7) */
  tareas: [
    { id: "t1", ic: "droplet",  texto: "Revisar nivel de agua", tipo: "agua",    hecha: false },
    { id: "t2", ic: "flask",    texto: "Medir pH de la solución", tipo: "agua",  hecha: false, accion: "medicion" },
    { id: "t3", ic: "umbrella", texto: "Sombrear al mediodía",     tipo: "sombra", hecha: false, ajustadaPorCalor: true },
    { id: "t4", ic: "search",   texto: "Revisar hojas (color y puntas)", tipo: "revisión", hecha: false }
  ],

  /* Historial de mediciones (V8) — día: {ph, temp} */
  mediciones: [
    { dia: 5,  ph: 6.4, tempSol: 25.5 },
    { dia: 7,  ph: 6.6, tempSol: 26.5 },
    { dia: 9,  ph: 6.8, tempSol: 27.0 },
    { dia: 11, ph: 7.0, tempSol: 27.5 },
    { dia: 12, ph: 7.2, tempSol: 28.0 }
  ],

  /* Rangos objetivo (ilustrativos, confirmar con fuente técnica) */
  rangos: {
    ph:   { okMin: 5.5, okMax: 6.5, atMin: 5.0, atMax: 7.0 },   // fuera de at = fuera de rango
    temp: { okMax: 26, atMax: 30 },                              // >30 = fuera de rango
    nivel: { okMin: 60 }                                         // % del recipiente
  },

  /* Última medición mostrada con semáforo */
  ultimaMedicion: { dia: 12, ph: 7.2, tempSol: 28, nivel: 55 },

  /* Plan semanal (V9): diaSemana 1=Lun ... 7=Dom */
  plan: [
    { dia: "Lun", tareas: [{ ic: "droplet",  texto: "Revisar nivel de agua", tipo: "agua" }] },
    { dia: "Mar", tareas: [
      { ic: "flask",    texto: "Medir pH", tipo: "agua" },
      { ic: "leaf",     texto: "Aplicar nutriente (dosis media)", tipo: "nutrientes" }
    ]},
    { dia: "Mié", tareas: [{ ic: "search", texto: "Revisión general de hojas", tipo: "revisión" }] },
    { dia: "Jue", tareas: [{ ic: "umbrella", texto: "Sombra al mediodía (pronóstico 34 °C)", tipo: "sombra", ajustadaPorCalor: true }] },
    { dia: "Vie", tareas: [
      { ic: "droplet", texto: "Revisar nivel de agua", tipo: "agua" },
      { ic: "flask",   texto: "Medir pH y temperatura", tipo: "agua" }
    ]},
    { dia: "Sáb", tareas: [{ ic: "refresh", texto: "Cambiar 30% de la solución", tipo: "agua" }] },
    { dia: "Dom", tareas: [{ ic: "camera", texto: "Foto del cultivo para tu registro", tipo: "revisión" }] }
  ],

  /* Detalle de cómo hacer cada tarea (V9 al abrir) */
  guiaTarea: {
    que: "Mide el pH con tiras o medidor y anótalo en la app.",
    porque: "Si el pH sube, las raíces dejan de absorber hierro y las hojas nuevas se amarillan.",
    como: "Sumerge la tira 2 segundos, espera 30 segundos y compara. Si está arriba de 6.8, agrega unas gotas de reductor de pH y vuelve a medir en 30 minutos.",
    seguridad: "Usa guantes al manejar reductor de pH y mantén todo lejos de niños y mascotas."
  },

  /* Catálogo de cultivos (V6) */
  cultivos: [
    { id: "lechuga",  nombre: "Lechuga",  emoji: "🥬", ciclo: "35–45 días", luz: "4–6 h", temp: "18–27 °C", dificultad: "Fácil",
      sureste: "En el sureste: siembra en temporada fresca o da sombra de 12 a 15 h. El calor acelera que amargue.",
      idoneidad: "Buena con sombra", apto: true },
    { id: "cilantro", nombre: "Cilantro", emoji: "🌿", ciclo: "30–40 días", luz: "4–6 h", temp: "17–28 °C", dificultad: "Fácil",
      sureste: "En el sureste: rehecha si se sube a flor; siembra cada 3 semanas para tener siempre.",
      idoneidad: "Buena", apto: true },
    { id: "albahaca", nombre: "Albahaca", emoji: "🍃", ciclo: "40–60 días", luz: "6 h+", temp: "20–32 °C", dificultad: "Fácil",
      sureste: "En el sureste: le encanta el calor, riega más seguido en temporada seca.",
      idoneidad: "Excelente", apto: true },
    { id: "chile",    nombre: "Chile",    emoji: "🌶️", ciclo: "70–90 días", luz: "6 h+", temp: "22–35 °C", dificultad: "Media",
      sureste: "En el sureste: nativo de la región, aguanta bien; necesita maceta más profunda.",
      idoneidad: "Excelente", apto: true },
    { id: "fresa",    nombre: "Fresa",    emoji: "🍓", ciclo: "90+ días", luz: "6 h+", temp: "15–25 °C", dificultad: "Difícil",
      sureste: "En el sureste: el calor nocturno le pesa; solo en maceta a la sombra más fresca.",
      idoneidad: "No recomendada", apto: false,
      aviso: "No la recomendamos para tu sistema: el calor de la zona y tu raíz flotante le afectan a la raíz." }
  ],

  /* Sistemas (V4) */
  sistemaPrincipal: {
    nombre: "Raíz flotante (Kratky)",
    costo: "$420 estimados",
    dificultad: "Fácil",
    espacio: "0.5 m²",
    razones: [
      "Cabe en tu balcón de 1 m²",
      "No necesita bomba ni electricidad: ideal para tus 6 h de luz y presupuesto de $500",
      "Tolerante al agua dura de tu zona porque la solución se renueva cada semana"
    ]
  },
  sistemasAlternativos: [
    { nombre: "NFT (canales)", costo: "$850", dificultad: "Media", nota: "Mejor rendimiento, más materiales" },
    { nombre: "Vertical reciclado", costo: "$560", dificultad: "Media", nota: "Aprovecha altura, cuidado con el sol directo" }
  ],

  /* Lista de materiales (V5) */
  materiales: [
    { item: "Contenedor opaco de 10–15 L", alternativo: "Caja de agua destilada pintada por fuera", costo: 90 },
    { item: "Tapa o lámina de poliestireno", alternativo: "Unicel de embalaje", costo: 45 },
    { item: "4 macetas de malla (canastillas)", alternativo: "Vasos de plástico con perforaciones", costo: 80 },
    { item: "Sustrato (arcilla expandida)", alternativo: "Grava lavada + fibra de coco", costo: 110 },
    { item: "Solución nutritiva A+B (250 ml)", alternativo: null, costo: 95 },
    { item: "Tiras reactivas de pH", alternativo: null, costo: 0, nota: "Ya tienes en casa" }
  ],
  montaje: [
    "Lava bien el contenedor y píntalo por fuera si no es opaco: la luz causa algas.",
    "Prepara 8 L de agua reposada y disuelve la solución nutritiva (mitad de la dosis).",
    "Perfora la tapa del tamaño de las canastillas y déjala sobre el agua.",
    "Pon sustrato y semillas en las canastillas; el agua debe tocar apenas el fondo.",
    "Etiqueta la fecha de siembra y colócala donde reciba tu luz de la mañana."
  ],

  /* Diagnóstico por síntomas (V11) — árbol simple */
  diag: {
    donde: [
      { id: "hojas-nuevas", ic: "sprout", texto: "Hojas nuevas (arriba)" },
      { id: "hojas-viejas", ic: "leaf",   texto: "Hojas viejas (abajo)" },
      { id: "raices",       ic: "root",   texto: "Raíces" },
      { id: "tallo",        ic: "stem",   texto: "Tallo" }
    ],
    como: [
      { id: "amarillas", swatch: "#E8C74A",              texto: "Amarillas" },
      { id: "manchas",   swatch: "#8A5A33",              texto: "Con manchas" },
      { id: "puntas",    swatch: "linear-gradient(90deg,#2F6B40 55%,#B3402E)", texto: "Puntas quemadas" },
      { id: "flacidez",  swatch: "#9DB08F",              texto: "Flácidas, caídas" },
      { id: "oscuras",   swatch: "#3B2E23",              texto: "Oscuras, babosas" }
    ],
    tiempo: [
      { id: "pocos",  ic: "clock", texto: "Pocos días" },
      { id: "semana", ic: "calendar", texto: "Más de una semana" },
      { id: "mucho",  ic: "calendar", texto: "Más de un mes" }
    ]
  },

  /* Respuestas de diagnóstico (ilustrativas) */
  diagResultados: {
    "hojas-nuevas|amarillas": { causa: "Posible falta de hierro", confianza: "media",
      acciones: [
        "Mide el pH primero: si está arriba de 6.8 el hierro no se absorbe aunque esté en la solución.",
        "Baja el pH a 6.0 con reductor y espera 30 minutos.",
        "Si en 5–7 días no mejora, aplica quelato de hierro a dosis mitad."
      ],
      nota: "En agua dura como la de tu zona es muy común que el hierro se bloquee por pH alto." },
    "hojas-viejas|amarillas": { causa: "Falta de nitrógeno o raíz agotada", confianza: "media",
      acciones: [ "Revisa que el agua no esté turbia o huele mal", "Renueva 30% de la solución", "Aplica nutriente completo a dosis mitad" ] },
    "raices|oscuras": { causa: "Posible pudrición de raíz (falta de oxígeno)", confianza: "alta",
      acciones: [ "Saca la planta y recorta raíces marrones/blandas", "Renueva toda la solución", "Baja la temperatura del agua (sombra en el contenedor)" ],
      seguridad: "Desinfecta la tijera con alcohol antes y después de cortar." },
    "*|puntas": { causa: "Ambiente muy seco o exceso de nutrientes", confianza: "baja",
      acciones: [ "Rocía agua en las hojas al amanecer", "Reduce la dosis de nutriente a la mitad", "Observa 3 días antes de cambiar más cosas" ],
      extra: "Con confianza baja, te sugerimos llevar una foto clara con un especialista de tu centro de extensión o vivero de confianza." }
  },

  /* Diagnóstico por foto (V12, maqueta) */
  diagFoto: {
    causa: "Posible falta de hierro",
    confianza: "media",
    acciones: [
      "Revisa primero el pH: el agua dura de tu zona puede bloquear el hierro.",
      "Ajusta a pH 6.0 y repite la foto en 5 días."
    ],
    nota: "Verifica antes de aplicar cambios grandes."
  },

  /* Impacto (V13, maqueta) */
  impacto: {
    cosechaKg: 1.2,
    litrosAhorrados: 60,
    kmEvitados: 8,
    referencia: "Frente a comprar lo mismo en el supermercado (valores de ejemplo).",
    cosechasPorMes: [ { mes: "Ago", kg: 0.3 }, { mes: "Sep", kg: 0.4 }, { mes: "Oct", kg: 0.5 } ],
    ods: "Cultivar en casa se conecta con los ODS 2 (hambre cero), 12 (producción y consumo responsables) y 13 (acción por el clima)."
  },

  /* Zonas / municipios (V2) */
  zonas: [
    { id: "merida",     nombre: "Mérida centro",           dureza: "Alta",  phTipico: 7.6, sarro: true },
    { id: "progreso",   nombre: "Puerto / costa",          dureza: "Muy alta", phTipico: 7.9, sarro: true },
    { id: "valladolid", nombre: "Valladolid oriente",      dureza: "Alta",  phTipico: 7.5, sarro: true },
    { id: "campeche",   nombre: "Campeche urbano",         dureza: "Media", phTipico: 7.2, sarro: false },
    { id: "tapachula",  nombre: "Soconusco, Chiapas",      dureza: "Baja",  phTipico: 6.8, sarro: false },
    { id: "villahermosa", nombre: "Villahermosa (agua de pozo)", dureza: "Alta", phTipico: 7.4, sarro: true }
  ],

  presupuestos: [
    { id: "p1", texto: "Menos de $300" },
    { id: "p2", texto: "$300 a $600" },
    { id: "p3", texto: "$600 a $1,000" },
    { id: "p4", texto: "Más de $1,000" }
  ],

  lugares: [
    { id: "interior", ic: "home",     texto: "Interior" },
    { id: "balcon",   ic: "window",   texto: "Balcón" },
    { id: "patio",    ic: "tree",     texto: "Patio" },
    { id: "azotea",   ic: "building", texto: "Azotea" }
  ]
};
