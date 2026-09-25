// Tipos de vidrio: datos compartidos por el selector del home (TiposDeVidrio)
// y la imagen interactiva de las páginas de vidrios (VidriosInteractivo).

export interface TipoVidrio {
  id: string;
  nombre: string;
  desc: string;
  detalle: string[];
  /** Valor del select "Tipo de vidrio" del modal CotizarVidriosModal */
  cotizar: 'Parabrisas' | 'Vidrio lateral' | 'Luneta';
  pagina: string;
  /** Fotos en /imagen/tipos-de-vidrio (sin sufijo); vacío si no tiene foto propia */
  fotos: string[];
}

export const TIPOS_VIDRIO_DIR = '/imagen/tipos-de-vidrio';
export const fotoTipoVidrio = (f: string) => `${TIPOS_VIDRIO_DIR}/${f}-optimuscars-santiago.webp`;

export const tiposVidrio: TipoVidrio[] = [
  {
    id: 'parabrisas-delantero',
    nombre: 'Parabrisas delantero',
    desc: 'Parabrisas homologado instalado con sellado de uretano de curado rápido.',
    detalle: [
      'Parabrisas homologado para tu marca y modelo',
      'Sellado de uretano de curado rápido',
      'A domicilio en la Región Metropolitana o en nuestro taller',
    ],
    cotizar: 'Parabrisas',
    pagina: '/cambio-de-parabrisas',
    fotos: ['parabrisas-delantero-1', 'parabrisas-delantero-2'],
  },
  {
    id: 'aleta-delantera',
    nombre: 'Aleta delantera',
    desc: 'Vidrio fijo triangular junto al espejo lateral.',
    detalle: [
      'Reposición de aletas rotas por robo o impacto',
      'Aspirado de esquirlas del habitáculo',
      'A domicilio en la Región Metropolitana o en nuestro taller',
    ],
    cotizar: 'Vidrio lateral',
    pagina: '/cambio-de-vidrios-laterales',
    fotos: ['aleta-delantera'],
  },
  {
    id: 'vidrio-puerta-delantero',
    nombre: 'Vidrio de puerta delantero',
    desc: 'Vidrio móvil de la puerta del conductor o del copiloto.',
    detalle: [
      'Reposición de vidrios de puerta rotos por robo o impacto',
      'Aspirado de esquirlas y calibración del alzacristales',
      'A domicilio en la Región Metropolitana o en nuestro taller',
    ],
    cotizar: 'Vidrio lateral',
    pagina: '/cambio-de-vidrios-laterales',
    fotos: ['vidrio-puerta-delantero-1', 'vidrio-puerta-delantero-2'],
  },
  {
    id: 'vidrio-puerta-trasero',
    nombre: 'Vidrio de puerta trasero',
    desc: 'Vidrio móvil de las puertas traseras.',
    detalle: [
      'Reposición de vidrios de puerta rotos por robo o impacto',
      'Aspirado de esquirlas y calibración del alzacristales',
      'A domicilio en la Región Metropolitana o en nuestro taller',
    ],
    cotizar: 'Vidrio lateral',
    pagina: '/cambio-de-vidrios-laterales',
    fotos: ['vidrio-puerta-trasero'],
  },
  {
    id: 'vidrio-aleta-trasero',
    nombre: 'Vidrio de aleta trasero',
    desc: 'Vidrio fijo de la puerta trasera, junto al pilar.',
    detalle: [
      'Reposición de aletas rotas por robo o impacto',
      'Aspirado de esquirlas del habitáculo',
      'A domicilio en la Región Metropolitana o en nuestro taller',
    ],
    cotizar: 'Vidrio lateral',
    pagina: '/cambio-de-vidrios-laterales',
    fotos: ['vidrio-aleta-trasero'],
  },
  {
    id: 'vidrio-lateral-trasero',
    nombre: 'Vidrio lateral trasero',
    desc: 'Vidrio fijo de la carrocería (custodia), detrás de la puerta trasera.',
    detalle: [
      'Reposición de custodias rotas por robo o impacto',
      'Aspirado de esquirlas del habitáculo',
      'A domicilio en la Región Metropolitana o en nuestro taller',
    ],
    cotizar: 'Vidrio lateral',
    pagina: '/cambio-de-vidrios-laterales',
    fotos: ['vidrio-lateral-trasero'],
  },
  {
    id: 'parabrisa-trasero',
    nombre: 'Parabrisa trasero (luneta)',
    desc: 'Vidrio trasero del portalón o maleta.',
    detalle: [
      'Reposición de lunetas rotas por robo o impacto',
      'Aspirado de esquirlas del habitáculo y maletero',
      'A domicilio en la Región Metropolitana o en nuestro taller',
    ],
    cotizar: 'Luneta',
    pagina: '/cambio-de-parabrisas',
    fotos: [],
  },
];

export const getTipoVidrio = (id: string) => tiposVidrio.find((t) => t.id === id);
