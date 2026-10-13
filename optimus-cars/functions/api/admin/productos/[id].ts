// PUT    /api/admin/productos/:id — actualiza un producto.
// DELETE /api/admin/productos/:id — elimina un producto.
import { asegurarTabla, COLUMNAS, json, limpiarProducto, TABLA, type Env } from '../../../_lib/tienda';

const idValido = (v: unknown) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
};

export const onRequestPut: PagesFunction<Env, 'id'> = async ({ request, env, params }) => {
  const id = idValido(params.id);
  if (!id) return json({ error: 'Producto no válido.' }, 400);
  await asegurarTabla(env.DB);
  const r = limpiarProducto(((await request.json().catch(() => ({}))) || {}) as Record<string, unknown>);
  if ('error' in r) return json({ error: r.error }, 400);
  const res = await env.DB.prepare(
    `UPDATE ${TABLA} SET ${COLUMNAS.map((c) => `${c} = ?`).join(', ')}, updated_at = datetime('now') WHERE id = ?`
  )
    .bind(...COLUMNAS.map((c) => r.data[c]), id)
    .run();
  if (!res.meta.changes) return json({ error: 'El producto no existe.' }, 404);
  return json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env, 'id'> = async ({ env, params }) => {
  const id = idValido(params.id);
  if (!id) return json({ error: 'Producto no válido.' }, 400);
  await asegurarTabla(env.DB);
  const res = await env.DB.prepare(`DELETE FROM ${TABLA} WHERE id = ?`).bind(id).run();
  if (!res.meta.changes) return json({ error: 'El producto no existe.' }, 404);
  return json({ ok: true });
};
