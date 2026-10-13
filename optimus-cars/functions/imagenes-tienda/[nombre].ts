// GET /imagenes-tienda/:nombre — entrega las fotos de productos guardadas en R2 (carpeta "tienda/").
import type { Env } from '../_lib/tienda';

export const onRequestGet: PagesFunction<Env, 'nombre'> = async ({ env, params }) => {
  const nombre = String(params.nombre || '');
  if (!/^[\w-]+\.(webp|jpg|png)$/.test(nombre)) return new Response('No encontrado', { status: 404 });
  const obj = await env.IMAGENES.get(`tienda/${nombre}`);
  if (!obj) return new Response('No encontrado', { status: 404 });
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('ETag', obj.httpEtag);
  if (!headers.has('Cache-Control')) headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  return new Response(obj.body, { headers });
};
