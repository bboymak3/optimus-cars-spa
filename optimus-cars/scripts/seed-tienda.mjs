// Genera database/optimus_productos_seed.sql a partir de src/data/productosTienda.ts.
// Uso: node --experimental-strip-types scripts/seed-tienda.mjs
// Luego se aplica en D1 (solo la primera vez o para reiniciar el catálogo):
//   npx wrangler d1 execute generico_db --remote --file=database/optimus_productos_seed.sql
import { writeFileSync } from 'node:fs';
import { productosIniciales } from '../src/data/productosTienda.ts';

const q = (v) => (v === null || v === undefined ? 'NULL' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`);
const cols = ['codigo', 'nombre', 'categoria', 'descripcion', 'presentacion', 'precio', 'imagen_url', 'imagenes', 'activo', 'disponible', 'destacado', 'orden'];
const filas = productosIniciales.map((p) => `(${[p.codigo, p.nombre, p.categoria, p.descripcion, p.presentacion, p.precio, p.imagen_url, JSON.stringify(p.imagenes || []), 1, p.disponible, 0, p.orden].map(q).join(', ')})`);

const sql = `-- Catálogo inicial de la tienda (generado por scripts/seed-tienda.mjs; no editar a mano).
-- Crea la tabla si no existe e inserta los productos solo si la tabla está vacía,
-- para no pisar los cambios hechos desde el panel /admin.
CREATE TABLE IF NOT EXISTS optimus_productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  codigo TEXT NOT NULL DEFAULT '',
  nombre TEXT NOT NULL,
  categoria TEXT NOT NULL DEFAULT 'General',
  descripcion TEXT NOT NULL DEFAULT '',
  presentacion TEXT NOT NULL DEFAULT '',
  precio INTEGER NOT NULL DEFAULT 0,
  precio_oferta INTEGER,
  imagen_url TEXT NOT NULL DEFAULT '',
  imagenes TEXT NOT NULL DEFAULT '[]',
  activo INTEGER NOT NULL DEFAULT 1,
  disponible INTEGER NOT NULL DEFAULT 1,
  destacado INTEGER NOT NULL DEFAULT 0,
  orden INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT INTO optimus_productos (${cols.join(', ')})
SELECT * FROM (VALUES
  ${filas.join(',\n  ')}
) WHERE NOT EXISTS (SELECT 1 FROM optimus_productos);
`;
writeFileSync(new URL('../database/optimus_productos_seed.sql', import.meta.url), sql);
console.log(`OK: ${productosIniciales.length} productos`);
