// GET  /api/admin/productos — todos los productos (incluye inactivos) para el panel.
// POST /api/admin/productos — crea un producto.
import { asegurarTabla, COLUMNAS, json, limpiarProducto, TABLA, type Env } from '../../../_lib/tienda';

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  await asegurarTabla(env.DB);
  const { results } = await env.DB.prepare(`SELECT * FROM ${TABLA} ORDER BY orden ASC, id ASC`).all();
  return json({ productos: results });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  await asegurarTabla(env.DB);
  const r = limpiarProducto(((await request.json().catch(() => ({}))) || {}) as Record<string, unknown>);
  if ('error' in r) return json({ error: r.error }, 400);
  const valores = COLUMNAS.map((c) => r.data[c]);
  const res = await env.DB.prepare(
    `INSERT INTO ${TABLA} (${COLUMNAS.join(', ')}) VALUES (${COLUMNAS.map(() => '?').join(', ')})`
  )
    .bind(...valores)
    .run();
  return json({ ok: true, id: res.meta.last_row_id }, 201);
};
