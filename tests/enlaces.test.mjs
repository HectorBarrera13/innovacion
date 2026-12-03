/* Enlaces internos rotos.
   El repositorio publicado excluye documentos confidenciales; un enlace a uno de
   ellos se ve bien en la máquina local y queda roto en GitHub. Esta prueba
   contrasta los enlaces relativos contra lo que realmente está en el índice de git. */

import { test } from "node:test";
import assert from "node:assert/strict";
import { execSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve, posix } from "node:path";

const raiz = dirname(dirname(fileURLToPath(import.meta.url)));

function archivosPublicados() {
  try {
    const salida = execSync("git ls-files", { cwd: raiz, encoding: "utf8" }).trim();
    if (salida) return new Set(salida.split("\n"));
  } catch { /* sin git disponible: se cae al listado de disco */ }
  const pila = [raiz], out = new Set();
  while (pila.length) {
    const dir = pila.pop();
    for (const n of readdirSync(dir)) {
      if ([".git", "node_modules", "_site"].includes(n)) continue;
      const p = join(dir, n);
      if (statSync(p).isDirectory()) pila.push(p);
      else out.add(p.slice(raiz.length + 1).replaceAll("\\", "/"));
    }
  }
  return out;
}

const ENLACE = /\]\((?!https?:|mailto:|#)([^)#?\s]+)(?:#[^)]*)?\)/g;
const EXTERNO = /href="(?!https?:|mailto:|#)([^"]+)"/g;

test("todos los enlaces relativos de los documentos apuntan a archivos publicados", () => {
  const publicados = archivosPublicados();
  const md = [...publicados].filter(f => f.endsWith(".md") && !f.startsWith("node_modules"));
  const rotos = [];
  for (const f of md) {
    const texto = readFileSync(join(raiz, f), "utf8");
    for (const m of texto.matchAll(ENLACE)) {
      const destino = posix.normalize(posix.join(posix.dirname(f), m[1]));
      if (!publicados.has(destino) && !publicados.has(decodeURIComponent(destino))) {
        rotos.push(`${f} → ${m[1]}`);
      }
    }
  }
  assert.deepEqual(rotos, [], `enlaces internos rotos:\n  ${rotos.join("\n  ")}`);
});

test("los recursos del sitio (HTML) existen en el repositorio", () => {
  const publicados = archivosPublicados();
  const html = [...publicados].filter(f => f.endsWith(".html"));
  const rotos = [];
  for (const f of html) {
    const texto = readFileSync(join(raiz, f), "utf8");
    for (const m of texto.matchAll(EXTERNO)) {
      const dest = m[1].replace(/^\.\//, "");
      if (dest.startsWith("data:") || dest.endsWith(".webmanifest") === false && /\.(css|js|svg|png|json)$/.test(dest) === false) continue;
      const absoluto = posix.normalize(posix.join(posix.dirname(f), dest));
      if (!publicados.has(absoluto)) rotos.push(`${f} → ${m[1]}`);
    }
  }
  assert.deepEqual(rotos, [], `recursos del sitio inexistentes:\n  ${rotos.join("\n  ")}`);
});

test("el service worker cachea solo archivos publicados", () => {
  const sw = readFileSync(join(raiz, "sw.js"), "utf8");
  const lista = sw.match(/const ARCHIVO = \[([\s\S]*?)\];/);
  assert.ok(lista, "no se encontró la lista del app-shell en sw.js");
  const publicados = archivosPublicados();
  const items = [...lista[1].matchAll(/["']([^"']+)["']/g)].map(m => m[1]);
  const faltan = items
    .filter(i => i !== "./")
    .map(i => posix.normalize(i))
    .filter(i => !publicados.has(i));
  assert.deepEqual(faltan, [], `el app-shell referencia archivos no publicados: ${faltan.join(", ")}`);
});

test("los archivos JavaScript tienen sintaxis válida", () => {
  const publicados = archivosPublicados();
  const js = [...publicados].filter(f => f.endsWith(".js") && !f.startsWith("tests/"));
  assert.ok(js.length >= 3, "no se encontraron los scripts del sitio");
  for (const f of js) {
    const ruta = pathToFileURL(join(raiz, f)).href;
    assert.doesNotThrow(() => execSync(`node --check "${join(raiz, f)}"`, { stdio: "pipe" }),
      `sintaxis inválida en ${f} (${ruta})`);
  }
});
