/* Genera build/propuesta.html listo para imprimir a PDF (Chrome → Imprimir → Guardar como PDF).
   Uso: npm run pdf   (requiere red la primera vez para bajar `marked` y `mermaid`) */

import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const salida = join(raiz, "build");
mkdirSync(salida, { recursive: true });

const origen = join(raiz, "PROPUESTA.md");
let cuerpo = execSync(`npx -y marked --gfm --headerIds false -i "${origen}"`, {
  encoding: "utf8", maxBuffer: 1 << 24,
});

/* GitHub muestra los bloques ```mermaid como código; para el HTML de impresión
   hay que convertirlos en contenedores que mermaid.js renderiza. */
cuerpo = cuerpo.replace(
  /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
  (_, src) => `<div class="mermaid">${src
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")}</div>`
);

/* Las capturas se incrustan para que el HTML funcione igual en build/ y publicado. */
cuerpo = cuerpo.replace(/<img src="(docs\/capturas\/[^"]+\.(jpg|png))"/g, (_, ruta, ext) =>
  `<img src="data:image/${ext === "jpg" ? "jpeg" : "png"};base64,${readFileSync(join(raiz, ruta)).toString("base64")}"`);

/* Los marcadores pendientes del equipo se ven a propósito en el PDF de trabajo. */
cuerpo = cuerpo.replace(/\[PENDIENTE[^\]\n]*\]/g, m => `<span class="pendiente">${m}</span>`);

const plantilla = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Raíz Fresca · Propuesta Sureste Innova 2026</title>
<script type="module">
  import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
  mermaid.initialize({ startOnLoad: true, theme: "neutral", flowchart: { curve: "basis" } });
</script>
<style>
  @page { size: A4; margin: 16mm 15mm 16mm; }
  :root {
    --verde-oscuro: #1F2A1E; --verde: #2F6B40; --beige: #EBE2CF;
    --crema: #F6F1E7; --texto: #26301F; --texto-suave: #5C6657; --fuera: #B3402E;
  }
  * { box-sizing: border-box; }
  body {
    font: 10.5pt/1.42 "Charter", "Georgia", serif; color: var(--texto);
    background: #fff; margin: 0; max-width: 20cm; margin-inline: auto; padding: 0 4mm;
    hyphens: auto; text-align: justify;
  }
  h1, h2, h3, h4 { font-family: "Space Grotesk", "Helvetica Neue", Arial, sans-serif; color: var(--verde-oscuro); text-align: left; line-height: 1.2; }
  h1 { font-size: 21pt; margin: 0 0 2mm; }
  h2 { font-size: 15pt; margin: 9mm 0 3mm; padding-bottom: 1.5mm; border-bottom: 1.5px solid var(--verde); break-after: avoid; }
  h3 { font-size: 12pt; margin: 4mm 0 1.5mm; color: var(--verde); break-after: avoid; }
  h4 { font-size: 10.5pt; margin: 3mm 0 1mm; break-after: avoid; }
  p, li { orphans: 3; widows: 3; }
  p { margin: 0 0 2.2mm; } ul, ol { margin: 1.5mm 0 2.5mm; padding-left: 6mm; }
  a { color: var(--verde); text-decoration: none; border-bottom: 0.5px solid currentColor; }
  code { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 9.2pt; background: var(--crema); padding: 0 1.5px; border-radius: 3px; }
  table { width: 100%; border-collapse: collapse; margin: 2mm 0 3.5mm; font-size: 9pt; font-family: "Inter", "Helvetica Neue", Arial, sans-serif; break-inside: auto; }
  caption { caption-side: top; text-align: left; font-size: 9pt; color: var(--texto-suave); padding-bottom: 1mm; }
  th, td { border: 1px solid #d8d2c2; padding: 1.2mm 1.8mm; text-align: left; vertical-align: top; }
  th { background: var(--beige); font-weight: 600; }
  tr { break-inside: avoid; }
  tbody tr:nth-child(even) td { background: #FBF9F4; }
  blockquote { margin: 3mm 0; padding: 2.5mm 4mm; background: var(--crema); border-left: 3px solid var(--verde); }
  hr { border: 0; border-top: 1px solid #ddd6c6; margin: 5mm 0; }
  .mermaid { background: #fff; text-align: center; margin: 4mm 0; break-inside: avoid; font-family: "Inter", sans-serif; font-size: 9pt; }
  .pendiente { background: #FDECE8; color: var(--fuera); border: 1px dashed var(--fuera); padding: 0 3px; border-radius: 3px; font-weight: 600; }
  header.portada { text-align: center; padding: 10mm 0 6mm; border-bottom: 3px double var(--verde); margin-bottom: 6mm; }
  header.portada .marca { font-family: "Space Grotesk", sans-serif; font-size: 9pt; letter-spacing: .18em; text-transform: uppercase; color: var(--verde); }
  @media print {
    body { max-width: none; padding: 0; }
    h2 { break-before: page; margin-top: 0; }
    h2:first-of-type, header.portada + h2 { break-before: auto; }
    a { border: 0; color: var(--texto); }
    .no-print { display: none; }
  }
  p:has(+ .mermaid), p:has(+ table) { break-after: avoid; }
  td img { width: 100%; border: 1px solid #d8d2c2; border-radius: 3mm; display: block; }
  table:has(td img) thead { display: none; }
  table:has(td img) td { text-align: center; font-size: 8.5pt; background: #fff !important; }
  .aviso { background: var(--crema); border: 1px solid var(--beige); padding: 3mm 4mm; font-size: 9.5pt; margin-bottom: 5mm; }
</style>
</head>
<body>
<header class="portada">
  <div class="marca">Sureste Innova · Proyecto Integrador 2026</div>
</header>
<div class="aviso no-print">
  Para obtener el PDF: abre este archivo en Chrome o Edge → <strong>Comando P</strong> →
  destino «Guardar como PDF» → tamaño A4, márgenes predeterminados, desactiva
  «Encabezados y pies de página». Los diagramas requieren conexión la primera vez que se abre.
</div>
${cuerpo}
</body>
</html>
`;

const destino = join(salida, "propuesta.html");
writeFileSync(destino, plantilla, "utf8");
console.log(`✓ ${destino}`);
console.log("  Imprime en Chrome/Edge con Cmd+P → Guardar como PDF (A4).");
