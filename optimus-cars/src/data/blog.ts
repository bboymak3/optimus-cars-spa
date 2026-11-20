// Blog de trabajos realizados (/blog). Cada artículo cuenta trabajos reales de Nuestros Trabajos (src/data/trabajos.ts)
// con sus fotos, y enlaza al servicio, a las fichas de los vehículos y a la tienda.
// Regla: solo se escribe lo que muestran las fotos, lo que dicen las fichas o lo que ya publica la landing del servicio.
// Las fotos se toman de las fichas con foto('slug-del-trabajo', índice): si la foto no existe, el build falla.
import { trabajos } from './trabajos';

export interface FotoBlog {
  src: string;
  alt: string;
}

export interface SeccionBlog {
  h2: string;
  parrafos: string[];
  lista?: string[];
  fotos?: FotoBlog[];
}

export interface ArticuloBlog {
  slug: string;
  /** H1 del artículo */
  titulo: string;
  /** <title> completo, con "| Optimus Cars" al final (máx. 60 caracteres; si no dice "Optimus Cars", el layout le agrega "| Optimus Cars SPA") */
  metaTitle: string;
  /** Meta description (70–160 caracteres); también se usa en las tarjetas */
  descripcion: string;
  /** Fecha de publicación (AAAA-MM-DD) */
  fecha: string;
  /** Slug del servicio en src/data/servicios.ts (enlace, tienda relacionada y bloque "Del blog" en la landing) */
  servicio: string;
  servicioNombre: string;
  /** Slugs de las fichas de Nuestros Trabajos que cuenta el artículo */
  trabajos: string[];
  /** Etiqueta corta de la tarjeta */
  etiqueta: string;
  portada: FotoBlog;
  intro: string[];
  secciones: SeccionBlog[];
}

/** Foto de una ficha de Nuestros Trabajos (índice desde 0). Falla el build si no existe. */
function foto(slug: string, i: number, alt?: string): FotoBlog {
  const t = trabajos.find((x) => x.slug === slug);
  const f = t?.fotos[i];
  if (!f) throw new Error(`blog.ts: no existe la foto ${i} del trabajo "${slug}"`);
  return { src: f.src, alt: alt || f.alt };
}

const I20 = 'hyundai-i20-2027-laminas-seguridad-certificadas-8-micras-domicilio-maipu';
const RIO = 'kia-rio-5-laminas-seguridad-polarizadas-domicilio-conchali';
const HILUX = 'toyota-hilux-doble-cabina-laminas-seguridad-polarizadas-12-micras-santiago';
const RAV4 = 'toyota-rav4-2027-laminas-seguridad-8-micras-pisos-calce-perfecto-5d-santiago';
const BMW550 = 'bmw-550i-2013-polarizado-certificado-nanoceramico-santiago';
const JIMNY_LAM = 'suzuki-jimny-2026-laminas-seguridad-nanoceramicas-santiago';
const WRANGLER = 'jeep-wrangler-unlimited-rubicon-laminas-seguridad-polarizadas-santiago';
const PATRIOT = 'jeep-patriot-pintura-llantas-negro-satinado-santiago';
const LLANTAS = 'pintura-llantas-negro-satinado-efecto-plastico-santiago';
const BMW218 = 'bmw-218-2022-cambio-de-parabrisas-santiago';
const EXEED = 'exeed-lx-2023-cambio-optico-delantero-domicilio-lo-barnechea';
const TUCSON = 'hyundai-tucson-limpieza-tapiceria-santiago';
const JIMNY_VIN = 'suzuki-jimny-2026-diseno-instalacion-graficas-personalizadas-santiago';
const RUBICON_ZOC = 'jeep-wrangler-rubicon-vinilo-protector-zocalo-interior-santiago';

