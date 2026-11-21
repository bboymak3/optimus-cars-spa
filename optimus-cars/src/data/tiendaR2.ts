// Productos de la tienda en línea (tienda.optimuscars.cl) con sus fotos en R2
// (fotos.optimuscars.cl). Cada foto que se muestra en optimuscars.cl enlaza a la
// ficha del producto en la tienda.
//
// Los productos vienen del PANEL de la tienda (tienda.optimuscars.cl/admin):
//   1) al construir el sitio se descarga CATALOGO_URL (si falla, se usa la copia
//      catalogo-tienda.json, que se refresca con `node scripts/catalogo-tienda.mjs`);
//   2) en el navegador, ProductosTienda.astro vuelve a leer CATALOGO_URL y actualiza
//      precios, fotos y productos sin volver a publicar el sitio.
import copiaLocal from './catalogo-tienda.json';

export const CATALOGO_URL = 'https://tienda.optimuscars.cl/catalogo-optimuscars.json';

async function cargarCatalogo(): Promise<typeof copiaLocal> {
  try {
    const r = await fetch(CATALOGO_URL, { signal: AbortSignal.timeout(10000) });
    if (r.ok) {
      const d = await r.json();
      if (Array.isArray(d?.productos) && d.productos.length > 20) return d;
    }
  } catch {
    /* sin red al construir: se usa la copia local */
  }
  return copiaLocal;
}
const catalogo = await cargarCatalogo();

export interface ProductoTiendaR2 {
  id: string;
  nombre: string;
  precio: number | null;
  categoria: string | null;
  url: string;
  fotos: string[];
  destacado?: boolean;
}

/** Qué productos muestra una sección: los destacados del panel, una o más categorías o una lista fija. */
export type SeleccionTienda =
  | { tipo: 'destacados'; respaldo: string[]; limite?: number }
  | { tipo: 'categorias'; valor: string[]; limite?: number }
  | { tipo: 'ids'; valor: string[] };

export const TIENDA_URL = 'https://tienda.optimuscars.cl/';

/**
 * INTERRUPTOR: true cuando tienda.optimuscars.cl ya apunte al proyecto Pages "tienda-optimuscars"
 * (el que tiene las fichas /producto/<id>/). Mientras sea false, cada foto enlaza al inicio de la
 * tienda para que ningún enlace quede roto.
 */
export const FICHAS_EN_LINEA = true;

export const productosTiendaR2: ProductoTiendaR2[] = (catalogo.productos as ProductoTiendaR2[])
  .filter((p) => p.fotos.length > 0)
  .map((p) => (FICHAS_EN_LINEA ? p : { ...p, url: TIENDA_URL }));
const porId = new Map(productosTiendaR2.map((p) => [p.id, p]));

export const categoriasTienda = catalogo.categorias as { id: string; nombre: string; url: string }[];

/** Guías del blog de la tienda (tienda.optimuscars.cl/blog/<guia>/): qué es cada producto, por grupo. */
export interface GuiaTienda { slug: string; titulo: string; corto: string; url: string; productos: number; foto: string | null }
export const BLOG_TIENDA_URL = `${TIENDA_URL}blog/`;
export const guiasTienda: GuiaTienda[] = ((catalogo as { guias?: GuiaTienda[] }).guias || [])
  .filter((g) => typeof g.url === 'string' && g.url.startsWith(BLOG_TIENDA_URL));
export const urlCategoriaTienda = (id: string) => `${TIENDA_URL}?cat=${encodeURIComponent(id)}`;

export function productosPorIds(ids: string[]): ProductoTiendaR2[] {
  return ids.map((id) => porId.get(id)).filter((p): p is ProductoTiendaR2 => !!p);
}
export function productosPorCategoria(categoria: string, limite = 99): ProductoTiendaR2[] {
  return productosTiendaR2.filter((p) => p.categoria === categoria).slice(0, limite);
}
/** Ficha de la tienda para un modelo de Pisos Calce Perfecto / Protector de cabina (por nombre). */
export function productoPorNombre(nombre: string): ProductoTiendaR2 | undefined {
  const n = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
  const buscado = n(nombre);
  return productosTiendaR2.find((p) => n(p.nombre) === buscado);
}

