// Línea B2B de Optimus Cars SPA: flotas corporativas, leasing y contratistas de la minería.
// Lo usan las 3 landings B2B, el menú "Empresas y Flotas" (Header), el Footer, el inicio,
// las páginas de comunas industriales, el sitemap y el schema.
import { SITE, NEGOCIO_ID, TIENDA } from './entidad';

export const WHATSAPP = '56945398710';
export const wa = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

/** Las 3 landings B2B (rutas con barra final: así las sirve Cloudflare Pages) */
export const paginasB2B = [
  {
    href: '/flotas-y-mineria/',
    nombre: 'Flotas y Minería',
    corto: 'Convenios para flotas corporativas y contratistas mineros: car wash técnico, sanitización, aire acondicionado y rotulación.',
  },
  {
    href: '/habilitacion-estandar-minero/',
    nombre: 'Habilitación Estándar Minero',
    corto: 'Láminas de seguridad con certificado por patente, Pisos 5D y rotulación para aprobar garitas de faena.',
  },
  {
    href: '/pre-devolucion-leasing-flotas/',
    nombre: 'Pre-devolución de Leasing',
    corto: 'Puesta a punto estética antes de devolver vehículos en leasing: evita cobros por daños.',
  },
] as const;

/** Comunas industriales de Santiago donde hacemos operativos en terreno (las que tienen página propia) */
export const COMUNAS_INDUSTRIALES = ['quilicura', 'pudahuel', 'maipu', 'lampa', 'huechuraba', 'san-bernardo', 'puente-alto'];

/** Tienda en línea: catálogo de Pisos Calce Perfecto 5D (enlaces sin nofollow: ambos sitios son de Optimus Cars SPA) */
export const TIENDA_URL = TIENDA;
export const TIENDA_PISOS = `${TIENDA}?cat=pisos-calce-perfecto-5d`;

/** Público objetivo para el schema de las landings B2B */
export const audienciaB2B = {
  '@type': 'BusinessAudience',
  audienceType: 'Flotas corporativas, empresas de leasing, rent-a-car y contratistas de la minería en Chile',
};

/** Service + FAQPage + BreadcrumbList para cada landing B2B */
export function schemaB2B(opts: {
  ruta: string;
  nombre: string;
  descripcion: string;
  tipo: string;
  imagen: string;
  servicios: string[];
  faqs: { q: string; a: string }[];
}) {
  const url = `${SITE}${opts.ruta}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: opts.nombre,
        serviceType: opts.tipo,
        description: opts.descripcion,
        url,
        image: `${SITE}${opts.imagen}`,
        provider: { '@id': NEGOCIO_ID },
        audience: audienciaB2B,
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Región Metropolitana de Santiago' },
          { '@type': 'Country', name: 'Chile' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: opts.nombre,
          itemListElement: opts.servicios.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: opts.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
}