export const articulos: ArticuloBlog[] = [
  {
    slug: 'recarga-de-aire-acondicionado-a-domicilio-como-lo-hacemos',
    titulo: 'Recarga de aire acondicionado a domicilio: cómo lo hacemos paso a paso',
    metaTitle: 'Recarga de aire acondicionado a domicilio | Optimus Cars',
    descripcion: 'Así hacemos la recarga de aire acondicionado del auto a domicilio en Santiago: detección de fugas con UV, vacío, gas R134a y control de presiones.',
    fecha: '2026-11-20',
    servicio: 'aire-acondicionado',
    servicioNombre: 'Recarga de Aire Acondicionado',
    trabajos: [],
    etiqueta: 'Aire acondicionado',
    portada: { src: '/imagen/calefaccionsantiago/banner-recarga-aire-acondicionado-auto-santiago.webp', alt: 'Recarga de aire acondicionado del auto con manómetros de alta y baja presión, Optimus Cars Santiago' },
    intro: [
      'Cuando hay mucho calor en Santiago y el aire acondicionado del auto deja de enfriar, casi siempre falta gas refrigerante o hay una fuga en el circuito. En Optimus Cars hacemos la recarga de aire acondicionado a domicilio en las 52 comunas de la Región Metropolitana, o en nuestro taller de Eduardo Matte 1998, Santiago.',
      'Una recarga bien hecha no es solo "echar gas": hay que revisar fugas, sacar la humedad del sistema y cargar la cantidad exacta que pide el fabricante. Te contamos cómo lo hacemos.',
    ],
    secciones: [
      {
        h2: 'Señales de que tu aire acondicionado necesita recarga',
        parrafos: ['Estas son las señales más comunes de que el sistema perdió gas o tiene un problema:'],
        lista: [
          'El aire sale tibio o tarda mucho en enfriar.',
          'Enfría bien al partir y después pierde fuerza.',
          'Tuviste que recargarlo hace poco y volvió a fallar: probablemente hay una fuga.',
          'Los vidrios se empañan y el aire no logra sacarlos.',
        ],
      },
      {
        h2: 'El proceso de recarga de gas R134a, paso a paso',
        parrafos: [
          'Llevamos equipos portátiles de recuperación y carga, así que todo el proceso se hace en tu casa, tu oficina o donde estés:',
        ],
        lista: [
          'Diagnóstico del sistema con trazador UV para encontrar fugas en mangueras, juntas, válvulas y conexiones.',
          'Recuperación del gas que queda en el sistema.',
          'Vacío profundo de 30 minutos para eliminar la humedad y el aire acumulados.',
          'Prueba de estanqueidad para confirmar que el circuito no pierde.',
          'Carga de gas R134a certificado según el peso que indica el fabricante del vehículo.',
          'Verificación de presiones de alta y baja, temperatura de salida y funcionamiento del electroventilador.',
        ],
        fotos: [{ src: '/imagen/calefaccionsantiago/recarga-de-gas-en-santiago-para-vehiculos-calefaccion-optimuscars.jpeg', alt: 'Técnico conectando los manómetros del equipo de recarga de aire acondicionado al motor del auto' }],
      },
      {
        h2: '¿Por qué es importante detectar fugas antes de cargar?',
        parrafos: [
          'El refrigerante no se consume con el uso normal. Si el aire perdió gas, es porque se está escapando por algún punto del circuito. Cargar gas sin revisar significa que en pocas semanas vuelve a faltar.',
          'Por eso el trazador UV es el primer paso: nos muestra dónde está la fuga para resolverla antes de cargar, y así la recarga dura.',
        ],
      },
      {
        h2: '¿Cuánto demora y cuánto cuesta?',
        parrafos: [
          'El servicio completo toma entre 60 y 90 minutos. La recarga de gas R134a tiene un valor desde $35.000 e incluye el diagnóstico de fugas con UV, la recuperación del gas, el vacío, la carga de refrigerante nuevo y la verificación de presiones.',
          'Atendemos de lunes a viernes de 9:30 a 19:00, sábados de 9:30 a 16:00 y domingos de 10:00 a 16:00. Escríbenos por WhatsApp y coordinamos la visita.',
        ],
      },
    ],
  },
  {
    slug: 'laminas-de-seguridad-a-domicilio-maipu-y-conchali',
    titulo: 'Láminas de seguridad a domicilio: dos trabajos reales en Maipú y Conchalí',
    metaTitle: 'Láminas de seguridad a domicilio en Maipú | Optimus Cars',
    descripcion: 'Instalamos láminas de seguridad a domicilio en un Hyundai i20 2027 en Maipú y un Kia Rio 5 en Conchalí. Así trabajamos en la casa del cliente.',
    fecha: '2026-11-20',
    servicio: 'laminas-de-seguridad',
    servicioNombre: 'Láminas de Seguridad',
    trabajos: [I20, RIO],
    etiqueta: 'Láminas de seguridad',
    portada: foto(I20, 0),
    intro: [
      'No hace falta llevar el auto al taller para instalar láminas de seguridad. Con nuestro servicio a domicilio vamos hasta tu casa u oficina y hacemos el trabajo ahí mismo. Estos son dos trabajos reales que hicimos en la Región Metropolitana.',
    ],
    secciones: [
      {
        h2: 'Hyundai i20 2027 en Maipú: láminas certificadas de 8 micras',
        parrafos: [
          'Fuimos hasta Maipú para instalar láminas de seguridad certificadas de 8 micras en este Hyundai i20 2027. Todo el trabajo se hizo en la casa del cliente.',
          'Desarmamos los paneles de las puertas y sacamos los vidrios para aplicar la lámina en el vidrio completo, de borde a borde. En la luneta trasera moldeamos la lámina a la curva del vidrio antes de instalarla.',
        ],
        fotos: [foto(I20, 8), foto(I20, 9), foto(I20, 4), foto(I20, 1)],
      },
      {
        h2: 'Kia Rio 5 en Conchalí: instalación frente a la casa del cliente',
        parrafos: [
          'En Conchalí instalamos láminas de seguridad polarizadas en un Kia Rio 5. El trabajo se hizo en la calle, frente a la casa del cliente, sin que tuviera que mover el auto.',
          'Trabajamos los vidrios laterales con las puertas abiertas y aplicamos la lámina también en la luneta trasera.',
        ],
        fotos: [foto(RIO, 0), foto(RIO, 4), foto(RIO, 3)],
      },
      {
        h2: 'Qué ganas con las láminas de seguridad',
        parrafos: ['En los dos casos el resultado fue el mismo: vidrios protegidos y un auto más cómodo.'],
        lista: [
          'Más resistencia del vidrio ante impactos y portonazos.',
          'Más privacidad para los ocupantes.',
          'Menos calor dentro de la cabina y protección contra los rayos UV.',
          'Sin mover el auto: vamos a las 52 comunas de la Región Metropolitana.',
        ],
      },
    ],
  },
  {
    slug: 'laminas-de-seguridad-8-o-12-micras-toyota-hilux-y-rav4',
    titulo: '¿Láminas de seguridad de 8 o 12 micras? Lo vemos en una Toyota Hilux y una RAV4',
    metaTitle: 'Láminas de seguridad: ¿8 o 12 micras? | Optimus Cars',
    descripcion: 'Instalamos láminas de seguridad de 12 micras en una Toyota Hilux y de 8 micras en una RAV4 2027. Te contamos qué cambia según el grosor de la lámina.',
    fecha: '2026-11-20',
    servicio: 'laminas-de-seguridad',
    servicioNombre: 'Láminas de Seguridad',
    trabajos: [HILUX, RAV4],
    etiqueta: 'Láminas de seguridad',
    portada: foto(HILUX, 0),
    intro: [
      'Una de las preguntas más comunes al cotizar láminas de seguridad es qué grosor elegir. El grosor se mide en micras: mientras más micras, más gruesa es la lámina y más resistencia le suma al vidrio. Lo vemos con dos trabajos reales de nuestro taller en Santiago.',
    ],
    secciones: [
      {
        h2: 'Toyota Hilux doble cabina: láminas polarizadas de 12 micras',
        parrafos: [
          'En esta Toyota Hilux doble cabina instalamos láminas de seguridad polarizadas de 12 micras en los vidrios de las cuatro puertas y en la luneta trasera de la cabina.',
          'Es una buena elección para quien busca más protección contra impactos y portonazos, además de privacidad y menos calor en la cabina.',
        ],
        fotos: [foto(HILUX, 1), foto(HILUX, 2), foto(HILUX, 3)],
      },
      {
        h2: 'Toyota RAV4 2027: láminas de 8 micras en todos los vidrios',
        parrafos: [
          'En la RAV4 2027 instalamos láminas de seguridad de 8 micras en el parabrisas, los vidrios de las puertas y la luneta trasera del portalón. Antes de empezar protegimos el tablero, los asientos, la maleta y los paneles con toallas y plástico.',
          'Aplicamos la lámina con solución de montaje y espátula para que quedara sin burbujas, y completamos la protección del interior con Pisos Calce Perfecto 5D hechos a la medida de la RAV4.',
        ],
        fotos: [foto(RAV4, 0), foto(RAV4, 1), foto(RAV4, 4)],
      },
      {
        h2: 'Entonces, ¿8 o 12 micras?',
        parrafos: [
          'Las dos son láminas de seguridad: protegen el vidrio y bajan el calor. La diferencia está en el grosor: la de 12 micras le suma más resistencia al vidrio. Lo mejor es contarnos qué auto tienes y para qué lo usas, y te recomendamos la que más te conviene.',
        ],
      },
    ],
  },
  {
    slug: 'polarizado-nanoceramico-bmw-550i-retiro-y-medicion',
    titulo: 'Polarizado certificado nanocerámico en un BMW 550i: retiro, instalación y medición',
    metaTitle: 'Polarizado nanocerámico en BMW 550i | Optimus Cars',
    descripcion: 'Retiramos el polarizado antiguo de un BMW 550i 2013 e instalamos polarizado certificado nanocerámico. Medimos la transmisión de luz: 26,4 %.',
    fecha: '2026-11-20',
    servicio: 'polarizado',
    servicioNombre: 'Polarizado',
    trabajos: [BMW550],
    etiqueta: 'Polarizado',
    portada: foto(BMW550, 0),
    intro: [
      'Este BMW 550i 2013 llegó a nuestro taller de Eduardo Matte 1998, Santiago, con un polarizado antiguo. El cliente quería cambiarlo por un polarizado certificado nanocerámico. Te mostramos cómo lo hicimos.',
    ],
    secciones: [
      {
        h2: 'Primero, retirar el polarizado antiguo',
        parrafos: [
          'Antes de instalar la lámina nueva hay que sacar la anterior por completo, para que el vidrio quede limpio y la nueva se adhiera bien, sin marcas ni burbujas.',
        ],
      },
      {
        h2: 'Instalación de la lámina nanocerámica',
        parrafos: [
          'Instalamos la lámina nanocerámica en los vidrios laterales y en la luneta. La luneta es curva, así que moldeamos la lámina con pistola de calor para que siga la forma del vidrio.',
        ],
        fotos: [foto(BMW550, 6), foto(BMW550, 7), foto(BMW550, 3)],
      },
      {
        h2: 'Medimos la transmisión de luz',
        parrafos: [
          'Al terminar medimos cuánta luz deja pasar el vidrio con un medidor Tint-Chek Pro. Los vidrios marcaron 26,4 % de transmisión de luz: así el cliente sabe exactamente qué tan oscuro quedó su auto.',
        ],
        fotos: [foto(BMW550, 4), foto(BMW550, 5)],
      },
      {
        h2: 'El resultado',
        parrafos: ['El BMW quedó con un polarizado parejo en los vidrios laterales y la luneta, con más privacidad y menos calor dentro del auto.'],
        fotos: [foto(BMW550, 1), foto(BMW550, 2)],
      },
    ],
  },
  {
    slug: 'laminas-de-seguridad-en-4x4-suzuki-jimny-y-jeep-wrangler',
    titulo: 'Láminas de seguridad en 4x4: Suzuki Jimny 2026 y Jeep Wrangler Rubicon',
    metaTitle: 'Láminas de seguridad en Jimny y Wrangler | Optimus Cars',
    descripcion: 'Instalamos láminas de seguridad nanocerámicas en un Suzuki Jimny 2026 y polarizadas en un Jeep Wrangler Rubicon. Así trabajamos en nuestro taller.',
    fecha: '2026-11-20',
    servicio: 'laminas-de-seguridad',
    servicioNombre: 'Láminas de Seguridad',
    trabajos: [JIMNY_LAM, WRANGLER],
    etiqueta: 'Láminas de seguridad',
    portada: foto(JIMNY_LAM, 0),
    intro: [
      'Los 4x4 tienen vidrios con formas muy distintas a las de un auto común, y cada lámina hay que cortarla a la medida. Estos son dos trabajos de nuestro taller en Santiago.',
    ],
    secciones: [
      {
        h2: 'Suzuki Jimny 2026: láminas nanocerámicas cortadas a medida',
        parrafos: [
          'En este Jimny 2026 cortamos la lámina a la medida de cada vidrio en el taller y la instalamos en los vidrios de las puertas, las ventanas laterales traseras y la luneta.',
        ],
        fotos: [foto(JIMNY_LAM, 6), foto(JIMNY_LAM, 5), foto(JIMNY_LAM, 3), foto(JIMNY_LAM, 4)],
      },
      {
        h2: 'Jeep Wrangler Rubicon: desarme de paneles para cubrir el vidrio completo',
        parrafos: [
          'En el Wrangler Unlimited Rubicon desarmamos los paneles de puerta para trabajar el vidrio completo, cortamos cada lámina a la medida exacta de sus vidrios y la aplicamos a mano, incluida la luneta trasera del portalón. El resultado es un acabado limpio, sin burbujas y con el vidrio protegido de borde a borde.',
        ],
        fotos: [foto(WRANGLER, 0), foto(WRANGLER, 4), foto(WRANGLER, 3)],
      },
      {
        h2: 'Lo que ganan estos 4x4',
        parrafos: ['Con las láminas, los dos vehículos quedaron con:'],
        lista: [
          'Vidrios protegidos contra impactos y portonazos.',
          'Más privacidad para los ocupantes.',
          'Menos calor dentro de la cabina.',
        ],
      },
    ],
  },
  {
    slug: 'pintura-de-llantas-negro-satinado-jeep-patriot',
    titulo: 'Pintura de llantas en negro satinado: el cambio de un Jeep Patriot',
    metaTitle: 'Pintura de llantas negro satinado | Optimus Cars',
    descripcion: 'Pintamos en negro satinado las llantas de un Jeep Patriot y un juego de llantas de aleación: enmascarado, fondo y pintura con pistola en Santiago.',
    fecha: '2026-11-20',
    servicio: 'pintura-de-llantas',
    servicioNombre: 'Pintura de Llantas',
    trabajos: [PATRIOT, LLANTAS],
    etiqueta: 'Pintura de llantas',
    portada: foto(PATRIOT, 0),
    intro: [
      'Pintar las llantas es una de las formas más simples de cambiarle la cara a un auto sin comprar llantas nuevas. Te mostramos dos trabajos en negro satinado hechos en nuestro taller de Santiago.',
    ],
    secciones: [
      {
        h2: 'Jeep Patriot: de plateado a negro satinado',
        parrafos: [
          'Este Jeep Patriot llegó con sus llantas de aleación plateadas. Protegimos cada neumático con cinta y plástico, aplicamos fondo gris y luego la pintura negra con pistola, rayo por rayo.',
          'Una vez seca la pintura, montamos las llantas de vuelta: un look más deportivo que combina con la carrocería negra.',
        ],
        fotos: [foto(PATRIOT, 5), foto(PATRIOT, 2), foto(PATRIOT, 1)],
      },
      {
        h2: 'Llantas de 7 rayos con efecto plástico',
        parrafos: [
          'En este juego de llantas de aleación de 7 rayos, el cliente eligió negro satinado con efecto plástico: una terminación sin brillo, de aspecto sobrio y deportivo. La pintura cubre la cara completa, los rayos y el interior del aro, con un acabado parejo en todas las piezas.',
        ],
        fotos: [foto(LLANTAS, 0), foto(LLANTAS, 2)],
      },
      {
        h2: 'Cómo pintamos las llantas',
        parrafos: ['El proceso que seguimos en el taller:'],
        lista: [
          'Enmascarado del neumático con cinta y plástico.',
          'Aplicación de fondo.',
          'Pintura con pistola, rayo por rayo, para un acabado parejo.',
          'Secado y montaje de las llantas en el vehículo.',
        ],
      },
    ],
  },
  {
    slug: 'cambio-de-parabrisas-bmw-218-paso-a-paso',
    titulo: 'Cambio de parabrisas en un BMW 218 2022, paso a paso',
    metaTitle: 'Cambio de parabrisas BMW 218 paso a paso | Optimus Cars',
    descripcion: 'Cambiamos el parabrisas de un BMW 218 2022 en nuestro taller de Santiago: retiro, limpieza del marco, adhesivo de poliuretano y montaje con ventosas.',
    fecha: '2026-11-20',
    servicio: 'cambio-de-parabrisas',
    servicioNombre: 'Cambio de Parabrisas',
    trabajos: [BMW218],
    etiqueta: 'Parabrisas',
    portada: foto(BMW218, 0),
    intro: [
      'Un parabrisas trizado o quebrado afecta la visibilidad y la seguridad. Así cambiamos el parabrisas de este BMW 218 2022 en nuestro taller de Eduardo Matte 1998, Santiago.',
    ],
    secciones: [
      {
        h2: '1. Retiro del parabrisas anterior y limpieza del marco',
        parrafos: [
          'Retiramos el vidrio anterior y dejamos limpio el marco, protegiendo el tablero y los asientos durante todo el trabajo.',
        ],
        fotos: [foto(BMW218, 2)],
      },
      {
        h2: '2. Adhesivo de poliuretano en todo el contorno',
        parrafos: ['Aplicamos un cordón de adhesivo de poliuretano en todo el marco, que es lo que mantiene el parabrisas firme y sellado.'],
        fotos: [foto(BMW218, 3)],
      },
      {
        h2: '3. Montaje del parabrisas nuevo',
        parrafos: [
          'Montamos el parabrisas nuevo con ventosas, lo centramos y lo fijamos con cinta mientras el adhesivo cura.',
        ],
        fotos: [foto(BMW218, 4), foto(BMW218, 5), foto(BMW218, 1)],
      },
      {
        h2: 'El resultado',
        parrafos: ['Un parabrisas nuevo, bien asentado y con la visibilidad original desde la cabina.'],
        fotos: [foto(BMW218, 6)],
      },
    ],
  },
  {
    slug: 'cambio-de-optico-a-domicilio-exeed-lx-lo-barnechea',
    titulo: 'Óptico roto y con humedad: cambio a domicilio en un Exeed LX en Lo Barnechea',
    metaTitle: 'Cambio de óptico a domicilio Exeed LX | Optimus Cars',
    descripcion: 'El óptico de un Exeed LX 2023 tenía el lente roto y humedad. Lo cambiamos a domicilio en Lo Barnechea, retirando el parachoques delantero.',
    fecha: '2026-11-20',
    servicio: 'pulido-de-focos',
    servicioNombre: 'Ópticos y Focos',
    trabajos: [EXEED],
    etiqueta: 'Ópticos',
    portada: foto(EXEED, 0),
    intro: [
      'Un óptico con el lente roto deja entrar agua y polvo, y con el tiempo la humedad empaña el foco y baja la iluminación. Eso le pasaba a este Exeed LX 2023, y lo resolvimos a domicilio en Lo Barnechea.',
    ],
    secciones: [
      {
        h2: 'El problema: lente roto y humedad dentro del foco',
        parrafos: [
          'El óptico delantero original tenía el lente roto y le había entrado humedad. Eso afecta la iluminación y deja pasar agua y polvo al interior del foco.',
        ],
        fotos: [foto(EXEED, 3), foto(EXEED, 2)],
      },
      {
        h2: 'El trabajo, en la entrada de la casa del cliente',
        parrafos: [
          'Retiramos el parachoques delantero para llegar al óptico, lo cambiamos por uno nuevo y volvimos a armar todo el frontal. El cliente no tuvo que llevar el auto al taller.',
        ],
        fotos: [foto(EXEED, 1), foto(EXEED, 0)],
      },
    ],
  },
  {
    slug: 'limpieza-de-tapiceria-hyundai-tucson-antes-y-despues',
    titulo: 'Limpieza de tapicería de un Hyundai Tucson: antes y después',
    metaTitle: 'Limpieza de tapicería: antes y después | Optimus Cars',
    descripcion: 'Desmontamos los asientos de un Hyundai Tucson, sacamos la basura escondida y limpiamos la alfombra y la tela. Mira el antes y después.',
    fecha: '2026-11-20',
    servicio: 'limpieza-de-tapiz',
    servicioNombre: 'Limpieza de Tapiz',
    trabajos: [TUCSON],
    etiqueta: 'Tapicería',
    portada: foto(TUCSON, 0),
    intro: [
      'Este Hyundai Tucson llegó a nuestro taller de Santiago con los asientos de tela manchados, la alfombra con manchas y, bajo los asientos traseros, paja, envoltorios y basura acumulada. Así quedó.',
    ],
    secciones: [
      {
        h2: 'Antes: manchas y basura escondida bajo los asientos',
        parrafos: [
          'Mucha suciedad no se ve hasta que se sacan los asientos: bajo la banca trasera había paja, envoltorios y basura.',
        ],
        fotos: [foto(TUCSON, 3), foto(TUCSON, 5), foto(TUCSON, 7)],
      },
      {
        h2: 'Desmontamos los asientos para limpiar a fondo',
        parrafos: [
          'Desmontamos los asientos para llegar a toda la alfombra del piso, retiramos la suciedad acumulada y limpiamos la alfombra delantera, trasera y laterales. Luego limpiamos la tela de los asientos delanteros y de la banca trasera, y volvimos a instalar todo.',
        ],
        fotos: [foto(TUCSON, 9), foto(TUCSON, 10)],
      },
      {
        h2: 'Después: un interior limpio',
        parrafos: ['El resultado: un interior limpio, sin manchas a la vista y sin la basura que se escondía bajo los asientos.'],
        fotos: [foto(TUCSON, 1), foto(TUCSON, 2)],
      },
    ],
  },
  {
    slug: 'vinilos-graficas-personalizadas-jimny-y-proteccion-zocalos-rubicon',
    titulo: 'Vinilos para tu auto: gráficas personalizadas en un Jimny y protección de zócalos en un Rubicon',
    metaTitle: 'Vinilos: gráficas y protección de zócalos | Optimus Cars',
    descripcion: 'Diseñamos e instalamos gráficas personalizadas en un Suzuki Jimny 2026 y protegimos con vinilo los zócalos de un Jeep Wrangler Rubicon.',
    fecha: '2026-11-20',
    servicio: 'wrapping',
    servicioNombre: 'Wrapping y Vinilos',
    trabajos: [JIMNY_VIN, RUBICON_ZOC],
    etiqueta: 'Vinilos',
    portada: foto(JIMNY_VIN, 0),
    intro: [
      'El vinilo sirve para mucho más que cambiar el color de un auto: con él se pueden hacer gráficas a medida o proteger piezas que se desgastan con el uso. Te mostramos dos trabajos de nuestro taller en Santiago.',
    ],
    secciones: [
      {
        h2: 'Suzuki Jimny 2026: gráficas diseñadas a medida',
        parrafos: [
          'Para este Jimny 2026 diseñamos en el computador una gráfica a la medida de su carrocería: la palabra "Terraventura", una silueta de montañas, franjas en amarillo y negro, una textura de piedras y el logo Jimny 4x4.',
          'Marcamos la posición con cinta guía, aplicamos cada pieza de vinilo con espátula y retiramos el papel de transferencia, haciendo calzar las líneas de una puerta a la otra.',
        ],
        fotos: [foto(JIMNY_VIN, 1), foto(JIMNY_VIN, 3), foto(JIMNY_VIN, 2)],
      },
      {
        h2: 'Jeep Wrangler Rubicon: vinilo protector en los zócalos',
        parrafos: [
          'Los zócalos interiores de este Rubicon estaban rayados por el roce de los pies al subir y bajar. Aplicamos vinilo protector y lo moldeamos con pistola de calor para que siguiera cada curva de la pieza.',
          'Ahora el vinilo recibe el desgaste en lugar del plástico original, y las rayas ya no se ven.',
        ],
        fotos: [foto(RUBICON_ZOC, 4), foto(RUBICON_ZOC, 7), foto(RUBICON_ZOC, 0)],
      },
    ],
  },
];

export const articuloPorSlug = (slug: string) => articulos.find((a) => a.slug === slug);
export const articulosPorServicio = (servicio: string) => articulos.filter((a) => a.servicio === servicio);
export const articulosPorTrabajo = (trabajo: string) => articulos.filter((a) => a.trabajos.includes(trabajo));

/** Fecha en texto: "20 de noviembre de 2026" */
export function fechaTexto(fecha: string) {
  const [a, m, d] = fecha.split('-').map(Number);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${d} de ${meses[m - 1]} de ${a}`;
}
