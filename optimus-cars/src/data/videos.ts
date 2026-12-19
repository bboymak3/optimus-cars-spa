// Galería de videos: trabajos reales grabados en Optimus Cars SPA.
// Para agregar un video:
//   1. Optimizarlo y generar su portada con scripts/video-trabajo.sh (queda en /public/videos/,
//      con nombre de palabras clave separadas con guiones; misma regla que las fotos).
//   2. Agregar un objeto al inicio del arreglo `videos` (el más nuevo primero).
// Cada video aparece en /videos, en su categoría, en la ficha del trabajo (si tiene `trabajo`)
// y en el sitemap de videos.
import type { CategoriaTrabajo } from './trabajos';

export interface Video {
  /** Nombre del archivo sin extensión (también es el id del video) */
  slug: string;
  titulo: string;
  /** 1–2 frases: lo que se ve en el video */
  descripcion: string;
  /** Categoría de servicio (mismas claves que Nuestros Trabajos) */
  categoria: CategoriaTrabajo;
  /** slug del trabajo en src/data/trabajos.ts, si el video es de un vehículo publicado */
  trabajo?: string;
  /** Duración en segundos */
  duracion: number;
  /** Fecha de publicación (AAAA-MM-DD) */
  fecha: string;
  /** Orientación del video: vertical (celular) u horizontal */
  vertical: boolean;
}

