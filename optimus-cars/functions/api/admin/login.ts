// POST /api/admin/login — inicia sesión en el panel con la contraseña.
// DELETE /api/admin/login — cierra la sesión.
import { claveCorrecta, cookieCerrarSesion, crearCookieSesion, json, secretoSesion, type Env } from '../../_lib/tienda';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!secretoSesion(env)) {
    return json({ error: 'El panel no está configurado: falta el secreto ADMIN_SESSION_SECRET en Cloudflare.' }, 503);
  }
  let clave = '';
  try {
    clave = String(((await request.json()) as { clave?: string }).clave || '');
  } catch {
    return json({ error: 'Solicitud inválida.' }, 400);
  }
  if (!clave || !(await claveCorrecta(env, clave))) {
    // Pequeña espera para frenar intentos repetidos
    await new Promise((r) => setTimeout(r, 800));
    return json({ error: 'Contraseña incorrecta.' }, 401);
  }
  return json({ ok: true }, 200, { 'Set-Cookie': await crearCookieSesion(env) });
};

export const onRequestDelete: PagesFunction<Env> = async () =>
  json({ ok: true }, 200, { 'Set-Cookie': cookieCerrarSesion() });
