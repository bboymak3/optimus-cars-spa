// Protege /api/admin/* (excepto el login): exige una sesión válida del panel.
import { json, sesionValida, type Env } from '../../_lib/tienda';

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const url = new URL(request.url);
  if (url.pathname === '/api/admin/login') return next();
  if (!(await sesionValida(request, env))) return json({ error: 'Sesión expirada. Vuelve a ingresar.' }, 401);
  return next();
};
