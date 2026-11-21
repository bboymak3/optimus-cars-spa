// Afiches de "Nuestros Servicios en Detalle": los usa el inicio y las landings B2B
// (componente ServiciosDetalle.astro). Solo afiches reales que existen en public/.
export interface AficheServicio {
  id: string;
  src: string;
  href: string;
  nombre: string;
  /** Texto corto para la versión B2B (flotas, minería y leasing) */
  b2b: string;
}

export const afichesServicios: AficheServicio[] = [
  { id: 'autolavado', src: '/imagen/banner/bannercarwash.webp', href: '/autolavado/', nombre: 'Autolavado Premium', b2b: 'Lavado técnico de chasis y motor y descontaminación de polvo fino para camionetas de flota.' },
  { id: 'laminas', src: '/imagen/banner/bannerlaminasdeseguridad.webp', href: '/laminas-de-seguridad/', nombre: 'Láminas de Seguridad', b2b: 'Láminas certificadas de alto micraje con certificado por patente y 10 años de garantía.' },
  { id: 'llantas', src: '/imagen/banner/bannerllantas.webp', href: '/pintura-de-llantas/', nombre: 'Pintura de Llantas', b2b: 'Recuperación de llantas raspadas u oxidadas antes de una devolución o renovación de flota.' },
  { id: 'pulido', src: '/imagen/banner/bannerpulido.webp', href: '/pulido-de-autos/', nombre: 'Pulido de Autos', b2b: 'Corrección de rayas y recuperación de brillo para entregar vehículos impecables.' },
  { id: 'wrapping', src: '/imagen/banner/bannervinilos.webp', href: '/wrapping/', nombre: 'Wrapping y Vinilos', b2b: 'Rotulación corporativa, numeración interna y adhesivos reflectantes de alta visibilidad.' },
  { id: 'desabolladura', src: '/imagen/banner/desabolladura.jpeg', href: '/desabolladura-y-pintura/', nombre: 'Desabolladura y Pintura', b2b: 'Reparación de golpes y rayones con igualación computarizada del color de fábrica.' },
  { id: 'aire', src: '/imagen/calefaccionsantiago/banner-recarga-aire-acondicionado-auto-santiago.webp', href: '/aire-acondicionado/', nombre: 'Aire Acondicionado', b2b: 'Recarga de gas R134a, detección de fugas y mantención preventiva del climatizador.' },
  { id: 'vidrios', src: '/imagen/calefaccionsantiago/cambio-de-parabrisas-en-santiago-optimuscars.jpeg', href: '/vidrios-y-parabrisas/', nombre: 'Vidrios y Parabrisas', b2b: 'Cambio de parabrisas, reparación de piquetes y pulido técnico de vidrios.' },
];

/** Los 6 afiches que muestra el inicio (mismo orden de siempre) */
export const AFICHES_INICIO = ['autolavado', 'laminas', 'llantas', 'pulido', 'wrapping', 'desabolladura'];
