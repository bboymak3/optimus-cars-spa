// POST /api/admin/imagenes — sube una foto de producto desde el panel (protegido por _middleware.ts).
// Cuerpo: el archivo de imagen tal cual (Content-Type image/webp, image/jpeg o image/png), máx. 4 MB.
// Responde { url } con la ruta pública para usar como imagen_url del producto.
import { json, type Env } from '../../_lib/tienda';

const TIPOS: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png' };
const MAX_BYTES = 4 * 1024 * 1024;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const tipo = (request.headers.get('Content-Type') || '').split(';')[0].trim().toLowerCase();
  const ext = TIPOS[tipo];
  if (!ext) return json({ error: 'Formato no permitido. Usa una foto JPG, PNG o WebP.' }, 415);
  const largo = Number(request.headers.get('Content-Length') || 0);
  if (largo > MAX_BYTES) return json({ error: 'La foto es muy pesada (máximo 4 MB).' }, 413);

  const datos = await request.arrayBuffer();
  if (!datos.byteLength) return json({ error: 'No llegó ninguna foto.' }, 400);
  if (datos.byteLength > MAX_BYTES) return json({ error: 'La foto es muy pesada (máximo 4 MB).' }, 413);

  const nombre = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
  await env.IMAGENES.put(`tienda/${nombre}`, datos, {
    httpMetadata: { contentType: tipo, cacheControl: 'public, max-age=31536000, immutable' },
  });
  return json({ ok: true, url: `/imagenes-tienda/${nombre}` }, 201);
};
