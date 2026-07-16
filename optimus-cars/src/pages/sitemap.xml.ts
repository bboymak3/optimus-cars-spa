import type { APIRoute } from 'astro';
import { servicios } from '../data/servicios';
import { marcas } from '../data/marcas';
import { comunas } from '../data/comunas';
import { subcategorias } from '../data/subcategorias';
import { galeriaCategorias } from '../data/galeria';

const SITE_URL = 'https://optimuscars.cl';

interface ImageEntry {
  loc: string;
  title?: string;
  caption?: string;
}

export const GET: APIRoute = async () => {
  // Páginas estáticas
  const staticPages: string[] = [
    '/',
    '/galeria',
    '/contacto',
    '/quienes-somos',
    '/preguntas-frecuentes',
    '/politicas-de-privacidad',
  ];

  // Páginas de servicios
  const servicioPages = servicios.map((s) => `/servicio/${s.slug}`);

  // Subcategorías de servicios (ruta: /servicio/parentSlug/slug)
  const subPages = subcategorias.map((s) => `/servicio/${s.parentSlug}/${s.slug}`);

  // Páginas de marcas
  const marcaPages = marcas.map((m) => `/vehiculos/${m.slug}`);

  // Páginas de comunas
  const comunaPages = comunas.map((c) => `/comunas/${c.slug}`);

  // Combinar todas las URLs
  const allPaths = [
    ...staticPages,
    ...servicioPages,
    ...subPages,
    ...marcaPages,
    ...comunaPages,
  ];

  // Mapear imágenes por ruta de servicio para el image sitemap
  const imagesByPath = new Map<string, ImageEntry[]>();

  // Imágenes de la galería mapeadas a sus servicios
  galeriaCategorias.forEach((cat) => {
    const servicePath = `/servicio/${cat.slug}`;
    const serviceImages = cat.imagenes.slice(0, 6).map((img) => ({
      loc: `${SITE_URL}${img.src}`,
      title: img.alt,
    }));

    // Asignar al servicio principal
    const existing = imagesByPath.get(servicePath) || [];
    imagesByPath.set(servicePath, [...existing, ...serviceImages]);

    // Asignar a la página de galería
    const galExisting = imagesByPath.get('/galeria') || [];
    imagesByPath.set('/galeria', [...galExisting, ...cat.imagenes.slice(0, 3).map((img) => ({
      loc: `${SITE_URL}${img.src}`,
      title: img.alt,
    }))]);

    // Asignar al index (las primeras 2 de cada categoría)
    const idxExisting = imagesByPath.get('/') || [];
    imagesByPath.set('/', [...idxExisting, ...cat.imagenes.slice(0, 2).map((img) => ({
      loc: `${SITE_URL}${img.src}`,
      title: img.alt,
    }))]);
  });

  // Asignar imágenes del banner principal a comunas y index
  const bannerImages = [
    { loc: `${SITE_URL}/imagen/banner/bannerprincipal.webp`, title: 'Optimus Cars SPA - Centro Automotriz Premium Santiago' },
    { loc: `${SITE_URL}/imagen/banner/bannercarwash.webp`, title: 'Autolavado Premium en Santiago' },
    { loc: `${SITE_URL}/imagen/banner/bannerlaminasdeseguridad.webp`, title: 'Láminas de Seguridad Automotriz' },
    { loc: `${SITE_URL}/imagen/banner/bannerpulido.webp`, title: 'Pulido y Detailing Profesional' },
    { loc: `${SITE_URL}/imagen/banner/bannervinilos.webp`, title: 'Wrapping y Vinilos Automotrices' },
    { loc: `${SITE_URL}/imagen/banner/bannerllantas.webp`, title: 'Pintura de Llantas y Calipers' },
    { loc: `${SITE_URL}/imagen/banner/pinturadepiezas.webp`, title: 'Pintura de Piezas Automotrices' },
  ];

  comunaPages.forEach((path) => {
    imagesByPath.set(path, bannerImages);
  });

  // Logo para el index
  const idxImgs = imagesByPath.get('/') || [];
  if (idxImgs.length > 0) {
    imagesByPath.set('/', [
      { loc: `${SITE_URL}/imagen/banner/logo.webp`, title: 'Optimus Cars SPA - Logo' },
      ...idxImgs,
    ]);
  }

  const today = new Date().toISOString().split('T')[0];

  const urls = allPaths.map((path) => {
    const priority = getPriority(path);
    const changefreq = getChangefreq(path);
    const images = imagesByPath.get(path) || [];

    const imageXml = images
      .map((img) => `
    <image:image>
      <image:loc>${img.loc}</image:loc>
      ${img.title ? `<image:title>${escapeXml(img.title)}</image:title>` : ''}
    </image:image>`)
      .join('');

    return `
  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${imageXml}
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

function getPriority(path: string): string {
  if (path === '/') return '1.0';
  if (path.startsWith('/servicio/')) return '0.8';
  if (path.startsWith('/vehiculos/')) return '0.7';
  if (path.startsWith('/comunas/')) return '0.6';
  return '0.5';
}

function getChangefreq(path: string): string {
  if (path === '/') return 'daily';
  if (path.startsWith('/servicio/')) return 'weekly';
  if (path.startsWith('/vehiculos/')) return 'weekly';
  if (path.startsWith('/comunas/')) return 'monthly';
  return 'monthly';
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}