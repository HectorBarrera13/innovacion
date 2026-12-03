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

  /* Catálogo (V6 y home V17).
     VALORES ILUSTRATIVOS de demostración: el catálogo calibrado completo
     (22 entradas con matriz y ventanas validadas) vive en el acervo interno.
     categoria: hoja | hierba | fruto_ligero | fruto_pesado | raiz | lenoso
     meses: ventana de siembra en el calendario sureño (1 = enero) o "todo"
     compat: compatibilidad con cada técnica (1 = óptima · 0.5 = con condiciones · 0 = no) */
  cultivos: [
    { id: "lechuga", nombre: "Lechuga", emoji: "🥬", categoria: "hoja", ciclo: "35–45 días", luz: "4–6 h",
      temp: "18–27 °C", dificultad: "Fácil", tolerancia_calor: "media", meses: [11, 12, 1, 2],
      compat: { dwc: 1, nft: 1, torre: 0.5, sub: 0.5 },
      sureste: "En el sureste: siembra en temporada fresca o da sombra de 12 a 15 h. El calor acelera que amargue.",
      idoneidad: "Buena con sombra", apto: true },
    { id: "cilantro", nombre: "Cilantro", emoji: "🌿", categoria: "hierba", ciclo: "30–40 días", luz: "4–6 h",
      temp: "17–28 °C", dificultad: "Fácil", tolerancia_calor: "media", meses: [10, 11, 12, 1, 2],
      compat: { dwc: 1, nft: 1, torre: 0.5, sub: 0.5 },
      sureste: "En el sureste: rehecha si se sube a flor; siembra cada 3 semanas para tener siempre.",
      idoneidad: "Buena", apto: true },
    { id: "albahaca", nombre: "Albahaca", emoji: "🍃", categoria: "hierba", ciclo: "40–60 días", luz: "6 h+",
      temp: "20–32 °C", dificultad: "Fácil", tolerancia_calor: "alta", meses: "todo",
      compat: { dwc: 1, nft: 1, torre: 1, sub: 0.5 },
      sureste: "En el sureste: le encanta el calor; riega más seguido en temporada seca.",
      idoneidad: "Excelente", apto: true },
    { id: "acelga", nombre: "Acelga", emoji: "🥗", categoria: "hoja", ciclo: "45–60 días", luz: "4–6 h",
      temp: "18–28 °C", dificultad: "Fácil", tolerancia_calor: "media", meses: [10, 11, 12, 1, 2],
      compat: { dwc: 1, nft: 0.5, torre: 0.5, sub: 1 },
      sureste: "En el sureste: corte hoja por hoja y no dejas la planta; aguanta mejor el calor que la lechuga.",
      idoneidad: "Buena", apto: true },
    { id: "espinaca", nombre: "Espinaca", emoji: "🌱", categoria: "hoja", ciclo: "35–45 días", luz: "4–6 h",
      temp: "15–24 °C", dificultad: "Media", tolerancia_calor: "baja", meses: [12, 1, 2],
      compat: { dwc: 1, nft: 0.5, torre: 0, sub: 0.5 },
      sureste: "En el sureste: solo en diciembre–febrero o con malla sombra; con calor sube a flor rápido.",
      idoneidad: "Solo en temporada fresca", apto: false,
      aviso: "Con más de 28 °C la espinaca se sube a flor y amarga. Déjala para diciembre–febrero." },
    { id: "kale", nombre: "Kale", emoji: "🥦", categoria: "hoja", ciclo: "50–70 días", luz: "5–6 h",
      temp: "18–29 °C", dificultad: "Media", tolerancia_calor: "media", meses: [10, 11, 12, 1],
      compat: { dwc: 1, nft: 1, torre: 0.5, sub: 0.5 },
      sureste: "En el sureste: crece lento en calor fuerte; da sombra y cosecha las hojas exteriores.",
      idoneidad: "Buena con sombra", apto: true },
    { id: "pakchoi", nombre: "Lechuga china", emoji: "🥬", categoria: "hoja", ciclo: "30–40 días", luz: "4–6 h",
      temp: "18–30 °C", dificultad: "Fácil", tolerancia_calor: "alta", meses: "todo",
      compat: { dwc: 1, nft: 1, torre: 0.5, sub: 0.5 },
      sureste: "En el sureste: es de las hojas que mejor lleva el calor; sombra al mediodía igual.",
      idoneidad: "Excelente", apto: true },
    { id: "cebollin", nombre: "Cebollín", emoji: "🧅", categoria: "hierba", ciclo: "perenne", luz: "5 h+",
      temp: "20–33 °C", dificultad: "Fácil", tolerancia_calor: "alta", meses: "todo",
      compat: { dwc: 1, nft: 1, torre: 0.5, sub: 0.5 },
      sureste: "En el sureste: corto todo el año; divide el matita cada 6 meses.",
      idoneidad: "Excelente", apto: true },
    { id: "chile", nombre: "Chile habanero (enano)", emoji: "🌶️", categoria: "fruto_ligero", ciclo: "70–90 días", luz: "6 h+",
      temp: "22–35 °C", dificultad: "Media", tolerancia_calor: "alta", meses: "todo",
      compat: { dwc: 0.5, nft: 0.5, torre: 1, sub: 1 },
      sureste: "En el sureste: nativo de la región, aguanta bien; necesita maceta más profunda.",
      idoneidad: "Excelente", apto: true },
    { id: "jitomate_cherry", nombre: "Jitomate cherry", emoji: "🍅", categoria: "fruto_ligero", ciclo: "70–85 días", luz: "6 h+",
      temp: "20–32 °C", dificultad: "Media", tolerancia_calor: "alta", meses: [8, 9, 10, 11],
      compat: { dwc: 0, nft: 0, torre: 0.5, sub: 1 },
      sureste: "En el sureste: varieties cherry aguantan mejor la humedad; necesita apoyo y poda.",
      idoneidad: "Buena en sustrato", apto: true },
    { id: "jitomate", nombre: "Jitomate grande", emoji: "🍅", categoria: "fruto_pesado", ciclo: "80–100 días", luz: "6 h+",
      temp: "20–30 °C", dificultad: "Difícil", tolerancia_calor: "media", meses: [9, 10, 11],
      compat: { dwc: 0, nft: 0, torre: 0, sub: 1 },
      sureste: "En el sureste: solo en sustrato con tutor; en canales o torre se cae por peso húmedo.",
      idoneidad: "Solo en sustrato", apto: false,
      aviso: "No lo recomendamos para raíz flotante ni NFT: el peso húmedo y la raíz profunda piden sustrato." },
    { id: "fresa", nombre: "Fresa", emoji: "🍓", categoria: "fruto_ligero", ciclo: "90+ días", luz: "6 h+",
      temp: "15–25 °C", dificultad: "Difícil", tolerancia_calor: "baja", meses: [10, 11, 12],
      compat: { dwc: 0.5, nft: 0.5, torre: 0.5, sub: 1 },
      sureste: "En el sureste: el calor nocturno le pesa; solo en la maceta más fresca y a la sombra.",
      idoneidad: "No recomendada", apto: false,
      aviso: "No la recomendamos para tu sistema: el calor de la zona y la raíz húmeda le afectan." },
    { id: "rabano", nombre: "Rábano", emoji: "🥗", categoria: "raiz", ciclo: "25–35 días", luz: "4–6 h",
      temp: "15–26 °C", dificultad: "Fácil", tolerancia_calor: "media", meses: [10, 11, 12, 1, 2],
      compat: { dwc: 0, nft: 0, torre: 0, sub: 1 },
      sureste: "En el sureste: corto y agradece sombra; con calor se pone picante y hueco.",
      idoneidad: "Solo en sustrato", apto: true },
    { id: "zanahoria", nombre: "Zanahoria", emoji: "🥕", categoria: "raiz", ciclo: "70–80 días", luz: "5–6 h",
      temp: "16–27 °C", dificultad: "Media", tolerancia_calor: "media", meses: [10, 11, 12, 1],
      compat: { dwc: 0, nft: 0, torre: 0, sub: 1 },
      sureste: "En el sureste: maceta profunda (25 cm) y sustrato suelto; si no, se bifurca.",
      idoneidad: "Solo en sustrato", apto: true },
    { id: "romero", nombre: "Romero", emoji: "🌿", categoria: "lenoso", ciclo: "perenne", luz: "6 h+",
      temp: "18–34 °C", dificultad: "Fácil", tolerancia_calor: "alta", meses: "todo",
      compat: { dwc: 0, nft: 0, torre: 0.5, sub: 1 },
      sureste: "En el sureste: le va el sol, pero la humedad de la hoja le pesa; riego escaso.",
      idoneidad: "Buena en sustrato", apto: true },
    { id: "oregano", nombre: "Orégano", emoji: "🌿", categoria: "lenoso", ciclo: "perenne", luz: "6 h+",
      temp: "18–33 °C", dificultad: "Fácil", tolerancia_calor: "alta", meses: "todo",
      compat: { dwc: 0, nft: 0, torre: 0.5, sub: 1 },
      sureste: "En el sureste: poda seguida para que no le dé honguedad por la humedad.",
      idoneidad: "Buena en sustrato", apto: true }
  ],

  /* Las 4 técnicas con sus perfiles (0–5). Valores ILUSTRATIVOS de demo. */
  tecnicas: [
    { id: "dwc", corto: "raíz flotante", nombre: "Raíz flotante (Kratky)", ic: "droplet", plantas: 6, huella: "0.40 × 0.30 m",
      altura: "sin altura", costo: "$500–650", costoReciclado: "$250–350", dificultad: "Fácil", dedicacion: "baja",
      perfil: { calor: 4, sarro: 4, espacio: 3, costo: 5, dedicacion: 5, rendimiento: 3 },
      nota: "Sin bomba ni electricidad; el volumen de agua amortigua el calor.",
      riesgo: "Solución chica se calienta en azotea sin sombra." },
    { id: "nft", corto: "NFT", nombre: "NFT (canales)", ic: "layers", plantas: 8, huella: "0.74 × 0.30 m",
      altura: "requiere ≥0.65 m corridos", costo: "$950–1,150", costoReciclado: "$750–900", dificultad: "Media", dedicacion: "alta",
      perfil: { calor: 2, sarro: 2, espacio: 5, costo: 2, dedicacion: 2, rendimiento: 5 },
      nota: "El mejor rendimiento por m² en hoja.",
      riesgo: "La película delgada de agua supera 30 °C al mediodía y las boquillas se tapan con sarro." },
    { id: "torre", corto: "la torre", nombre: "Torre vertical", ic: "building", plantas: 12, huella: "Ø0.30 m",
      altura: "0.8 m sobre mesa · 1.5 m de pie", costo: "$850–1,050", costoReciclado: "$700–850", dificultad: "Media", dedicacion: "alta",
      perfil: { calor: 3, sarro: 3, espacio: 5, costo: 3, dedicacion: 2, rendimiento: 4 },
      nota: "Aprovecha la pared: la huella más chica del catálogo.",
      riesgo: "Con agua muy dura los distribuidores se incrustan; hay que verificar flujo y temperatura." },
    { id: "sub", corto: "la subirrigación", nombre: "Subirrigación (mecha / mareas)", ic: "sprout", plantas: 4, huella: "0.35 m² por planta",
      altura: "sin altura", costo: "$300–500", costoReciclado: "$200–400", dificultad: "Fácil", dedicacion: "baja",
      perfil: { calor: 5, sarro: 4, espacio: 2, costo: 5, dedicacion: 5, rendimiento: 2 },
      nota: "Sustrato: es lo único que sostiene raíz y fruto pesado, y el sustrato aísla del calor.",
      riesgo: "Costra de sales en superficie: hay que lixiviar; ocupa más piso por planta." }
  ],

  /* Ponderaciones por modo — ILUSTRATIVAS para el prototipo navegable. */
  pesos: {
    A: { compatibilidad_cultivos: 0.30, espacio: 0.10, calor: 0.25, sarro: 0.20, costo: 0.10, dedicacion: 0.05 },
    B: { espacio: 0.25, calor: 0.25, sarro: 0.20, costo: 0.15, dedicacion: 0.10, rendimiento: 0.05 },
    C: { compatibilidad_cultivos: 0.15, espacio: 0.25, calor: 0.25, sarro: 0.20, costo: 0.10, dedicacion: 0.05 }
  },

  /* E10: qué haces con tu agua (V2). Cada tratamiento dice qué corrige de verdad. */
  fuentes: [
    { id: "llave", texto: "Red pública (llave)", nota: "Dureza alta típica de la península." },
    { id: "pozo", texto: "Pozo", nota: "Aún más dura y con hierro en algunas zonas." },
    { id: "cisterna", texto: "Cisterna de agua de lluvia", nota: "El método yucateco: blanda por naturaleza, pero estacional." },
    { id: "garrafon", texto: "Garrafón (embotellada)", nota: "Casi sin sarro; el costo operativo pesa en el mes." },
    { id: "pipa", texto: "Pipa", nota: "Calidad variable según el proveedor: conviene medir." }
  ],
  tratamientos: [
    { id: "ninguno", texto: "Ninguno", efecto: 0, letra: "" },
    { id: "reposo", texto: "Reposo 24 h", efecto: 0, letra: "Quita cloro y asienta sólidos, pero NO ablanda: el carbonato sigue ahí." },
    { id: "acidificar", texto: "Reducidor de pH / cítrico", efecto: -1, letra: "Baja el pH y la dureza percibida; el sarro sigue, ya no bloquea el hierro." },
    { id: "hervir", texto: "Hervido parcial", efecto: -1, letra: "Precipita parte de la dureza temporal; solo sirve en volúmenes chicos." },
    { id: "osmosis", texto: "Ósmosis inversa", efecto: -2, letra: "Casi sin sarro, pero paga 3–4 L de desperdicio por litro útil y hay que remineralizar." },
    { id: "filtrado", texto: "Filtro de sedimentos / carbón", efecto: 0, letra: "Mejora sabor y sólidos; no cambia la dureza." }
  ],

  /* Materiales y montaje por técnica (V5). Demostrativos. */
  materialesPorTecnica: {
    dwc: {
      resumen: "Las raíces cuelgan de la tapa sobre un contenedor con solución: sin bombas ni electricidad.",
      materiales: [
        { item: "Contenedor opaco de 10–15 L", alternativo: "Caja de agua destilada pintada por fuera", costo: 90 },
        { item: "Tapa o lámina de poliestireno", alternativo: "Unicel de embalaje", costo: 45 },
        { item: "4–6 macetas de malla (canastillas)", alternativo: "Vasos de plástico perforados", costo: 80 },
        { item: "Sustrato (arcilla expandida)", alternativo: "Grava lavada + fibra de coco", costo: 110 },
        { item: "Solución nutritiva A+B (250 ml)", alternativo: null, costo: 95 },
        { item: "Tiras reactivas de pH", alternativo: null, costo: 0, nota: "Ya tienes en casa" }
      ],
      montaje: [
        "Lava bien el contenedor y píntalo por fuera si no es opaco: la luz causa algas.",
        "Prepara 8 L de agua reposada y disuelve la solución nutritiva (mitad de la dosis).",
        "Perfora la tapa del tamaño de las canastillas y déjala sobre el agua.",
        "Pon sustrato y semillas; el agua debe tocar apenas el fondo.",
        "Etiqueta la fecha de siembra y colócala donde reciba tu luz de la mañana."
      ]
    },
    sub: {
      resumen: "Maceta con sustrato sobre una cubeta con solución: la mecha sube el agua por capilaridad, sin bomba.",
      materiales: [
        { item: "Maceta de 16–20 cm con plato hondo", alternativo: "Cubeta de yogurt lavada", costo: 70 },
        { item: "Cordón de algodón (mecha)", alternativo: "Tira de camiseta vieja", costo: 15 },
        { item: "Sustrato: fibra de coco + perlita", alternativo: "Tezontle cernido", costo: 90 },
        { item: "Solución nutritiva A+B (250 ml)", alternativo: null, costo: 95 },
        { item: "Malla sombra 50 %", alternativo: "Carrizo o lamina perforada", costo: 60 },
        { item: "Tiras reactivas de pH", alternativo: null, costo: 0, nota: "Ya tienes en casa" }
      ],
      montaje: [
        "Instala la mecha: un extremo en la cubeta, el otro en el fondo de la maceta.",
        "Llena la maceta con sustrato húmedo y deja 15 mm de perlita limpia arriba (indicador de sales).",
        "Prepara la solución y vierte en la cubeta hasta tocar el fondo de la maceta.",
        "Siembra y etiqueta la fecha; revisa que la mecha no se seque los primeros días.",
        "Cada 7–10 días renueva la solución y lixivia si ves blanco en la perlita."
      ]
    },
    nft: {
      resumen: "Una película delgada de solución corre por canales inclinados y vuelve al depósito: requiere bomba.",
      materiales: [
        { item: "2 canales de PVC cuadrado de 60 cm", alternativo: "Mitad de tubo de 4\" de obra", costo: 240 },
        { item: "Bomba de aire o de sumergible 500 L/h", alternativo: "Bomba de pecera vieja", costo: 250 },
        { item: "Tapas y colector de alimentación", alternativo: "impresas en 3D (PETG grado food)", costo: 90 },
        { item: "Tanque de 10 L con tapa", alternativo: "Cubeta de pintura", costo: 80 },
        { item: "8 canastillas + sustrato", alternativo: null, costo: 140 },
        { item: "Solución nutritiva + reductor de pH", alternativo: null, costo: 150 }
      ],
      montaje: [
        "Arma los canales con pendiente del 2 % (12 mm cada 60 cm).",
        "Perfora las tapas para las canastillas y sella con silicona alimentaria.",
        "Instala la bomba en el tanque y sube la alimentación por el colector.",
        "Verifica que el drenaje caiga al tanque sin salpicar (deflector en la tapa).",
        "Prueba 24 h con agua sola antes de sembrar: revisa fugas y temperatura."
      ]
    },
    torre: {
      resumen: "Columna vertical con bolsillos: el agua sube por bomba y baja por percolación sobre las raíces.",
      materiales: [
        { item: "Tubo PVC Ø110 de 1.5 m (o 2 de 0.74 m)", alternativo: "Tubo sobrante de obra", costo: 180 },
        { item: "12 tapas-collarín (pieza impresa)", alternativo: "Macetas de plástico atravesadas y selladas", costo: 150 },
        { item: "Plato-ducha distribuidor", alternativo: "Codo PVC perforado", costo: 60 },
        { item: "Depósito de 20 L con bomba 300–500 L/h", alternativo: "Cubo de pintura + bomba de fuente", costo: 320 },
        { item: "Canastillas Ø50 + sustrato", alternativo: null, costo: 140 },
        { item: "Solución nutritiva + reductor de pH", alternativo: null, costo: 150 }
      ],
      montaje: [
        "Perfora los bolsillos y monta la columna sobre el depósito.",
        "Instala el plato-ducha arriba: el agua debe caer en cortina, no en chorro.",
        "Sube la manguera desde la bomba y fija el collarín sin tensiones.",
        "Comprueba niveles: la solución no debe tocar el fondo de las canastillas.",
        "Prueba 24 h y revisa que ningún bolsillo quede seco antes de sembrar."
      ]
    }
  },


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

  /* Respuestas del diagnóstico: viven en js/motor.js (función diagnosticar),
     no en datos, para que el contexto del agua pueda cambiar la causa. */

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

  alturas: [
    { id: "ninguna", texto: "ninguna" },
    { id: "mesa", texto: "~0.8 m sobre mesa" },
    { id: "alta", texto: "~1.5 m de pared" }
  ],

  lugares: [
    { id: "interior", ic: "home",     texto: "Interior" },
    { id: "balcon",   ic: "window",   texto: "Balcón" },
    { id: "patio",    ic: "tree",     texto: "Patio" },
    { id: "azotea",   ic: "building", texto: "Azotea" }
  ]
};