export const precioTienda = (p: { precio: number | null }) =>
  p.precio != null ? '$' + p.precio.toLocaleString('es-CL') : 'Precio a consultar';

/** Aplica una selección al catálogo (la misma lógica se repite en el navegador, ver ProductosTienda.astro). */
export function seleccionar(sel: SeleccionTienda): ProductoTiendaR2[] {
  if (sel.tipo === 'destacados') {
    const marcados = productosTiendaR2.filter((p) => p.destacado).slice(0, sel.limite ?? 8);
    return marcados.length ? marcados : productosPorIds(sel.respaldo);
  }
  if (sel.tipo === 'categorias') {
    return productosTiendaR2.filter((p) => p.categoria && sel.valor.includes(p.categoria)).slice(0, sel.limite ?? 99);
  }
  return productosPorIds(sel.valor);
}

/** Destacados del home: los marcados como "Destacado" en el panel; si no hay, esta lista */
export const DESTACADOS_TIENDA = [
  'cp-03', 'cp-04', 'cp-28', 'barra-antivuelco-safari',
  'pisadera-electrica', 'defensa-con-luces-led', 'tapa-plegable-trifold', 'gps-tracker',
];

const PISOS = ['cp-03', 'cp-04', 'cp-08', 'cp-12'];
const LUCES = ['luces-led', 'barra-led', 'neblineros', 'luces-led-raptor'];
const VIDRIOS = ['parabrisas-vidrios-puertas-lunetas-y-aletas', 'plumillas', 'reparacion-de-alza-vidrios', 'alzavidrio-electrico'];
const SEGURIDAD = ['lamina-de-seguridad', 'grabado-de-patente', 'gps-tracker', 'inmovilizador-antirrobo-autos'];

/** Productos de la tienda relacionados con cada servicio (slug de servicios.ts) */
export const TIENDA_POR_SERVICIO: Record<string, string[]> = {
  'laminas-de-seguridad': SEGURIDAD,
  polarizado: ['lamina-de-seguridad', 'grabado-de-patente', 'gps-tracker-mlab-4g-lte-ip67', 'sensores-de-retrocesos'],
  'aire-acondicionado': ['carga-de-aire-acondicionado', 'compresores-de-aire-acondicionado', 'baterias-para-autos', 'plumillas'],
  'vidrios-y-parabrisas': VIDRIOS,
  'cambio-de-parabrisas': VIDRIOS,
  'cambio-de-vidrios-laterales': VIDRIOS,
  'pulido-de-vidrios': VIDRIOS,
  'paneles-led': LUCES,
  'pulido-de-focos': LUCES,
  'pintura-de-llantas': ['llantas-aluminio-de-alta-calida', 'llantas-aluminio-de-alta-calida-2', 'llantas-aluminio-de-alta-calida-3', 'neumaticos'],
  'mecanica-ligera': ['baterias-para-autos', 'bocina-hella-12v-118db-doble-corneta', 'sensores-de-retrocesos', 'plumillas'],
  carroceria: ['defensa-con-luces-led', 'parachoque', 'pisadera-de-tubo', 'barra-antivuelco-modelo-k-negro'],
  'limpieza-de-tapiz': PISOS,
  'estetica-interior': PISOS,
  'extraccion-de-humedad': PISOS,
  detailing: PISOS,
  autolavado: PISOS,
  'car-wash': PISOS,
  wrapping: ['cp-28', 'cp-29', 'pisadera-electrica', 'defensa-baja-negra'],
  'sellado-ceramico': ['cp-04', 'cp-05', 'cp-28', 'llantas-aluminio-de-alta-calida'],
  'pulido-de-autos': ['cp-04', 'cp-05', 'cp-28', 'llantas-aluminio-de-alta-calida'],
};
