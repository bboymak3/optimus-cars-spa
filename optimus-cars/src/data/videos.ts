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
