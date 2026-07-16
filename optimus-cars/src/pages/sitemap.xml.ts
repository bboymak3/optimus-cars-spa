import type { APIRoute } from 'astro';
import { servicios } from '../data/servicios';
import { marcas } from '../data/marcas';
import { comunas } from '../data/comunas';
import { subcategorias } from '../data/subcategorias';

const SITE_URL = 'https://optimuscars.cl';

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

  const today = new Date().toISOString().split('T')[0];

  const urls = allPaths.map((path) => {
    const priority = getPriority(path);
    const changefreq = getChangefreq(path);
    return `
  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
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