// GET /api/productos — catálogo público de la tienda (solo productos activos).
import { asegurarTabla, json, TABLA, type Env } from '../_lib/tienda';

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  await asegurarTabla(env.DB);
  const { results } = await env.DB.prepare(
    `SELECT id, codigo, nombre, categoria, descripcion, presentacion, precio, precio_oferta, imagen_url, imagenes, disponible, destacado
     FROM ${TABLA} WHERE activo = 1 ORDER BY destacado DESC, orden ASC, nombre ASC`
  ).all();
  // Caché corta en el navegador para que los cambios del panel se vean casi al instante
  return json({ productos: results }, 200, { 'Cache-Control': 'public, max-age=30' });
};
