// Entidad del negocio para los datos estructurados (JSON-LD) de todo el sitio.
// SEO.astro la publica en TODAS las páginas: Optimus Cars SPA (AutoRepair), su tienda en línea
// (tienda.optimuscars.cl, OnlineStore cuya organización matriz es Optimus Cars SPA) y el sitio web.
// Las demás páginas se refieren al negocio con { "@id": NEGOCIO_ID }.
// Solo datos que el sitio ya publica: dirección, horarios, teléfono, comunas, garantía de láminas y
// precio "desde" de la recarga de aire acondicionado.
import { comunas } from './comunas';
import { servicios } from './servicios';

export const SITE = 'https://optimuscars.cl';
export const NEGOCIO_ID = `${SITE}/#negocio`;
export const TIENDA = 'https://tienda.optimuscars.cl/';
export const TIENDA_ID = `${TIENDA}#tienda`;
export const WEBSITE_ID = `${SITE}/#sitio`;
export const INSTAGRAM = 'https://www.instagram.com/optimuscars.cl/';

const NO_SERVICIO = ['optimus-cars-spa', 'resenas', 'agendamiento', 'carroceria'];

/** Región Metropolitana + cada comuna con servicio a domicilio */
export const areaServedComunas = () => [
  { '@type': 'AdministrativeArea', name: 'Región Metropolitana de Santiago' },
  ...comunas.map((c) => ({ '@type': 'City', name: c.nombre, url: `${SITE}/comunas/${c.slug}` })),
];

/** Oferta por servicio: precio "desde" y garantía solo donde el sitio ya los publica */
export function ofertaServicio(slug: string) {
  if (slug === 'aire-acondicionado') {
    return {
      '@type': 'Offer',
      url: `${SITE}/aire-acondicionado`,
      priceCurrency: 'CLP',
      price: '35000',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: 35000, priceCurrency: 'CLP', description: 'Recarga de gas R134a desde $35.000' },
      availability: 'https://schema.org/InStock',
      seller: { '@id': NEGOCIO_ID },
    };
  }
  if (slug === 'laminas-de-seguridad') {
    return {
      '@type': 'Offer',
      url: `${SITE}/laminas-de-seguridad`,
      availability: 'https://schema.org/InStock',
      seller: { '@id': NEGOCIO_ID },
      warranty: {
        '@type': 'WarrantyPromise',
        durationOfWarranty: { '@type': 'QuantitativeValue', value: 10, unitCode: 'ANN' },
        description: 'Láminas de seguridad certificadas con hasta 10 años de garantía',
      },
    };
  }
  return undefined;
}

export const tiendaSchema = {
  '@type': 'OnlineStore',
  '@id': TIENDA_ID,
  name: 'Tienda Optimus Cars',
  url: TIENDA,
  description: 'Tienda en línea oficial de Optimus Cars SPA: Pisos Calce Perfecto 5D a la medida, protectores de cabina y accesorios para autos y camionetas, con pedido por WhatsApp.',
  logo: `${SITE}/imagen/banner/logo.png`,
  parentOrganization: { '@id': NEGOCIO_ID },
  telephone: '+56945398710',
  sameAs: [INSTAGRAM],
};

export const negocioSchema = {
  '@type': 'AutoRepair',
  '@id': NEGOCIO_ID,
  name: 'Optimus Cars SPA',
  alternateName: 'Optimus Cars',
  description:
    'Taller automotriz en Santiago (Eduardo Matte 1998): recarga de aire acondicionado a domicilio, láminas de seguridad certificadas, polarizado, vidrios y parabrisas, desabolladura y pintura, pintura de llantas, wrapping, sellado cerámico y car wash, con servicio a domicilio en las 52 comunas de la Región Metropolitana. Dueño de la tienda en línea tienda.optimuscars.cl.',
  image: `${SITE}/imagen/banner/logo.webp`,
  logo: `${SITE}/imagen/banner/logo.png`,
  url: SITE,
  telephone: '+56945398710',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Eduardo Matte 1998',
    addressLocality: 'Santiago',
    addressRegion: 'Región Metropolitana',
    postalCode: '8320000',
    addressCountry: 'CL',
  },
  geo: { '@type': 'GeoCoordinates', latitude: -33.4713548, longitude: -70.6384554 },
  hasMap: 'https://www.google.com/maps/place/Optimus+Cars+SPA/@-33.4713548,-70.6384554,17z',
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:30', closes: '19:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '09:30', closes: '16:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday'], opens: '10:00', closes: '16:00' },
  ],
  priceRange: '$$',
  paymentAccepted: 'Efectivo, Transferencia, Tarjeta de débito, Tarjeta de crédito',
  currenciesAccepted: 'CLP',
  sameAs: [INSTAGRAM, 'https://maps.app.goo.gl/GPy9juBAGtU9B5haA', 'https://maps.app.goo.gl/rqVWJ3vfiEHGNvhf6', 'https://maps.app.goo.gl/RDtYxFQTbKJR5Rct8', TIENDA],
  subOrganization: { '@id': TIENDA_ID },
  areaServed: areaServedComunas(),
  knowsAbout: [
    'Recarga de aire acondicionado automotriz', 'Gas refrigerante R134a', 'Láminas de seguridad para autos', 'Polarizado de autos',
    'Cambio de parabrisas', 'Desabolladura y pintura', 'Pintura de llantas', 'Wrapping y vinilos', 'Sellado cerámico', 'Car wash',
    'Mantenimiento estético de flotas corporativas', 'Habilitación de camionetas para faena minera', 'Láminas de seguridad con certificado por patente',
    'Rotulación vehicular corporativa', 'Puesta a punto pre-devolución de leasing',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios automotrices en Santiago',
    itemListElement: [
      ...servicios
        .filter((s) => !NO_SERVICIO.includes(s.slug))
        .map((s) => ({
          '@type': 'Offer',
          ...(ofertaServicio(s.slug) || {}),
          itemOffered: { '@type': 'Service', name: s.nombre, url: `${SITE}/${s.slug}`, description: s.tagline },
        })),
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Desabolladura y Pintura', url: `${SITE}/desabolladura-y-pintura` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Servicio a Domicilio en las 52 comunas', url: `${SITE}/servicio-a-domicilio` } },
      { '@type': 'OfferCatalog', name: 'Pisos Calce Perfecto 5D (Tienda Optimus Cars)', url: `${TIENDA}?cat=pisos-calce-perfecto-5d` },
      // Línea B2B: flotas corporativas, leasing y contratistas de la minería (src/data/b2b.ts)
      {
        '@type': 'OfferCatalog',
        name: 'Empresas y Flotas: servicios B2B para flotas, leasing y minería',
        url: `${SITE}/flotas-y-mineria/`,
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Convenios para flotas corporativas y minería', url: `${SITE}/flotas-y-mineria/` } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Habilitación estándar minero para camionetas 4x4', url: `${SITE}/habilitacion-estandar-minero/` } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Puesta a punto pre-devolución de leasing', url: `${SITE}/pre-devolucion-leasing-flotas/` } },
        ],
      },
    ],
  },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '102', bestRating: '5' },
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Optimus Cars SPA',
  url: SITE,
  inLanguage: 'es-CL',
  publisher: { '@id': NEGOCIO_ID },
};

/** Grafo que va en todas las páginas */
export const entidadGraph = {
  '@context': 'https://schema.org',
  '@graph': [negocioSchema, tiendaSchema, websiteSchema],
};
