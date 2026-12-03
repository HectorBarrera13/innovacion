# Raíz Fresca

Guía personal de cultivo hidropónico para el sureste mexicano: decide **qué sistema
montar y qué sembrar** a partir del espacio, la luz, el presupuesto **y el agua** de
cada casa, acompaña el cuidado diario y diagnostica problemas sin sensores.

**Convocatoria Sureste Innova · Proyecto Integrador 2026** — área temática
*Agroindustria y Soberanía Alimentaria*.

| | |
|---|---|
| 🌐 **Prototipo navegable** | <https://hectorbarrera13.github.io/innovacion/> |
| 📄 **Propuesta escrita** | [`PROPUESTA.md`](PROPUESTA.md) |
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
| Prototipo navegable: vistas V1–V11 funcionales y maquetas V12–V15 | `index.html`, `js/`, `css/` |
| Datos de ejemplo del prototipo, centralizados | `js/data.js` |
| Flujo A (primer uso), B (día a día), C (algo va mal), D (cosecha) | `js/app.js` |
| Semáforo accesible con patrón triple (color + texto + ícono) | `js/app.js` y `css/styles.css` |
| Pruebas de contrato del contenido, de enlaces y de accesibilidad | `tests/` |
| Tuberías de integración continua y publicación del prototipo | `.github/workflows/` |
| Propuesta técnica y de negocio completa | `PROPUESTA.md` |

**Los datos que se muestran son ilustrativos.** El perfil de usuario, las mediciones,
los costos y las cifras de impacto corresponden al caso de ejemplo de la especificación
de interfaz (Mérida, balcón de 1 m², día 12, pH 7.2) y sirven para demostrar los flujos,
no como resultados medidos.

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
