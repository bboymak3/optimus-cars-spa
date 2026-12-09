// Afiches (posters 3:4) de cada servicio. Se muestran debajo de la foto del Hero de su landing
// (componente AfichesServicio.astro), se suman a la Galería (galeria.ts) y al sitemap con sus páginas.
// Archivos en public/imagen/afiches/ (WebP 900×1200, nombre con palabras clave).

export interface Afiche {
  src: string;
  alt: string;
}

const A = (archivo: string, alt: string): Afiche => ({ src: `/imagen/afiches/${archivo}.webp`, alt });

export const AFICHE = {
  desabolladuraPintura: A('desabolladura-y-pintura-santiago-pintura-computarizada-taller-optimus-cars', 'Desabolladura y pintura en Santiago: pintor de Optimus Cars aplicando pintura computarizada con pistola en el taller'),
  desabolladuraLijado: A('desabolladura-reparacion-de-carroceria-lijado-pintura-santiago', 'Desabolladura y reparación de carrocería en Santiago: lijado y preparación para pintura de alta calidad en Optimus Cars'),
  domicilio: A('servicio-a-domicilio-santiago-instalacion-lamina-parabrisas-optimus-cars', 'Servicio a domicilio de Optimus Cars en Santiago: instalación de lámina en el parabrisas frente a la casa del cliente'),
  vidriosPulido: A('vidrios-y-parabrisas-santiago-pulido-de-parabrisas-optimus-cars', 'Vidrios y parabrisas en Santiago: pulido de parabrisas para eliminar rayas y opacidad en Optimus Cars'),
  vidriosEquipo: A('pulido-de-parabrisas-cambio-de-vidrios-reparacion-santiago-optimus-cars', 'Cambio de vidrios, pulido de parabrisas y reparación de daños menores en Santiago - Optimus Cars'),
  laminasPuerta: A('laminas-de-seguridad-santiago-instalacion-en-puerta-garantia-10-anos', 'Láminas de seguridad en Santiago: técnicos de Optimus Cars instalando la lámina en el vidrio de la puerta, con 10 años de garantía'),
  laminasCertificado: A('laminas-de-seguridad-certificado-oficial-control-solar-santiago', 'Láminas de seguridad con certificado oficial y control solar en Santiago: instalación en el taller de Optimus Cars'),
  // Servicios electromecánicos (afiches apaisados 1200×900, con variantes -640/-960): Hero de cada landing
  scanner: A('scanner-automotriz-diagnostico-computarizado-multimarca-santiago', 'Afiche de Optimus Cars: técnico usando un scanner automotriz multimarca para el diagnóstico computarizado de motor, ABS, Airbag y transmisión en Santiago'),
  electricidad: A('electricidad-automotriz-fugas-bateria-cortocircuitos-reles-santiago', 'Afiche de Optimus Cars: técnico midiendo con multímetro bajo el capó para detectar fugas de batería, cortocircuitos y fallas de relés en Santiago'),
  motorArranque: A('reparacion-cambio-motor-arranque-solenoide-carbones-santiago', 'Afiche de Optimus Cars: técnico con un motor de arranque para reparación de solenoide, carbones e inducido en Santiago'),
  alternador: A('reparacion-mantenimiento-alternador-sistema-de-carga-santiago', 'Afiche de Optimus Cars: alternador revisado con multímetro para la reparación y mantenimiento del sistema de carga en Santiago'),
  frenos: A('diagnostico-reparacion-frenos-pastillas-discos-abs-santiago', 'Afiche de Optimus Cars: cambio de pastillas, discos y revisión del caliper de freno con el auto en elevador en Santiago'),
  radio: A('instalacion-desbloqueo-radio-auto-carplay-android-auto-santiago', 'Afiche de Optimus Cars: instalación de radio multimedia con Apple CarPlay y Android Auto en el tablero de un auto en Santiago'),
  cierreCentralizado: A('instalacion-reparacion-cierre-centralizado-actuadores-santiago', 'Afiche de Optimus Cars: puerta desarmada para reparar el actuador del cierre centralizado en Santiago'),
  seguridad: A('instalacion-gps-alarma-cortacorriente-inmovilizador-auto-santiago', 'Afiche de Optimus Cars: instalación de GPS bajo el tablero con rastreo en tiempo real en el celular, alarma y cortacorriente en Santiago'),
  aireAcondicionado: A('recarga-aire-acondicionado-calefaccion-auto-santiago-optimus-cars', 'Recarga de aire acondicionado y calefacción del auto en Santiago: técnicos de Optimus Cars midiendo presiones con manómetros, ideal cuando hay mucho calor'),
};

/** Afiches por página (ruta sin barra final) */
export const afichesPorPagina: Record<string, Afiche[]> = {
  '/laminas-de-seguridad': [AFICHE.laminasCertificado, AFICHE.laminasPuerta],
  '/aire-acondicionado': [AFICHE.aireAcondicionado],
  '/aire-acondicionado/carga-gas': [AFICHE.aireAcondicionado],
  '/vidrios-y-parabrisas': [AFICHE.vidriosEquipo, AFICHE.vidriosPulido],
  '/cambio-de-parabrisas': [AFICHE.vidriosEquipo],
  '/cambio-de-vidrios-laterales': [AFICHE.vidriosEquipo],
  '/pulido-de-vidrios': [AFICHE.vidriosPulido],
  '/desabolladura-y-pintura': [AFICHE.desabolladuraPintura, AFICHE.desabolladuraLijado],
  '/servicio-a-domicilio': [AFICHE.domicilio],
};
