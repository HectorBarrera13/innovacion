# Raíz Fresca

## Propuesta final · Convocatoria *Sureste Innova: Ingeniería para el Desarrollo Sostenible*

**Proyecto Integrador de Innovación en la Ingeniería de Software**

**Área temática:** Agroindustria y Soberanía Alimentaria

Mérida, Yucatán al 5 de diciembre de 2026

Licenciatura en Ingeniería de Software, Facultad de Matemáticas, UADY

**Docente:** Jorge Ríos Martínez

**Integrantes:**

- Hector Alejandro Barrera Carrillo
- Hector Alejandro Castro Santeliz
- Javier de Jesus Ortiz Miss
- Ruben Alejandro Pérez Zumarraga
- José Antonio Polanco Oxté
- Daniela Villarino Budip

Repositorio: <https://github.com/HectorBarrera13/innovacion> · Prototipo en línea: <https://hectorbarrera13.github.io/innovacion/> · Propuesta imprimible: <https://hectorbarrera13.github.io/innovacion/propuesta.html>

---

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Problema y su vínculo con el desarrollo sostenible](#2-problema-y-su-vínculo-con-el-desarrollo-sostenible)
   - 2.1 Descripción del problema · 2.2 Evidencia de campo · 2.3 Causas identificadas · 2.4 Vínculo con los ODS · 2.5 Soluciones existentes
3. [Propuesta de proyecto de ingeniería de software](#3-propuesta-de-proyecto-de-ingeniería-de-software)
   - 3.1 Descripción de la solución · 3.2 Metodología de diseño · 3.3 Innovación tecnológica · 3.4 Arquitectura · 3.5 Metodología de desarrollo · 3.6 Aseguramiento de la calidad
4. [Análisis de factibilidad técnica](#4-análisis-de-factibilidad-técnica)
5. [Impacto sostenible y mercado](#5-impacto-sostenible-y-mercado)
6. [Plan de proyecto y roadmap](#6-plan-de-proyecto-y-roadmap)
7. [Equipo](#7-equipo)
8. [Anexos](#8-anexos)
   - A. Estado de la técnica y propiedad industrial · B. Diagramas, maquetas y flujos · C. Instrumento de encuesta y guion de entrevista · D. Declaración de uso de IA · E. Glosario · F. Especificación detallada de la solución · G. Verificación y avance técnico
9. [Fuentes consultadas](#9-fuentes-consultadas)

Los términos técnicos se definen en el texto la primera vez que aparecen y se reúnen en el glosario del Anexo E. Las referencias entre corchetes, por ejemplo [2], remiten a la sección 9.

---

## 1. Resumen ejecutivo

**Nombre del proyecto.** Raíz Fresca.

**Problema.** El cultivo doméstico de hortalizas en la península de Yucatán presenta una alta tasa de abandono. En una encuesta aplicada por el equipo a 39 personas, el 36 % había intentado cultivar alimentos en casa y desistió; el calor fue la causa más mencionada (44 %). A esta condición se suma la dureza del agua: el acuífero de la península contiene altas concentraciones de calcio y un pH alcalino, lo que provoca acumulación de sarro y limita la absorción de nutrientes por las plantas [2][3]. Las guías y aplicaciones disponibles están diseñadas para climas templados y agua blanda, por lo que sus recomendaciones no son aplicables en la región.

**Solución.** Raíz Fresca es una aplicación web progresiva (PWA), es decir, una aplicación que se usa desde el navegador del teléfono, puede instalarse sin recurrir a una tienda de aplicaciones y funciona sin conexión a internet. La aplicación orienta a un hogar sin experiencia para construir y mantener un cultivo hidropónico (técnica en la que las plantas crecen en agua con nutrientes, sin tierra). A partir del espacio, la luz, el presupuesto y la calidad del agua de la vivienda, recomienda el sistema de cultivo y las especies adecuadas, genera un plan de tareas diarias y apoya el diagnóstico de problemas a partir de síntomas visibles.

**Innovación.** La aportación del proyecto no es la técnica hidropónica, que es conocida, sino un motor de decisión calibrado con las dos variables que determinan el éxito en la región: la temperatura y la dureza del agua. El motor justifica cada recomendación y opera sin sensores electrónicos ni conexión a internet; el usuario mide su agua con tiras reactivas de bajo costo (aproximadamente $60 MXN). Las tecnologías centrales se encuentran en nivel de madurez TRL 4.

**Impacto sostenible.** El proyecto contribuye a los Objetivos de Desarrollo Sostenible (ODS) 2, 6, 12 y 13 de la ONU [6]: producción doméstica de alimentos, menor consumo de agua por kilogramo cosechado frente al cultivo en suelo, reutilización de materiales en los kits y adaptación de los cultivos al calor de la región. Las metas correspondientes se medirán en un piloto con 25 hogares.

**Visión de negocio.** Se propone un modelo *freemium*: un plan básico gratuito y un plan premium de $39 MXN mensuales, complementado con la venta de kits de bajo costo y licencias para escuelas y municipios. En la encuesta, el 82 % de los participantes declaró disposición a pagar al menos $300 MXN por el sistema inicial y el 79 % aceptaría una mensualidad. El primer hito comercial es un piloto con 20 a 30 hogares de Mérida durante el primer trimestre de 2027.

**Estado actual.** El prototipo navegable está publicado en línea, con el motor de decisión implementado y 53 pruebas automatizadas que se ejecutan en cada modificación del código.

---

## 2. Problema y su vínculo con el desarrollo sostenible

### 2.1 Descripción del problema

Dos condiciones de la región reducen la eficacia de las recomendaciones generales de cultivo hidropónico:

- **Temperatura.** En azoteas y patios de Mérida, la solución nutritiva (el agua con nutrientes donde crecen las raíces) alcanza con facilidad 28–30 °C; las guías de extensión recomiendan 20–22 °C (68–72 °F) para lechuga y espinaca, con oxígeno disuelto cercano a saturación (8 mg/L), porque el agua más caliente retiene menos oxígeno y favorece la infección por *Pythium* [7]. En lechuga hidropónica, esta pudrición de raíz se presentó con la solución a 24–27 °C y no a 16–17 °C, y en granjas comerciales solo en los meses en que la solución alcanzaba 20–30.5 °C [12]; según Sutton et al., la temperatura y el oxígeno disuelto de la zona radicular predisponen a la raíz a este patógeno [13]. Por ello, una recomendación diseñada para clima templado falla en la región aun cuando el usuario la siga correctamente.
- **Dureza del agua.** La península se abastece de un acuífero kárstico (formado en roca caliza), cuya agua presenta alta dureza, sales disueltas y pH alcalino [2][3][4][5]. El calcio obstruye goteros y conductos, y el pH elevado impide la absorción de hierro, lo que se manifiesta como amarillamiento de las hojas nuevas (clorosis férrica).

### 2.2 Evidencia de campo

El equipo aplicó un cuestionario de 18 preguntas a 39 personas el 27 de noviembre de 2026. Es una muestra por conveniencia, por lo que sus resultados se emplean de forma exploratoria y no como estimaciones representativas de la población regional; el instrumento, la muestra y sus limitaciones se describen en el Anexo C.

**Tabla 1.** Resultados principales de la encuesta (n = 39); resultados complementarios en la Tabla C1.

| Indicador | Resultado |
|---|---|
| Intentó cultivar alimentos en casa y abandonó | 14 de 39 (36 %) |
| Causa del abandono (n = 27 respuestas) | Calor 44 % · muerte de la planta 37 % · desconocimiento de qué hacer 33 % · falta de tiempo 26 % · plagas 19 % · agua 15 % |
| Barreras para iniciar | No sabe cómo hacerlo 54 % · temor a que la planta muera 44 % · falta de tiempo 41 % · costo 13 % |
| Presencia de sarro en la vivienda | Frecuente 62 % · ocasional 21 % (total 82 %) |
| Uso previo de aplicaciones de plantas | Nunca 82 % |
| Interés en cultivar alimentos en casa | 85 % con calificación 4 o 5 sobre 5 (media 4.26) |

Se desprenden tres conclusiones: el problema principal es el abandono y no la falta de interés; el costo es una barrera menor (13 %) frente a la falta de conocimiento (54 %); y las aplicaciones existentes no han alcanzado a este segmento. Además, el 85 % usa agua de la red pública, que en la región es dura, y no la trata; por ello, la aplicación debe conocer el agua de cada vivienda sin exigir un análisis de laboratorio.

### 2.3 Causas identificadas

1. **Información no adaptada a la región.** El contenido disponible está escrito para otros climas, otras fuentes de agua y usuarios con experiencia, y un principiante no cuenta con criterios para adaptarlo: el 33 % de las menciones sobre la causa del abandono correspondió a no saber qué hacer.
2. **Dependencia de hardware costoso.** Las soluciones que acompañan el cultivo de forma continua requieren sensores y dispositivos propietarios cuyo costo excluye a quien inicia con menos de $1,000 MXN y dispone de un espacio reducido, como un departamento.
3. **Detección tardía de fallas.** Sin indicadores claros sobre qué revisar, el usuario identifica el problema cuando la planta ya presenta daño, lo que conduce al abandono; el 44 % de los encuestados señaló el temor a que la planta muera como barrera para iniciar.

### 2.4 Vínculo con los Objetivos de Desarrollo Sostenible

**Tabla 2.** Contribución del proyecto a los ODS [6].

| ODS | Contribución | Indicador de medición |
|---|---|---|
| 2 · Hambre cero | Producción de hortalizas frescas en hogares sin experiencia agrícola | Kilogramos cosechados por hogar; porcentaje de hogares que alcanzan la primera cosecha |
| 6 · Agua limpia y saneamiento | Sistemas hidropónicos de circuito cerrado o estático, con menor consumo que el riego en suelo (en lechuga, del orden de 20 L/kg frente a 250 L/kg en un estudio de referencia en Arizona [14]); decisiones informadas sobre el tratamiento del agua, incluido el desperdicio de la ósmosis inversa (3 a 4 L por litro útil) | Litros por kilogramo cosechado frente a una maceta de control en suelo |
| 12 · Producción y consumo responsables | Kits construidos con envases, tubería de PVC y cubetas reutilizados; reducción de empaque y transporte | Porcentaje del kit fabricado con material reutilizado; kilómetros de transporte evitados |
| 13 · Acción por el clima | Recomendación de especies según su tolerancia al calor y ajuste de tareas a la temperatura diaria | Temperatura de la solución registrada y porcentaje de cultivos que sobreviven al periodo de marzo a mayo |

### 2.5 Soluciones existentes y sus deficiencias

**Tabla 3.** Análisis de soluciones existentes [9].

| Solución | Enfoque | Deficiencia técnica | Deficiencia de sostenibilidad |
|---|---|---|---|
| Rise Gardens | Jardín hidropónico con aplicación y sensores de pH y nutrientes | Depende de hardware propietario; no considera la calidad del agua ni el clima local | Alto costo de entrada; residuos electrónicos |
| Hydro Coach, Hydropeasy | Aplicaciones de seguimiento de cultivos hidropónicos | Recomendaciones generales, sin ajuste por dureza del agua o temperatura | No reduce la tasa de abandono en condiciones locales |
| Grow Journal y aplicaciones de identificación por foto | Diagnóstico visual de plantas | No relaciona el síntoma con la calidad del agua ni propone ajustes al sistema | Fomenta la compra de insumos sin un diagnóstico verificado |
| Proyectos académicos con Arduino o ESP32 | Medición de pH y nutrientes con sensores | Requieren conocimientos de electrónica; orientados a investigación | Componentes electrónicos expuestos al calor y la humedad |
| Guías y videos en línea | Contenido gratuito y abundante | Sin personalización ni seguimiento | No adaptado a las condiciones de la región |

No se identificó una solución que reúna simultáneamente tres características: recomendación del sistema de cultivo con base en la calidad del agua y la temperatura regionales, operación sin sensores ni suscripción obligatoria, y diagnóstico con derivación a un especialista cuando la certeza es baja. Las patentes relacionadas y el alcance de esta revisión se tratan en el Anexo A.

---

## 3. Propuesta de proyecto de ingeniería de software

### 3.1 Descripción de la solución

Raíz Fresca acompaña al usuario durante todo el ciclo de un cultivo doméstico: decidir qué construir, mantenerlo a diario, resolver problemas y registrar lo cosechado. Para ello integra cinco funciones (Tabla 4). Su especificación detallada, con ejemplos del comportamiento del motor, se presenta en el Anexo F.1, y la aportación innovadora de cada una, en la sección 3.3.

**Tabla 4.** Funciones del sistema.

| Función | Entrada del usuario | Respuesta del sistema | Estado en el prototipo |
|---|---|---|---|
| F1. Perfil del agua | Zona de residencia o lectura de tiras reactivas; fuente del agua y tratamiento aplicado | Dureza efectiva del agua para el mes en curso, con una explicación de su origen | Implementada |
| F2. Diseño guiado y recomendación | Espacio, horas de sol, altura libre, presupuesto, tiempo disponible y cultivos deseados (5 o 6 pasos) | Sistema de cultivo recomendado con sus razones, alternativas, descartes, especies compatibles y lista de materiales | Implementada |
| F3. Cuidado diario | Marcado de tareas y registro de pH y temperatura de la solución | Lista de 3 a 5 tareas del día y evaluación de cada medición en tres niveles | Implementada (plan con datos de ejemplo) |
| F4. Diagnóstico | Parte afectada de la planta, apariencia y duración del síntoma | Causa probable, nivel de confianza y acciones ordenadas; derivación a un especialista cuando la confianza es baja | Implementada por síntomas; por fotografía, planificada |
| F5. Registro de impacto | Peso de cada cosecha | Kilogramos producidos, litros de agua y transporte evitados | Maqueta |

- **F1. Perfil del agua.** Calcula la *dureza efectiva*, la que realmente llega al cultivo, según la zona o la lectura de tiras reactivas, la fuente, el tratamiento y el mes (el agua de cisterna de lluvia es blanda de junio a octubre). Atiende las causas 1 y 2 de la sección 2.3.
- **F2. Diseño guiado y recomendación.** Un cuestionario de cinco o seis pasos, en tres modalidades (*Sé qué sembrar*, *Preferencia blanda* y *No sé qué sembrar*), alimenta el motor que elige entre cuatro sistemas: raíz flotante, NFT, torre vertical y subirrigación (Anexo F.1.2). Entrega también las especies compatibles y la lista de materiales con alternativas reutilizadas. Atiende la causa 1.
- **F3. Cuidado diario.** Presenta entre 3 y 5 tareas por día, ajustadas por calor, y evalúa cada medición de pH y temperatura en tres niveles (en rango, atención y fuera de rango) con texto, ícono y color. Atiende la causa 3.
- **F4. Diagnóstico.** Cruza el síntoma con la dureza efectiva y las últimas mediciones, propone una causa probable con su nivel de confianza y, cuando este es bajo, sugiere una fotografía o deriva a un especialista. Atiende las causas 2 y 3.
- **F5. Registro de impacto.** Convierte las cosechas registradas en kilogramos producidos y en agua y transporte evitados, que alimentan los indicadores de la sección 5.2.

**Motor de decisión.** Procesa las respuestas del usuario en tres fases (Figura F1, Anexo F):

1. **Filtrado.** Descarta los sistemas físicamente inviables y registra el motivo; por ejemplo, el NFT con menos de 0.8 m² o la torre sin una pared libre.
2. **Puntuación.** Califica cada sistema de 0 a 5 en siete criterios ajustados a la vivienda; la temperatura y la dureza del agua suman el 45 % del peso.
3. **Veredicto.** Presenta la opción óptima con sus razones, las opciones viables con su principal limitación y las descartadas con su motivo y, cuando existe, la condición que cambiaría el resultado.

**Alcance del prototipo.** El prototipo implementa 12 pantallas funcionales (V1 a V11 y el catálogo de cultivos, V17), que cubren las funciones F1 a F4. Las pantallas de diagnóstico por fotografía, impacto, planes, perfil y panel institucional se presentan como maquetas identificadas con la etiqueta "Función planificada". Las ponderaciones y umbrales del prototipo son ilustrativos; su calibración con datos agronómicos se realizará en el piloto.

### 3.2 Metodología de diseño: Design Thinking

**Tabla 5.** Aplicación de las fases de Design Thinking.

| Fase | Actividades realizadas | Evidencia |
|---|---|---|
| Empatizar | Encuesta a 39 personas. | Anexo C |
| Definir | Identificación de tres causas de abandono (sección 2.3) y construcción de un perfil de usuaria compuesto, que no corresponde a una persona real: mujer de 29 años, departamento con balcón de 1 m², interés en lechuga, cilantro y chile, sin experiencia y con poco tiempo disponible | Especificación de la interfaz |
| Idear | Sesiones de lluvia de ideas y descarte de tres alternativas: catálogo de plantas sin seguimiento, aplicación con sensores y tienda de insumos | Registro de la decisión de alcance |
| Prototipar | Diseño de 17 pantallas con sus estados vacío, de error y sin conexión; construcción del prototipo navegable | Prototipo en línea; motor en `js/motor.js` |
| Probar | Recorrido de los flujos completos y automatización de los casos de prueba del motor. Las pruebas con usuarios y la validación agronómica se realizarán en el piloto | 53 pruebas automatizadas (sección 3.6) |

### 3.3 Innovación tecnológica

La técnica hidropónica y las aplicaciones de seguimiento de cultivos ya existen (sección 2.5). La innovación de Raíz Fresca consiste en cómo cada componente incorpora las condiciones de la región y opera sin sensores. La Tabla 6 resume, para cada componente, la práctica habitual, la aportación del proyecto y su nivel de madurez tecnológica (TRL); el desarrollo de cada aportación se presenta en el Anexo F.2.

**Tabla 6.** Innovación por componente.

| Componente | Práctica habitual | Aportación de Raíz Fresca | TRL |
|---|---|---|---|
| Perfil del agua (F1) | El agua se trata como un insumo neutro, o su calidad se mide con sondas electrónicas | Dureza efectiva calculada a partir de la zona o de tiras reactivas, la fuente, el tratamiento y el mes del año | 4 (cálculo) · 3 (perfiles por zona) |
| Motor de selección del sistema (F2) | Se recomienda un sistema fijo, el que vende el fabricante | Filtrado, puntuación ponderada por variables regionales y veredicto en tres niveles | 4 |
| Generador de justificaciones (F2) | Recomendaciones sin explicación o con textos predefinidos | Razones construidas a partir de los criterios que más aportaron al resultado y de las respuestas del usuario | 4 |
| Plan y evaluación de mediciones (F3) | Calendarios genéricos y alertas que dependen de sensores | Tareas ajustadas por calor y evaluación accesible de mediciones manuales en tres niveles | 4 (evaluación) · 3 (plan por pronóstico) |
| Motor de diagnóstico (F4) | Identificación por fotografía sin contexto del sistema de cultivo | Diagnóstico por síntomas condicionado por el agua y las mediciones, con confianza declarada y derivación | 4 (síntomas) · 3 (fotografía) |
| Arquitectura sin conexión (sección 3.4) | Aplicaciones que dependen de un servidor o de la nube para decidir | Motor completo ejecutado en el teléfono, sin conexión | 4 (ejecución del motor) · 3 (persistencia local y sincronización) |
| Kits híbridos | Kits importados completos o construcción artesanal sin guía | Piezas críticas impresas en 3D y el resto con materiales reutilizados, indicados por la lista de materiales | 3 |

**Relación con el estado de la técnica y la literatura científica.** Se revisaron nueve documentos de patente en Google Patents (Tabla A1) [8]: todos se centran en medir y controlar cultivos mediante sensores, y ninguno selecciona el sistema de cultivo a partir de la dureza del agua y la temperatura regional sin instrumentación. En la literatura existen sistemas de soporte a decisiones para hidroponía comercial que consideran la composición del agua [15][16] y sistemas expertos de diagnóstico por síntomas [17][18] (Tabla A2). Raíz Fresca se distingue en tres aspectos: se dirige a hogares sin análisis de laboratorio ni sensores, decide qué sistema construir y no la fórmula de nutrientes, y usa la calidad del agua y las mediciones como evidencia para el diagnóstico. El análisis completo se presenta en el Anexo F.2.

**Nivel de madurez tecnológica.** La escala TRL (*Technology Readiness Level*), definida por la NASA, mide la madurez de una tecnología del nivel 1 (principio básico) al 9 (sistema probado en operación real) [19]. Los componentes implementados en el prototipo y verificados con los 16 casos de la especificación se encuentran en **TRL 4**: validados en laboratorio, con el entorno relevante definido (un cultivo doméstico en Mérida con agua de la red). Los que solo están definidos se encuentran en **TRL 3** (Tabla 6). La validez agronómica de las ponderaciones y umbrales, hoy ilustrativos, permanece en TRL 3 hasta su contraste con un especialista y con el piloto. El desglose por componente se presenta en el Anexo F.2.

**Propiedad intelectual.** El código se protege mediante derechos de autor (INDAUTOR), el nombre mediante registro de marca (IMPI) y las piezas impresas del kit mediante diseño industrial. Las ponderaciones calibradas del motor, los perfiles de agua y el árbol de diagnóstico se protegerán como secreto industrial y no mediante patente, porque la legislación mexicana no considera invenciones a los programas de cómputo por sí mismos y la patente obligaría a publicarlos [10]. Aunque el prototipo académico permanece en un repositorio público para efectos de evaluación, previo a la comercialización el repositorio pasará a privado y las ponderaciones calibradas del piloto residirán en el *backend* (FastAPI) o se distribuirán al cliente en un formato compilado u ofuscado (por ejemplo, WebAssembly) en lugar de JSON o JavaScript plano, garantizando las medidas de confidencialidad que exige la ley. La estrategia completa y su calendario se presentan en el Anexo A.3.

### 3.4 Arquitectura de software

Se propone una arquitectura cliente-servidor de tipo **monolito modular con arquitectura limpia**. Las reglas de decisión residen en una capa de dominio que no depende de la red ni de la base de datos; en consecuencia, el mismo código puede ejecutarse en el teléfono del usuario sin conexión o en el servidor, para la gestión de cuentas y paneles institucionales. El diagrama de capas y adaptadores se presenta en la Figura B7 (Anexo B.4).

La capa de dominio define puertos, es decir, interfaces que describen qué datos necesita sin especificar de dónde provienen. Cada adaptador implementa un puerto: en el teléfono, el conocimiento y las mediciones se leen de IndexedDB; en el servidor, de PostgreSQL. Esta separación es la que permite ejecutar las mismas reglas con o sin conexión y probarlas sin navegador ni red. Para evitar conflictos al sincronizar sin conexión, las mediciones y los registros de cosecha se modelan como eventos inmutables (*append-only*) con un identificador único generado en el cliente (UUID), lo que garantiza operaciones idempotentes al vaciar la cola diferida en el servidor.

**Tabla 7.** Selección tecnológica (resumen; la versión completa es la Tabla F1 del Anexo F.4).

| Componente | Tecnología | Justificación |
|---|---|---|
| Aplicación cliente | PWA (HTML, CSS y JavaScript) con *service worker* | Un solo código para cualquier teléfono, sin tienda de aplicaciones y sin conexión; el prototipo ya opera así |
| Dominio | JavaScript sin dependencias (`js/motor.js`), migrable a TypeScript | Reglas probadas de forma aislada y determinista |
| Persistencia local | IndexedDB, con cola de escrituras diferidas (*append-only* con UUID generado en el cliente) | Los datos personales permanecen en el dispositivo; la sincronización es idempotente y evita duplicados o conflictos sin exigir conexión continua |
| Servidor y base de datos | FastAPI (monolito de seis módulos) y PostgreSQL | Menor costo de operación que los microservicios; el modelo de datos es relacional |
| Contenido | Base de conocimiento versionada, en paquete firmado (compilado/ofuscado en producción) | Calibraciones nuevas sin actualizar el código |
| Servicios externos | Pronóstico del clima, visión por computadora (solo con confianza baja) y Web Push | Cada uno tiene un respaldo sin conexión |

**Alternativas descartadas.** Se descartaron un framework de interfaz como React, el uso de sensores e IoT y la dependencia de la nube; la justificación de cada decisión se presenta en el Anexo F.3.

### 3.5 Metodología de desarrollo: Scrum

El desarrollo sigue **Scrum**, con sprints de una semana y un tablero en GitHub Projects: un responsable de producto que además facilita el proceso, un responsable por módulo (sección 7), planeación con definición de terminado, reunión diaria de 10 minutos, revisión con demostración grabada y retrospectiva. Toda modificación se integra mediante *pull request* revisado por otro integrante, y GitHub Actions ejecuta en cada cambio las pruebas y la publicación automática del prototipo, de modo que siempre existe una versión demostrable. Cada sprint concluye con un entregable verificable; el detalle del proceso se presenta en el Anexo F.5.

### 3.6 Aseguramiento de la calidad, accesibilidad y seguridad

**Tabla 8.** Verificaciones del sistema.

| Verificación | Herramienta o pruebas | Estado |
|---|---|---|
| Motor de decisión y diagnóstico (16 casos de la especificación), consistencia del catálogo, carga de las 17 pantallas, accesibilidad conforme a WCAG 2.1 AA [11] y enlaces | 53 pruebas (19 + 12 + 11 + 7 + 4) | Automatizada |
| Validación de HTML y enlaces del sitio | `html-validate`, `linkinator` | Automatizada |
| Revisión automática de accesibilidad, flujos completos en navegador y desempeño sin conexión | `axe-core`, Playwright, Lighthouse CI | Planeada (sprints 3 y 4) |
| Persistencia de datos al recargar | IndexedDB | Pendiente; el prototipo lo informa en pantalla |
| Datos personales y seguridad | LFPDPPP [10], HTTPS, sin credenciales en el cliente | Requisito de registro; revisión en cada *pull request* |
| Advertencia agronómica | Aviso de que la aplicación orienta y no sustituye a un especialista | Presente en materiales, plan y diagnóstico |

En total, 53 pruebas se ejecutan y aprueban en cada cambio (resultados en la sección *Actions* del repositorio). Los casos de prueba se describen en la sección 4.5 y el detalle de cada verificación en el Anexo G; las filas planeadas o pendientes son compromisos, no evidencia actual.

---

## 4. Análisis de factibilidad técnica

### 4.1 Estado de la técnica y factibilidad por componente

**Tabla 9.** Factibilidad técnica por componente.

| Componente | Tecnología disponible | Riesgo | Factibilidad |
|---|---|---|---|
| Motor de decisión | Reglas y ponderaciones sobre datos estructurados; no requiere tecnología nueva | Medio; depende de la calidad de los datos agronómicos | Alta; implementado en el prototipo |
| Diagnóstico por síntomas | Árbol de decisión | Medio; cobertura de combinaciones de síntomas | Alta; su ampliación es trabajo de contenido |
| Operación sin conexión | *Service workers*, IndexedDB y manifiesto web, estándares soportados por los navegadores actuales | Bajo | Alta; la ejecución sin conexión está demostrada en el prototipo y la persistencia en IndexedDB está pendiente |
| Perfiles de agua por zona | Datos públicos de CONAGUA e INEGI [2][3] y medición propia | Alto; no se dispone de la alcalinidad del agua por zona, de la que depende la cantidad de ácido necesaria para corregir el pH | Media; en su ausencia, el usuario mide con tiras reactivas |
| Diagnóstico por fotografía | Modelos de visión y servicios comerciales maduros para plantas en general | Alto; no validados para deficiencias asociadas al agua dura | Condicionada; será opcional y con respaldo del diagnóstico por síntomas |
| Clima y notificaciones | API estándar | Bajo | Alta |
| Kits impresos en 3D | Impresión FDM con PETG para prototipado y piloto; migración a inyección de plástico o sellado grado alimenticio al escalar | Medio-alto; en azoteas de Mérida el plástico supera los 45 °C y la porosidad entre capas de FDM favorece algas y bacterias en contacto con la solución | Media; tres kits modelados con ajustes identificados. En el piloto las piezas impresas se limitan a soporte estructural o llevan recubrimiento sellador grado alimenticio; para escala comercial se contempla inyección de plástico |

Las funciones esenciales (recomendación, plan de cuidado y diagnóstico por síntomas) se basan en tecnología madura y en datos que el usuario puede proporcionar manualmente. Los componentes con mayor incertidumbre, los perfiles de agua por zona y el diagnóstico por fotografía, se ubicaron en la periferia del sistema: su falla degrada la experiencia, pero no impide el funcionamiento del producto.

### 4.2 Desarrollo realizado a la fecha

- Prototipo navegable publicado en línea, instalable y funcional sin conexión, con los cuatro flujos de usuario completos (Anexo B) y el motor de decisión en sus tres fases.
- Catálogo de 16 cultivos con temporadas regionales y tres kits modelados en OpenSCAD (STL y STEP), con ajustes de diseño ya identificados.
- Investigación de las diferentes técnicas de hidroponía, las principales ventajas y desventajas de cada una, características favorables y puntos críticos.

La relación completa de avances se presenta en el Anexo G.3.

### 4.3 Riesgos y mitigación

**Tabla 10.** Matriz de riesgos.

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Recomendación agronómica incorrecta que dañe el cultivo | Media | Alto: daña el cultivo y la confianza | Fuentes citadas, revisión por un especialista, recomendaciones conservadoras y aviso visible |
| Error del diagnóstico por fotografía | Alta | Medio | Prioridad del diagnóstico por síntomas; la fotografía es complementaria y muestra su nivel de confianza; medición del error frente al criterio de un especialista en el piloto |
| Falta de datos de agua por zona (alcalinidad) | Media | Medio | Medición con tiras reactivas y muestreo durante el piloto |
| Abandono del usuario | Media | Alto: es el problema que el proyecto busca resolver | Tareas breves, progreso visible, diagnóstico temprano y alertas de calor |
| Extracción de las reglas del motor desde la aplicación | Media (baja en producción) | Medio | Repositorio privado previo a la comercialización; las ponderaciones calibradas del piloto residirán en el *backend* (FastAPI) o se distribuirán en formato compilado u ofuscado (WebAssembly) en lugar de JSON/JS plano. Protección adicional mediante derechos de autor, marca y diseño industrial (Anexo A.3) |
| Disponibilidad de tiempo del equipo | Media | Medio | Alcance mínimo definido, sprints cortos y pruebas automatizadas que detectan regresiones |
| Costo del servicio de visión por computadora | Baja | Bajo | Uso limitado al diagnóstico por fotografía, cuota en el plan gratuito y respaldo del diagnóstico por síntomas |
| Precio del kit superior al estimado | Media | Medio | Los precios actuales son rangos estimados; se cotizarán los materiales con proveedores locales antes del piloto |

### 4.4 Recursos requeridos

El alcance actual no implica costos de infraestructura: GitHub Pages aloja la aplicación, y para el piloto basta un servidor pequeño con PostgreSQL en nivel gratuito, y el servicio de visión se paga por consulta, limitado por cuota. El recurso crítico es la validación por un especialista en agronomía, que se gestionará por vía institucional (UADY, CICIMEX o un programa municipal) y no mediante contratación.

### 4.5 Plan de verificación

El comportamiento del motor está especificado en 16 casos de prueba con entrada y salida esperada: 12 de selección del sistema y 4 de diagnóstico, que se ejecutan automáticamente dentro de las 53 pruebas de cada cambio. Su descripción y la distribución completa de las pruebas se presentan en el Anexo G.2.

---

## 5. Impacto sostenible y mercado

### 5.1 Análisis de la encuesta e hipótesis de campo

Los resultados generales se presentan en la sección 2.2. Para el análisis de mercado destacan los siguientes:

- **Fuentes de información:** redes sociales (54 %), YouTube (51 %) e internet en general (41 %), que se adoptan como canales de adquisición.
- **Disposición a pagar por el sistema inicial:** 82 % pagaría $300 MXN o más y 64 % pagaría $600 MXN o más.
- **Disposición a pagar una mensualidad:** 79 % pagaría alguna cantidad, 46 % pagaría $31 MXN o más y 21 % no pagaría.

Las entrevistas a profundidad se realizarán antes del piloto (enero–marzo de 2027) con el guion del Anexo C.2.

**Hipótesis para contrastar en las entrevistas.** Antes de salir a campo, el equipo piloteó el guion de entrevista (Anexo C.2) con cuatro personas sintéticas generadas con inteligencia artificial (Anexo D). Esas respuestas no son evidencia ni hallazgos del proyecto: solo sirvieron para ajustar el guion y formular las hipótesis siguientes, que las entrevistas con personas reales deberán confirmar o descartar.

- **Respuesta oportuna.** El abandono se explicaría más por la falta de una respuesta oportuna y cercana cuando la planta se ve mal que por falta de interés o de dinero. La encuesta da una señal (33 % de las menciones sobre la causa del abandono fue no saber qué hacer), pero no la prueba.
- **Ausencias.** Los viajes, las vacaciones escolares y las enfermedades interrumpen el cuidado y pueden provocar el abandono.
- **Confianza local.** Los usuarios confiarían más en casos verificables de su zona (una vecina, otro docente, un balcón real) que en contenido genérico.
- **Forma de pago.** El método y la periodicidad del cobro (sin tarjeta, cancelación sin trámite, pago anual con factura en escuelas) pesarían tanto como el monto de $39 MXN mensuales.
- **Vergüenza y orgullo.** La vergüenza ante el fracaso y el rechazo a ser corregido frenarían un segundo intento, sobre todo en quien ya cultiva en tierra.

### 5.2 Impacto e indicadores clave (KPI)

Las cifras que muestra el prototipo (kilogramos, litros y kilómetros) son ilustrativas. Las siguientes metas se medirán en el piloto con 25 hogares:

**Tabla 11.** Indicadores de impacto.

| Dimensión | Indicador | Meta | Método de medición |
|---|---|---|---|
| Social | Hogares que alcanzan la primera cosecha | ≥ 60 % (referencia: 36 % de abandono en la encuesta) | Registro de cosecha y encuesta de cierre |
| Social | Usuarios activos a las 4 semanas | ≥ 40 % | Registro de tareas en la aplicación |
| Social | Comprensión de las causas de éxito o falla del cultivo | Mayoría de los participantes | Prueba breve de comprensión al cierre del piloto |
| Social | Supervivencia del cultivo tras una ausencia del responsable (viaje, enfermedad o vacaciones) | Línea base en el piloto | Registro de tareas y encuesta de cierre |
| Social | Tiempo entre el registro de un síntoma y la primera acción correctiva | Línea base en el piloto | Registro en la aplicación |
| Ambiental | Agua por kilogramo cosechado frente al cultivo en suelo | Reducción ≥ 50 % | Cultivo de prueba en azotea frente a maceta de control |
| Ambiental | Material reutilizado por kit | ≥ 60 % del costo | Lista de materiales por kit |
| Ambiental | Transporte evitado | Kilómetros estimados por kilogramo cosechado | Encuesta de compra previa frente a cosecha registrada |
| Económica | Costo del kit armado | $300–500 (subirrigación) · $500–650 (raíz flotante) | Cotización con proveedores locales |
| Económica | Conversión al plan premium | 3–5 % de los usuarios activos a 12 meses | Registro de suscripciones |
| Técnica | Coincidencia del diagnóstico con el criterio de un especialista | ≥ 70 % en diagnósticos de confianza alta o media | Comparación a ciegas |
| Técnica | Pruebas automatizadas aprobadas | 53 de 53 en cada cambio | GitHub Actions |

### 5.3 Mercado objetivo

**Segmento principal.** Hogares de Mérida y su zona conurbada con 0.5 a 4 m² disponibles, presupuesto inicial menor de $1,000 MXN y sin experiencia en cultivo. Entre los encuestados, el 56 % vive en casa y el 44 % en departamento o cuarto compartido; el 46 % dispone de patio, el 23 % solo de espacio interior, el 18 % de balcón y el 10 % de azotea; el 77 % compra verduras de hoja o hierbas al menos una vez por semana.

**Segmentos secundarios.** Escuelas y programas municipales de agricultura urbana, mediante licencia institucional, y viveros, como aliados para el diagnóstico y la distribución.

**Escalabilidad regional.** El piloto se limita a Mérida y su zona conurbada. La solución puede extenderse al resto de Yucatán, a Campeche y a Chiapas sin modificar el código; basta con incorporar los datos de cada zona: calidad del agua, temporadas de siembra y problemas frecuentes. Estos datos regionales constituyen una ventaja que una aplicación genérica no puede replicar con facilidad.

### 5.4 Modelo de negocio (Business Model Canvas)

**Tabla 12.** Lienzo del modelo de negocio.

| Bloque | Contenido |
|---|---|
| Segmentos de clientes | Hogares sin experiencia y con espacio reducido; escuelas y municipios; viveros |
| Propuesta de valor | Cultivo doméstico sin experiencia previa ni sensores, con recomendaciones adaptadas al agua y al clima del sureste |
| Canales | Redes sociales y YouTube, prototipo en línea, viveros, ferias y convenios institucionales |
| Relación con clientes | Autoservicio guiado, comunidad de usuarios y revisión experta del diagnóstico |
| Fuentes de ingreso | Plan gratuito (diseño guiado, plan básico y 3 diagnósticos mensuales); plan premium de $39 MXN mensuales (diagnóstico por fotografía, métricas y planes por temporada); venta de kits y de listas de materiales; licencias institucionales |
| Recursos clave | Datos calibrados por zona, motor de decisión, red de validación con especialistas y aplicación |
| Actividades clave | Levantamiento de perfiles de agua, validación con especialistas, desarrollo de la aplicación y producción de kits |
| Socios clave | UADY, CICIMEX, municipios, viveros, proveedores de materiales, Fab Labs y talleres de impresión 3D locales |
| Estructura de costos | Materiales e impresión de kits, servidor, servicio de visión por computadora, tiempo del equipo y validación técnica |

**Fijación de precios.** El precio de cada kit se contrastó con la disposición a pagar declarada en la encuesta:

**Tabla 13.** Cobertura del precio de los kits según la encuesta.

| Kit armado | Precio estimado (MXN) | Encuestados cuya disposición a pagar lo cubre |
|---|---|---|
| Subirrigación | $300–500 | 82 % |
| Raíz flotante | $500–650 | 64–70 % |
| Torre vertical | $850–1,050 | 15–20 % |
| NFT | $950–1,150 | 15 % |

En consecuencia, el filtro del motor que descarta la torre y el NFT con presupuestos menores de $300 MXN es coherente con el mercado. Para el 18 % cuya disposición es menor de $300 MXN se ofrece un kit de material reciclado de $250 a $350 MXN. La mensualidad de $39 MXN se ubica en el rango más seleccionado ($31–60 MXN, 33 % de los encuestados) y por debajo del umbral de $50 MXN. El 21 % que no pagaría una mensualidad queda cubierto por el plan gratuito, que funciona además como vía de entrada al plan premium y a las licencias institucionales.

**Supuestos de conversión.** La disposición a pagar declarada en una encuesta tiende a sobrestimar el pago real, un efecto documentado como sesgo hipotético [23], por lo que el 79 % de aceptación de una mensualidad no se traduce en conversión. Para productos *freemium* de autoservicio, una conversión de 3 a 5 % se considera buena y de 8 a 12 % excelente [22]; la meta del proyecto se fija en el rango bueno. Con esa tasa, 1,000 usuarios activos generarían entre $1,170 y $1,950 MXN mensuales por suscripciones. La consecuencia para el modelo es que la suscripción cubre la operación del servidor y del servicio de visión, pero la viabilidad del proyecto depende de la venta de kits y de las licencias institucionales, que se validarán con cotizaciones y convenios en el primer semestre de 2027.

### 5.5 Análisis FODA

**Tabla 14.** Análisis de fortalezas, oportunidades, debilidades y amenazas.

| | Positivo | Negativo |
|---|---|---|
| **Interno** | **Fortalezas:** problema documentado con encuesta propia; independencia de sensores; equipo que pertenece al segmento de usuarios; prototipo funcional con pruebas automatizadas; kit estimado entre 2.5 y 3.2 veces más económico que el jardín importado de menor tamaño; costo de operación cercano a cero | **Debilidades:** recomendaciones pendientes de validación agronómica; perfiles de agua por zona incompletos, sin datos de alcalinidad; muestra reducida, concentrada en jóvenes y levantada en una sola sesión; reglas del motor expuestas en el prototipo académico actual (requiere paso a repositorio privado y distribución compilada previo a comercialización); equipo sin experiencia comercial ni de manufactura |
| **Externo** | **Oportunidades:** incremento de las temperaturas que reduce la utilidad de las guías genéricas; programas municipales y escolares de agricultura urbana; 82 % de los encuestados identifica el sarro; 62 % conoce la hidroponía sin saber cómo iniciar; canales de adquisición identificados en la encuesta | **Amenazas:** incorporación de adaptación regional o de visión por computadora por aplicaciones de mayor escala; pérdida de confianza ante recomendaciones erróneas; reducción del precio de los kits importados; dependencia de filamentos certificados para contacto con alimentos |

---

## 6. Plan de proyecto y roadmap

### 6.1 Alcance de la entrega

Prototipo navegable en línea con 12 pantallas funcionales, motor de decisión, 53 pruebas automatizadas y catálogo de 16 cultivos. El diagnóstico por fotografía y la pantalla de impacto se presentan como maquetas identificadas y no constituyen funciones implementadas.

### 6.2 Cronograma de la convocatoria

**Tabla 15.** Sprints y entregas.

| Periodo | Sprint | Entregables |
|---|---|---|
| 20–29 nov | S1 · Descubrimiento | Análisis de la convocatoria, encuesta a 39 personas, causas del problema, perfil de usuaria, diseño de 17 pantallas y sistema visual |
| 30 nov–3 dic | S2 · Construcción | Prototipo navegable, motor de decisión, catálogo de cultivos, tres kits modelados, búsqueda de patentes y repositorio con pruebas automatizadas |
| 5 dic | Entrega | Propuesta escrita en PDF |
| 6 dic | Entrega | Video pitch de 3 minutos |
| 7 dic | Entrega | Presentación oral de 15 minutos con demostración |

El repositorio se creó al inicio del sprint 2; el historial de cambios inicia el 3 de diciembre de 2026.

### 6.3 Hitos de 2027

**Tabla 16.** Roadmap posterior a la convocatoria.

| Periodo | Hitos |
|---|---|
| Enero–marzo | Persistencia de datos en el dispositivo; cotización de kits con proveedores locales; búsqueda de disponibilidad de marca; medición del agua por zona; piloto con 25 hogares y maceta de control; entrevistas a profundidad con el guion del Anexo C.2 (hogares y al menos una escuela), antes del piloto |
| Abril–junio | Cuarto kit (subirrigación) y ajustes a NFT y torre; convenios con escuelas o municipios; primera versión del panel institucional; validación del diagnóstico con un especialista |
| Julio–diciembre | Diagnóstico por fotografía entrenado con imágenes del piloto; lanzamiento del plan premium; fabricación de kits con talleres locales; expansión a Campeche y Chiapas |

---

## 7. Equipo

El equipo está integrado por seis estudiantes de la Licenciatura en Ingeniería de Software de la UADY residentes en Mérida, lo que permite el trabajo presencial y permitirá probar los kits en viviendas de la región durante el piloto. Cada integrante es responsable de un módulo, colabora en otro y mantiene una bitácora individual de trabajo. En la presentación oral, todos los integrantes podrán explicar la arquitectura, el motor de decisión y el modelo de negocio, independientemente de su rol.

**Tabla 17.** Integrantes, roles y tareas realizadas.

| Integrante | Rol | Tareas realizadas | Apoyo |
|---|---|---|---|
| Héctor Alejandro Castro Santeliz | Producto y comunicación | Definición del alcance, redacción de la propuesta, guion del video y de la presentación oral, coordinación de los sprints | Pruebas con usuarios |
| Héctor Alejandro Barrera Carrillo | Backend e integración | Especificación del algoritmo de selección y del motor de diagnóstico, modelo de datos, repositorio, pruebas automatizadas y publicación | Despliegue |
| Rubén Alejandro Pérez Zumarraga | Motor de recomendación y diagnóstico | Casos de prueba del motor, árbol de síntomas y causas, tratamiento del agua como variable de decisión | Pruebas del motor |
| Javier de Jesús Ortiz Mis | Frontend | Implementación del prototipo navegable, navegación, estados de error y sin conexión, indicador accesible de mediciones | Maquetas |
| José Antonio Polanco Oxté | Diseño y experiencia de usuario | Sistema visual (paleta, tipografía y componentes), flujos de usuario, maquetas e identidad | Frontend |
| Daniela Villarino Budip | Calidad, investigación y datos | Diseño y aplicación de la encuesta, análisis de resultados, búsqueda de patentes y del estado de la técnica, plan de verificación y de accesibilidad | Documentación |


---

## 8. Anexos

### Anexo A. Estado de la técnica y propiedad industrial

**A.1 Búsqueda de patentes.** Consulta realizada en Google Patents el 3 de diciembre de 2026 [8] con los términos *hydroponic monitoring*, *nutrient solution control*, *plant disease image diagnosis* y *home hydroponic system*. Como solución existente, las patentes relacionadas proponen control automatizado con sensores, nube e inteligencia artificial: suponen infraestructura instrumentada (deficiencia técnica) y resultan inaccesibles para hogares de bajo presupuesto (deficiencia de sostenibilidad). Esta revisión tiene carácter orientativo y no constituye un dictamen de libertad de operación. La aportación susceptible de protección es la regla de decisión y el contenido calibrado para la región, no los principios agronómicos ni las técnicas hidropónicas, que son de dominio público.

**Tabla A1.** Documentos de patente revisados.

| Documento | Objeto | Diferencia con Raíz Fresca |
|---|---|---|
| US9603316B1 | Monitoreo y control de cultivos hidropónicos en interiores | Requiere sensores |
| US20130067814A1 | Sistema hidropónico vertical con contenedores reciclados | Similar al kit físico; la aportación de Raíz Fresca es el motor de decisión |
| US11825784B1 | Automatización hidropónica con inteligencia artificial y sensores conectados | Supone sensores y servicios en la nube |
| CN112464763A | Análisis de la morfología radicular mediante procesamiento de imagen | No diagnostica causas a partir de síntomas ni de la calidad del agua |
| JPWO2001091540A1 | Diagnóstico del cultivo mediante sondas en la solución nutritiva | Emplea sondas de medición |
| WO2021005589A1 | Monitoreo automatizado de estrés en plantas | Orientado a agricultura extensiva |
| US20150149090A1 | Alertas de cuidado calibradas por especie | No selecciona sistemas ni emplea variables regionales |
| US20200163295A1 | Sistema hidropónico escalable con nebulización y aireación | Ingeniería de flujo sin componente de decisión |
| US20240345052A1 | Sensor portátil para detección de estrés vegetal | Hardware fuera del presupuesto del segmento |

No se identificó un mecanismo que recomiende sistemas de cultivo con base en la dureza del agua y la temperatura regional sin instrumentación. Los documentos revisados corresponden al ámbito de la clasificación CPC A01G 31/00 (cultivo sin suelo), cuyos subgrupos A01G 31/008 y A01G 31/011 cubren el control de pH, composición y temperatura de la solución. La búsqueda se ampliará por estas clasificaciones en PATENTSCOPE (OMPI) y LATIPAT, y la búsqueda formal ante el IMPI (SIEMEX) se realizará junto con la solicitud de registro de marca.

**Tabla A2.** Artículos científicos relacionados.

| Trabajo | Aportación | Diferencia con Raíz Fresca |
|---|---|---|
| Savvas, Ntatsi y Drakatos (2020) [15] | DSS que calcula y reajusta la solución nutritiva según la composición del agua de riego, la temporada y el tipo de sistema | Dirigido a invernaderos comerciales; requiere análisis químico de laboratorio; no recomienda qué sistema construir |
| Ferentinos et al. (2003) [16] | DSS para la gestión óptima de fuentes de agua salina en cultivos sin suelo | Orientado a decisiones de inversión del productor; supone medición en línea |
| Michalski et al. (1983) [17] | Sistema experto por reglas para diagnosticar enfermedades de soya a partir de síntomas | Diagnóstico sin contexto de calidad del agua ni del sistema de cultivo |
| Abu-Naser et al. (2008) [18] | Sistema experto de diagnóstico de enfermedades de plantas por descripción paso a paso de síntomas | No declara nivel de confianza ni deriva a un especialista; no considera el agua |

**A.2 Búsqueda de marca.** Pendiente de realizar en el sistema SASI del IMPI para "Raíz Fresca" en las clases 09, 31 y 42. Dado que el término "fresca" es frecuente en el sector alimentario, esta búsqueda precede a cualquier inversión en identidad.

**A.3 Matriz de protección.**

**Estrategia de protección** [10]:

- Derechos de autor del código y la documentación ante INDAUTOR.
- Registro de marca ante el IMPI en las clases 09 y 42 (y 31 si se venden kits con insumos), previa búsqueda de disponibilidad.
- Diseño industrial de las piezas impresas del kit, al concretarse pedidos.
- Secreto industrial sobre las ponderaciones calibradas del motor, la matriz de compatibilidad entre cultivos y sistemas, los perfiles de agua y el árbol de diagnóstico, que constituyen la ventaja competitiva del producto. Se opta por el secreto industrial y no por la patente porque la legislación mexicana no considera invenciones a los programas de cómputo ni a los métodos matemáticos por sí mismos, y porque la patente obligaría a publicarlos. Para cumplir con el requisito legal de confidencialidad, antes de la comercialización el repositorio pasará a privado y los parámetros calibrados del piloto residirán en el servidor (FastAPI) o se distribuirán al cliente en formato compilado u ofuscado (WebAssembly) en lugar de JSON/JS plano.
- Modelo de utilidad para una modificación funcional del flujo de agua del kit: descartado por ahora; se reconsiderará ante una copia real o un licenciamiento.

**Tabla A3.** Mecanismos de protección por elemento.

| Elemento | Mecanismo | Organismo | Momento |
|---|---|---|---|
| Código fuente y elementos gráficos de la interfaz | Derechos de autor (programa de cómputo) | INDAUTOR | Inmediato |
| Nombre e identidad | Registro de marca, clases 09 y 42 (31 si se venden kits con insumos) | IMPI | Tras confirmar disponibilidad |
| Piezas impresas del kit (repisa de la raíz flotante, tapas y colector del NFT, collarín distribuidor de la torre) | Diseño industrial por pieza | IMPI | Al concretarse el primer pedido |
| Ponderaciones calibradas del motor, matriz de compatibilidad entre cultivos y sistemas, perfiles de agua y árbol de causas | Secreto industrial | Contratos y acuerdos internos de confidencialidad, repositorio privado y distribución compilada (WebAssembly) o en *backend* (FastAPI) | Permanente (medidas técnicas previas a la comercialización) |
| Modificación funcional del flujo de agua | Modelo de utilidad | IMPI | Descartado por ahora; solo ante una copia real o un licenciamiento |

### Anexo B. Diagramas, maquetas y flujos

**B.1 Flujos de usuario.** Los cuatro flujos se encadenan: el primer uso (A) concluye en la rutina diaria (B); desde la rutina se accede al diagnóstico (C) cuando se observa un problema, y este devuelve al usuario a la rutina con una tarea nueva; al final del ciclo se registra la cosecha (D).

**Figura B1.** Flujo A: primer uso.

```mermaid
flowchart LR
    A1["Registro"] --> A2["Zona y agua"] --> A3["Diseño guiado"] --> A4["Recomendación"] --> A5["Materiales"] --> A6["Plan de cuidado"]
```

**Figura B2.** Flujo B: seguimiento diario.

```mermaid
flowchart LR
    B1["Tarea del día"] --> B2["Medición de pH<br/>y temperatura"] --> B3["Evaluación<br/>verde · amarillo · rojo"] --> B4["Sugerencia"]
```

**Figura B3.** Flujo C: diagnóstico.

```mermaid
flowchart LR
    C1["Síntomas"] --> C2["Causa probable"] --> C3["Fotografía (opcional)"] --> C4["Nueva tarea en el plan"]
```

**Figura B4.** Flujo D: cosecha.

```mermaid
flowchart LR
    D1["Registro de cosecha"] --> D2["Impacto actualizado"]
```

**Figura B5.** Escalamiento del diagnóstico según el nivel de confianza.

```mermaid
flowchart LR
    A["Síntoma<br/>ubicación · apariencia · duración"] --> B["Reglas + perfil de agua"]
    B -->|confianza alta| C["Causa y 3 acciones en orden"]
    B -->|confianza media| D["Medir pH y temperatura"]
    B -->|confianza baja| E["Solicitar fotografía"]
    E -->|sin coincidencia| F["Derivar a un especialista<br/>con el caso documentado"]
    C --> G["Nueva tarea en el plan"]
    D --> G
    F --> H["El caso cerrado se incorpora<br/>a los datos regionales"]
    G --> H
```

**Figura B6.** Sincronización diferida al recuperar la conexión.

```mermaid
sequenceDiagram
    participant U as Usuario
    participant P as Aplicación (teléfono)
    participant I as IndexedDB
    participant S as Servidor
    U->>P: Registra pH sin conexión
    P->>P: Evalúa la medición y genera sugerencia
    P->>I: Almacena la medición en cola
    U->>P: Recupera la conexión
    P->>S: Envía la cola (sin duplicar registros)
    S->>S: Actualiza el perfil agregado de la zona
    S-->>P: Contenido calibrado, nueva versión
    P->>I: Almacena la versión firmada y fechada
```

**B.2 Maquetas.** Todas las pantallas pueden consultarse en el prototipo en línea; las que aún no están implementadas llevan la etiqueta "Función planificada". Las cifras mostradas (día 12, pH 7.2, 1.2 kg, 60 L) son ilustrativas. La Figura B8 muestra seis pantallas del prototipo funcional, capturadas en un teléfono de 390 px de ancho.

**Figura B8.** Pantallas del prototipo.

| | | |
|---|---|---|
| ![Pantalla V2: elección entre perfil de agua por zona o tiras reactivas](docs/capturas/v2.jpg) | ![Pantalla V4: sistema recomendado con sus razones y su punto débil](docs/capturas/v4.jpg) | ![Pantalla V7: tareas del día con una tarea ajustada por calor](docs/capturas/v7.jpg) |
| V2 · Perfil del agua (F1) | V4 · Sistema recomendado (F2) | V7 · Tareas del día (F3) |
| ![Pantalla V10: evaluación de pH, temperatura y nivel en tres niveles](docs/capturas/v10.jpg) | ![Pantalla V11: resultado del diagnóstico con confianza media y datos considerados](docs/capturas/v11.jpg) | ![Pantalla V17: catálogo de cultivos con filtros](docs/capturas/v17.jpg) |
| V10 · Evaluación de mediciones (F3) | V11 · Resultado del diagnóstico (F4) | V17 · Catálogo de cultivos (F2) |

**B.3 Modelos de los kits.** Los archivos STL y STEP no se publican mientras se define el registro de diseño industrial; se mostrarán en la presentación oral y se entregarán a solicitud.

**B.4 Arquitectura del sistema.** Capas del cliente, puertos y adaptadores de infraestructura descritos en la sección 3.4.

**Figura B7.** Arquitectura del sistema.

```mermaid
flowchart TB
    subgraph CLIENTE["Teléfono del usuario (PWA)"]
      direction TB
      UI["Capa de presentación<br/>pantallas V1–V17 · navegación · estados"]
      APP["Capa de aplicación (casos de uso)<br/>registrar · recomendar sistema · generar plan ·<br/>diagnosticar · registrar medición · calcular impacto"]
      DOM["<b>Capa de dominio</b> (sin dependencias externas)<br/>Entidades: sistema, cultivo, perfil de agua, medición, síntoma, causa, tarea<br/>Reglas: filtrado · puntuación · veredicto · justificaciones · árbol de diagnóstico"]
      PU["Puertos (interfaces)<br/>conocimiento · mediciones · clima · visión · sincronización"]
      UI --> APP --> DOM
      APP --> PU
    end
    subgraph ADAPT["Adaptadores de infraestructura"]
      IDB[("IndexedDB<br/>perfil, mediciones y plan")]
      API["Servidor FastAPI<br/>cuentas · contenido actualizado · panel institucional"]
      PG[("PostgreSQL<br/>usuarios, zonas, perfiles de agua,<br/>mediciones, diagnósticos cerrados")]
      WX["Servicio de pronóstico del clima"]
      VIS["Servicio de visión<br/>diagnóstico por fotografía"]
    end
    PU --> IDB
    PU -->|solo con conexión| API
    API --> PG
    API --> WX
    API --> VIS
```

### Anexo C. Instrumento de encuesta y guion de entrevista

**C.1 Cuestionario de encuesta**

Cuestionario de 18 preguntas en Google Forms, aplicado el 27 de noviembre de 2026 (39 respuestas). Abarca datos del hogar, experiencia previa de cultivo, consumo de verduras, interés y barreras, conocimiento de hidroponía, fuentes de información, uso de aplicaciones, fuente y calidad del agua, y disposición a pagar. El instrumento completo y los conteos por pregunta se encuentran en `docs/instrumento-encuesta.md`. Solo se publican resultados agregados; en las preguntas de opción múltiple los porcentajes no suman 100.

El instrumento presentó dos limitaciones que se corregirán en el piloto: no incluyó la opción de agua de lluvia almacenada en cisterna y no registró el municipio de residencia, lo que impide relacionar el interés con la calidad del agua por zona.

**Muestra.** El equipo diseñó y aplicó un cuestionario de 18 preguntas en Google Forms el 27 de noviembre de 2026, con 39 respuestas. Es una muestra por conveniencia, recolectada en una sola sesión de 47 minutos y con 79 % de participantes de entre 18 y 24 años, por lo que sus resultados se emplean de forma exploratoria, para dimensionar el problema y la disposición a pagar, y no como estimaciones representativas de la población regional.

**Tabla C1.** Resultados complementarios de la encuesta (n = 39).

| Indicador | Resultado |
|---|---|
| Fuente de agua (respuesta múltiple) | Red pública 85 % · pozo 38 % · garrafón 28 % · pipa 3 % |
| Conocimiento de la hidroponía | La conoce sin saber cómo funciona 62 % · no la conoce 28 % · la comprende 10 % |

**C.2 Guion de entrevista semiestructurada (45–50 min)**

Reglas de conducción: preguntar por historias pasadas y no por opiniones hipotéticas, avanzar de lo general a lo específico, usar “¿por qué?” hasta tres niveles y “¿y qué pasó después?” como sonda estándar, no usar términos técnicos (hidroponía, pH, sarro) hasta que la persona los diga, admitir silencios de 5 segundos y respuestas de “no sé”, y no mencionar la solución antes del bloque 6. Se registran citas textuales y, entre corchetes, lo no verbal. El guion recoge el municipio y la fuente de agua, incluida la cisterna de lluvia, para cubrir las dos limitaciones de la encuesta. Los bloques suman 48 minutos.

**Tabla C2.** Bloques del guion de entrevista.

| Bloque y tiempo | Objetivo | Preguntas principales | Sondas y qué escuchar |
|---|---|---|---|
| 0 · Apertura y consentimiento (3 min) | Generar confianza y obtener consentimiento; registrar municipio y tipo de zona | Propósito de la plática, confidencialidad, permiso para grabar, “no hay respuestas correctas” y derecho a no responder | “¿Tiene alguna duda antes de empezar?” Escuchar: incomodidad con la grabación y condiciones que pone la persona |
| 1 · Contexto y vida cotidiana (7 min) | Conocer la rutina, quién cocina y compra, y el gasto en verduras y hierbas | “Cuénteme cómo fue su día de ayer.” “¿Quién cocina y quién compra?” “La última vez que compró verduras o hierbas, ¿qué compró y dónde?” Gasto semanal aproximado | “¿Y qué pasó después?” “¿Por qué ahí?” Escuchar: tiempo libre real, quién decide, hierbas que importan |
| 2 · Historia con el cultivo (8 min) | Reconstruir la relación con las plantas y el último intento comestible | “¿Había plantas en su casa o en su familia?” “Cuénteme del último intento de sembrar algo que se coma.” Si nunca lo intentó: “¿Alguna vez pensó en sembrar algo? ¿Qué pasó con esa idea?” | “¿Qué quería lograr?” “¿Dónde lo puso y por qué ahí?” “¿A quién le pidió ayuda?” Escuchar: expectativas, recursos y apoyo social |
| 3 · Punto de quiebre o freno (8 min) | Identificar cuándo y por qué se rompe el intento, o qué impide empezar | “¿Cuándo se dio cuenta de que algo no iba bien?” “¿Qué hizo?” “¿Cómo se sintió?” “¿Qué le habría servido?” “¿Qué tendría que pasar para volver a intentarlo?” Para quien nunca lo intentó: “¿Qué lo detiene?”, “¿Qué pasó los días que no pudo atender las plantas?” y “¿Qué dijeron en casa?” | “¿Por qué?” (hasta tres niveles); silencio de 5 s. Escuchar: tiempo entre el síntoma y la reacción, culpa o vergüenza, ausencias |
| 4 · Casa, agua y clima (6 min) | Conocer el agua y el calor tal como la persona los vive | “¿De dónde le llega el agua?” “¿Qué nota en las llaves, la regadera o las ollas?” “Cuando hace mucho calor, ¿qué cambia en su casa?” “¿Dónde guarda agua y cómo riega?” | Si dice “sarro” o “dura”, pedir que lo explique con sus palabras. Escuchar: cisterna o pozo, almacenamiento, horario de riego |
| 5 · Información, aprendizaje y confianza (8 min) | Entender cómo busca ayuda y en quién confía | “Cuando una planta se ve mal, ¿qué hace? Cuénteme la última vez.” “¿A quién le pregunta?” “¿Qué videos, grupos o aplicaciones ha usado y por qué los dejó?” “¿A quién le cree más?” “¿Qué le haría desconfiar de una aplicación?” | “¿Y qué pasó después?” Escuchar: fuentes reales, criterios de confianza, molestia ante las correcciones |
| 6 · Dinero y decisión de compra (5 min) | Medir la expectativa de costo sin ancla y la reacción a una idea neutral | Primero: “¿Cuánto cree que costaría armar un huerto en su casa?” “¿Quién decide ese gasto?” “¿Qué tendría que pasar para que valiera la pena?” Solo después, tarjeta de concepto neutral con la mensualidad de $39 MXN: “¿Qué piensa?” “¿Qué le molestaría de pagar una mensualidad?” “¿Cómo le gustaría pagar?” | “¿Con qué lo compara?” “¿Qué haría en lugar de pagar?” Escuchar: ancla propia de precio, método de pago, objeciones |
| 7 · Cierre (3 min) | Cerrar, recoger lo que faltó y obtener referencias | “Si tuviera una varita mágica, ¿qué cambiaría?” “¿Qué no le pregunté que debería haberle preguntado?” “¿A quién más le recomienda que le platiquemos?” | “¿Y por qué esa?” Escuchar: deseo principal, temas omitidos, personas a entrevistar |

Variante para decisoras institucionales (docentes, coordinadoras y funcionarias de agricultura urbana): se añaden quién autoriza el gasto, cómo se paga (cuotas, recibo o factura, pago anual o recurrente), el calendario escolar y las condiciones del espacio disponible.

### Anexo D. Declaración de uso de inteligencia artificial

**Tabla D1.** Herramientas de inteligencia artificial empleadas.

| Herramienta | Propósito | Responsable |
|---|---|---|
| OpenCode con modelos Qwen y Claude | Estructuración y redacción del documento, revisión de coherencia entre especificaciones, generación de diagramas y de la configuración de pruebas automatizadas. | Héctor Alejandro Barrera Carrillo |
| Claude Code | Corrección y rediseño de estilos del prototipo, y revisión de la redacción de esta propuesta | Javier de Jesús Ortiz Mis |
| Claude (claude.ai) | Revisión crítica de la propuesta frente a la convocatoria e investigación para respaldar la parte técnica y de mercado | Héctor Alejandro Castro Santeliz |
| Claude (claude.ai) | Creación de cuatro personas sintéticas y simulación de entrevistas para pilotear el guion (Anexo C.2); material de práctica, no evidencia ni hallazgos del proyecto | Rubén Alejandro Pérez Zumarraga |
| OpenCode con modelos Qwen y Claude | Diseño de los modelos 3D de los kits y apoyo en la documentación técnica | Daniela Villarino Budip |
| Claude Code | Prototipado de la interfaz y de la experiencia de usuario | José Antonio Polanco Oxté |

Los datos de la encuesta provienen del trabajo del equipo. Ninguna cifra de impacto, costo o disposición a pagar fue generada por un modelo de lenguaje. Las decisiones técnicas fueron revisadas y adoptadas por el equipo, que responde por ellas en la presentación oral. Las personas y entrevistas sintéticas usadas para probar el guion no se emplean como evidencia en ninguna sección de esta propuesta; las hipótesis que de ellas se derivan se identifican como tales (sección 5.1).

Dentro del producto, la inteligencia artificial se limitará al diagnóstico por fotografía, como función opcional y con nivel de confianza visible. Esta función no está implementada; en el prototipo se presenta como maqueta.

### Anexo E. Glosario

| Término | Definición |
|---|---|
| Acuífero kárstico | Depósito de agua subterránea formado en roca caliza; su agua contiene altas concentraciones de calcio |
| Arquitectura limpia | Organización del software en capas, en la que las reglas de negocio no dependen de la interfaz, la red ni la base de datos |
| Clorosis férrica | Amarillamiento de las hojas por deficiencia de hierro, frecuente cuando el pH del agua es alto |
| Dureza del agua | Concentración de calcio y magnesio disueltos; el agua dura genera sarro |
| Freemium | Modelo de negocio con un plan gratuito y un plan de pago con funciones adicionales |
| Hidroponía | Técnica de cultivo sin suelo, en la que las raíces obtienen los nutrientes de una solución acuosa |
| NFT | *Nutrient Film Technique*: sistema hidropónico en el que una película delgada de solución circula por canales |
| pH | Medida de acidez o alcalinidad del agua; las hortalizas de hoja en hidroponía requieren un pH entre 5.5 y 6.5 |
| PWA | Aplicación web progresiva: aplicación que se ejecuta en el navegador, puede instalarse en el teléfono y funciona sin conexión |
| Service worker | Componente de una PWA que almacena la aplicación en el dispositivo para su uso sin conexión |
| Solución nutritiva | Agua con los nutrientes disueltos que alimentan a las plantas en un sistema hidropónico |
| Subirrigación | Sistema en el que la solución asciende desde una bandeja inferior hacia las raíces |
| TRL | *Technology Readiness Level*: escala de 1 a 9 que mide la madurez de una tecnología |

---

### Anexo F. Especificación detallada de la solución

Este anexo amplía las secciones 3.1, 3.3, 3.4 y 3.5.

**F.1 Funciones del sistema.** Cada apartado indica qué hace la función, cómo opera y qué problema de la sección 2.3 atiende.

#### F.1.1 F1. Perfil del agua

La dureza del agua (concentración de calcio y magnesio) es la variable que más distingue a la península del resto del país, y la mayoría de los usuarios no la conoce. La función F1 la obtiene por dos vías: el usuario elige su zona y la aplicación asigna el perfil de dureza documentado para ella, o bien el usuario mide su agua con tiras reactivas e introduce la lectura.

El perfil no se trata como un dato fijo. La aplicación pregunta de dónde proviene el agua (red pública, pozo, cisterna de lluvia, garrafón o pipa) y qué tratamiento recibe (reposo, acidificación, hervido, filtro de carbón u ósmosis inversa), y calcula la **dureza efectiva**: la que realmente llega al cultivo. Cada tratamiento tiene un efecto definido. Por ejemplo, el reposo de 24 horas elimina el cloro pero no reduce la dureza, mientras que la acidificación no elimina el sarro pero evita que este bloquee la absorción de hierro. El cálculo también considera el mes: el agua de lluvia almacenada en cisterna es blanda de junio a octubre y vuelve a endurecerse cuando la cisterna se vacía y se completa con agua de la red. El usuario recibe el grado resultante (baja, media, alta o muy alta) junto con una frase que explica de dónde proviene.

Esta función atiende dos causas de abandono identificadas en la sección 2.3: la información no adaptada a la región (causa 1), porque convierte un dato regional en una cifra propia de la vivienda, y la dependencia de hardware costoso (causa 2), porque sustituye los medidores electrónicos por tiras reactivas de aproximadamente $60 MXN.

#### F.1.2 F2. Diseño guiado y recomendación del sistema

El usuario responde un cuestionario de cinco o seis pasos sobre su espacio (ubicación y área en m²), horas de sol directo y si recibe sol de tarde, altura libre disponible, presupuesto, tiempo que puede dedicar al día y, opcionalmente, los cultivos que desea. Al inicio elige una de tres modalidades: *Sé qué sembrar* (los cultivos elegidos tienen el mayor peso), *Preferencia blanda* (los cultivos influyen, pero el espacio pesa más) y *No sé qué sembrar* (la aplicación propone las especies).

Con estas respuestas y la dureza efectiva de F1, el motor de decisión elige entre cuatro sistemas hidropónicos, cada uno con distinta tolerancia al calor, al sarro, al espacio y al presupuesto:

- **Raíz flotante:** las raíces permanecen sumergidas en un contenedor con solución nutritiva; no requiere bomba ni electricidad.
- **NFT** (*Nutrient Film Technique*): una película delgada de solución circula por canales impulsada por una bomba.
- **Torre vertical:** la solución se bombea a la parte superior de una columna y desciende por gravedad; aprovecha la pared.
- **Subirrigación:** la solución asciende por capilaridad desde una bandeja inferior hacia un sustrato; es el único de los cuatro que sostiene raíces y frutos pesados.

El motor procesa la información en tres fases (Figura F1):

1. **Filtrado.** Descarta los sistemas físicamente inviables y registra el motivo. Por ejemplo, elimina el NFT cuando el área es menor de 0.8 m², la torre cuando no hay pared libre, y el NFT y la torre cuando el presupuesto es menor de $300 MXN, porque la bomba y el arranque cuestan alrededor de $450 MXN. Los cultivos también filtran: el rábano y la zanahoria solo pueden crecer en subirrigación, y el romero y el orégano se pudren en solución continua.
2. **Puntuación.** Califica cada sistema restante de 0 a 5 en siete criterios: compatibilidad con los cultivos, espacio, calor, sarro, costo, dedicación y rendimiento. Cada calificación se ajusta a la vivienda: el NFT pierde puntos en calor si se instala en azotea o patio, y la torre y el NFT pierden puntos en sarro si el agua es dura. Las calificaciones se combinan con ponderaciones distintas según la modalidad; en las tres, la temperatura y la dureza del agua representan el 45 % del peso total.
3. **Veredicto.** Presenta el resultado en tres niveles: la opción óptima con hasta tres razones; hasta dos opciones viables, cada una con el criterio en el que más pierde; y las opciones descartadas con su motivo. Cuando un descarte depende de una condición modificable, el veredicto la señala (por ejemplo, "si se libera una pared de 1.5 m, la torre vuelve a ser opción"). Si dos sistemas obtienen puntuaciones prácticamente iguales, el motor declara el empate en lugar de elegir arbitrariamente, y si ningún sistema supera el filtrado, relaja la restricción menos crítica y lo informa como recomendación de confianza baja.

**Figura F1.** Fases del motor de decisión.

```mermaid
flowchart LR
    IN["Respuestas del usuario<br/>espacio · luz · presupuesto · tiempo · cultivos"] --> F1["1 · Filtrado<br/>sistemas no viables"]
    AG["Dureza efectiva<br/>del mes (F1)"] --> F2
    F1 --> F2["2 · Puntuación<br/>7 criterios · temperatura y dureza = 45 % del peso"]
    F2 --> F3["3 · Veredicto"]
    F3 --> O1["Opción óptima<br/>con sus razones"]
    F3 --> O2["Opciones viables<br/>con su limitación"]
    F3 --> O3["Opciones descartadas<br/>con motivo y alternativa"]
```

El resultado se complementa con las especies recomendadas para el sistema elegido, ordenadas por compatibilidad, temporada de siembra en el mes actual y tolerancia al calor, y con una lista de materiales que indica, para cada pieza, una alternativa reutilizada (por ejemplo, un envase opaco en lugar de un contenedor comercial) y su costo aproximado. El catálogo de cultivos (pantalla V17) permite además consultar todas las especies, filtradas por temporada de siembra, dificultad, compatibilidad con el sistema recomendado y tolerancia al calor.

Esta función atiende la causa 1: sustituye las guías generales por una recomendación calculada con el clima, el agua y el espacio de cada vivienda.

#### F.1.3 F3. Cuidado diario

La pantalla principal muestra cada día entre tres y cinco tareas breves (por ejemplo, revisar el nivel de la solución, medir el pH, sombrear al mediodía o renovar parte de la solución), con instrucciones paso a paso al abrir cada una. Las tareas dependen de la etapa del cultivo y del clima: ante un pronóstico de calor extremo (34 °C en el ejemplo del prototipo), el plan incorpora una tarea de sombreado marcada como "Ajustada por calor". En el prototipo el plan semanal usa datos de ejemplo; su generación a partir del pronóstico se implementará con el servicio de clima (Tabla 7).

El usuario registra el pH y la temperatura de la solución. La aplicación evalúa cada medición en tres niveles con texto, ícono y color, de modo que el estado no depende solo del color: **en rango** (pH de 5.5 a 6.5; temperatura de hasta 26 °C), **atención** (pH de 5.0 a 7.0; temperatura de hasta 30 °C) y **fuera de rango**. Cada evaluación incluye la acción correctiva y un historial que muestra la tendencia. Por ejemplo, un pH que sube de 6.4 a 7.2 en una semana es el patrón típico del agua dura.

Esta función atiende la causa 3, la detección tardía de fallas: indica qué revisar cada día y alerta cuando una medición se desvía, antes de que la planta muestre daño.

#### F.1.4 F4. Diagnóstico de problemas

Cuando el usuario observa un problema, responde tres preguntas: qué parte de la planta está afectada (hojas nuevas, hojas viejas, raíces o tallo), qué apariencia presenta (amarilla, oscura, con manchas, flácida o con puntas secas) y desde cuándo. El motor de diagnóstico cruza estas respuestas con el contexto que ya conoce: la dureza efectiva del agua y las últimas mediciones de pH y temperatura.

El contexto cambia la conclusión. Por ejemplo, las hojas nuevas amarillas con agua dura o con un pH superior a 6.8 se diagnostican como falta de hierro causada por el pH, y la primera acción es medir y bajar el pH, no comprar fertilizante. El mismo síntoma con agua blanda se atribuye a falta de nitrógeno o a una solución agotada. Si las raíces están oscuras y la última temperatura registrada supera los 26 °C, la acción incluye sombrear el contenedor, porque a esa temperatura el agua retiene menos oxígeno.

Cada diagnóstico declara su nivel de confianza (alta, media o baja). Si el síntoma tiene más de un mes, la confianza baja un nivel y la primera acción pasa a ser renovar la solución. Con confianza baja, o cuando el tallo está afectado, la aplicación sugiere tomar una fotografía o consultar a un vivero o centro de extensión agrícola. Todas las respuestas incluyen el aviso de que la aplicación orienta y no sustituye a un especialista.

Esta función atiende las causas 2 y 3: identifica el problema sin sensores y prioriza la medición antes que la compra de insumos.

#### F.1.5 F5. Registro de impacto

El usuario registra el peso de cada cosecha. La aplicación calcula los kilogramos producidos y estima el agua ahorrada frente al cultivo en suelo y el transporte evitado frente a la compra en mercado. Estos registros son la fuente de los indicadores ambientales y sociales de la sección 5.2 y, de forma agregada y anónima, alimentan el panel institucional para escuelas y municipios.

**F.2 Innovación por componente.** Para cada componente de la Tabla 6 se describe la práctica habitual y la aportación de Raíz Fresca.

**1. Perfil del agua: la dureza como variable que cambia.** Las soluciones revisadas, cuando consideran el agua, la miden con sondas de pH y conductividad. Raíz Fresca sustituye la sonda por un modelo de reglas: parte del perfil de la zona o de la lectura con tiras reactivas y aplica el efecto conocido de cada fuente y tratamiento, incluida la variación estacional del agua de lluvia en cisterna, una práctica tradicional de la península. En consecuencia, la recomendación de un mismo hogar puede cambiar con el mes: un sistema descartado en abril por el sarro puede ser el óptimo en julio. No se identificó en la búsqueda de patentes (Anexo A) ni en las aplicaciones revisadas un mecanismo que modele la calidad del agua de esta forma.

**2. Motor de selección: las variables regionales deciden.** En las aplicaciones existentes el calor y la dureza aparecen, si acaso, como advertencias posteriores a la recomendación. En Raíz Fresca intervienen en dos momentos: en el filtrado, como restricciones físicas, y en la puntuación, donde representan el 45 % del peso y modifican la calificación de cada sistema según la vivienda (un NFT en azotea o una torre con agua muy dura pierden puntos). Además, el veredicto no entrega una única respuesta, sino tres niveles con sus motivos, declara los empates en lugar de resolverlos arbitrariamente y, cuando un descarte depende de una condición modificable, indica qué tendría que cambiar el usuario. Esto convierte la recomendación en un análisis que el usuario puede revisar.

**3. Justificaciones derivadas del cálculo.** Cada razón que muestra la aplicación se construye a partir de los criterios que más aportaron a la puntuación del sistema y de los datos del usuario, por ejemplo: "Con agua alta, la raíz flotante casi no sufre de sarro" o "Cabe en 1.2 m² sin despejar la casa". Como cada razón se elige según el criterio que más aportó y se completa con los datos del usuario, la explicación siempre corresponde al cálculo realizado, y el usuario aprende el criterio que puede aplicar en su siguiente cultivo.

**4. Seguimiento sin sensores.** Los sistemas comerciales detectan desviaciones con sondas conectadas. Raíz Fresca obtiene el mismo tipo de alerta a partir de mediciones manuales de bajo costo, evaluadas con rangos definidos para hortalizas de hoja y presentadas con texto, ícono y color para cumplir los criterios de accesibilidad WCAG 2.1 AA [11]. El plan de tareas incorpora el pronóstico del clima para anticipar el daño por calor, en lugar de reaccionar a él.

**5. Diagnóstico contextual con confianza declarada.** Las aplicaciones de identificación por fotografía clasifican el síntoma de forma aislada. El motor de Raíz Fresca interpreta el mismo síntoma de manera distinta según la dureza del agua, el pH y la temperatura registrados, por lo que distingue, por ejemplo, una deficiencia de hierro causada por el pH de una falta real de nutrientes. Además, informa su nivel de certeza, lo reduce cuando el síntoma es antiguo y, con certeza baja, deriva a una fotografía o a un especialista. La fotografía se usa solo como segundo nivel, lo que limita el costo del servicio de visión por computadora (Figura B5).

**6. Arquitectura sin conexión.** Todo el conocimiento del motor (catálogo, perfiles, ponderaciones y árbol de diagnóstico) se descarga con la aplicación y se ejecuta en el teléfono. El servidor solo sincroniza cuentas y contenido, por lo que la aplicación funciona en azoteas, patios o comunidades sin señal y no requiere suscripción para su función principal.

**7. Kits híbridos.** Solo las piezas que lo requieren (canastillas, tapas y conectores) se fabrican mediante impresión 3D; el resto se construye con envases, tubería de PVC y cubetas que la lista de materiales indica para cada sistema. Como referencia, el jardín hidropónico importado de menor tamaño disponible en México, el AeroGarden Sprout de tres plantas, se ofrece en $1,620 MXN [20]; el costo estimado del kit de raíz flotante ($500–650 MXN, sujeto a cotización en el piloto) es entre 2.5 y 3.2 veces menor. Los jardines con sensores y aplicación, como el Personal Rise Garden (USD 279) o el Single Family Garden (USD 549 o más), se ubican en un rango de precio muy superior [21]. La reutilización de materiales contribuye además al ODS 12.

**Relación con el estado de la técnica.** Se revisaron nueve documentos de patente en Google Patents (Anexo A) [8]. Todos se centran en la medición y el control de cultivos mediante sensores. Ninguno describe un mecanismo que seleccione el sistema de cultivo a partir de la dureza del agua y la temperatura regional sin instrumentación, ni un diagnóstico que condicione la causa a la calidad del agua.

**Relación con la literatura científica.** La idea de apoyar decisiones de cultivo con software tiene antecedentes que el proyecto reconoce (Tabla A2). En hidroponía comercial existen sistemas de soporte a decisiones (DSS) que ya consideran la composición mineral del agua de riego: el de Savvas, Ntatsi y Drakatos calcula y reajusta la fórmula de la solución nutritiva a partir de un análisis químico del agua y de la zona radicular [15], y el de Ferentinos et al. optimiza el uso de fuentes de agua salina en invernaderos [16]. En diagnóstico, los sistemas expertos basados en reglas síntoma-causa existen desde PLANT/ds para soya [17] y se han replicado para numerosos cultivos [18]. Raíz Fresca se distingue de estos trabajos en tres aspectos: está dirigida a hogares sin análisis de laboratorio ni sensores, por lo que estima la calidad del agua con tiras reactivas, fuente, tratamiento y mes; su decisión central es qué sistema construir y no la fórmula de nutrientes; y su diagnóstico usa la calidad del agua y las últimas mediciones como evidencia para elegir entre causas con síntomas similares.

**Nivel de madurez tecnológica.** La escala TRL (*Technology Readiness Level*), definida por la NASA, mide la madurez de una tecnología del nivel 1 (principio básico) al 9 (sistema probado en operación real) [19]. Para software, el TRL 4 corresponde a componentes funcionalmente críticos integrados y validados en laboratorio, con el entorno relevante definido; en este proyecto, el entorno relevante es un cultivo doméstico en azotea, patio o balcón de Mérida con agua de la red. El cálculo de la dureza efectiva, el motor de selección, el generador de justificaciones, la evaluación de mediciones, el diagnóstico por síntomas y la ejecución del motor sin conexión se encuentran en **TRL 4**: están implementados en el prototipo y verificados con pruebas automatizadas que comparan la salida con los 16 casos de la especificación. Este nivel describe la madurez del software; la validez agronómica de sus ponderaciones y umbrales, que hoy son ilustrativos, permanece en TRL 3 hasta su contraste con un especialista y con los datos del piloto. Los perfiles de agua por zona con datos medidos, el plan generado a partir del pronóstico, el diagnóstico por fotografía, la persistencia local con sincronización diferida y los kits híbridos se encuentran en **TRL 3**: el concepto está definido y su implementación o validación está pendiente.

**F.3 Alternativas de arquitectura descartadas.** Durante el diseño de la arquitectura se consideraron y descartaron tres opciones:

- **Un framework de interfaz como React.** No es necesario para el alcance actual. Como el dominio no depende de la interfaz, la migración, si se requiere, puede hacerse de forma gradual.
- **Sensores e IoT.** Un dispositivo electrónico expuesto a 45 °C en un patio, sin soporte técnico, falla con más frecuencia de lo que aporta, además de elevar el costo de entrada.
- **Dependencia de la nube.** El servidor se utiliza para cuentas, sincronización entre dispositivos, contenido actualizado y el panel institucional, pero la aplicación funciona sin él.

**F.4 Selección tecnológica.**

**Tabla F1.** Selección tecnológica (versión completa de la Tabla 7).

| Componente | Tecnología | Justificación |
|---|---|---|
| Aplicación cliente | PWA con HTML, CSS y JavaScript sin dependencias pesadas; *service worker* para almacenar la aplicación en el dispositivo; diseño para pantallas móviles de 390 px, con barra lateral en escritorio | Una sola base de código para cualquier teléfono, incluidos los de gama baja, sin tienda de aplicaciones y con operación sin conexión. El prototipo ya opera de esta forma |
| Casos de uso | Cola de escrituras diferidas sobre registros inmutables (*append-only*) con UUID por evento | El usuario completa sus tareas sin señal; al reconectar, el servidor procesa la cola de forma idempotente sin duplicar registros ni generar conflictos de escritura (Figura B6) |
| Dominio | JavaScript sin dependencias (`js/motor.js`), migrable a TypeScript | Permite probar cada regla de forma aislada y determinista |
| Persistencia local | IndexedDB | Los datos personales permanecen en el dispositivo salvo consentimiento expreso |
| Servidor | FastAPI (Python), monolito con seis módulos: perfiles, diseño, cuidado, diagnóstico, impacto y notificaciones | Para un equipo de seis personas, una arquitectura de microservicios incrementaría el costo de operación y coordinación sin beneficio proporcional. Los módulos pueden separarse si la carga lo requiere |
| Base de datos | PostgreSQL | El modelo de datos es relacional: compatibilidad entre cultivos y sistemas, perfiles por zona y mediciones; el panel institucional consiste en consultas de agregación |
| Contenido | Base de conocimiento versionada, distribuida como paquete firmado con fecha de versión y de caducidad (compilado/ofuscado en WebAssembly o servido desde FastAPI para parámetros calibrados en producción) | Permite recibir calibraciones nuevas sin actualizar el código y protege la confidencialidad de las ponderaciones calibradas en la etapa comercial |
| Clima | API pública de pronóstico (datos abiertos de CONAGUA o proveedor equivalente) | Ante una falla, se utiliza la temperatura declarada por el usuario |
| Diagnóstico por fotografía | Servicio externo de visión por computadora, invocado solo cuando el diagnóstico por síntomas tiene confianza baja | Controla el costo; sin conexión, el diagnóstico por síntomas continúa disponible |
| Notificaciones | Web Push | Evita depender de servicios de mensajería de pago |

**F.5 Proceso de desarrollo con Scrum.** El desarrollo sigue la metodología **Scrum**, con sprints de una semana y un tablero en GitHub Projects.

- **Roles.** Un responsable de producto, que además facilita el proceso, y un responsable por módulo (sección 7). Cada integrante mantiene una bitácora individual como evidencia de su contribución.
- **Eventos.** Planeación al inicio de cada sprint, con una definición de terminado para cada historia de usuario; reunión diaria de 10 minutos; revisión al cierre con demostración grabada; y retrospectiva con acciones de mejora.
- **Control de cambios.** Toda modificación se integra mediante *pull request* revisado por otro integrante. GitHub Actions ejecuta tres trabajos en cada cambio: pruebas de contenido, enlaces y sintaxis; pruebas de accesibilidad; y publicación automática del prototipo en GitHub Pages, de modo que siempre existe una versión demostrable.
- **Evidencia.** Cada sprint concluye con un entregable verificable: especificación, pantallas funcionales, pruebas aprobadas o kit modelado. El historial de cambios y las ejecuciones de pruebas son públicos.

### Anexo G. Verificación y avance técnico

Este anexo amplía las secciones 3.6, 4.2 y 4.5.

**G.1 Verificaciones del sistema.**

**Tabla G1.** Verificaciones del sistema (versión completa de la Tabla 8).

| Verificación | Herramienta o número de pruebas | Estado |
|---|---|---|
| Motor de decisión y diagnóstico, incluidos los 16 casos de la especificación | 19 pruebas | Automatizada |
| Consistencia del catálogo de cultivos, sistemas y perfiles de agua | 12 pruebas | Automatizada |
| Carga sin errores de las 17 pantallas | 11 pruebas | Automatizada |
| Accesibilidad: contraste de color conforme a WCAG 2.1 AA [11], estados que no dependen únicamente del color, etiquetas en botones con ícono, zoom permitido y regiones semánticas para los avisos | 7 pruebas | Automatizada |
| Enlaces internos y archivos disponibles sin conexión | 4 pruebas | Automatizada |
| Validación de HTML y enlaces del sitio | `html-validate`, `linkinator` | Automatizada |
| Revisión automática de accesibilidad sobre las pantallas generadas | `axe-core` | Planeada (sprint 3); complementa la autoevaluación documentada |
| Pruebas de flujos completos en navegador | Playwright | Planeada (sprint 3) |
| Desempeño y funcionamiento sin conexión medidos | Lighthouse CI | Planeada (sprint 4) |
| Persistencia de datos al recargar | IndexedDB | Pendiente; el prototipo actual no conserva los datos e informa de ello en pantalla |
| Protección de datos personales | Minimización de datos, aviso de privacidad y consentimiento en la pantalla de registro, conforme a la LFPDPPP [10] | Requisito de las pantallas de registro |
| Seguridad | HTTPS obligatorio, ninguna credencial en el código del cliente y cuota por usuario en el servicio de visión | Revisión en cada *pull request* |
| Advertencia agronómica | Aviso de que la aplicación orienta y no sustituye a un especialista | Presente en materiales, plan y diagnóstico |

**G.2 Plan de verificación.** El comportamiento del motor está especificado en 16 casos de prueba, cada uno con su entrada y su salida esperada, que se ejecutan de forma automática sin navegador:

- **12 casos de selección del sistema.** Incluyen viviendas típicas (por ejemplo, balcón de 1 m² con agua dura y $500 MXN), filtros por tipo de cultivo, una combinación imposible de espacio y presupuesto, el empate entre dos sistemas, el efecto del lugar sobre el calor y tres escenarios de agua: cisterna de lluvia según el mes, ósmosis inversa y agua muy dura sin tratamiento.
- **4 casos de diagnóstico.** Amarillamiento de hojas nuevas con agua dura, con un caso de control con agua blanda que debe producir otra causa; raíces oscuras con solución caliente; tallo afectado, en el que el motor no debe inventar una causa y debe derivar a un especialista; y el efecto de la duración del síntoma en el orden de las acciones.

Las 53 pruebas que se ejecutan en cada cambio se distribuyen así: 19 del motor, que cubren los 16 casos y tres reglas generales del veredicto y del diagnóstico; 12 de consistencia del contenido, por ejemplo que las ponderaciones de cada modalidad sumen 1 y que la dureza de cada zona sea coherente con su riesgo de sarro; 11 de carga de las 17 pantallas; 7 de accesibilidad; y 4 de integridad de enlaces y archivos disponibles sin conexión. Se complementan con un recorrido manual del modo sin conexión en las pantallas de tareas diarias (V7) y diagnóstico (V10). Al migrar el motor a TypeScript, estos casos se conservarán como pruebas de regresión.

**G.3 Desarrollo realizado a la fecha.**

- Prototipo navegable publicado en línea, instalable y funcional sin conexión, en el que los cuatro flujos de usuario (Anexo B) pueden recorrerse de principio a fin.
- Motor de decisión con sus tres fases, ajuste estacional por fuente de agua y diagnóstico que considera la medición más reciente.
- Catálogo de 16 cultivos en el prototipo (22 en el acervo del equipo) con temporadas de siembra regionales.
- Tres kits modelados en OpenSCAD, con archivos STL por pieza y ensamble en formato STEP, y la especificación del cuarto (subirrigación). El modelado identificó ajustes de diseño: colector del NFT desmontable, orificios de al menos 3 mm para evitar obstrucciones por sarro, plato distribuidor desmontable de 8 mm en la torre y un diámetro único de 50 mm para todas las canastillas.
- Paleta de colores verificada automáticamente: todos los pares de texto y fondo tienen un contraste de al menos 4.5:1, el mínimo de WCAG 2.1 AA [11].

---

## 9. Fuentes consultadas

1. Innovación y Desarrollo de Software del Sureste (IDSS). *Convocatoria Sureste Innova: Ingeniería para el Desarrollo Sostenible*, Proyecto Integrador 2026. Mérida, 6 de noviembre de 2026.
2. INEGI. *Estudio de información integrada del acuífero cárstico, Península de Yucatán*. https://www.inegi.org.mx/app/biblioteca/ficha.html?upc=702825086886
3. CONAGUA. *Diagnóstico de calidad del agua de los acuíferos de la Península de Yucatán, 2012–2023*. https://www.gob.mx/cms/uploads/attachment/file/970255
4. UNAM, Laboratorio de Ingeniería y Procesos Costeros (Sisal). *Hidrogeología del acuífero kárstico de la Península de Yucatán*. https://lipc.unam.mx/hidrogeologia/
5. *La vulnerabilidad del acuífero kárstico de Yucatán*. Península, vol. 20, núm. 1, 2025. Incluye el Índice de Vulnerabilidad del Acuífero Kárstico Yucateco (IVAKY), basado en Aguilar Duarte et al. (2016). https://www.scielo.org.mx/pdf/peni/v20n1/1870-5766-peni-20-01-147.pdf
6. Naciones Unidas. *Objetivos de Desarrollo Sostenible 2, 6, 12 y 13*. Agenda 2030. https://sdgs.un.org/goals
7. Williams-Woodward, J. (2022). Root disease management in hydroponic systems. *e-GRO Alert*, 7(6). University of Georgia. https://greenhousehort.ca.uky.edu/sites/greenhousehort.ca.uky.edu/files/E706.pdf
8. Google Patents: US9603316B1, US20130067814A1, US11825784B1, CN112464763A, JPWO2001091540A1, WO2021005589A1, US20150149090A1, US20200163295A1, US20240345052A1. https://patents.google.com
9. Fichas públicas de Rise Gardens (https://risegardens.com), Hydro Coach, Hydropeasy y Grow Journal, consultadas el 3 de diciembre de 2026.
10. Ley Federal de Protección a la Propiedad Industrial (DOF 01-07-2020); Ley Federal del Derecho de Autor; Ley Federal de Protección de Datos Personales en Posesión de los Particulares (DOF 20-03-2025). https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf
11. W3C. (2018). *Web Content Accessibility Guidelines (WCAG) 2.1*, nivel AA. https://www.w3.org/TR/WCAG21/
12. Alhussaen, K. (2006). *Pythium and Phytophthora associated with root disease of hydroponic lettuce* [Tesis doctoral, University of Technology Sydney]. https://opus.lib.uts.edu.au/bitstream/10453/36864/9/02Whole.pdf
13. Sutton, J. C., Sopher, C. R., Owen-Going, T. N., Liu, W., Grodzinski, B., Hall, J. C. y Benchimol, R. L. (2006). Etiology and epidemiology of Pythium root rot in hydroponic crops: current knowledge and perspectives. *Summa Phytopathologica*, 32(4), 307–321. https://www.scielo.br/j/sp/a/cGCh3FGRRzGLVFJf577mypy/
14. Lages Barbosa, G., Almeida Gadelha, F. D., Kublik, N., Proctor, A., Reichelm, L., Weissinger, E., Wohlleb, G. M. y Halden, R. U. (2015). Comparison of land, water, and energy requirements of lettuce grown using hydroponic vs. conventional agricultural methods. *International Journal of Environmental Research and Public Health*, 12(6), 6879–6891. https://doi.org/10.3390/ijerph120606879
15. Savvas, D., Ntatsi, G. y Drakatos, S. (2020). A decision support system to automatically calculate and readjust nutrient solutions in commercial soilless cultivations. *Acta Horticulturae*, 1271, 293–300. https://doi.org/10.17660/ActaHortic.2020.1271.40
16. Ferentinos, K. P., Anastasiou, A., Pasgianos, G. D., Arvanitis, K. G. y Sigrimis, N. (2003). A decision support system as a tool to optimal water management in soilless cultures under saline conditions. *Acta Horticulturae*, 609, 289–296. https://ishs.org/ishs-article/609_43/
17. Michalski, R. S., Davis, J. H., Bisht, V. S. y Sinclair, J. B. (1983). A computer-based advisory system for diagnosing soybean diseases in Illinois. *Plant Disease*, 67, 459–463. https://doi.org/10.1094/PD-67-459
18. Abu-Naser, S. S., Kashkash, K. A. y Fayyad, M. (2008). Developing an expert system for plant disease diagnosis. *Journal of Artificial Intelligence*, 1(2), 78–85. https://doi.org/10.3923/jai.2008.78.85
19. NASA Earth Science Technology Office. *Technology Readiness Levels (TRLs)*. https://esto.nasa.gov/trl
20. Claro Shop. *Miracle-Gro AeroGarden Sprout with Gourmet Herb Seed Pod Kit*, consultado el 3 de diciembre de 2026. https://www.claroshop.com/producto/547515/miracle-gro-aerogarden-sprout-with-gourmet-herb-seed-pod-kit
21. TechHive. *Rise Gardens Double Family Garden review* (precios de la línea Family y Personal). https://www.techhive.com/article/3630191/rise-gardens-double-family-garden-review.html
22. ChartMogul. *The SaaS Conversion Report*. https://chartmogul.com/reports/saas-conversion-report/
23. Murphy, J. J., Allen, P. G., Stevens, T. H. y Weatherhead, D. (2005). A meta-analysis of hypothetical bias in stated preference valuation. *Environmental and Resource Economics*, 30(3), 313–325.
