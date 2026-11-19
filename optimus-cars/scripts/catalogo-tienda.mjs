#!/usr/bin/env node
// Actualiza src/data/catalogo-tienda.json con el catálogo de tienda.optimuscars.cl
// (lo genera tools/build-seo.mjs en el repo tiendaoptimus).
// Uso:  node scripts/catalogo-tienda.mjs               -> descarga de la tienda publicada
//       node scripts/catalogo-tienda.mjs <ruta.json>    -> copia un archivo local
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const destino = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/data/catalogo-tienda.json');
const origen = process.argv[2];
const texto = origen
  ? fs.readFileSync(origen, 'utf8')
  : await (await fetch('https://tienda.optimuscars.cl/catalogo-optimuscars.json')).text();
const datos = JSON.parse(texto);
if (!Array.isArray(datos.productos) || !datos.productos.length) throw new Error('Catálogo vacío o inválido');
for (const p of datos.productos) {
  if (!/^https:\/\/tienda\.optimuscars\.cl\/producto\/[a-z0-9-]+\/$/.test(p.url)) throw new Error('URL inesperada: ' + p.url);
}
fs.writeFileSync(destino, JSON.stringify(datos, null, 1));
console.log(`[ok] ${datos.productos.length} productos -> ${path.relative(process.cwd(), destino)}`);
