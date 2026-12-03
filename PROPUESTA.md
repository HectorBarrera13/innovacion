# Raíz Fresca

## Propuesta final · Convocatoria *Sureste Innova: Ingeniería para el Desarrollo Sostenible*

**Proyecto Integrador 2026 · Área temática: Agroindustria y Soberanía Alimentaria**
Mérida, Yucatán · 4 de diciembre de 2026
Equipo de 6 · Licenciatura en Ingeniería de Software, Facultad de Matemáticas, UADY

Repositorio: <https://github.com/HectorBarrera13/innovacion> · Prototipo en línea: <https://hectorbarrera13.github.io/innovacion/> · Propuesta imprimible: <https://hectorbarrera13.github.io/innovacion/propuesta.html>

---

## Índice

1. [Resumen ejecutivo](#1-resumen-ejecutivo)
2. [Problema y su vínculo con el desarrollo sostenible](#2-problema-y-su-vínculo-con-el-desarrollo-sostenible)
   - 2.1 Origen y evidencia empírica · 2.2 Causas raíz · 2.3 Vínculo con los ODS · 2.4 Soluciones existentes y sus deficiencias
3. [Propuesta de proyecto de ingeniería de software](#3-propuesta-de-proyecto-de-ingeniería-de-software)
   - 3.1 Descripción de la solución · 3.2 Metodología de diseño · 3.3 Innovación tecnológica · 3.4 Arquitectura propuesta · 3.5 Metodología de desarrollo · 3.6 Calidad, accesibilidad y seguridad
4. [Análisis de factibilidad técnica](#4-análisis-de-factibilidad-técnica)
5. [Impacto sostenible y mercado](#5-impacto-sostenible-y-mercado)
6. [Plan de proyecto y roadmap](#6-plan-de-proyecto-y-roadmap)
7. [Equipo](#7-equipo)
8. [Anexos](#8-anexos)
- Fuentes consultadas

---

## 1. Resumen ejecutivo

**Raíz Fresca** es una aplicación web instalable (PWA) que guía a un hogar del sureste mexicano para diseñar, construir y mantener un cultivo hidropónico doméstico de bajo costo, sin exigir conocimientos de agronomía ni comprar sensores. A partir del espacio, la luz, el presupuesto **y el agua de esa casa**, recomienda una sola técnica viable entre cuatro (raíz flotante, NFT, torre vertical, subirrigación) y los cultivos que admite; después entrega un plan de tareas diario, diagnostica problemas a partir de síntomas, y mide el impacto en kilogramos cosechados, litros de agua y transporte evitado.

El problema es local y está medido. En la encuesta aplicada por el equipo (n = 39, 27 de noviembre de 2026), **el 36 % de los respondentes intentó cultivar algo comestible en casa y lo abandonó**, y dentro de quienes respondieron por qué, la causa número uno fue **el calor (44 %)**; la segunda barrera para volver a intentar es **"no sé cómo" (54 %)** y la tercera el **miedo a que la planta se muera (44 %)**. En paralelo, **el 82 % reporta sarro frecuente o esporádico en su vivienda** — el acuífero kárstico de la península impone dureza y pH altos que bloquean nutrientes y obstruyen los sistemas. Las guías y aplicaciones disponibles están escritas para climas y aguas distintos, para perfiles técnicos, o dependen de hardware costoso: **el 82 % de los encuestados nunca ha usado una aplicación de plantas**, de modo que el problema no es solo de calidad del contenido sino de adopción.

La solución no inventa la hidroponía: **inventa la mediación** entre la técnica y Mérida. Aportamos tres piezas de ingeniería. Primera, un **motor de decisión calibrado con las dos variables que gobiernan la región** (calor y sarro, 40 % del peso combinado) que además trata el agua como estrategia y no como destino: si la cisterna se llenó de lluvia, la torre que fue descartada en abril vuelve a ser la recomendada en julio. Segunda, un **veredicto explicable en tres niveles** —óptimo, "puedes pero…" con el eje exacto donde perdió, y "no puede aquí" con motivo duro o blando y su "¿y si…?"— cuyas razones se generan de las respuestas y no están escritas a mano. Tercera, un **motor de diagnóstico de doble sentido**: va del síntoma a la causa calibrada para agua dura y 38 °C, declara su nivel de confianza y escala ordenadamente (síntomas → foto → especialista humano) en lugar de fingir certeza.

Todo ello opera **sin sensores y sin depender de la nube**: el conocimiento viaja dentro de la aplicación y el usuario mide con tiras reactivas de $60. No es una carencia sino una decisión de diseño con tres consecuencias verificables: funciona en una azotea sin señal, no tiene fragilidad electrónica que reparar, y escala a escuelas y municipios con presupuesto de papelería. La arquitectura propuesta es cliente–servidor con **arquitectura limpia**, donde el dominio es idéntico corriendo en el navegador o en el servidor: lo offline es una propiedad del diseño, no una fase del proyecto.

La demanda está validada en interés y en precio: **85 % se declara interesado (4 o 5 en una escala de 5, media 4.26)**; **82 % aceptaría gastar al menos $300 MXN en el sistema inicial**, banda donde caen los kits híbridos de raíz flotante y subirrigación ($300–650 llave en mano); **79 % pagaría una mensualidad** y 46 % acepta $31 o más, lo que fija el plan premium en **$39 MXN/mes**. El modelo es freemium para hogares, con venta de kits híbridos e impresión 3D en partes críticas (2–3× más barato que un kit importado) y licencias institucionales para programas de agricultura urbana. La innovación es incremental y de aplicación: se protege por derechos de autor del código y la documentación (INDAUTOR), marca (Clases 09 y 42), Diseño Industrial por pieza impresa y **secreto industrial sobre el contenido calibrado** (perfiles de agua por zona, matriz cultivo×técnica y árbol de causas), que es el activo que crece medición a medición.

**Visión de negocio:** piloto de 20–30 hogares en Mérida y zona conurbada en el primer trimestre de 2027, con convenio escolar o municipal como palanca de distribución, y el panel agregado de la V16 como producto institucional.

---

## 2. Problema y su vínculo con el desarrollo sostenible

### 2.1 Origen y evidencia empírica

Cultivar en casa en la península de Yucatán choca con dos condiciones que la literatura general de hidroponía no contempla como casos base:

- **Calor extremo.** La solución nutritiva supera con facilidad los 28–30 °C en una azotea meridana. La literatura técnica especializada sitúa el riesgo entre 22 y 24 °C: por encima, el oxígeno disuelto cae y aparecen pudriciones de raíz (*Pythium*). Es decir, **la franja de seguridad agronómica se rebasa a diario en nuestra región**, y una recomendación calculada para climas templados falla aquí antes de que el usuario cometa un error.
- **Agua dura con sarro.** El acuífero kárstico de la península, principal fuente de abastecimiento, presenta aguas con dureza, sólidos disueltos salinos y pH alto. En consecuencia el calcio obstruye goteros y boquillas, y el pH elevado bloquea nutrientes como el hierro, que se manifiesta como clorosis en las hojas nuevas.

**Evidencia propia.** El equipo diseñó y aplicó un cuestionario de 18 preguntas en Google Forms el 27 de noviembre de 2026, con 39 respuestas. Es una **muestra de conveniencia** —79 % del rango 18–24 años, levantada en una sola sesión de 47 minutos— y por lo tanto no es representativa de la población del sureste: la usamos como evidencia exploratoria que dimensiona el problema y el precio, no como estadística poblacional. El instrumento completo está en el Anexo C y los resultados agregados en la Anexo C.2.

| Hallazgo | Resultado | Qué prueba |
|---|---|---|
| Intentó cultivar algo comestible y **lo abandonó** | **14 de 39 · 36 %** | El abandono es el problema central, no la falta de interés |
| Causa reportada del fracaso (entre quienes respondieron, n = 27) | **Calor 44 %** · planta muerta 37 % · **no sabía qué hacer 33 %** · tiempo 26 % · plagas 19 % · agua 15 % | La causa nº 1 es exactamente la variable que las guías genéricas ignoran |
| Barreras para empezar | **No sé cómo 54 %** · miedo a que se muera 44 % · tiempo 41 % · **costo solo 13 %** | El cuello de botella es de guía y confianza, no de dinero |
| Sarro en la vivienda | **Frecuente 62 % + a veces 21 % = 82 %** | El agua dura es una experiencia cotidiana, no un dato técnico exótico |
| Fuente de agua (respuesta múltiple) | Red pública 85 % · pozo 38 % · garrafón 28 % · pipa 3 % | El usuario promedio no trata su agua: necesita que el software sepa qué agua es |
| Conocimiento de hidroponía | 62 % la conoce pero **no sabe cómo funciona** · 28 % nunca la oyó · 10 % sí la entiende | Hay interés sin método: el segmento está intacto |
| Uso previo de aplicaciones de plantas | **82 % nunca ha usado ninguna** | Las soluciones actuales no penetran; la barrera es también de adopción |
| Dónde busca información | Redes 54 % · YouTube 51 % · internet general 41 % · apps 28 % · IA 3 % | Define el canal de adquisición (§5.4) |
| Interés en cultivar comida en casa | **85 % calificó 4 o 5** (media 4.26 sobre 5) | Demanda latente clara |
| Disposición a pagar el sistema inicial | **≥ $600: 64 % · ≥ $300: 82 % · < $300: 18 %** | Cobertura económica de los kits híbridos (§5.4) |
| Disposición a pagar mensual | **79 % pagaría algo · 46 % ≥ $31 · 21 % nada** | Fija el precio del plan premium en $39 MXN/mes |

Dos limitaciones del instrumento se declaran abiertamente porque afectan al diseño: **(a)** no incluyó la opción "cisterna / agua de lluvia", que es la estrategia hídrica yucateca por excelencia y la que el algoritmo usa para re-eligibilizar técnicas (§3.3); **(b)** no registró municipio ni zona, así que no se puede cruzar interés × dureza observada del agua. Ambos campos se incorporan al instrumento del piloto.

### 2.2 Causas raíz

1. **Contenido descalibrado.** La información disponible está escrita para perfiles técnicos, otros climas y otras aguas. El principiante no tiene cómo traducirla a su balcón y su llave; en la encuesta, "no sé qué hacer" aparece en 33 % de los fracasos.
2. **Dependencia de hardware.** Las soluciones que sí acompañan el cuidado lo hacen con sensores de conductividad y pH, suscripción y dispositivos propietarios, lo que excluye a quien empieza con menos de $1,000 MXN y vive en un departamento de 30 m².
3. **Ceguera ante el fallo inminente.** El usuario no tiene cómo reconocer a tiempo que algo va mal (pH, oxígeno, temperatura de la solución, estrés por calor): descubre el problema cuando la planta ya está dañada y abandona. El 44 % que respondió "miedo a que se muera" está describiendo exactamente esta causa anticipada.

### 2.3 Vínculo con el desarrollo sostenible

| ODS | Cómo contribuye Raíz Fresca | Evidencia medible |
|---|---|---|
| **ODS 2 · Hambre cero** | Autoconsumo verificable de hortalizas frescas en hogares sin experiencia agrícola | kg cosechados por hogar piloto; % que logra primera cosecha |
| **ODS 6 · Agua limpia** | Hidroponía doméstica de circuito cerrado o estático frente a riego en suelo; y decisiones de tratamiento del agua informadas (incluida la nota de desperdicio de la ósmosis inversa) | litros por kg producido frente al cultivo en tierra del control |
| **ODS 12 · Producción y consumo responsables** | Kits híbridos sobre botes, PVC y cubos reciclados; consumo de lo propio reduce empaque y transporte | % de piezas de un kit provenientes de material reutilizado; km evitados |
| **ODS 13 · Acción por el clima** | El calor deja de ser motivo de abandono: la app recomienda por tolerancia térmica y ajusta tareas a la temperatura del día | temperatura de solución registrada y % de cultivos que sobreviven al periodo Mar–May |

La contribución ambiental y social **se mide contra un control propio**, no se asume: el plan incluye una azotea de prueba contra una maceta de control en tierra (§4.2 y §5.2).

### 2.4 Soluciones existentes y sus deficiencias

Se revisaron aplicaciones comerciales, proyectos académicos y el arte patente cercano (Anexo A). Los resultados son de orientación y se verificaron en fichas públicas.

| Solución | Enfoque | Deficiencia frente a Raíz Fresca |
|---|---|---|
| **Rise Gardens** | Jardín hidropónico con app; según su ficha, sensores de conductividad y pH y algoritmo de nutrientes | Depende de hardware propietario; sin adaptación al agua ni al clima del sureste; costo de entrada alto |
| **Hydro Coach, Hydropeasy** | Acompañamiento general de hidroponía | Contenido genérico: no recalcula según dureza efectiva ni temperatura regional |
| **Grow Journal y apps de identificación de plantas** | Diagnóstico visual universal | Base de conocimiento de plagas y deficiencias sin contexto de solución nutritiva ni agua dura; el diagnóstico no se conecta con acciones de manejo del sistema |
| **Proyectos académicos de monitoreo con sensores** | Adquisición de pH/EC desde Arduino/ESP32 | Requieren armar electrónica; orientados a investigación, no al principiante |
| **Guías y videos en línea** | Contenido abundante y gratuito | Sin personalización de sistema, cultivo, zona ni diagnóstico; sin seguimiento |
| **Arte patente cercano** (US9603316B1, US11825784B1, CN112464763A, JPWO2001091540A1) | Control y monitoreo automatizado de entornos hidropónicos, con sensores, nube e IA | Suponen infraestructura instrumentada; **no resuelven el caso de un usuario sin sensores que necesita una decisión explicada** |

**Conclusión del estado de la técnica.** No apareció una solución que combine (i) recomendación de técnica con calibración regional de agua y calor, (ii) operación sin sensores ni suscripción obligatoria, y (iii) diagnóstico con escalonamiento hacia el especialista humano. Es un hallazgo de orientación y **no constituye dictamen de libertad de operación**: el diferencial reivindicable es la regla de decisión y el contenido calibrado, no los principios agronómicos ni las técnicas, que son conocidos.

---

## 3. Propuesta de proyecto de ingeniería de software

### 3.1 Descripción de la solución

Raíz Fresca entrega cuatro funciones encadenadas, materializadas en 17 vistas especificadas (V1–V16 más la home de cultivos V17): **V1–V11 y V17 son funcionales** en el prototipo navegable —incluido el motor de decisión, que corre en el navegador sobre datos ilustrativos— y V12–V16 se presentan como maqueta etiquetada "Función planificada".

| Función | Qué hace el software | Cómo funciona para el usuario |
|---|---|---|
| **1. Diseño guiado** | Un motor de reglas de tres fases (filtros duros → puntuación ponderada → veredicto) sobre cuatro técnicas y un catálogo de cultivos | Arranca con la **pregunta puerta** (¿ya sabes qué sembrar?) y según el modo recorre 5 o 6 pasos: zona y agua con su tratamiento, lugar y área, luz, altura libre, presupuesto y dedicación, cultivos. Recibe el veredicto en tres niveles con 2–3 razones generadas |
| **2. Acompañamiento diario** | Genera y reordena tareas a partir de la etapa del cultivo, la temperatura declarada y el perfil de agua | "Hoy": 3–5 tareas de 5 minutos, alerta de calor, medidor y semáforo accesible al registrar pH y temperatura |
| **3. Diagnóstico** | Árbol de síntomas con causa probable y nivel de confianza; escalera hacia la foto y hacia el especialista | Responde dónde, cómo y cuánto tiempo; recibe qué hacer **en orden**, con la medición primero antes que la compra |
| **4. Impacto** | Acumula cosechas, litros y km evitados; los compara con la compra en supermercado | Registro de cosecha → métricas visibles → base del argumento de retención |

Cuatro flujos end-to-end recorren la app: **A** primer uso (registro → agua → wizard → veredicto → materiales → plan), **B** día a día (tarea → medición → semáforo → sugerencia), **C** algo va mal (síntomas → causa → foto → alta al plan), **D** cosecha (registro → impacto actualizado).

**Entradas del algoritmo (10 variables).** Modo A/B/C, cultivos, lugar, área, altura libre, horas de sol (y si hay sombra de tarde), presupuesto, dedicación, dureza y pH por zona, y fuente/tratamiento del agua. El lugar define el **ajuste de calor**: interior anula el estrés térmico, patio y azotea castigan los sistemas de película delgada de agua. La variable de agua define la **dureza efectiva** que consume el eje de sarro: la misma entrada produce otro veredicto si la casa usa cisterna de lluvia, acidifica u ósmosis inversa — y, si el agua buena es estacional, el resultado cambia con el mes.

**Salida:** `{ óptima, posibles[], descartadas[], cultivos_por_técnica{}, razones[], confianza, franja }`. Las razones se generan de los gatilladores (filtro duro disparado, eje dominante, mitigación por tratamiento), no de textos fijos por pantalla; cada descarte distingue motivo **duro** de **blando** y trae su "¿y si…?" cuando existe.

**Home de cultivos (V17).** Quinta pestaña de la barra: grid del catálogo filtrable por temporada del mes, dificultad, compatibilidad con el sistema recomendado y tolerancia al calor. Es la contracara del Modo B —quien entra sin saber qué sembrar recibe la lista como resultado— y la pantalla donde el catálogo calibrado se hace visible.

### 3.2 Evidencia de metodología de diseño (Design Thinking)

| Fase | Qué hizo el equipo | Entregable verificable |
|---|---|---|
| **Empatizar** | Cuestionario propio a 39 personas (27-nov-2026, 18 preguntas) y sesiones de observación en viviendas del equipo | Instrumento y resultados agregados (Anexo C) |
| **Definir** | Tres causas raíz (§2.2) y un buyer persona compuesto —"Daniela", 29 años, departamento con balcón de 1 m², quiere lechuga, cilantro y chile, no tiene tiempo ni conocimiento— | `especificacion-de-la-interfaz` §6; nota: el perfil es compuesto y no corresponde a una persona real |
| **Idear** | Sesiones de lluvia de ideas; descarte explícito de alternativas: catálogo de plantas sin acompañamiento, app con sensores IoT, marketplace de insumos | Actas de sesión y decisión de alcance registrada |
| **Prototipar** | Especificación de 16 vistas con estados vacíos, de error, sin conexión y de confianza baja; sistema visual completo; prototipo navegable en PWA estática | Vistas V1–V11 y V17 funcionales, con el motor de decisión implementado en `js/motor.js` sobre datos ilustrativos |
| **Probar** | Recorrido de los cuatro flujos y de los casos de prueba del algoritmo, ahora automatizados; prueba con usuarios y validación agronómica previstas en el piloto (§5.2) | Plan de verificación (§4.5) y 52 pruebas en CI |

### 3.3 Innovación tecnológica

La innovación no es la hidroponía: es **obligar a la técnica a pasar por el filtro de la península antes de llegar a tus manos**. Siete componentes, ordenados por peso técnico:

1. **Variables locales con peso propio.** Calor y sarro suman 40 % de la ponderación combinada, no son notas al pie de una guía templada.
2. **Agua como estrategia, no como destino.** El sistema entiende qué haces con tu agua y recalcula: la torre descartada en abril vuelve a ser la recomendada en julio cuando la cisterna se llenó de lluvia. La estacionalidad del veredicto es un caso raro de recomendación con fecha de vencimiento.
3. **Punto de inflexión doble.** Funciona en ambos sentidos: quien sabe qué sembrar recibe el sistema, y quien no sabe recibe primero el sistema y **el cultivo es el resultado**. La misma inversión gobierna el diagnóstico: del síntoma a la causa.
4. **Veredicto explicable en tres niveles.** En lugar de una receta caja-negra, una decisión transparentable que enseña a elegir, con razones generadas de las respuestas del usuario y no escritas a mano.
5. **Motor de diagnóstico con escalera de evidencia.** Causa probable calibrada localmente (clorosis férrica bloqueada por pH 7.6, pudrición por temperatura de solución, puntas quemadas por exceso de nutriente en agua dura), con tres niveles de confianza, acciones siempre iniciadas por medir antes que gastar, y una salida diseñada hacia el vivero o el centro de extensión cuando la certeza cae. La foto entra como segundo testigo, no como oráculo.
6. **Kit híbrido, no máquina.** Se imprime en 3D solo donde la impresión aporta funcionalidad —canastillas, tapas, colectores, collarines— sobre botes de purificadora, PVC de obra y cubos reciclados: 2–3× más barato que un kit importado, grado alimenticio exigido únicamente donde toca solución, y piezas individuales (no conjuntos obvios) protegibles como Diseño Industrial.
7. **Activo de datos regional.** Perfiles de agua por zona, ventanas de siembra del calendario sureño, matriz cultivo×técnica calibrada y árbol de síntomas de agua dura: información que no existe en ninguna app genérica en español y que se realimenta medición a medición.

**Nivel de madurez tecnológica.** Siguiendo la escala de niveles de readiness tecnológico: **TRL 4** en el núcleo —el motor de decisión y el árbol de diagnóstico están implementados en el prototipo sobre calibración ilustrativa, con 16 casos de prueba automatizados en CI, y la interfaz corre como PWA navegable— y **TRL 3** en las dos capacidades dependientes de terceros: el diagnóstico por imagen y los perfiles de agua finos por zona. El diseño reduce esa exposición deliberadamente: la aplicación funciona sin foto y con el usuario midiendo su propia agua.

**Vinculación con propiedad industrial.** La tabla completa está en el Anexo A.3: derechos de autor del código y la documentación (INDAUTOR, inmediato); marca en Clases 09 y 42 (búsqueda de disponibilidad en SASI como prerrequisito); Diseño Industrial por pieza impresa clave, condicionado a pedido real; modelo de utilidad descartado por ahora; y **secreto industrial sobre ponderaciones, matriz y árbol de causas** — el contenido que constituye la ventaja real y que no se publica.

### 3.4 Arquitectura propuesta

Se propone un **sistema cliente–servidor monolítico modular con arquitectura limpia**. La decisión estructural central es esta: **el dominio (entidades y reglas de decisión) no conoce la red**. Por eso el mismo núcleo puede instanciarse dentro del navegador —modo autónomo, cero conectividad— o dentro del servicio —modo plataforma, cuentas y paneles institucionales—. Lo offline-first no es una fase del proyecto ni una limitación del prototipo: es una **propiedad de la arquitectura**, garantizada por la regla de dependencia.

```mermaid
flowchart TB
    subgraph CLIENTE["Cliente — PWA (mismo artefacto en ambos modos)"]
      direction TB
      UI["Capa de presentación<br/>Vistas V1–V16 · navegación · estados"]
      APP["Capa de aplicación<br/>Casos de uso: Onboarding · RecomendarTecnica ·<br/>GenerarPlan · Diagnosticar · RegistrarMedicion · CalcularImpacto"]
      DOM["<b>Capa de dominio (puro, sin dependencias externas)</b><br/>Entidades: Técnica, Cultivo, PerfilAgua, Medicion, Sintoma, Causa, PlanTarea<br/>Reglas: filtros duros · puntuación · veredicto · generador de razones · árbol de diagnóstico"]
      UI --> APP --> DOM
      DOM -. implementa .-> PU
      PU["Puertos<br/>RepositorioConocimiento · RepositorioMediciones ·<br/>ServicioClima · MotorVision · Sincronizacion"]
    end
    subgraph ADAPT["Adaptadores de infraestructura"]
      IDB[("IndexedDB<br/>perfil, mediciones, plan<br/>(persistencia local)")]
      API["REST API FastAPI<br/>cuentas · contenido actualizado ·<br/>panel institucional"]
      PG[("PostgreSQL<br/>usuarios, zonas, perfiles de agua,<br/>mediciones, casos cerrados")]
      WX["Servicio meteorológico externo"]
      VIS["Modelo de visión<br/>diagnóstico por foto"]
    end
    PU --> IDB
    PU -->|solo con señal| API
    API --> PG
    API --> WX
    API --> VIS
```

| Capa | Decisión | Justificación técnica |
|---|---|---|
| **Dominio** | Núcleo sin dependencias de I/O —hoy `js/motor.js` en JavaScript plano, portable a TypeScript sin reescribir lógica— con motor de selección de 3 fases y árbol de diagnóstico como funciones puras sobre un `RepositorioConocimiento` | Determinismo y testabilidad: los 16 casos de prueba del algoritmo se ejecutan sin navegador ni red. Es el activo protegido como secreto industrial |
| **Aplicación** | Casos de uso orquestadores, con cola de salida para escrituras diferidas | Permite que el usuario complete el día sin señal y que la sincronización sea un evento posterior, no un requisito |
| **Presentación** | **PWA** instalable, HTML/CSS/JS sin dependencias pesadas, service worker con caché del *app shell* y arranque en cascada; responsive móvil primero (390 px) con barra lateral en escritorio | Una sola base de código para todos los teléfonos, sin tienda de aplicaciones, sin suscripción, usable en gama baja. El prototipo actual ya opera así |
| **Persistencia local** | IndexedDB (vía capa fina sobre `IDBFactory`) para perfil, mediciones, tareas y casos de diagnóstico | Cumple la promesa de privacidad por diseño: los datos personales no salen del dispositivo salvo consentimiento explícito |
| **Servicio** | **FastAPI (Python)** en un **monolito modular** con los mismos seis módulos de dominio: perfiles, diseño, cuidado, diagnóstico, impacto, notificaciones | Un equipo de seis y un periodo corto no justifican microservicios: costos operativos y de coordinación altos, superficie de fallo mayor. Los límites internos de módulo permiten extraer un servicio cuando haya carga real |
| **Base de datos** | **PostgreSQL** relacional (usuarios, zonas, perfiles de agua, cultivos, técnicas, mediciones, diagnósticos cerrados) | El modelo es relacional por naturaleza (matriz cultivo×técnica, perfiles por zona) y las consultas del panel institucional son agregaciones |
| **Contenido** | Base de conocimiento versionada, servida como paquete firmado con marca de versión y caducidad | Es el mecanismo por el que la app offline recibe calibraciones nuevas sin actualizar el código |
| **Foto e IA** | Servicio externo de visión, detrás de cuota y solo en confianza media/baja | Costo marginal controlado, y el fallback determinista ya existe: sin red o sin modelo, el árbol de síntomas responde igual |
| **Clima** | API pública de pronóstico (CONAGUA/open data o proveedor equivalente) con degradación elegante | Ajusta tareas al día; si falla, la app usa el clima declarado por el usuario |
| **Notificaciones** | Web Push; correo solo opcional | No se depende de un tercero de mensajería pagada |

**Decisiones que podrían parecer obvias y no lo son.** (a) React no es un requisito: el dominio es portable y la migración de la vista es incremental. (b) No se usa IoT ni sensores: la superficie de fallo de un dispositivo electrónico en un patio con 45 °C y sin soporte técnico supera su beneficio. (c) La nube es **opcional en el modo mínimo**: el servidor existe para cuentas, sincronización multi-dispositivo, contenido fresco y panel institucional, no para que la app funcione.

### 3.5 Metodología de desarrollo

**Scrum ligero adaptado a un equipo estudiantil de seis integrantes y a un calendario de entrega corto**, con sprints de una semana y tablero en GitHub Projects:

- **Roles.** Product owner (producto y comunicación), Scrum master implícito en el PO, un responsable por módulo de arquitectura y un rol de apoyo cruzado; bitácora individual por integrante como evidencia de contribución (§7).
- **Ceremonias.** Planeación al inicio del sprint con definición de *hecho* (*definition of done*) por historia; reunión diaria de 10 minutos; revisión al cierre con demostración grabada; retrospectiva con acciones.
- **Control de versiones y calidad.** Ramas por rama de trabajo y *pull request* obligatorio con revisión entre integrantes antes de fusionar a `main`; **integración continua en GitHub Actions** con tres trabajos —contratos de contenido y enlaces, accesibilidad, y publicación— descritos en §3.6; el prototipo se publica automáticamente a GitHub Pages en cada fusión a `main`, de modo que siempre existe una URL demostrable.
- **Registro de evidencia.** Cada sprint cierra con un hito verificable: especificación, vistas funcionales, casos de prueba en verde o kit modelado. El histórico de commits y las ejecuciones de CI quedan públicos en el repositorio como evidencia de proceso.

### 3.6 Calidad, accesibilidad y seguridad

| Práctica | Herramienta | Estado en el repositorio |
|---|---|---|
| **Casos de prueba del algoritmo** (A1–C3 de selección y D1–D4 de diagnóstico, con el control "misma agua, otro mes" y el control "agua blanda → otra causa") | `node:test` sobre `js/motor.js` — 18 pruebas | ✅ corriendo en CI (`calidad › dominio`) |
| Contratos del contenido calibrado (16 cultivos con categoría, ventana y matriz; 4 técnicas con perfil completo; pesos que suman 1; tratamientos con su letra chica) | `node:test` sobre `js/data.js` — 13 pruebas | ✅ corriendo en CI |
| Integridad de enlaces internos y del *app shell* cacheado | `node:test` contrastando contra el índice de git — 4 pruebas | ✅ corriendo en CI |
| Accesibilidad: contraste AA calculado sobre la paleta, semáforo con patrón triple, `aria-label` en controles de ícono, zoom no bloqueado, regiones semánticas | `node:test` (`tests/accesibilidad.test.mjs`) — 7 pruebas | ✅ corriendo en CI (`calidad › accesibilidad`) |
| Humo de vistas: las 17 rutas renderizan sin error y el veredicto muestra los tres niveles | `node:test` con DOM mínimo — 10 pruebas | ✅ corriendo en CI |
| Validación de marcado y de enlaces del sitio | `html-validate`, `linkinator` | ✅ corriendo en CI |
| Escaneo automatizado con `axe-core` sobre las vistas renderizadas | `pa11y-ci` o `@axe-core/playwright` | 🔜 Sprint 3 (complementa, no reemplaza la autoevaluación documentada) |
| Pruebas de flujo de usuario (Flujos A, B, C y D) en navegador real | Playwright | 🔜 Sprint 3 |
| Presupuestos de desempeño y de PWA (modo sin conexión medido) | Lighthouse CI | 🔜 Sprint 4 |
| Persistencia local | IndexedDB | 🔴 No implementada: el prototipo es de sesión y no conserva datos al recargar, como advierte el propio aviso de la app |
| Privacidad por diseño | Minimización (perfil, zona, agua), aviso en V1 con consentimiento, LFPDPPP | Criterio de aceptación de las vistas de captura |
| Seguridad | HTTPS obligatorio, sin credenciales en el cliente, cuota por usuario en el servicio de visión | Revisión en *pull request* |
| Nota de contención agronómica | Aviso "orienta, no reemplaza a una persona experta" en diagnóstico y nutrientes | Criterio de aceptación de V5, V9 y V11 |

**Total: 52 pruebas en verde en cada *pull request*** (ver pestaña Actions del repositorio).
La columna ✅ es verificable en las ejecuciones; 🔜 y 🔴 son compromiso de ingeniería y declaración de límite, no evidencia actual.

---

## 4. Análisis de factibilidad técnica

### 4.1 Madurez por componente

| Componente | Madurez de la tecnología | Riesgo técnico | Factibilidad |
|---|---|---|---|
| Motor de selección y veredicto | Algoritmo determinista sobre datos calibrados: sin dependencias exóticas | Medio, y es de **contenido**, no de software | **Alta**: ya especificado en tres fases con pseudocódigo y casos de prueba |
| Motor de diagnóstico por síntomas | Árbol de reglas clásico | Medio: cobertura de combinaciones | **Alta**: flujo navegable; la ampliación de reglas es trabajo de contenido |
| PWA offline-first | Estándares maduros (service worker, Cache API, IndexedDB, Web App Manifest) | Bajo | **Alta**: ya demostrado en el prototipo |
| Perfiles de agua por zona | Datos públicos de CONAGUA/INEGI/JMIA + medición propia | **Alto**: falta alcalinidad (KH) por zona, de la que depende el consumo de ácido | **Media**: se degrada con entrada manual por tiras reactivas |
| Diagnóstico por foto | Modelos de visión públicos y APIs comerciales maduras en términos generales, **no** para el caso específico de deficiencias nutricionales por agua dura | **Alto**: precisión no validada en nuestro dominio | **Condicionada**: se entrega como función opcional detrás de un respaldo determinista |
| Notificaciones y clima | APIs estándar | Bajo | **Alta** |
| Kit híbrido impreso en 3D | Impresión FDM con PETG y ASA | Medio: certificado de grado alimenticio del filamento, fluencia a 40–45 °C al sol | **Alta**: tres kits modelados; dos con rediseños identificados |

**Lectura honesta de la viabilidad.** Ninguna función esencial del producto depende de una tecnología que hoy no exista o no sea alcanzable: la recomendación, el plan de tareas y el diagnóstico por síntomas funcionan con componentes de madurez alta y con datos que el usuario puede aportar manualmente. Las dos áreas de incertidumbre —agua por zona y foto— están deliberadamente en el borde del sistema, no en el centro, de modo que su fracaso degrada la experiencia sin invalidar la promesa de valor.

### 4.2 Evidencia técnica ya construida

- **Prototipo navegable V1–V11 y V17** en PWA estática, instalable, con service worker y modo sin conexión demostrable; los flujos A, B, C y D son transitables de punta a punta.
- **Motor de decisión implementado y probado**: filtros duros, puntuación con pesos por modo, veredicto de tres niveles con razones generadas por gatillador, agua como variable estacional y diagnóstico que consume el contexto del perfil y de la última medición. Los **16 casos de prueba** de la especificación (12 de selección, 4 de diagnóstico) corren automatizados en CI, incluidos los dos controles que prueban que la calibración importa: misma entrada con agua blanda da otra causa, y la torre descartada en abril sube a la recomendación en julio con la cisterna llena.
- **Catálogo de 22 cultivos** con ventanas de siembra de la región y matriz de compatibilidad con las cuatro técnicas.
- **Tres kits modelados** con fuente paramétrica OpenSCAD, STL por pieza y ensamble STEP, más la especificación de diseño del cuarto kit; hallazgos de rediseño documentados (colector NFT desmontable y luces ≥3 mm contra el sarro, plato-ducha de torre Ø8 desmontable, estándar único de canastilla Ø50).
- **Plan de validación empírica** en curso: azotea de prueba contra maceta de control, midiendo temperatura de sustrato y de solución al mediodía.
- **Sistema visual y accesibilidad** definidos y verificados en CI: paleta con ratio de contraste calculado (todos los pares de texto ≥ 4.5:1), semáforo con patrón triple, zoom no bloqueado, `aria-label` en controles de ícono y estados obligatorios por vista.

### 4.3 Riesgos y mitigaciones

| Riesgo | Prob. | Impacto | Mitigación |
|---|---|---|---|
| Recomendación agronómica incorrecta (dosis, pH) | Media | Alto: daña el cultivo y la confianza | Base de conocimiento con fuente citada, revisión con persona especialista, recomendaciones conservadoras y aviso de verificación obligatorio |
| Diagnóstico por foto impreciso | Alta | Medio | Comenzar por síntomas; la foto es segundo testigo con etiqueta de confianza; medición de error contra criterio experto en el piloto |
| Faltan datos confiables de agua por zona (KH) | Media | Medio | Entrada manual con tiras reactivas; perfiles con fuente citada; muestreo en el piloto |
| Abandono del usuario | Media | Alto: es el problema que pretendemos resolver | Tareas de 5 minutos, progreso visible, diagnóstico temprano, alerta de calor del día |
| El contenido del motor es extraíble del paquete distribuible | **Alta** | Medio | Aceptado por diseño: el valor protegible es el **contenido vivo** (perfiles por zona, matriz, árbol realimentado) servido versionado y fechado, no la expresión del código; depósito INDAUTOR, marca y Diseño Industrial por pieza como capas adicionales. Ver §8 Anexo A.3 |
| Carga de trabajo del equipo en periodo académico | Media | Medio | Alcance mínimo demostrable, división por módulos, sprints cortos con entregables verificables y CI que detecta regresiones |
| Costo de la capa de IA | Baja | Bajo | Uso acotado a la foto, cuota en el plan gratuito, respaldo determinista |
| Endurecimiento prematuro del precio del kit | Media | Medio | Rangos estimados con validación documental: cotización local formal del BOM antes del piloto |

### 4.4 Recursos

Infraestructura sin costo para el alcance actual: GitHub Pages para el cliente, un contenedor pequeño y PostgreSQL administrado en nivel gratuito para el piloto, y consumo por llamada del servicio de visión limitado por cuota. El recurso dominante es el tiempo del equipo y la validación con una persona especialista en agronomía, que se prevé obtenga por vía institucional (UADY, CICIMEX o programa municipal), no por contratación.

### 4.5 Plan de verificación

El algoritmo ya está descrito como 16 casos de prueba con entrada y salida esperadas: 12 de selección (incluyendo el empate, la relajación de filtros, la mezcla imposible de cultivos y los tres escenarios de agua estacional) y 4 de diagnóstico (clorosis férrica con agua dura **contra su control con agua blanda**, pudrición con temperatura registrada, salida de confianza baja sin invención de causa y modulación del tiempo). El motor vive hoy en `js/motor.js`, separado de la vista, de modo que esos casos ya se ejecutan sin navegador; al migrar a TypeScript se conservan como suite de regresión del dominio.

Lo que **ya** se verifica hoy en cada *pull request* son **52 pruebas** en total, además de `html-validate` y `linkinator` sobre el sitio: **18** del algoritmo (cubren los 16 casos de la especificación), **13** de contrato del contenido calibrado (catálogo, perfiles de agua con su coherencia sarro↔dureza, bandas ordenadas del semáforo, pesos que suman uno, letra chica de cada tratamiento), **10** de humo de vistas (las 17 rutas renderizan y el veredicto entrega los tres niveles), **7** de accesibilidad —incluido el cálculo del ratio de contraste de la paleta y la verificación de que ningún estado se comunica solo con color— y **4** de integridad del repositorio y del *app shell* cacheado. A ello se suma el recorrido manual del modo sin conexión en V7 y V10, que es donde la promesa offline se juega.

---

## 5. Impacto sostenible y mercado

### 5.1 Validación con usuarios

Además del cuestionario a 39 personas (§2.1), el equipo realizó entrevistas exploratorias con el objetivo de entender el abandono, no el interés.

> **[PENDIENTE DEL EQUIPO — cerrar antes del PDF]:** resultados reales de las entrevistas a profundidad: cuántas fueron, con quién, qué patrones se repitieron sobre intentos previos, herramientas usadas y disposición a pagar. No se incluyen hallazgos que no estén respaldados por la transcripción.

La buyer persona "Daniela" es un **perfil compuesto** derivado de esas conversaciones y de la encuesta; no es una persona real ni corresponde a ninguna integrante del equipo con ese nombre.

### 5.2 Impacto en las tres esferas e indicadores

Las cifras de la interfaz (kg, litros, km) son datos ilustrativos del prototipo. Los indicadores siguientes se plantean como **hipótesis medibles en el piloto**, con metas propuestas por el equipo a confirmar:

| Esfera | Indicador | Meta del piloto | Cómo se mide |
|---|---|---|---|
| **Social** | Hogares que logran primera cosecha sin abandonar | ≥ 60 % de 25 hogares | Registro de cosecha + encuesta de cierre (referente: 36 % de abandono autodreportado en la encuesta) |
| **Social** | Retención de uso a 4 semanas | ≥ 40 % de usuarios activos | Analítica local del registro de tareas |
| **Ambiental** | Agua por kg producido frente al cultivo en tierra | Reducción ≥ 50 % | Medición propia: azotea de prueba vs maceta de control, con registro de litros |
| **Ambiental** | Material reutilizado por kit | ≥ 60 % del costo del SKU reciclado | BOM por SKU |
| **Ambiental** | Transporte evitado | km estimados por kg cosechado | Encuesta de compra previa vs. cosecha registrada |
| **Económica** | Costo llave en mano del kit híbrido | $500–650 (DWC) · $300–500 (sub) | Cotización local del BOM, pendiente de firma |
| **Económica** | Ingreso recurrente por hogar premium | $39 MXN/mes · conversión objetivo 15 % | Suscripción |
| **Técnica** | Diagnóstico coincidente con criterio experto | ≥ 70 % en los casos con confianza alta o media | Comparación ciega con revisión de especialista |
| **Técnica** | Suite de algoritmo, contenido y accesibilidad en verde | 52/52 en cada *pull request* | GitHub Actions (`calidad`) |

La contribución social más relevante no aparece en estos indicadores: es la **transferencia de criterio**. Como la app explica el porqué de cada decisión en tres niveles, un usuario que abandona Raíz Fresca conserva la capacidad de diagnosticar su agua y su calor; el objetivo educativo es medible con una prueba corta de comprensión al cierre del piloto.

### 5.3 Mercado objetivo

Segmento principal: **hogares urbanos y periurbanos de Mérida y su zona conurbada, con 0.5–4 m² disponibles, presupuesto inicial menor a $1,000 MXN y sin experiencia previa**. La encuesta refleja ese perfil estructural: 56 % vive en casa, 44 % en departamento o cuarto compartido; el espacio disponible es patio (46 %), solo interior (23 %), balcón (18 %) y azotea (10 %), y el 77 % compra verduras de hoja o hierbas al menos una vez por semana.

Segmentos secundarios, de distribución y no de adquisición: **escuelas y programas municipales de agricultura urbana** (panel V16, un adulto acompaña a 25 estudiantes con la misma guía) y **viveros y centros de extensión** como red de validación del diagnóstico.

### 5.4 Modelo de negocio y factibilidad de mercado (Canvas)

| Bloque | Contenido |
|---|---|
| **Segmentos** | Hogares sin experiencia con poco espacio (principal); escuelas, municipios y programas de agricultura urbana (secundario); viveros como aliados de derivación |
| **Propuesta de valor** | Cultivar en casa sin ser experto ni comprar sensores, con recomendaciones adaptadas al agua y al calor del sureste **y explicadas** |
| **Canales** | Adquisición por redes sociales y YouTube —los dos canales que la propia encuesta reporta como dominantes (54 % y 51 %)—, demostración del prototipo en línea, viveros y ferias; distribución institucional por convenio |
| **Relación** | Autoservicio guiado, con comunidad de cultivadores y verificación experta en el diagnóstico |
| **Fuentes de ingreso** | Freemium: plan gratuito (diseño guiado, plan de cuidado básico, 3 diagnósticos por mes) + **premium $39 MXN/mes** (diagnósticos por foto, métricas detalladas, planes por temporada); venta de kits híbridos y de hojas de compras; licencias institucionales |
| **Recursos clave** | Contenido calibrado por zona, motor de decisión, comunidad de validación, prototipo PWA |
| **Actividades clave** | Levantar perfiles de agua, validar recomendaciones con especialista, desarrollar y operar la app, producir y probar kits |
| **Socios** | UADY/CICIMEX, municipios, viveros, proveedores de materiales, Fab Labs y talleres de impresión 3D locales |
| **Estructura de costos** | Impresión e insumos del kit, hosting mínimo, consumo por llamada del servicio de visión, tiempo del equipo y validación técnica |

**Justificación del precio con los datos del mercado.** El precio del kit híbrido se cruza directamente con la disposición a pagar declarada:

| Kit (SKU híbrido llave en mano) | Precio | % de encuestados cuya disposición lo cubre |
|---|---|---|
| Subirrigación | $300–500 | **82 %** |
| Raíz flotante (DWC) | $500–650 | ~64–70 % |
| Torre | $850–1,050 | ~15–20 % |
| NFT | $950–1,150 | ~15 % |

De esto se sigue una consecuencia de diseño y no solo de negocio: **el filtro duro que excluye NFT y torre con presupuestos menores de $300 es coherente con lo que dice el mercado**, y el SKU reciclado ($250–350) no es una concesión simbólica sino la puerta de entrada del 18 % que no alcanza la banda media. El plan premium se fija en **$39 MXN/mes** porque la banda modal de disposición mensual es $31–60 (33 %) y se mantiene por debajo de la barrera psicológica de $50; el 21 % que no pagaría nada queda cubierto por el plan gratuito, que es a su vez el embudo del premium y la vía de adquisición de licencias institucionales.

### 5.5 Análisis FODA

| | Positivo | Negativo |
|---|---|---|
| **Interno** | **Fortalezas:** problema medido con encuesta propia; diferenciador claro frente a apps dependientes de sensores; prototipo navegable y algoritmo especificado con casos de prueba; kit 2–3× más barato que el importado; equipo que pertenece al segmento; costo de operación casi nulo | **Debilidades:** recomendaciones agronómicas pendientes de validación experta; perfiles de agua por zona incompletos (falta alcalinidad); muestra pequeña y concentrada en 18–24 años, levantada en una sesión; el motor viaja en el paquete del cliente y es extraíble; equipo sin experiencia comercial ni manufactura |
| **Externo** | **Oportunidades:** calor extremo creciente que hace obsoletas las guías genéricas; programas municipales y escolares de agricultura urbana; 82 % con sarro visible = dolor cotidiano reconocido; 62 % conoce la hidroponía pero no sabe cómo empezar; canales de adquisición identificados por la encuesta | **Amenazas:** apps generales que incorporen adaptación regional o visión artificial; consejos erróneos que dañen cultivos y erosionen la confianza; abandono del usuario; kits importados que bajen de precio; dependencia de filamentos certificados |

### 5.6 Alcance regional

El piloto se limita a hogares de Mérida y su zona conurbada. La estructura es replicable al corredor Yucatán–Campeche–Chiapas sin cambios de código: lo que se sustituye son los **datos por zona** (perfil de agua, ventanas de siembra, causas frecuentes), que es precisamente la forma en que el producto acumula ventaja donde un competidor genérico no puede seguirla.

---

## 6. Plan de proyecto y roadmap

### 6.1 Alcance mínimo entregable (lo que se demuestra en esta convocatoria)

Prototipo navegable de V1 a V11 más la home de cultivos (V17), con los cuatro flujos transitables y el **motor de decisión implementado sobre calibración ilustrativa**, con sus 16 casos de prueba corriendo en CI; catálogo de 16 cultivos de demostración (el validado de 22 es acervo interno), sistema visual accesible y PWA instalable publicada en línea. **El diagnóstico por foto (V12) y las métricas de impacto (V13) se presentan como maqueta identificada como tal**, con la declaración explícita de que no constituyen funciones implementadas.

### 6.2 Sprints cerradas hasta la entrega

| Periodo | Sprint | Entregables verificables |
|---|---|---|
| 20–29 nov | **S1 · Descubrimiento y definición** | Desglose de la convocatoria y de los criterios de evaluación, cuestionario y aplicación a 39 personas, tres causas raíz, buyer persona, especificación de interfaz V1–V16, sistema visual |
| 30 nov–3 dic | **S2 · Ingeniería del producto** | Prototipo navegable V1–V11 + home de cultivos V17, **motor de decisión implementado** (`js/motor.js`) con agua estacional y diagnóstico por contexto, catálogo de 16 cultivos de demostración, tres kits modelados con STL/STEP, anexo de propiedad industrial, repositorio con integración continua (52 pruebas) y publicación en Pages |
| 4 dic | **Entrega** | Propuesta escrita en PDF |
| 5–6 dic | — | Video pitch (3 minutos) |
| 7 dic | — | Presentación oral de 15 minutos con demostración del prototipo en línea |

*Nota de trazabilidad: el repositorio y las tuberías de CI se abrieron al inicio de la Sprint 2; el historial de commits corresponde al 3 de diciembre de 2026 y no se presentan como anteriores.*

### 6.3 Roadmap posterior (propuesta del equipo, sujeta a validación)

| Trimestre | Hito |
|---|---|
| **T1 2027** | Persistencia local (IndexedDB) y modo sin conexión verificado; suite de pruebas del motor en CI; cotización local del BOM; búsqueda de disponibilidad de marca; levantamiento de alcalinidad por zona; piloto con 25 hogares y maceta de control |
| **T2 2027** | Modelado del cuarto kit (subirrigación) y rediseños 🟡 de NFT y torre; convenios escolares o municipales; panel V16 en versión mínima; validación del diagnóstico con criterio experto |
| **2H 2027** | Diagnóstico por foto con dataset propio del piloto; plan premium; modelo híbrido de manufactura de kits con talleres locales; expansión a Campeche y Chiapas vía contenido regional |

---

## 7. Equipo

Seis estudiantes de la UADY residentes en Mérida, lo que permite sesiones presenciales y pruebas de campo en viviendas reales. Cada integrante tiene un módulo propio, un rol de apoyo y una bitácora individual de trabajo. En la presentación oral, **todos** deben poder explicar la arquitectura, el motor de recomendación y el modelo de negocio, sin importar su rol asignado.

| Integrante | Rol principal | Tareas realizadas en el proyecto | Apoyo |
|---|---|---|---|
| **Héctor Alejandro Castro Santeliz** | Producto y comunicación | Definición del alcance, redacción final de la propuesta, guion del video pitch y de la presentación oral, coordinación de sprints | Pruebas con usuarios |
| **Héctor Alejandro Barrera Carrillo** | Backend e integración | Especificación del algoritmo de selección y del motor de diagnóstico, modelo de datos (técnicas, cultivos, perfiles de agua), repositorio, integración continua y publicación | Despliegue |
| **Rubén Alejandro Pérez Zumarraga** | Motor de recomendación y diagnóstico | Casos de prueba del veredicto, árbol de síntomas y causas calibradas, tratamiento del agua como variable de decisión | Pruebas del motor |
| **Javier de Jesús Ortiz Mis** | Frontend | Implementación del prototipo navegable V1–V11, navegación, estados de error y de conexión, semáforo accesible | Maquetas |
| **José Antonio Polanco Oxté** | Diseño y experiencia | Sistema visual (paleta, tipografía, componentes), flujos de usuario, maquetas de alta fidelidad, identidad | Frontend |
| **Daniela Villarino Budip** | Calidad, investigación y datos | Diseño y aplicación de la encuesta, análisis de resultados, estado de la técnica y búsqueda en fuentes de propiedad industrial, plan de verificación, anexo de accesibilidad | Documentación |

Todos los integrantes son mayores de edad y residentes del estado de Yucatán.

---

## 8. Anexos

### Anexo A. Estado de la técnica y propiedad industrial

**A.1 Búsqueda en patentes (Google Patents, 3-dic-2026).** Términos: *hydroponic monitoring*, *nutrient solution control*, *plant disease image diagnosis*, *home hydroponic system*. Documentos revisados y su relación con el proyecto:

| Documento | Objeto | Relación con Raíz Fresca |
|---|---|---|
| US9603316B1 | Monitoreo y control de entornos hidropónicos de interior | Requiere dispositivo instrumentado; no cubre el caso sin sensores |
| US20130067814A1 | Sistema hidropónico modular con contenedores reciclados en columna vertical | Anterior cercano en el **aspecto físico**; nuestro diferencial es la mediación digital y la calibración regional, no el contenedor |
| US11825784B1 | Automatización hidropónica con IA en arquitectura IoT–niebla | Confirma que el campo se asume instrumentado y en la nube: lo que el proyecto rechaza deliberadamente |
| CN112464763A | Determinación de morfología radicular de cultivo hidropónico por procesamiento de imagen | Cubre visión sobre raíces; no el diagnóstico de causa por síntomas con agua dura |
| JPWO2001091540A1 | Dispositivo de diagnóstico del estado de crecimiento en cultivo en solución nutritiva | Diagnóstico por composición de solución mediante sondas: la vía que el proyecto no usa |
| WO2021005589A1 | Monitoreo automatizado de plantas y estrés | Ámbito agrícola extensivo, no doméstico |
| US20150149090A1 | Sistema de monitoreo de plantas con alertas calibradas por especie | Base para el patrón de alerta; no decide técnicas ni usa variables locales |
| US20200163295A1 | Sistema hidropónico de cultivo escalable con nebulización y aeración | Ingeniería de flujo; sin componente de decisión regional |
| US20240345052A1 | Sensor vestible para monitoreo de enfermedad y estrés vegetal | Hardware de sensing; no aplicable al segmento sin presupuesto |

**Lectura.** El arte patente concentra sus reivindicaciones en **adquisición y control con sensores**. No se encontró evidencia de un motor de decisión calibrado con dureza efectiva del agua y temperatura regional que opere sin instrumentación y explique su veredicto. Esto es una revisión de orientación realizada por el equipo y **no constituye un dictamen de libertad de operación**: la búsqueda formal ante IMPI/SIEMEX está programada junto con la solicitud de registro de marca.

**A.2 Búsqueda de marca.** Pendiente de ejecutar en SASI/IMPI para "Raíz Fresca" en Clases 09, 31 y 42; el término "fresca" es de uso frecuente en alimentos, por lo que la búsqueda de disponibilidad es prerrequisito a cualquier inversión de identidad.

**A.3 Matriz de protección.**

| Elemento | Mecanismo | Organismo | Cuándo |
|---|---|---|---|
| Código fuente y elementos gráficos de la interfaz | Derechos de autor (programa de cómputo) | INDAUTOR | Ya |
| Nombre e identidad | Registro de marca, Clases 09 y 42 (31 si se venden kits con insumos) | IMPI | Ya, tras búsqueda de disponibilidad |
| Piezas impresas del kit (repisa DWC, tapas y colector NFT, collarín-ducha de torre) | Diseño Industrial por pieza | IMPI | Al primer pedido real del kit |
| Ponderaciones, matriz cultivo×técnica, perfiles de agua y árbol de causas | **Secreto industrial** | Contratos y acuerdos de confidencialidad interno | Continuo |
| Modificación funcional del flujo de agua | Modelo de utilidad | IMPI | Descartado por ahora; solo ante copia real o licenciamiento |

### Anexo B. Diagramas, mockups y flujos

- **B.1** Diagrama de arquitectura (capas y adaptadores): §3.4, renderizado en el repositorio.
- **B.2** Secuencia de sincronización diferida:

```mermaid
sequenceDiagram
    participant U as Usuario
    participant P as PWA (dominio local)
    participant I as IndexedDB
    participant S as API FastAPI
    U->>P: Registra medición de pH (sin señal)
    P->>P: Semáforo y sugerencia (regla local)
    P->>I: Encola Medicion + estado de tareas
    Note over P,S: Sin dependencia de red en el camino crítico
    U->>P: Recuperó señal
    P->>S: Sincroniza cola (idempotente, con marca local)
    S->>S: Actualiza perfil de zona agregado
    S-->>P: Contenido calibrado versión n+1
    P->>I: Persiste snapshot firmado y fechado
```

- **B.3** Escalera de diagnóstico (Flujo C):

```mermaid
flowchart LR
    A["Síntoma<br/>dónde · cómo · cuánto tiempo"] --> B["Regla (S1|S2)<br/>+ contexto del perfil de agua"]
    B -->|confianza alta| C["Causa + 3 acciones en orden"]
    B -->|confianza media| D["Medir primero<br/>pH y temperatura"]
    B -->|confianza baja| E["Foto como segundo testigo"]
    E -->|sin coincidencia| F["Derivar a especialista<br/>con el caso ya armado"]
    C --> G["Alta al plan de tareas"]
    D --> G
    F --> H["Caso cerrado alimenta el<br/>activo regional de datos"]
    G --> H
```

- **B.4** Mockups y capturas: vistas V1–V11 funcionales y V12–V16 etiquetadas "Función planificada", disponibles en la URL pública del prototipo. Las cifras que se muestran (día 12, pH 7.2, 1.2 kg, 60 L) son **datos ilustrativos** del prototipo.
- **B.5** Modelos de kit: fuente paramétrica, STL por pieza y ensamble STEP. **No se publican en este repositorio** mientras esté pendiente la definición del registro de Diseño Industrial; se presentan en la presentación oral y se entregan a solicitud.

### Anexo C. Instrumentos

**C.1 Cuestionario (18 preguntas, Google Forms, 27-nov-2026).** Bloques: datos del hogar (edad, tipo de vivienda, espacio, integrantes), experiencia previa (¿has cultivado algo comestible?, ¿qué pasó?), compra y consumo de hoja fresca, interés y barreras, conocimiento de hidroponía, canales de información, uso de aplicaciones, agua (fuente y sarro observado) y disposición a pagar (inicial y mensual). El instrumento íntegro y los conteos por pregunta están en `docs/instrumento-encuesta.md`. Las respuestas individuales **no se publican**: el repositorio contiene únicamente resultados agregados, en coherencia con el principio de minimización de datos.

**C.2 Resultados agregados.** Ver la tabla del §2.1. Tamaño de muestra 39; las preguntas de opción múltiple permiten selección múltiple, por lo que los porcentajes de los bloques de causas, canales y fuentes de agua no suman 100 y se reportan sobre la base indicada en cada caso.

**C.3 Guion de entrevistas.** [Pendiente de adjuntar por el equipo junto con las notas de campo.]

### Anexo D. Declaración de uso de inteligencia artificial

| Herramienta | Propósito del uso | Responsable |
|---|---|---|
| Agentes de codificación con modelos de lenguaje (OpenCode con modelos Qwen y Claude) | Estructuración del documento, revisión de coherencia entre especificaciones, redacción de borradores, generación de diagramas y de tuberías de integración continua, y análisis agregado de la encuesta | Héctor Alejandro Barrera Carrillo |

Uso declarado y limitado a: apoyo en redacción y en verificación de consistencia documental. **Los datos de la encuesta y de las entrevistas provienen del trabajo del equipo**; ninguna cifra de impacto, costo o disposición a pagar fue generada por un modelo. Las decisiones técnicas y de arquitectura propuestas fueron revisadas y adoptadas por el equipo, que responde por ellas en la presentación oral.

Función de IA **dentro del producto**: exclusivamente el reconocimiento de problemas a partir de fotografías de plantas (V12), como capa opcional con nivel de confianza declarado y respaldo determinista cuando la confianza es baja. Esta función **está en diseño y no implementada**: en el prototipo se presenta como maqueta con resultado fijo.

### Anexo E. Fuentes consultadas

1. Convocatoria *Sureste Innova: Ingeniería para el Desarrollo Sostenible*, Proyecto Integrador 2026, Innovación y Desarrollo de Software del Sureste (IDSS), Mérida, 6 de noviembre de 2026.
2. INEGI. *Estudio de información integrada del acuífero cárstico, Península de Yucatán*. https://www.inegi.org.mx/app/biblioteca/ficha.html?upc=702825086886
3. CONAGUA / Gobierno de México. *Diagnóstico de calidad del agua de los acuíferos de la Península de Yucatán, 2012–2023*. https://www.gob.mx/cms/uploads/attachment/file/970255
4. UNAM, Laboratorio de Ingeniería y Procesos Costeros (Sisal). *Hidrogeología del acuífero kárstico de la Península de Yucatán: vulnerabilidad e intrusión salina*. https://lipc.unam.mx/hidrogeologia/
5. *La vulnerabilidad del acuífero kárstico de Yucatán*, Penumbral / Scientific Electronic Library Online, vol. 20, núm. 1, 2025. Incluye el Índice de Vulnerabilidad del Acuífero Kárstico Yucateco (IVAKY), referenciado a Aguilar Duarte et al. (2016). https://www.scielo.org.mx/pdf/peni/v20n1/1870-5766-peni-20-01-147.pdf
6. Naciones Unidas. *Objetivos de Desarrollo Sostenible* 2, 6, 12 y 13. Agenda 2030.
7. *Guía de Sistemas Hidropónicos para el Clima de Mérida* (documento base del proyecto, acervo del equipo).
8. Literatura técnica de manejo de solución nutritiva y pudrición de raíz: umbrales de temperatura y oxígeno disuelto en cultivo hidropónico (fuentes de divulgación especializada consultadas el 3 de diciembre de 2026). **[Verificar y sustituir por boletines de extensión universitaria antes de la entrega: cultivos hidropónicos, temperatura óptima de solución y control de *Pythium* — este punto está marcado como pendiente de validación agronómica en la especificación técnica]**
9. Google Patents: US9603316B1, US20130067814A1, US11825784B1, CN112464763A, JPWO2001091540A1, WO2021005589A1, US20150149090A1, US20200163295A1, US20240345052A1.
10. Fichas públicas de aplicaciones de hidroponía y monitoreo de plantas: Rise Gardens, Hydro Coach, Hydropeasy, Grow Journal (consultadas el 3 de diciembre de 2026).
11. Ley Federal de Protección a la Propiedad Industrial (México) y Ley Federal del Derecho de Autor; Ley Federal de Protección de Datos Personales en Posesión de los Particulares.
12. W3C. *Web Content Accessibility Guidelines* (WCAG) 2.1, nivel AA.
