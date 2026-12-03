# Raíz Fresca · La innovación

*One-pager ejecutivo — para convocatorias y lectura rápida. La evidencia completa
(especificación del algoritmo, kits con lista de materiales, catálogo de cultivos y diseño
del flujo wizard → veredicto) forma parte del acervo interno del proyecto mientras no se
resuelvan los trámites de propiedad industrial descritos en la especificación §1.6, y se
entrega a solicitud. Desarrollo del documento: [`../PROPUESTA.md`](../PROPUESTA.md).*

## Tesis

**La técnica no es nueva; lo nuevo es que la técnica tenga que pasar por el filtro de la península antes de llegar a tus manos.** Ninguna app ni guía de hidroponía doméstica decide con las dos variables que realmente gobiernan el sureste mexicano —el calor extremo y el agua dura con sarro—, y menos aún a partir de lo que un hogar ya tiene: un balcón de medio metro, un garrafón, una pecera vieja, una cisterna de agua de lluvia. Raíz Fresca no inventa la hidroponía: **inventa la mediación** entre la hidroponía y Mérida.

## Las 7 innovaciones

1. **Algoritmo calibrado con variables locales — y el agua como estrategia, no como destino.** Calor y sarro son ejes con peso propio de la recomendación (40 % combinado), no notas al pie de una guía templada. Y el sistema no asume el agua que te tocó: entiende qué haces con ella (cisterna, acidificación, RO) y recalcula — **la misma torre descartada en abril vuelve a ser la recomendada en julio, cuando la cisterna se llenó de lluvia** (spec §5.6, estacionalidad del veredicto).
2. **Punto de inflexión doble.** Casi todas las apps asumen que el usuario sabe qué sembrar. Raíz Fresca también funciona al revés: quien entra con "no sé qué sembrar" recibe primero el sistema correcto para su espacio y su agua, y **el cultivo es el resultado**, no el requisito (Modos A/B/C). Y la misma inversión gobierna lo que pasa **después** de sembrar: nadie llega con la causa, llega con el síntoma —"las hojas de arriba están amarillas"— y el sistema **remonta del síntoma a la causa**. Dos inversiones donde las apps genéricas solo hacen una: **del contexto al cultivo, y del síntoma a la causa.**
3. **Veredicto que explica, en tres niveles.** Óptimo / "puedes, pero…" (con el eje exacto donde perdió y los cultivos que daría) / "no puede aquí" (con motivo duro o blando y su "¿y si…?"): en lugar de una receta caja-negra, una decisión transparentable que **enseña a elegir** — con las razones generadas de las respuestas, nunca escritas a mano. El mismo contrato aplica al diagnóstico: **causa probable + confianza declarada (alta / media / baja) + acciones en orden**, y la salida honesta cuando la confianza cae. La confianza baja no es un fallo del sistema: es una de sus salidas diseñadas.
4. **Kit híbrido, no máquina.** La innovación física no es imprimirlo todo sino decidir **qué vale la pena imprimir**: canastillas, tapas, colectores y collarines sobre botes de purificadora, PVC de obra y cubos reciclados. Resultado: 2–3× más barato que cualquier kit hidropónico importado, grado alimenticio exigido solo donde toca agua, y piezas individuales —no conjuntos obvios— protegibles como Diseño Industrial.
5. **Sin sensores, sin nube.** A contracorriente de la hidroponía "inteligente" (IoT, WiFi, suscripción): una PWA offline-first donde el conocimiento vive en el contenido calibrado y en las manos del usuario. **Nada del motor de decisión —ni la selección de técnica ni el árbol de síntomas— saca una petición del teléfono.** Cero dependencia de señal en la azotea, cero fragilidad electrónica, superficie de fallo casi nula — y por eso mismo, escalable a escuelas y municipios con presupuesto de papelería.
6. **El activo de datos regional.** Perfiles de agua por zona, ventanas de siembra del calendario sureño, matriz cultivo×técnica calibrada localmente, métodos de tratamiento con su letra chica (el "agua reposada" que no ablanda; el EDDHA que convive con pH 7.6) y árbol de síntomas típicos de agua dura. Información que no existe en ninguna app genérica en español, acumulable medición a medición — el corazón del secreto industrial del proyecto.
7. **Del síntoma a la causa, y de ahí a una mano experta.** Cuando algo sale mal, la respuesta no es una receta universal ni un oráculo que finge saber. Es una **escalera de evidencia**: el síntoma contado en lenguaje llano en tres preguntas (dónde / cómo / cuánto tiempo) → **la causa probable calibrada para el sureste** (clorosis férrica bloqueada por pH 7.6, pudrición de raíz por temperatura de la solución, puntas quemadas por exceso de nutriente en agua dura) → y **la foto como segundo testigo** cuando la confianza del árbol cae: análisis por imagen previsto en el producto, con su propia etiqueta de certeza y sus acciones en orden. La escalera termina donde termina el conocimiento del sistema —vivero, centro de extensión, panel municipal— y eso es diseño, no derrota: en una región con cobertura técnica escasa, la innovación útil no es un modelo que lo sabe todo, es **saber cuándo hay que preguntar, a quién, y llegar con la pregunta bien hecha**. Cada caso cerrado alimenta el activo del punto 6 (V11–V12, Flujo C; spec §5.7; `js/data.js: diag` y `diagFoto`, `js/motor.js: diagnosticar()`).

## Tipo de innovación

**Innovación incremental y de aplicación** (no patenteable): combinación nueva de técnica conocida + calibración local + mediación digital + producto físico híbrido, con validación empírica en curso (azotea de prueba contra maceta de control — `kits.md` §5) y protección escalonada definida en `especificacion.md` §1.6 (derechos de autor ya, marca ahora, Diseño Industrial por pieza cuando el kit tenga pedido real).

## Qué NO revendicamos

No inventamos DWC, NFT, torres ni subirrigación. Los costos son llave-en-mano estimados pendientes de cotización local; los rangos de pH/temperatura y las ventanas de siembra, de validación agronómica; los modelos 3D, ideas madre en mejoramiento (2 de 3 con hallazgos abiertos). La cosecha de lluvia y la ósmosis existen desde siempre: lo nuevo es **la regla de decisión que las convierte en parte del algoritmo**. El análisis por imagen (punto 7) está en diseño, no construido: la vista V12 del prototipo es maqueta con resultado fijo. Revendicamos el flujo, la calibración local de las causas y la escalera de confianza — no un modelo entrenado.

## Cierre

Cultivar donde el clima conspira, con el agua que hay y el presupuesto que alcanza, explicando el porqué: seguridad alimentaria urbana (ODS 2), consumo responsable (ODS 12) y adaptación práctica al calor extremo (ODS 13), en un balcón de la península.
