export interface Testimonio {
  name: string;
  location?: string;
  rating: 5;
  text: string;
  vehicle?: string;
  service: string;
  date: string;
  isLocalGuide: boolean;
}

// Reseñas reales del perfil de Google de Optimus Cars SPA (transcritas de capturas del perfil).
// Las que Google muestra cortadas ("… más") se dejan solo con el texto visible.
export const testimonios: Testimonio[] = [
  {
    name: "Fabiola Mac-Vicar",
    rating: 5,
    text: "Muy buen servicio. Muy amables, profesionales y dejaron todo limpio",
    service: "general",
    date: "Hace 1 semana",
    isLocalGuide: false,
  },
  {
    name: "Alejandro Avila",
    rating: 5,
    text: "Excelente servicio, me ayudaron a solucionar el problema del parabrisas de mi auto.",
    service: "cambio-de-parabrisas",
    date: "Hace 2 semanas",
    isLocalGuide: false,
  },
  {
    name: "Roxana Varela",
    rating: 5,
    text: "Excelente experiencia en Optimus Cars. Llevé mi auto para instalar un vidrio lateral que me habían roto y quedé realmente muy conforme.",
    service: "cambio-de-vidrios-laterales",
    date: "Hace 1 semana",
    isLocalGuide: false,
  },
  {
    name: "Marco Figueroa",
    rating: 5,
    text: "Trabajo muy prifesuonal y ordenado",
    service: "general",
    date: "Hace 5 días",
    isLocalGuide: true,
  },
  {
    name: "Mario Zapata",
    rating: 5,
    text: "Limpieza total, mi señora quedó contenta...",
    service: "estetica-interior",
    date: "Hace 1 semana",
    isLocalGuide: false,
  },
  {
    name: "williams briceño",
    rating: 5,
    text: "",
    service: "general",
    date: "Hace 1 día",
    isLocalGuide: false,
  },
  {
    name: "Alejandro Ignacio",
    rating: 5,
    text: "Servicio impecable, llegaron a la hora acordada e hicieron un trabajo excelente.",
    service: "general",
    date: "Hace 1 día",
    isLocalGuide: false,
  },
  {
    name: "Ejackxandra Oliveros",
    rating: 5,
    text: "Amo , me encantó lo dejaron impecable super detallistas 💯 recomendado🌸🌸🌸",
    service: "general",
    date: "Hace 1 día",
    isLocalGuide: false,
  },
  {
    name: "Maria Fernanda Oñate Ortiz",
    rating: 5,
    text: "Realizaron la instalacion de laminas de seguridad en mi domicilio y la experiencia completa fue excelente.",
    service: "laminas-de-seguridad",
    date: "Hace 2 semanas",
    isLocalGuide: false,
  },
  {
    name: "Aplicaciones Tv",
    rating: 5,
    text: "Excelente servicio!! Mi auto salió como nuevo y con láminas de seguridad! Recomendado",
    service: "laminas-de-seguridad",
    date: "Hace 2 semanas",
    isLocalGuide: false,
  },
  {
    name: "CLAUDIO GONZALEZ",
    rating: 5,
    text: "Solo decir que muy buen servicio , amables y los precios son buenisimos , además que prestan servicios los fin de semana agendando hora.",
    service: "general",
    date: "Hace 2 meses",
    isLocalGuide: false,
  },
  {
    name: "Hector Aranguren Dario",
    rating: 5,
    text: "Muyyyy buena calidad excelente trabajo, super recomendados el polarizado super",
    service: "polarizado",
    date: "Hace 5 meses",
    isLocalGuide: false,
  },
  {
    name: "Edgar Briceño",
    rating: 5,
    text: "Buen servicio. Llevo siempre mi camioneta y la dejan impecable.",
    vehicle: "Camioneta",
    service: "general",
    date: "Hace 5 meses",
    isLocalGuide: false,
  },
  {
    name: "Genesis Guapache",
    rating: 5,
    text: "Excelente Servicio, se dedicaron por completo a dejarlo impecable, el auto quedó excelente, he ido a muchos autolavados y no lo dejan así.",
    service: "autolavado",
    date: "Hace 1 mes",
    isLocalGuide: true,
  },
  {
    name: "Walter Lusero",
    rating: 5,
    text: "Buen servicio y puntual muy responsables.",
    service: "general",
    date: "Hace 6 meses",
    isLocalGuide: false,
  },
  {
    name: "Call Center",
    rating: 5,
    text: "Optimus Car totalmente recomendado. Hemos llevado nuestros vehículos y el servicio ha sido impecable: rápidos, profesionales y muy detallistas.",
    service: "general",
    date: "Hace 6 meses",
    isLocalGuide: false,
  },
];

// Interruptor para ocultar todas las reseñas del sitio sin borrarlas (false = ocultas)
export const MOSTRAR_RESENAS = true;

// Reseñas con texto (en Google se puede dejar solo estrellas; esas no se muestran como tarjeta)
const conTexto = (t: Testimonio) => MOSTRAR_RESENAS && t.text.trim().length > 0;

/** Reseñas que se pueden mostrar en el sitio (vacío si MOSTRAR_RESENAS es false) */
export const testimoniosVisibles = testimonios.filter(conTexto);

export function getTestimoniosByService(serviceSlug: string): Testimonio[] {
  return testimonios.filter((t) => t.service === serviceSlug && conTexto(t));
}

export function getTestimoniosRandom(count: number): Testimonio[] {
  const shuffled = testimonios.filter(conTexto).sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}