export const videos: Video[] = [
  {
    slug: 'calipers-fucsia-terminados-llanta-14-santiago',
    titulo: 'Calipers pintados en fucsia, trabajo terminado',
    descripcion:
      'Caliper pintado en fucsia visto entre los rayos de la llanta de 14 pulgadas, en nuestro taller de Santiago.',
    categoria: 'scaliper',
    trabajo: 'pintura-calipers-tambores-freno-fucsia-santiago',
    duracion: 12,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'recorrido-calipers-fucsia-ruedas-santiago',
    titulo: 'Recorrido por las ruedas con calipers fucsia',
    descripcion:
      'Recorrido por las ruedas del auto celeste con los calipers pintados en fucsia, en Santiago.',
    categoria: 'scaliper',
    trabajo: 'pintura-calipers-tambores-freno-fucsia-santiago',
    duracion: 10,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'montaje-tambor-freno-fucsia-santiago',
    titulo: 'Montaje del tambor de freno pintado en fucsia',
    descripcion:
      'Técnico de Optimus Cars montando el tambor de freno trasero recién pintado en fucsia, en Santiago.',
    categoria: 'scaliper',
    trabajo: 'pintura-calipers-tambores-freno-fucsia-santiago',
    duracion: 13,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'pintura-caliper-fucsia-con-pistola-santiago',
    titulo: 'Pintura de caliper en fucsia con pistola',
    descripcion:
      'Pintura del caliper montado en fucsia con pistola, con el contorno de la rueda enmascarado con papel, en Santiago.',
    categoria: 'scaliper',
    trabajo: 'pintura-calipers-tambores-freno-fucsia-santiago',
    duracion: 27,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'pintura-tambores-freno-fucsia-santiago',
    titulo: 'Pintura de tambores de freno en fucsia',
    descripcion:
      'Pintado de los tambores de freno sobre el mesón, desde el fondo blanco hasta el fucsia brillante, en nuestro taller de Santiago.',
    categoria: 'scaliper',
    trabajo: 'pintura-calipers-tambores-freno-fucsia-santiago',
    duracion: 56,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'laminas-seguridad-laterales-terminadas-toyota-fortuner-santiago',
    titulo: 'Toyota Fortuner con láminas de seguridad terminadas',
    descripcion:
      'Recorrido por la Toyota Fortuner con las láminas de seguridad ya instaladas en el parabrisas y los vidrios laterales, en nuestro taller de Santiago.',
    categoria: 'laminas',
    trabajo: 'toyota-fortuner-laminas-seguridad-8-micras-laterales-4-micras-parabrisas-santiago',
    duracion: 7,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'instalacion-lamina-luneta-trasera-toyota-fortuner-santiago',
    titulo: 'Instalación de lámina de seguridad en la luneta trasera de una Toyota Fortuner',
    descripcion:
      'Técnico de Optimus Cars instalando y alisando la lámina de seguridad en la luneta trasera de la Toyota Fortuner, con el portalón abierto, en Santiago.',
    categoria: 'laminas',
    trabajo: 'toyota-fortuner-laminas-seguridad-8-micras-laterales-4-micras-parabrisas-santiago',
    duracion: 27,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'moldeado-lamina-parabrisas-exterior-toyota-fortuner-santiago',
    titulo: 'Moldeado de la lámina del parabrisas de una Toyota Fortuner',
    descripcion:
      'Limpieza del parabrisas y moldeado de la lámina de seguridad por el exterior de la Toyota Fortuner, en nuestro taller de Santiago.',
    categoria: 'laminas',
    trabajo: 'toyota-fortuner-laminas-seguridad-8-micras-laterales-4-micras-parabrisas-santiago',
    duracion: 19,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'instalacion-lamina-parabrisas-interior-toyota-fortuner-santiago',
    titulo: 'Instalación de lámina en el parabrisas de una Toyota Fortuner por dentro',
    descripcion:
      'Técnicos de Optimus Cars instalando la lámina de seguridad en el parabrisas de la Toyota Fortuner desde el interior, en Santiago.',
    categoria: 'laminas',
    trabajo: 'toyota-fortuner-laminas-seguridad-8-micras-laterales-4-micras-parabrisas-santiago',
    duracion: 8,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'capot-pintado-terminado-mazda-cx5-santiago',
    titulo: 'Mazda CX-5: capot pintado y terminado',
    descripcion:
      'Recorrido por el capot del Mazda CX-5 con la pintura nueva y brillo, después de la pintura automotriz, en Santiago.',
    categoria: 'pintura',
    trabajo: 'mazda-cx5-pintura-automotriz-capot-aleron-santiago',
    duracion: 26,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'aleron-pintado-terminado-mazda-cx5-santiago',
    titulo: 'Mazda CX-5: alerón pintado y terminado',
    descripcion:
      'Alerón trasero del Mazda CX-5 con la pintura nueva y brillo, en Santiago.',
    categoria: 'pintura',
    trabajo: 'mazda-cx5-pintura-automotriz-capot-aleron-santiago',
    duracion: 13,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'lijado-capot-preparacion-pintura-mazda-cx5-santiago',
    titulo: 'Lijado del capot del Mazda CX-5 antes de pintar',
    descripcion:
      'Técnico de Optimus Cars lijando el capot del Mazda CX-5 para retirar la pintura deteriorada y prepararlo para pintar, en Santiago.',
    categoria: 'pintura',
    trabajo: 'mazda-cx5-pintura-automotriz-capot-aleron-santiago',
    duracion: 25,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'aleron-mazda-cx5-pintura-descascarada-antes-santiago',
    titulo: 'Mazda CX-5: alerón con la pintura descascarada',
    descripcion:
      'Alerón trasero del Mazda CX-5 con la pintura descascarada por un mal producto aplicado, antes del trabajo, en Santiago.',
    categoria: 'pintura',
    trabajo: 'mazda-cx5-pintura-automotriz-capot-aleron-santiago',
    duracion: 7,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'capot-mazda-cx5-pintura-deteriorada-antes-santiago',
    titulo: 'Mazda CX-5: capot con la pintura deteriorada',
    descripcion:
      'Capot del Mazda CX-5 con la pintura opaca y manchada por un mal producto aplicado, antes del trabajo, en Santiago.',
    categoria: 'pintura',
    trabajo: 'mazda-cx5-pintura-automotriz-capot-aleron-santiago',
    duracion: 14,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'panel-puerta-salpicado-pintura-fiat-fullback-santiago',
    titulo: 'Fiat Fullback: panel de puerta salpicado de pintura',
    descripcion:
      'Panel de la puerta del conductor de la Fiat Fullback salpicado de pintura y el interior con los asientos desmontados, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 6,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'puesto-conductor-limpio-fiat-fullback-santiago',
    titulo: 'Fiat Fullback: puesto del conductor limpio',
    descripcion:
      'Recorrido por el puesto del conductor de la Fiat Fullback con la alfombra y el asiento limpios, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 12,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'lavado-exterior-espuma-fiat-fullback-santiago',
    titulo: 'Lavado exterior con espuma de la Fiat Fullback',
    descripcion:
      'Fiat Fullback roja cubierta de espuma y lavado a mano de la carrocería con guante, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 17,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'limpieza-tapiz-interior-terminado-fiat-fullback-santiago',
    titulo: 'Fiat Fullback: interior terminado tras la limpieza de tapiz',
    descripcion:
      'Recorrido por el interior de la Fiat Fullback terminado: alfombra y asientos limpios después de retirar la pintura derramada, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 30,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'retiro-alfombra-derrame-pintura-fiat-fullback-santiago',
    titulo: 'Retiro de alfombra por derrame de pintura en Fiat Fullback',
    descripcion:
      'Técnico de Optimus Cars retirando la alfombra de la Fiat Fullback para llegar a la pintura derramada, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 31,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'aspirado-piso-pintura-fiat-fullback-santiago',
    titulo: 'Aspirado del piso con pintura en Fiat Fullback',
    descripcion:
      'Aspirado de restos de pintura y pelusa en el piso metálico de la Fiat Fullback, junto a los pedales, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 26,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'lavado-exterior-piso-sin-alfombra-fiat-fullback-santiago',
    titulo: 'Fiat Fullback: lavado exterior y piso sin alfombra',
    descripcion:
      'Fiat Fullback roja con espuma de lavado y recorrido por el piso metálico sin alfombra antes de la limpieza, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 29,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'alfombra-reinstalada-fiat-fullback-santiago',
    titulo: 'Alfombra reinstalada en Fiat Fullback',
    descripcion:
      'La alfombra de la Fiat Fullback ya limpia y reinstalada después de retirar la pintura derramada, en nuestro taller de Santiago.',
    categoria: 'autolavado',
    trabajo: 'fiat-fullback-limpieza-tapiz-derrame-pintura-santiago',
    duracion: 16,
    fecha: '2026-12-19',
    vertical: true,
  },
  {
    slug: 'instalacion-pantalla-multimedia-hyundai-i10-santiago',
    titulo: 'Instalación de pantalla multimedia en Hyundai i10',
    descripcion:
      'Tablero del Hyundai i10 abierto y montaje de la nueva pantalla multimedia en la consola central, en nuestro taller de Santiago.',
    categoria: 'accesorios',
    trabajo: 'hyundai-i10-instalacion-pantalla-multimedia-santiago',
    duracion: 5,
    fecha: '2026-12-13',
    vertical: true,
  },
  {
    slug: 'yamaha-r15-v4-llantas-pintadas-rojo-candy-santiago',
    titulo: 'Yamaha R15 V4 con llantas pintadas en rojo candy',
    descripcion:
      'Recorrido por la Yamaha R15 V4 terminada: llantas pintadas en rojo candy de alto brillo, detalles en vinilo negro y rojo y cera Blend, en nuestro taller de Santiago.',
    categoria: 'scaliper',
    trabajo: 'yamaha-r15-v4-pintura-llantas-rojo-candy-santiago',
    duracion: 21,
    fecha: '2026-11-22',
    vertical: true,
  },
  {
    slug: 'pintura-llantas-negro-satinado-efecto-plastico-optimus-cars-santiago',
    titulo: 'Pintura de llantas negro satinado, efecto plástico',
    descripcion:
      'Llantas de aleación de 7 rayos recién pintadas en negro satinado con efecto plástico, en nuestro taller de Santiago.',
    categoria: 'scaliper',
    trabajo: 'pintura-llantas-negro-satinado-efecto-plastico-santiago',
    duracion: 18,
    fecha: '2026-10-28',
    vertical: true,
  },
];

export const videoSrc = (v: Video) => `/videos/${v.slug}.mp4`;
export const videoPoster = (v: Video) => `/videos/${v.slug}.webp`;
/** Duración en formato ISO 8601 (para schema.org y el sitemap) */
export const duracionISO = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${s % 60}S`;
export const duracionTexto = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
