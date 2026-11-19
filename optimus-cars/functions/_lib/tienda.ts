// Utilidades compartidas de la tienda: base de datos (D1), validación y sesión del panel admin.

export interface Env {
  DB: D1Database;
  /** Bucket R2 con las fotos subidas desde el panel (carpeta "tienda/") */
  IMAGENES: R2Bucket;
  /** Contraseña del panel admin (secreto en Cloudflare). Si no está, se usa el hash de respaldo. */
  ADMIN_PASSWORD?: string;
  /** Clave para firmar la cookie de sesión (secreto en Cloudflare). Obligatoria si no está ADMIN_PASSWORD. */
  ADMIN_SESSION_SECRET?: string;
}

export interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  presentacion: string;
  precio: number;
  precio_oferta: number | null;
  imagen_url: string;
  /** Fotos adicionales de la ficha (JSON con un arreglo de URLs); imagen_url es la portada */
  imagenes: string;
  activo: number;
  /** 0 = se muestra como "Próximamente" y no se puede agregar al carrito */
  disponible: number;
  destacado: number;
  orden: number;
  updated_at: string;
}

// Tabla con prefijo "optimus_" porque la base de datos es compartida con otros proyectos.
export const TABLA = 'optimus_productos';

export const COLUMNAS = ['codigo', 'nombre', 'categoria', 'descripcion', 'presentacion', 'precio', 'precio_oferta', 'imagen_url', 'imagenes', 'activo', 'disponible', 'destacado', 'orden'] as const;

// Evita repetir la revisión del esquema en cada petición mientras el worker siga vivo
let tablaLista = false;

export async function asegurarTabla(db: D1Database) {
  if (tablaLista) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS ${TABLA} (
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
      )`
    )
    .run();
  // Migración: tablas creadas antes de la galería de fotos no tienen la columna "imagenes"
  const { results } = await db.prepare(`PRAGMA table_info(${TABLA})`).all<{ name: string }>();
  if (!results.some((c) => c.name === 'imagenes')) {
    await db.prepare(`ALTER TABLE ${TABLA} ADD COLUMN imagenes TEXT NOT NULL DEFAULT '[]'`).run();
  }
  tablaLista = true;
}

export const json = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

const texto = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);
const urlValida = (u: string) => /^(https:\/\/|\/)/.test(u);
export const MAX_FOTOS = 10;
/** Acepta un arreglo de URLs o su JSON; devuelve las válidas, sin repetir. */
function listaFotos(v: unknown): string[] | null {
  let lista: unknown = v;
  if (typeof v === 'string') {
    if (!v.trim()) return [];
    try { lista = JSON.parse(v); } catch { return null; }
  }
  if (lista == null) return [];
  if (!Array.isArray(lista)) return null;
  const urls = lista.map((u) => texto(u, 500)).filter(Boolean);
  if (urls.some((u) => !urlValida(u))) return null;
  return [...new Set(urls)].slice(0, MAX_FOTOS);
}
// Pesos chilenos sin decimales: "99.990", "$99.990" o 99990 → 99990 (el punto es separador de miles)
const entero = (v: unknown) => {
  if (typeof v === 'number') return Number.isFinite(v) && v >= 0 ? Math.round(v) : 0;
  const n = Number(String(v ?? '').replace(/\D/g, ''));
  return Number.isFinite(n) ? n : 0;
};

/** Valida y normaliza los datos de un producto enviados desde el panel. */
export function limpiarProducto(body: Record<string, unknown>) {
  const nombre = texto(body.nombre, 160);
  if (!nombre) return { error: 'El nombre es obligatorio.' } as const;
  const oferta = body.precio_oferta === '' || body.precio_oferta == null ? null : entero(body.precio_oferta);
  const imagen = texto(body.imagen_url, 500);
  if (imagen && !urlValida(imagen)) return { error: 'La imagen debe ser una URL https:// o una ruta /imagen/...' } as const;
  const fotos = listaFotos(body.imagenes);
  if (!fotos) return { error: 'Las fotos de la galería deben ser URLs https:// o rutas /imagen/...' } as const;
  return {
    data: {
      codigo: texto(body.codigo, 40),
      nombre,
      categoria: texto(body.categoria, 80) || 'General',
      descripcion: texto(body.descripcion, 2000),
      presentacion: texto(body.presentacion, 80),
      precio: entero(body.precio),
      precio_oferta: oferta && oferta > 0 ? oferta : null,
      imagen_url: imagen,
      imagenes: JSON.stringify(fotos.filter((u) => u !== imagen)),
      activo: body.activo === false || body.activo === 0 || body.activo === '0' ? 0 : 1,
      disponible: body.disponible === false || body.disponible === 0 || body.disponible === '0' ? 0 : 1,
      destacado: body.destacado === true || body.destacado === 1 || body.destacado === '1' ? 1 : 0,
      orden: entero(body.orden),
    },
  } as const;
}

// ---------- Sesión del panel admin ----------

// Respaldo: hash PBKDF2-SHA256 (100.000 iteraciones) de la contraseña inicial del panel.
// Se usa solo si no está configurado el secreto ADMIN_PASSWORD en Cloudflare.
const RESPALDO_SALT = 'dgMPeE+AERhYaPWWJIseGw==';
const RESPALDO_HASH = 'wgfsKV8N63GaoOsIwy2r0r6D9MGjA1zVSyZffd1CGns=';
const COOKIE = 'optimus_admin';
const DURACION_S = 60 * 60 * 12; // 12 horas

const enc = new TextEncoder();
const b64 = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const desdeB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

function igualSeguro(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function claveCorrecta(env: Env, clave: string) {
  if (env.ADMIN_PASSWORD) return igualSeguro(clave, env.ADMIN_PASSWORD);
  const key = await crypto.subtle.importKey('raw', enc.encode(clave), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: desdeB64(RESPALDO_SALT), iterations: 100000, hash: 'SHA-256' },
    key,
    256
  );
  return igualSeguro(b64(bits), RESPALDO_HASH);
}

/** Clave para firmar la sesión. Solo sale de secretos de Cloudflare: nunca de un valor que esté en el código,
 *  porque quien viera el repositorio podría fabricar una sesión de admin. Sin secreto, el panel no inicia sesión. */
export const secretoSesion = (env: Env) => env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD || '';

async function firmar(env: Env, payload: string) {
  const secreto = secretoSesion(env);
  if (!secreto) throw new Error('Falta el secreto ADMIN_SESSION_SECRET en Cloudflare.');
  const key = await crypto.subtle.importKey('raw', enc.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64(await crypto.subtle.sign('HMAC', key, enc.encode(payload)));
}

export async function crearCookieSesion(env: Env) {
  const exp = Math.floor(Date.now() / 1000) + DURACION_S;
  const token = `${exp}.${await firmar(env, String(exp))}`;
  return `${COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${DURACION_S}`;
}

export const cookieCerrarSesion = () => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

export async function sesionValida(request: Request, env: Env) {
  const cookie = request.headers.get('Cookie') || '';
  const m = cookie.match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!m) return false;
  const [exp, firma] = decodeURIComponent(m[1]).split('.');
  if (!exp || !firma || Number(exp) < Date.now() / 1000 || !secretoSesion(env)) return false;
  return igualSeguro(firma, await firmar(env, exp));
}
