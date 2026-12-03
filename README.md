# Raíz Fresca

Guía personal de cultivo hidropónico para el sureste mexicano: decide **qué sistema
montar y qué sembrar** a partir del espacio, la luz, el presupuesto **y el agua** de
cada casa, acompaña el cuidado diario y diagnostica problemas sin sensores.

**Convocatoria Sureste Innova · Proyecto Integrador 2026** — área temática
*Agroindustria y Soberanía Alimentaria*.

| | |
|---|---|
| 🌐 **Prototipo navegable** | <https://hectorbarrera13.github.io/innovacion/> |
| 📄 **Propuesta escrita** | [`PROPUESTA.md`](PROPUESTA.md) · [versión imprimible](https://hectorbarrera13.github.io/innovacion/propuesta.html) (Cmd+P → Guardar como PDF) |
| 💡 **La innovación en una página** | [`docs/la_innovacion.md`](docs/la_innovacion.md) |
| 📊 **Encuesta (n = 39) e instrumento** | [`docs/instrumento-encuesta.md`](docs/instrumento-encuesta.md) |
| ⚙️ **Integración continua** | [Actions](https://github.com/HectorBarrera13/innovacion/actions) |

## Ejecutar el prototipo

```bash
git clone https://github.com/HectorBarrera13/innovacion.git
cd innovacion
python3 -m http.server 8080        # o: npx serve
# abrir http://localhost:8080  ·  ideal: DevTools en ancho 390 px
```

Es una PWA estática (HTML, CSS y JavaScript sin paso de compilación ni dependencias de
tiempo de ejecución), instalable y con modo sin conexión real: el service worker cachea
el *app shell* y sirve la aplicación cuando no hay señal.

```bash
node --test                        # contratos del contenido, enlaces y accesibilidad
npx -y html-validate index.html    # marcado
```

## Qué contiene este repositorio

| Elemento | Dónde |
|---|---|
| Prototipo navegable: V1–V11 y V17 funcionales, maquetas V12–V15 | `index.html`, `js/`, `css/` |
| **Motor de decisión**: filtros duros → puntuación → veredicto en 3 niveles con razones generadas, agua como variable estacional y diagnóstico con contexto | `js/motor.js` · *valores ilustrativos de demostración* |
| Contenido del prototipo: 4 técnicas, catálogo de 16 cultivos, 6 zonas con su perfil de agua, fuentes y tratamientos | `js/data.js` |
| Flujos A (primer uso), B (día a día), C (algo va mal), D (cosecha) y la home de cultivos | `js/app.js` |
| Semáforo accesible con patrón triple (color + texto + ícono) | `js/app.js` y `css/styles.css` |
| 52 pruebas: casos del algoritmo (A1–D4), contratos de contenido, enlaces, accesibilidad y humo de vistas | `tests/` |
| Integración continua y publicación del prototipo | `.github/workflows/` |
| Propuesta técnica y de negocio completa | `PROPUESTA.md` |

**Los datos que se muestran son ilustrativos.** El perfil de usuario, las mediciones,
los costos y las cifras de impacto corresponden al caso de ejemplo de la especificación
de interfaz (Mérida, balcón de 1 m², día 12, pH 7.2) y sirven para demostrar los flujos,
no como resultados medidos. Igual que las **ponderaciones**: `js/motor.js` usa pesos
redondeados de demostración — la calibración regional validada es acervo interno.

Para ver el algoritmo trabajando: `#/v3` (puerta de modo, altura libre y dedicación) →
`#/v4` → cambia el mes entre **abril** y **julio** con agua de cisterna: la torre
descartada en abril sube a la recomendación en julio.

## Qué no está publicado aquí, y por qué

Tres piezas del proyecto son **acervo interno** mientras no se resuelvan los trámites de
propiedad industrial que las protegen, y se entregan a solicitud o en la presentación:

- **Especificación del algoritmo** (entradas, filtros duros, ponderaciones, generador de
  razones, tratamiento del agua y tabla de causas del diagnóstico). Es el componente
  declarado como *secreto industrial*; sus ponderaciones numéricas no se difunden.
- **Modelos 3D de los kits** (fuente paramétrica, STL y STEP) y la lista de materiales por
  SKU, pendientes de la decisión sobre registro de **Diseño Industrial** por pieza.
- **Respuestas individuales de la encuesta**: se publican el instrumento y los conteos
  agregados, no los datos de las personas respondentes.

El catálogo de cultivos calibrado para la región y el diseño detallado del flujo
wizard → veredicto también forman parte del acervo interno por la misma razón.

## Equipo

Seis estudiantes de la Licenciatura en Ingeniería de Software, Facultad de Matemáticas,
UADY · Mérida, Yucatán. Roles y tareas por integrante: §7 de [`PROPUESTA.md`](PROPUESTA.md).

| Integrante | Rol |
|---|---|
| Héctor Alejandro Castro Santeliz | Producto y comunicación |
| Héctor Alejandro Barrera Carrillo | Backend e integración |
| Rubén Alejandro Pérez Zumarraga | Motor de recomendación y diagnóstico |
| Javier de Jesús Ortiz Mis | Frontend |
| José Antonio Polanco Oxté | Diseño y experiencia de usuario |
| Daniela Villarino Budip | Calidad, investigación y datos |

## Uso de inteligencia artificial

Declaración completa en el Anexo D de [`PROPUESTA.md`](PROPUESTA.md). Resumen: agentes de
codificación con modelos de lenguaje para estructuración, redacción de borradores,
diagramas y tuberías de integración continua; **ninguna cifra de encuesta, costo o impacto
fue generada por un modelo**, y las decisiones técnicas las revisó y adopta el equipo.
