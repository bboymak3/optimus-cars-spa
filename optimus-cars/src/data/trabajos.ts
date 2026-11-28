// Nuestros Trabajos: vehículos reales atendidos por Optimus Cars SPA (en taller o a domicilio).
// Para agregar un vehículo nuevo:
//   1. Guarda sus fotos en /public/imagen/trabajos/ en WebP, con nombre de palabras clave separadas
//      con guiones y terminado en la comuna (ej: instalacion-laminas-seguridad-polarizadas-santiago.webp).
//   2. Agrega un objeto al inicio del arreglo `trabajos` (el primero se muestra primero).
// Cada vehículo genera su página /nuestros-trabajos/<slug>, entra al sitemap y a la Galería.

export interface FotoTrabajo {
  src: string;
  alt: string;
}

/**
 * Categoría de servicio del trabajo = slug de una categoría de la Galería (src/data/galeria.ts).
 * Las fotos del vehículo se suman a esa categoría en /galeria y en la galería de la página del servicio.
 */
export const CATEGORIAS_TRABAJO = {
  laminas: { nombre: 'Láminas de seguridad y polarizado', url: '/laminas-de-seguridad' },
  vinilos: { nombre: 'Wrapping y vinilos', url: '/wrapping' },
  pulidos: { nombre: 'Pulido y sellado cerámico', url: '/pulido-de-autos' },
  autolavado: { nombre: 'Autolavado y detailing', url: '/autolavado' },
  scaliper: { nombre: 'Pintura de llantas y calipers', url: '/pintura-de-llantas' },
  pintura: { nombre: 'Desabolladura y pintura', url: '/desabolladura-y-pintura' },
  calefaccionsantiago: { nombre: 'Aire acondicionado', url: '/aire-acondicionado' },
  vidriosparabrisas: { nombre: 'Vidrios y parabrisas', url: '/vidrios-y-parabrisas' },
  focos: { nombre: 'Ópticos y focos', url: '/pulido-de-focos' },
  humedad: { nombre: 'Extracción de humedad y secado de alfombra', url: '/extraccion-de-humedad' },
} as const;
export type CategoriaTrabajo = keyof typeof CATEGORIAS_TRABAJO;

export interface Trabajo {
  slug: string;
  /** Nombre completo del vehículo tal como se muestra en la ficha */
  vehiculo: string;
  marca: string;
  modelo: string;
  /** Servicio realizado (título corto) */
  servicio: string;
  /** Página del servicio en el sitio */
  servicioUrl: string;
  /** Categoría de servicio (obligatoria): agrupa el trabajo en Nuestros Trabajos y en la Galería */
  categoria: CategoriaTrabajo;
  modalidad: 'taller' | 'domicilio';
  comuna: string;
  /** Resumen de 1–2 líneas para tarjetas y meta description */
  resumen: string;
  /** Párrafos de la ficha del vehículo */
  descripcion: string[];
  /** Puntos destacados del trabajo */
  detalles: string[];
  /** La primera foto es la portada */
  fotos: FotoTrabajo[];
}

export const trabajos: Trabajo[] = [
  {
    slug: 'jac-js8-2026-laminas-seguridad-certificadas-8-micras-domicilio-maipu',
    vehiculo: 'JAC JS8 2026',
    marca: 'JAC',
    modelo: 'JS8 2026',
    servicio: 'Instalación de láminas de seguridad certificadas 8 micras',
    servicioUrl: '/laminas-de-seguridad',
    categoria: 'laminas',
    modalidad: 'domicilio',
    comuna: 'Maipú',
    resumen:
      'Láminas de seguridad certificadas de 8 micras en una JAC JS8 2026, instaladas a domicilio en Maipú, frente a la casa del cliente.',
    descripcion: [
      'Fuimos con nuestro servicio a domicilio hasta Maipú para instalar láminas de seguridad certificadas de 8 micras en esta JAC JS8 2026. Todo el trabajo se hizo frente a la casa del cliente, sin que tuviera que llevar el SUV al taller.',
      'Desarmamos los paneles interiores de las puertas para aplicar la lámina en el vidrio completo, de borde a borde, en los vidrios laterales y la luneta trasera. Al terminar medimos la transmisión de luz con un medidor Tint-Chek. El resultado: vidrios protegidos contra impactos y portonazos, con más privacidad y menos calor dentro de la cabina.',
    ],
    detalles: [
      'Láminas de seguridad certificadas de 8 micras',
      'Vidrios laterales y luneta trasera',
      'Desarme de paneles de puerta para cubrir el vidrio completo',
      'Medición de transmisión de luz con medidor Tint-Chek',
      'Protección contra impactos, portonazos y rayos UV',
      'Trabajo realizado a domicilio · Maipú',
    ],
    fotos: [
      { src: '/imagen/trabajos/jac-js8-2026-laminas-seguridad-8-micras-domicilio-maipu.webp', alt: 'JAC JS8 2026 con láminas de seguridad certificadas de 8 micras instaladas a domicilio en Maipú' },
      { src: '/imagen/trabajos/jac-js8-vista-lateral-lamina-seguridad-certificada-maipu.webp', alt: 'Vista lateral de la JAC JS8 2026 con lámina de seguridad certificada en los vidrios, Maipú' },
      { src: '/imagen/trabajos/vidrios-laterales-jac-js8-lamina-seguridad-instalada-maipu.webp', alt: 'Vidrios laterales de la JAC JS8 con la lámina de seguridad instalada, Maipú' },
      { src: '/imagen/trabajos/puerta-trasera-jac-js8-lamina-seguridad-8-micras-maipu.webp', alt: 'Puerta trasera de la JAC JS8 con lámina de seguridad de 8 micras en el vidrio, Maipú' },
      { src: '/imagen/trabajos/medicion-transmision-luz-tint-chek-lamina-jac-js8-maipu.webp', alt: 'Medición de transmisión de luz con medidor Tint-Chek en el vidrio de la JAC JS8, Maipú' },
      { src: '/imagen/trabajos/luneta-jac-js8-lamina-seguridad-terminada-maipu.webp', alt: 'Luneta trasera de la JAC JS8 con la lámina de seguridad terminada, Maipú' },
      { src: '/imagen/trabajos/luneta-jac-js8-antes-instalacion-lamina-maipu.webp', alt: 'Luneta trasera de la JAC JS8 antes de instalar la lámina de seguridad, Maipú' },
      { src: '/imagen/trabajos/instalacion-laminas-seguridad-a-domicilio-jac-js8-maipu.webp', alt: 'Técnico instalando láminas de seguridad a domicilio en la JAC JS8 con las puertas abiertas, Maipú' },
      { src: '/imagen/trabajos/puertas-desarmadas-jac-js8-instalacion-lamina-maipu.webp', alt: 'Puertas de la JAC JS8 desarmadas para instalar la lámina de seguridad en el vidrio completo, Maipú' },
      { src: '/imagen/trabajos/desarme-puerta-trasera-jac-js8-lamina-vidrio-completo-maipu.webp', alt: 'Puerta trasera de la JAC JS8 sin panel interior durante la instalación de la lámina, Maipú' },
    ],
  },
  {
    slug: 'mazda-3-2021-correccion-barniz-sellado-ceramico-ppf-santiago',
    vehiculo: 'Mazda 3 2021',
    marca: 'Mazda',
    modelo: '3 2021',
    servicio: 'Corrección de barniz, sellado cerámico y PPF en Piano Black',
    servicioUrl: '/pulido-de-autos',
    categoria: 'pulidos',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Mazda 3 2021 con corrección de barniz, sellado cerámico y PPF en las piezas Piano Black, en nuestro taller de Santiago.',
    descripcion: [
      'Este Mazda 3 2021 rojo llegó a nuestro taller de Santiago para recuperar el brillo de su pintura y protegerla. Partimos con una descontaminación con clay bar para retirar las partículas adheridas al barniz y luego hicimos la corrección de barniz, puliendo capot, techo, puertas y zaga para eliminar micro rayas y opacidad.',
      'Con la pintura corregida aplicamos un sellado cerámico que deja un brillo profundo, tipo espejo, y protege el barniz del sol y la suciedad. Para terminar instalamos PPF (film de protección de pintura) en las molduras Piano Black de los pilares, una superficie que se raya con facilidad.',
    ],
    detalles: [
      'Descontaminación de pintura con clay bar',
      'Corrección de barniz: micro rayas y opacidad',
      'Sellado cerámico en toda la carrocería',
      'PPF en las molduras Piano Black',
      'Brillo profundo tipo espejo',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/mazda-3-2021-correccion-barniz-sellado-ceramico-capot-santiago.webp', alt: 'Mazda 3 2021 con el barniz corregido y sellado cerámico, capot con reflejo nítido en el taller Optimus Cars de Santiago' },
      { src: '/imagen/trabajos/mazda-3-2021-pintura-roja-brillo-sellado-ceramico-santiago.webp', alt: 'Mazda 3 2021 rojo con brillo profundo tras la corrección de barniz y el sellado cerámico, Santiago' },
      { src: '/imagen/trabajos/capot-mazda-3-reflejo-espejo-correccion-barniz-santiago.webp', alt: 'Capot del Mazda 3 con reflejo tipo espejo después de la corrección de barniz, Santiago' },
      { src: '/imagen/trabajos/mazda-3-capot-optico-brillo-profundo-ceramico-santiago.webp', alt: 'Capot y óptico del Mazda 3 con brillo profundo y protección cerámica, Santiago' },
      { src: '/imagen/trabajos/mazda-3-costado-puertas-brillo-ceramico-santiago.webp', alt: 'Costado y puertas traseras del Mazda 3 con sellado cerámico, Santiago' },
      { src: '/imagen/trabajos/mazda-3-zaga-pilar-trasero-sellado-ceramico-santiago.webp', alt: 'Zaga y pilar trasero del Mazda 3 con la pintura corregida y sellada, Santiago' },
      { src: '/imagen/trabajos/mazda-3-puerta-delantera-ppf-piano-black-pilares-santiago.webp', alt: 'Puerta delantera del Mazda 3 con PPF en las molduras Piano Black de los pilares, Santiago' },
      { src: '/imagen/trabajos/descontaminacion-pintura-clay-bar-techo-mazda-3-santiago.webp', alt: 'Descontaminación de la pintura con clay bar en el techo del Mazda 3 antes del pulido, Santiago' },
      { src: '/imagen/trabajos/mazda-3-capot-correccion-barniz-pulido-santiago.webp', alt: 'Capot del Mazda 3 durante la corrección de barniz, Santiago' },
    ],
  },
  {
    slug: 'dongfeng-nammi-2027-polarizado-nanoceramico-santiago',
    vehiculo: 'Dongfeng Nammi 2027',
    marca: 'Dongfeng',
    modelo: 'Nammi 2027',
    servicio: 'Polarizado nanocerámico',
    servicioUrl: '/polarizado',
    categoria: 'laminas',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Polarizado nanocerámico en un Dongfeng Nammi 2027 eléctrico: vidrios laterales y luneta, instalado en nuestro taller de Santiago.',
    descripcion: [
      'Este Dongfeng Nammi 2027, un hatchback eléctrico, llegó a nuestro taller de Santiago con los vidrios de fábrica para instalarle polarizado nanocerámico en los vidrios laterales y la luneta trasera.',
      'Desmontamos los vidrios de las puertas para limpiarlos y cubrirlos con la lámina de borde a borde, y en la luneta aplicamos el polarizado desde el interior, fijándolo con espátula. El auto quedó con un tono parejo en todos los vidrios, más privacidad y menos calor dentro de la cabina.',
    ],
    detalles: [
      'Polarizado nanocerámico',
      'Vidrios laterales y luneta trasera',
      'Vidrios de puerta desmontados para cubrir el vidrio completo',
      'Más privacidad y menos calor en la cabina',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/dongfeng-nammi-2027-polarizado-nanoceramico-vista-trasera-santiago.webp', alt: 'Dongfeng Nammi 2027 con polarizado nanocerámico en todos los vidrios, en el taller Optimus Cars de Santiago' },
      { src: '/imagen/trabajos/dongfeng-nammi-polarizado-nanoceramico-vidrios-laterales-santiago.webp', alt: 'Vidrios laterales del Dongfeng Nammi con polarizado nanocerámico terminado, Santiago' },
      { src: '/imagen/trabajos/dongfeng-nammi-2027-lamina-nanoceramica-puertas-delanteras-santiago.webp', alt: 'Dongfeng Nammi 2027 con lámina nanocerámica en los vidrios de las puertas, Santiago' },
      { src: '/imagen/trabajos/vidrios-laterales-dongfeng-nammi-polarizado-terminado-santiago.webp', alt: 'Vista lateral del Dongfeng Nammi con el polarizado nanocerámico terminado, Santiago' },
      { src: '/imagen/trabajos/luneta-dongfeng-nammi-polarizado-nanoceramico-santiago.webp', alt: 'Luneta trasera del Dongfeng Nammi con polarizado nanocerámico, Santiago' },
      { src: '/imagen/trabajos/dongfeng-nammi-luneta-polarizada-vista-trasera-lateral-santiago.webp', alt: 'Dongfeng Nammi con la luneta polarizada, vista trasera lateral, Santiago' },
      { src: '/imagen/trabajos/dongfeng-nammi-vidrios-sin-polarizar-antes-santiago.webp', alt: 'Dongfeng Nammi con los vidrios sin polarizar antes del trabajo, Santiago' },
      { src: '/imagen/trabajos/dongfeng-nammi-puerta-delantera-antes-polarizado-santiago.webp', alt: 'Puerta delantera del Dongfeng Nammi antes del polarizado, Santiago' },
      { src: '/imagen/trabajos/luneta-dongfeng-nammi-antes-del-polarizado-santiago.webp', alt: 'Luneta trasera del Dongfeng Nammi antes de instalar el polarizado, Santiago' },
      { src: '/imagen/trabajos/vidrio-puerta-desmontado-instalacion-polarizado-dongfeng-nammi-santiago.webp', alt: 'Vidrio de puerta del Dongfeng Nammi desmontado para instalar la lámina en el vidrio completo, Santiago' },
      { src: '/imagen/trabajos/limpieza-vidrio-desmontado-antes-polarizado-nanoceramico-santiago.webp', alt: 'Limpieza del vidrio desmontado antes de aplicar el polarizado nanocerámico, Santiago' },
      { src: '/imagen/trabajos/instalacion-lamina-nanoceramica-luneta-dongfeng-nammi-santiago.webp', alt: 'Instalación de la lámina nanocerámica en la luneta del Dongfeng Nammi, Santiago' },
      { src: '/imagen/trabajos/aplicacion-polarizado-luneta-espatula-dongfeng-nammi-santiago.webp', alt: 'Aplicación del polarizado en la luneta del Dongfeng Nammi con espátula, Santiago' },
    ],
  },
  {
    slug: 'yamaha-r15-v4-pintura-llantas-rojo-candy-santiago',
    vehiculo: 'Yamaha R15 V4',
    marca: 'Yamaha',
    modelo: 'R15 V4',
    servicio: 'Pintura de llantas en rojo candy, detalles en vinilo negro y rojo y cera Blend',
    servicioUrl: '/pintura-de-llantas',
    categoria: 'scaliper',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Yamaha R15 V4 con llantas pintadas en rojo candy, detalles en vinilo negro y rojo y cera Blend, en nuestro taller de Santiago.',
    descripcion: [
      'Esta Yamaha R15 V4 llegó a nuestro taller de Santiago para darle a sus llantas un color que combinara con el carenado rojo de la moto. Desmontamos la llanta delantera y la trasera y protegimos los rodamientos y la válvula antes de pintar.',
      'El color se construyó por capas: primero un fondo negro brillante, después una base metalizada y, encima, el rojo candy aplicado con pistola hasta lograr un acabado profundo y de alto brillo. Con las llantas montadas de nuevo, la moto quedó con un rojo que hace juego con el carenado y resalta los discos de freno.',
      'Para completar el trabajo agregamos detalles en vinilo negro y rojo y terminamos con una aplicación de cera de la marca Blend, que realza el brillo de la pintura y la protege.',
    ],
    detalles: [
      'Pintura de llanta delantera y trasera de moto',
      'Rojo candy de alto brillo a juego con el carenado',
      'Pintura por capas: fondo negro, base metalizada y color',
      'Rodamientos y válvula protegidos durante la pintura',
      'Llantas desmontadas y vueltas a montar en la moto',
      'Detalles en vinilo negro y rojo',
      'Aplicación de cera Blend para brillo y protección',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/yamaha-r15-v4-llantas-pintadas-rojo-candy-taller-santiago.webp', alt: 'Moto Yamaha R15 V4 con sus llantas pintadas en rojo candy, terminada en el taller Optimus Cars de Santiago' },
      { src: '/imagen/trabajos/llanta-delantera-yamaha-r15-rojo-candy-brillante-santiago.webp', alt: 'Llanta delantera de la Yamaha R15 V4 pintada en rojo candy brillante, montada en la moto, Santiago' },
      { src: '/imagen/trabajos/llanta-trasera-yamaha-r15-pintura-roja-terminada-santiago.webp', alt: 'Llanta trasera de la Yamaha R15 V4 con la pintura roja terminada y el neumático montado, Santiago' },
      { src: '/imagen/trabajos/par-llantas-moto-yamaha-r15-pintadas-rojo-candy-santiago.webp', alt: 'Llanta delantera y trasera de la Yamaha R15 recién pintadas en rojo candy, Santiago' },
      { src: '/imagen/trabajos/llanta-delantera-moto-pintada-rojo-candy-acabado-brillo-santiago.webp', alt: 'Llanta delantera de moto pintada en rojo candy con acabado de alto brillo, Santiago' },
      { src: '/imagen/trabajos/llanta-trasera-moto-pintada-rojo-candy-terminada-santiago.webp', alt: 'Llanta trasera de moto pintada en rojo candy y terminada, frente al taller de Santiago' },
      { src: '/imagen/trabajos/llanta-moto-fondo-negro-brillante-antes-del-color-santiago.webp', alt: 'Llanta de la moto con fondo negro brillante antes de aplicar el color, Santiago' },
      { src: '/imagen/trabajos/llanta-moto-primera-capa-color-metalizado-santiago.webp', alt: 'Llanta de la moto con la primera capa de color metalizado, Santiago' },
      { src: '/imagen/trabajos/pintor-aplicando-color-llanta-moto-pistola-santiago.webp', alt: 'Pintor aplicando el color metalizado a la llanta de la moto con pistola, Santiago' },
      { src: '/imagen/trabajos/pintura-llanta-moto-yamaha-r15-con-pistola-santiago.webp', alt: 'Pintura con pistola de la llanta de la Yamaha R15, con mascarilla y guantes, Santiago' },
      { src: '/imagen/trabajos/llanta-moto-base-roja-metalizada-secando-santiago.webp', alt: 'Llanta de la moto con la base roja metalizada aplicada, secando en el soporte, Santiago' },
      { src: '/imagen/trabajos/aplicacion-rojo-candy-llanta-moto-yamaha-r15-santiago.webp', alt: 'Aplicación del rojo candy de alto brillo sobre la llanta de la Yamaha R15, Santiago' },
    ],
  },
  {
    slug: 'honda-city-desabolladura-sin-pintura-puertas-santiago',
    vehiculo: 'Honda City',
    marca: 'Honda',
    modelo: 'City',
    servicio: 'Desabolladura sin pintura en puertas',
    servicioUrl: '/desabolladura-y-pintura',
    categoria: 'pintura',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Desabolladura sin pintura (PDR) en las puertas de un Honda City: abolladuras eliminadas conservando la pintura original, en nuestro taller de Santiago.',
    descripcion: [
      'Este Honda City llegó a nuestro taller de Santiago con varias abolladuras en la puerta delantera, una de ellas bajo el espejo, y otra en la puerta trasera. Bajo el panel de líneas de luz las deformaciones se notaban claramente, aunque la pintura no estaba dañada.',
      'Por eso las reparamos con desabolladura sin pintura (PDR): desmontamos la puerta delantera, la fijamos en el soporte de trabajo y, guiados por la lámpara LED, empujamos el metal desde adentro y lo nivelamos con martillo y punzón hasta que las líneas de luz se vieron rectas de nuevo. Las puertas quedaron lisas y con su pintura de fábrica, sin masilla ni repintado.',
    ],
    detalles: [
      'Desabolladura sin pintura (PDR)',
      'Puerta delantera y puerta trasera',
      'Se conserva la pintura original de fábrica, sin masilla ni repintado',
      'Control con lámpara LED y panel de líneas',
      'Desmontaje de la puerta para trabajar el metal por dentro',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/honda-city-puerta-delantera-reparada-desabolladura-sin-pintura-santiago.webp', alt: 'Honda City con la puerta delantera reparada con desabolladura sin pintura en el taller de Santiago' },
      { src: '/imagen/trabajos/puerta-delantera-honda-city-sin-abolladuras-pintura-original-santiago.webp', alt: 'Puerta delantera del Honda City sin abolladuras y con su pintura original, Santiago' },
      { src: '/imagen/trabajos/puerta-trasera-honda-city-reparada-desabolladura-sin-pintura-santiago.webp', alt: 'Puerta trasera del Honda City reparada con desabolladura sin pintura, Santiago' },
      { src: '/imagen/trabajos/abolladuras-puerta-delantera-honda-city-antes-reparacion-santiago.webp', alt: 'Abolladuras en la puerta delantera del Honda City antes de la reparación, Santiago' },
      { src: '/imagen/trabajos/golpe-puerta-delantera-honda-city-bajo-espejo-antes-santiago.webp', alt: 'Golpe en la puerta delantera del Honda City bajo el espejo, antes de repararlo, Santiago' },
      { src: '/imagen/trabajos/abolladuras-vistas-con-panel-led-lineas-honda-city-santiago.webp', alt: 'Abolladuras de la puerta del Honda City marcadas por el reflejo de líneas del panel LED, Santiago' },
      { src: '/imagen/trabajos/deteccion-abolladuras-panel-reflejo-lineas-desabolladura-santiago.webp', alt: 'Detección de abolladuras con el panel de líneas antes de la desabolladura sin pintura, Santiago' },
      { src: '/imagen/trabajos/abolladura-puerta-trasera-honda-city-antes-desabolladura-santiago.webp', alt: 'Abolladura en la puerta trasera del Honda City antes de la desabolladura, Santiago' },
      { src: '/imagen/trabajos/desmontaje-puerta-delantera-honda-city-desabolladura-santiago.webp', alt: 'Honda City con la puerta delantera desmontada para trabajarla por dentro, taller de Santiago' },
      { src: '/imagen/trabajos/puerta-honda-city-montada-en-soporte-desabolladura-taller-santiago.webp', alt: 'Puerta del Honda City montada en el soporte de trabajo del taller para la desabolladura, Santiago' },
      { src: '/imagen/trabajos/tecnico-desabolladura-sin-pintura-panel-led-puerta-honda-city-santiago.webp', alt: 'Técnico trabajando la puerta del Honda City bajo la lámpara LED de desabolladura, Santiago' },
      { src: '/imagen/trabajos/desabolladura-sin-pintura-martillo-punzon-lampara-led-santiago.webp', alt: 'Desabolladura sin pintura con martillo, punzón y lámpara LED sobre la puerta, Santiago' },
      { src: '/imagen/trabajos/tecnico-optimus-cars-nivelando-abolladura-puerta-honda-city-santiago.webp', alt: 'Técnico de Optimus Cars nivelando una abolladura de la puerta del Honda City, Santiago' },
      { src: '/imagen/trabajos/martillo-y-punzon-tecnica-pdr-desabolladura-sin-pintura-santiago.webp', alt: 'Martillo y punzón de la técnica PDR de desabolladura sin pintura, Santiago' },
    ],
  },
  {
    slug: 'hyundai-i20-2027-laminas-seguridad-certificadas-8-micras-domicilio-maipu',
    vehiculo: 'Hyundai i20 2027',
    marca: 'Hyundai',
    modelo: 'i20 2027',
    servicio: 'Instalación de láminas de seguridad certificadas 8 micras',
    servicioUrl: '/laminas-de-seguridad',
    categoria: 'laminas',
    modalidad: 'domicilio',
    comuna: 'Maipú',
    resumen:
      'Láminas de seguridad certificadas de 8 micras en un Hyundai i20 2027, instaladas a domicilio en Maipú, en la casa del cliente.',
    descripcion: [
      'Fuimos con nuestro servicio a domicilio hasta Maipú para instalar láminas de seguridad certificadas de 8 micras en este Hyundai i20 2027. Todo el trabajo se hizo en la casa del cliente, sin que tuviera que llevar el auto al taller.',
      'Desarmamos los paneles de las puertas y sacamos los vidrios para aplicar la lámina en el vidrio completo, de borde a borde. En la luneta trasera moldeamos la lámina a la curva del vidrio antes de instalarla. El resultado: vidrios laterales y luneta protegidos contra impactos y portonazos, con más privacidad y menos calor dentro del auto.',
    ],
    detalles: [
      'Láminas de seguridad certificadas de 8 micras',
      'Vidrios laterales y luneta trasera',
      'Desarme de paneles de puerta para cubrir el vidrio completo',
      'Protección contra impactos, portonazos y rayos UV',
      'Trabajo realizado a domicilio · Maipú',
    ],
    fotos: [
      { src: '/imagen/trabajos/hyundai-i20-2027-laminas-seguridad-8-micras-domicilio-vista-lateral-maipu.webp', alt: 'Hyundai i20 2027 con láminas de seguridad certificadas de 8 micras instaladas a domicilio en Maipú' },
      { src: '/imagen/trabajos/hyundai-i20-2027-laminas-seguridad-certificadas-vista-trasera-lateral-maipu.webp', alt: 'Vista trasera lateral del Hyundai i20 2027 con láminas de seguridad certificadas, Maipú' },
      { src: '/imagen/trabajos/hyundai-i20-2027-lamina-seguridad-ventanas-laterales-maipu.webp', alt: 'Ventanas laterales del Hyundai i20 2027 con lámina de seguridad, Maipú' },
      { src: '/imagen/trabajos/vidrios-laterales-hyundai-i20-lamina-seguridad-8-micras-maipu.webp', alt: 'Vidrios laterales del Hyundai i20 con lámina de seguridad de 8 micras, Maipú' },
      { src: '/imagen/trabajos/luneta-hyundai-i20-lamina-seguridad-instalada-maipu.webp', alt: 'Luneta trasera del Hyundai i20 con lámina de seguridad instalada, Maipú' },
      { src: '/imagen/trabajos/luneta-trasera-hyundai-i20-lamina-seguridad-terminada-maipu.webp', alt: 'Luneta trasera del Hyundai i20 con la lámina de seguridad terminada, Maipú' },
      { src: '/imagen/trabajos/hyundai-i20-luneta-y-vidrios-con-lamina-seguridad-certificada-maipu.webp', alt: 'Hyundai i20 con lámina de seguridad certificada en la luneta y los vidrios traseros, Maipú' },
      { src: '/imagen/trabajos/puerta-trasera-hyundai-i20-lamina-seguridad-8-micras-maipu.webp', alt: 'Puerta trasera abierta del Hyundai i20 con lámina de seguridad de 8 micras en el vidrio, Maipú' },
      { src: '/imagen/trabajos/instalacion-laminas-seguridad-a-domicilio-hyundai-i20-puertas-desarmadas-maipu.webp', alt: 'Instalación de láminas de seguridad a domicilio en el Hyundai i20 con las puertas desarmadas, Maipú' },
      { src: '/imagen/trabajos/desarme-puerta-trasera-hyundai-i20-instalacion-lamina-maipu.webp', alt: 'Puerta trasera del Hyundai i20 desarmada para instalar la lámina de seguridad, Maipú' },
      { src: '/imagen/trabajos/aplicacion-lamina-seguridad-luneta-hyundai-i20-maipu.webp', alt: 'Aplicación y moldeado de la lámina de seguridad en la luneta del Hyundai i20, Maipú' },
    ],
  },
  {
    slug: 'jeep-patriot-pintura-llantas-negro-satinado-santiago',
    vehiculo: 'Jeep Patriot',
    marca: 'Jeep',
    modelo: 'Patriot',
    servicio: 'Pintura de llantas negro satinado',
    servicioUrl: '/pintura-de-llantas',
    categoria: 'scaliper',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Pintura de llantas en negro satinado para un Jeep Patriot: enmascarado, fondo y pintura con pistola en nuestro taller de Santiago.',
    descripcion: [
      'Este Jeep Patriot llegó a nuestro taller en Eduardo Matte 1998, Santiago, para cambiar el color plateado de sus llantas de aleación a negro satinado.',
      'Protegimos cada neumático con cinta y plástico, aplicamos fondo gris y luego la pintura negra con pistola, rayo por rayo. Una vez seca la pintura, montamos las llantas de vuelta en el vehículo: un look más deportivo que combina con la carrocería negra.',
    ],
    detalles: [
      'Pintura de llantas de aleación en negro satinado',
      'Enmascarado de neumáticos con cinta y plástico',
      'Fondo gris y pintura aplicada con pistola',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/jeep-patriot-llantas-pintadas-negro-satinado-santiago.webp', alt: 'Jeep Patriot con las llantas pintadas en negro satinado en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/llanta-jeep-patriot-negro-satinado-recien-pintada-santiago.webp', alt: 'Llanta del Jeep Patriot recién pintada en negro, con las demás llantas enmascaradas detrás, Santiago' },
      { src: '/imagen/trabajos/pintura-llanta-negro-satinado-pistola-jeep-patriot-santiago.webp', alt: 'Pintura con pistola de una llanta del Jeep Patriot en negro satinado, Santiago' },
      { src: '/imagen/trabajos/aplicacion-pintura-negro-satinado-llanta-jeep-patriot-santiago.webp', alt: 'Aplicación de pintura negro satinado en la llanta del Jeep Patriot, Santiago' },
      { src: '/imagen/trabajos/pintor-optimus-pintando-llantas-jeep-patriot-santiago.webp', alt: 'Pintor de Optimus Cars pintando una llanta del Jeep Patriot con pistola, Santiago' },
      { src: '/imagen/trabajos/llantas-jeep-patriot-con-fondo-gris-y-pintura-negra-santiago.webp', alt: 'Llantas del Jeep Patriot con fondo gris y pintura negra en proceso, Santiago' },
    ],
  },
  {
    slug: 'bmw-550i-2013-polarizado-certificado-nanoceramico-santiago',
    vehiculo: 'BMW 550i 2013',
    marca: 'BMW',
    modelo: '550i 2013',
    servicio: 'Retiro e instalación de polarizado certificado nanocerámico',
    servicioUrl: '/polarizado',
    categoria: 'laminas',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Retiro del polarizado anterior e instalación de polarizado certificado nanocerámico en un BMW 550i 2013, en nuestro taller de Santiago.',
    descripcion: [
      'Este BMW 550i 2013 llegó a nuestro taller en Eduardo Matte 1998, Santiago, para retirar el polarizado que tenía e instalar polarizado certificado nanocerámico.',
      'Retiramos la lámina anterior, instalamos la lámina nanocerámica en los vidrios laterales y la luneta, moldeándola con pistola de calor en la luneta curva, y medimos la transmisión de luz con un medidor Tint-Chek Pro: los vidrios marcaron 26,4 %.',
    ],
    detalles: [
      'Retiro del polarizado anterior',
      'Polarizado certificado nanocerámico en vidrios laterales y luneta',
      'Lámina moldeada con pistola de calor en la luneta',
      'Transmisión de luz medida: 26,4 % (Tint-Chek Pro)',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/bmw-550i-2013-polarizado-certificado-nanoceramico-vista-lateral-santiago.webp', alt: 'BMW 550i 2013 con polarizado certificado nanocerámico instalado en Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/bmw-550i-polarizado-nanoceramico-terminado-taller-optimus-santiago.webp', alt: 'BMW 550i con el polarizado nanocerámico terminado frente al taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/puertas-traseras-bmw-550i-lamina-polarizada-nanoceramica-santiago.webp', alt: 'Vidrios de las puertas traseras del BMW 550i con lámina polarizada nanocerámica, Santiago' },
      { src: '/imagen/trabajos/luneta-trasera-bmw-550i-polarizado-certificado-santiago.webp', alt: 'Luneta trasera del BMW 550i con polarizado certificado, Santiago' },
      { src: '/imagen/trabajos/medicion-transmision-luz-polarizado-bmw-550i-tint-chek-santiago.webp', alt: 'Medición de transmisión de luz de 26,4 % en el polarizado del BMW 550i con Tint-Chek Pro, Santiago' },
      { src: '/imagen/trabajos/verificacion-polarizado-certificado-bmw-550i-medidor-santiago.webp', alt: 'Verificación del polarizado certificado del BMW 550i con medidor en el vidrio trasero, Santiago' },
      { src: '/imagen/trabajos/instalacion-polarizado-luneta-bmw-550i-pistola-calor-santiago.webp', alt: 'Instalación del polarizado en la luneta del BMW 550i con pistola de calor y espátula, Santiago' },
      { src: '/imagen/trabajos/tecnico-optimus-instalando-polarizado-nanoceramico-bmw-550i-santiago.webp', alt: 'Técnico de Optimus Cars instalando polarizado nanocerámico en el BMW 550i, Santiago' },
    ],
  },
  {
    slug: 'suzuki-jimny-2026-laminas-seguridad-nanoceramicas-santiago',
    vehiculo: 'Suzuki Jimny 2026',
    marca: 'Suzuki',
    modelo: 'Jimny 2026',
    servicio: 'Instalación de láminas de seguridad nanocerámicas',
    servicioUrl: '/laminas-de-seguridad',
    categoria: 'laminas',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Láminas de seguridad nanocerámicas en los vidrios laterales y la luneta de un Suzuki Jimny 2026, instaladas en nuestro taller de Santiago.',
    descripcion: [
      'Este Suzuki Jimny 2026 llegó a nuestro taller en Eduardo Matte 1998, Santiago, para la instalación de láminas de seguridad nanocerámicas.',
      'Cortamos la lámina a la medida de cada vidrio en el taller y la instalamos en los vidrios de las puertas, las ventanas laterales traseras y la luneta. El resultado: vidrios polarizados y protegidos contra impactos y portonazos, más privacidad y menos calor dentro de la cabina.',
    ],
    detalles: [
      'Láminas de seguridad nanocerámicas',
      'Vidrios de las puertas, ventanas laterales traseras y luneta',
      'Protección contra impactos, portonazos y rayos UV',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/suzuki-jimny-2026-laminas-seguridad-nanoceramicas-vista-lateral-santiago.webp', alt: 'Suzuki Jimny 2026 con láminas de seguridad nanocerámicas instaladas en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/ventana-trasera-suzuki-jimny-lamina-nanoceramica-instalada-santiago.webp', alt: 'Ventana lateral trasera del Suzuki Jimny con lámina nanocerámica instalada, Santiago' },
      { src: '/imagen/trabajos/suzuki-jimny-2026-vidrios-laterales-lamina-seguridad-taller-santiago.webp', alt: 'Vidrios laterales del Suzuki Jimny 2026 con lámina de seguridad, en el taller de Santiago' },
      { src: '/imagen/trabajos/luneta-trasera-suzuki-jimny-lamina-seguridad-nanoceramica-santiago.webp', alt: 'Luneta trasera del Suzuki Jimny con lámina de seguridad nanocerámica, Santiago' },
      { src: '/imagen/trabajos/suzuki-jimny-2026-vista-trasera-laminas-nanoceramicas-santiago.webp', alt: 'Vista trasera del Suzuki Jimny 2026 con láminas nanocerámicas en ventanas y luneta, Santiago' },
      { src: '/imagen/trabajos/vidrio-puerta-suzuki-jimny-instalacion-lamina-seguridad-santiago.webp', alt: 'Vidrio de la puerta del Suzuki Jimny durante la instalación de la lámina de seguridad, Santiago' },
      { src: '/imagen/trabajos/corte-lamina-nanoceramica-suzuki-jimny-taller-optimus-santiago.webp', alt: 'Corte de la lámina nanocerámica para el Suzuki Jimny en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/suzuki-jimny-2026-en-taller-instalacion-laminas-seguridad-santiago.webp', alt: 'Suzuki Jimny 2026 en el taller para la instalación de láminas de seguridad, Santiago' },
    ],
  },
  {
    slug: 'jeep-wrangler-rubicon-vinilo-protector-zocalo-interior-santiago',
    vehiculo: 'Jeep Wrangler Rubicon',
    marca: 'Jeep',
    modelo: 'Wrangler Rubicon',
    servicio: 'Instalación de vinilo protector en zócalo interior',
    servicioUrl: '/wrapping',
    categoria: 'vinilos',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Vinilo protector en los zócalos interiores de un Jeep Wrangler Rubicon: cubre las rayas del uso y protege el plástico, en nuestro taller de Santiago.',
    descripcion: [
      'Este Jeep Wrangler Rubicon llegó a nuestro taller en Eduardo Matte 1998, Santiago, con los zócalos interiores de las puertas rayados por el roce de los pies al subir y bajar.',
      'Aplicamos vinilo protector sobre el zócalo, moldeándolo con pistola de calor para que siga cada curva y quiebre de la pieza. El resultado: zócalos con una terminación pareja, sin las rayas a la vista y con una capa que recibe el desgaste en lugar del plástico original.',
    ],
    detalles: [
      'Vinilo protector en zócalos interiores delanteros y traseros',
      'Moldeado con pistola de calor siguiendo la forma de la pieza',
      'Cubre las rayas del uso y protege el plástico original',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/vinilo-protector-zocalo-interior-jeep-wrangler-rubicon-puerta-conductor-santiago.webp', alt: 'Zócalo de la puerta del conductor del Jeep Wrangler Rubicon con vinilo protector instalado, Santiago' },
      { src: '/imagen/trabajos/zocalo-puerta-trasera-jeep-rubicon-vinilo-protector-instalado-santiago.webp', alt: 'Zócalo de la puerta trasera del Jeep Rubicon con vinilo protector instalado en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/zocalo-trasero-jeep-rubicon-vinilo-negro-linea-roja-santiago.webp', alt: 'Zócalo trasero del Jeep Rubicon con vinilo negro y línea roja, Santiago' },
      { src: '/imagen/trabajos/detalle-vinilo-protector-zocalo-delantero-jeep-rubicon-terminado-santiago.webp', alt: 'Detalle del vinilo protector terminado en el zócalo delantero del Jeep Rubicon, Santiago' },
      { src: '/imagen/trabajos/zocalo-interior-jeep-wrangler-rubicon-rayado-antes-vinilo-santiago.webp', alt: 'Zócalo interior del Jeep Wrangler Rubicon rayado antes de instalar el vinilo, Santiago' },
      { src: '/imagen/trabajos/rayas-zocalo-interior-jeep-rubicon-antes-proteccion-santiago.webp', alt: 'Rayas en el zócalo interior del Jeep Rubicon antes de la protección, Santiago' },
      { src: '/imagen/trabajos/aplicacion-vinilo-protector-zocalo-jeep-rubicon-santiago.webp', alt: 'Aplicación del vinilo protector sobre el zócalo del Jeep Rubicon, Santiago' },
      { src: '/imagen/trabajos/moldeado-vinilo-con-pistola-de-calor-zocalo-jeep-rubicon-santiago.webp', alt: 'Moldeado del vinilo con pistola de calor en el zócalo del Jeep Rubicon, Santiago' },
    ],
  },
  {
    slug: 'hyundai-tucson-limpieza-tapiceria-santiago',
    vehiculo: 'Hyundai Tucson',
    marca: 'Hyundai',
    modelo: 'Tucson',
    servicio: 'Limpieza de tapicería',
    servicioUrl: '/limpieza-de-tapiz',
    categoria: 'autolavado',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Limpieza de tapicería de un Hyundai Tucson: desmontamos los asientos, limpiamos la alfombra del piso y la tela de los asientos, en nuestro taller de Santiago.',
    descripcion: [
      'Este Hyundai Tucson llegó a nuestro taller en Eduardo Matte 1998, Santiago, con los asientos de tela manchados, la alfombra del piso con manchas y bajo los asientos traseros paja, envoltorios y basura acumulada.',
      'Desmontamos los asientos para llegar a toda la alfombra del piso, retiramos la suciedad acumulada y limpiamos la alfombra delantera, trasera y laterales. Luego limpiamos la tela de los asientos delanteros y de la banca trasera y volvimos a instalar todo. El resultado: un interior limpio, sin manchas a la vista y sin la basura que se escondía bajo los asientos.',
    ],
    detalles: [
      'Desmontaje de asientos delanteros y banca trasera',
      'Retiro de paja, envoltorios y basura bajo los asientos',
      'Limpieza de la alfombra del piso delantero, trasero y laterales',
      'Limpieza de la tela de asientos delanteros y banca trasera',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/limpieza-tapiceria-hyundai-tucson-asientos-limpios-vista-lateral-santiago.webp', alt: 'Hyundai Tucson con la tapicería limpia, vista lateral de los asientos en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/asiento-trasero-limpio-hyundai-tucson-limpieza-tapiz-santiago.webp', alt: 'Banca trasera del Hyundai Tucson limpia después de la limpieza de tapiz, Santiago' },
      { src: '/imagen/trabajos/tela-asiento-trasero-limpia-hyundai-tucson-detalle-santiago.webp', alt: 'Detalle de la tela del asiento trasero del Hyundai Tucson ya limpia, Santiago' },
      { src: '/imagen/trabajos/asientos-delanteros-sucios-piso-manchado-hyundai-tucson-antes-santiago.webp', alt: 'Asientos delanteros sucios y alfombra manchada del Hyundai Tucson antes de la limpieza, Santiago' },
      { src: '/imagen/trabajos/asiento-delantero-con-manchas-hyundai-tucson-antes-limpieza-santiago.webp', alt: 'Asiento delantero del Hyundai Tucson con manchas antes de la limpieza de tapicería, Santiago' },
      { src: '/imagen/trabajos/tela-asiento-manchada-hyundai-tucson-antes-limpieza-santiago.webp', alt: 'Tela de asiento manchada del Hyundai Tucson antes de la limpieza, Santiago' },
      { src: '/imagen/trabajos/asiento-trasero-desmontado-sucio-hyundai-tucson-santiago.webp', alt: 'Asiento trasero del Hyundai Tucson desmontado y sucio antes de la limpieza, Santiago' },
      { src: '/imagen/trabajos/piso-trasero-con-basura-y-paja-hyundai-tucson-antes-santiago.webp', alt: 'Piso trasero del Hyundai Tucson con paja y basura bajo los asientos, antes de la limpieza, Santiago' },
      { src: '/imagen/trabajos/suciedad-bajo-asiento-trasero-hyundai-tucson-antes-santiago.webp', alt: 'Suciedad acumulada bajo el asiento trasero del Hyundai Tucson, Santiago' },
      { src: '/imagen/trabajos/interior-desarmado-sin-asientos-hyundai-tucson-limpieza-santiago.webp', alt: 'Interior del Hyundai Tucson desarmado sin asientos durante la limpieza de tapicería, Santiago' },
      { src: '/imagen/trabajos/alfombra-piso-trasero-limpia-sin-asientos-hyundai-tucson-santiago.webp', alt: 'Alfombra del piso trasero del Hyundai Tucson limpia, con los asientos desmontados, Santiago' },
      { src: '/imagen/trabajos/alfombra-piso-delantero-limpia-consola-hyundai-tucson-santiago.webp', alt: 'Alfombra del piso delantero del Hyundai Tucson limpia junto a la consola, Santiago' },
      { src: '/imagen/trabajos/alfombra-lateral-limpia-hyundai-tucson-taller-santiago.webp', alt: 'Alfombra lateral del Hyundai Tucson limpia en el taller Optimus Cars, Santiago' },
    ],
  },
  {
    slug: 'toyota-hilux-doble-cabina-laminas-seguridad-polarizadas-12-micras-santiago',
    vehiculo: 'Toyota Hilux doble cabina',
    marca: 'Toyota',
    modelo: 'Hilux doble cabina',
    servicio: 'Láminas de seguridad polarizadas 12 micras',
    servicioUrl: '/laminas-de-seguridad',
    categoria: 'laminas',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Instalación de láminas de seguridad polarizadas de 12 micras en una Toyota Hilux doble cabina (pickup), en nuestro taller de Santiago.',
    descripcion: [
      'Esta Toyota Hilux doble cabina llegó a nuestro taller en Eduardo Matte 1998, Santiago, para la instalación de láminas de seguridad polarizadas de 12 micras.',
      'Instalamos la lámina en los vidrios de las cuatro puertas y en la luneta trasera de la cabina. El resultado: vidrios polarizados y protegidos contra impactos y portonazos, más privacidad para los ocupantes y menos calor dentro de la cabina.',
    ],
    detalles: [
      'Láminas de seguridad polarizadas de 12 micras',
      'Vidrios de las cuatro puertas y luneta trasera de la cabina',
      'Protección contra impactos, portonazos y rayos UV',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/toyota-hilux-doble-cabina-laminas-seguridad-polarizadas-12-micras-santiago.webp', alt: 'Toyota Hilux doble cabina con láminas de seguridad polarizadas de 12 micras en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/toyota-hilux-ventanas-laterales-lamina-polarizada-taller-santiago.webp', alt: 'Ventanas laterales de la Toyota Hilux con lámina de seguridad polarizada, Santiago' },
      { src: '/imagen/trabajos/luneta-cabina-toyota-hilux-doble-cabina-lamina-12-micras-santiago.webp', alt: 'Luneta trasera de la cabina de la Toyota Hilux con lámina de seguridad de 12 micras, Santiago' },
      { src: '/imagen/trabajos/toyota-hilux-doble-cabina-vista-lateral-laminas-polarizadas-santiago.webp', alt: 'Vista lateral de la Toyota Hilux doble cabina con láminas polarizadas, Santiago' },
      { src: '/imagen/trabajos/vidrios-cabina-toyota-hilux-pickup-laminas-seguridad-santiago.webp', alt: 'Vidrios de la cabina de la Toyota Hilux pickup con láminas de seguridad, Santiago' },
      { src: '/imagen/trabajos/toyota-hilux-pickup-vidrios-traseros-lamina-seguridad-santiago.webp', alt: 'Vidrios traseros de la Toyota Hilux pickup con lámina de seguridad, en el taller de Santiago' },
      { src: '/imagen/trabajos/luneta-trasera-toyota-hilux-lamina-seguridad-polarizada-santiago.webp', alt: 'Luneta trasera de la Toyota Hilux con lámina de seguridad polarizada vista desde la tolva, Santiago' },
      { src: '/imagen/trabajos/puerta-delantera-toyota-hilux-lamina-seguridad-polarizada-santiago.webp', alt: 'Puerta delantera de la Toyota Hilux con lámina de seguridad polarizada, Santiago' },
      { src: '/imagen/trabajos/toyota-hilux-parabrisas-ventanas-laminas-seguridad-taller-optimus-santiago.webp', alt: 'Toyota Hilux en el taller Optimus Cars con láminas de seguridad en las ventanas, Santiago' },
    ],
  },
  {
    slug: 'pintura-llantas-negro-satinado-efecto-plastico-santiago',
    vehiculo: 'Llantas de aleación',
    marca: 'Llantas',
    modelo: 'de aleación',
    servicio: 'Pintura de llantas negro satinado, efecto plástico',
    servicioUrl: '/pintura-de-llantas',
    categoria: 'scaliper',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Pintura de llantas de aleación en negro satinado con efecto plástico, hecha en nuestro taller de Santiago: un acabado sobrio, parejo y sin brillo.',
    descripcion: [
      'Estas llantas de aleación de 7 rayos pasaron por nuestro taller en Eduardo Matte 1998, Santiago, para cambiarles el color. El cliente eligió un negro satinado con efecto plástico: una terminación sin brillo, que da un aspecto sobrio y deportivo.',
      'La pintura cubre la cara completa de cada llanta, los rayos y el interior del aro, con un acabado parejo en todas las piezas. Es una forma de renovar la estética del auto sin cambiar las llantas.',
    ],
    detalles: [
      'Pintura de llantas de aleación en negro satinado',
      'Terminación con efecto plástico, sin brillo',
      'Acabado parejo en la cara, los rayos y el interior del aro',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/pintura-llantas-negro-satinado-efecto-plastico-taller-santiago.webp', alt: 'Llanta de aleación pintada en negro satinado con efecto plástico en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/llantas-aleacion-pintadas-negro-satinado-optimus-santiago.webp', alt: 'Llantas de aleación pintadas en negro satinado en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/detalle-llanta-pintada-negro-satinado-efecto-plastico-santiago.webp', alt: 'Detalle de la llanta pintada en negro satinado con efecto plástico, Santiago' },
    ],
  },
  {
    slug: 'toyota-rav4-2027-laminas-seguridad-8-micras-pisos-calce-perfecto-5d-santiago',
    vehiculo: 'Toyota RAV4 2027',
    marca: 'Toyota',
    modelo: 'RAV4 2027',
    servicio: 'Láminas de seguridad 8 micras y Pisos Calce Perfecto 5D',
    servicioUrl: '/laminas-de-seguridad',
    categoria: 'laminas',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Instalación de láminas de seguridad de 8 micras y Pisos Calce Perfecto 5D en una Toyota RAV4 2027, en nuestro taller de Santiago.',
    descripcion: [
      'Esta Toyota RAV4 2027 llegó a nuestro taller en Eduardo Matte 1998, Santiago, para la instalación de láminas de seguridad de 8 micras y de Pisos Calce Perfecto 5D. Antes de empezar protegimos el tablero, los asientos, la maleta y los paneles de las puertas con toallas y plástico.',
      'Instalamos la lámina de seguridad en el parabrisas, los vidrios de las puertas y la luneta trasera del portalón, aplicándola con solución de montaje y espátula para que quede sin burbujas. Para completar la protección del interior, instalamos los Pisos Calce Perfecto 5D hechos a la medida de la RAV4.',
    ],
    detalles: [
      'Láminas de seguridad de 8 micras en parabrisas, vidrios laterales y luneta trasera',
      'Protección del tablero, asientos y paneles de puerta durante la instalación',
      'Pisos Calce Perfecto 5D a la medida de la RAV4',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/toyota-rav4-2027-laminas-seguridad-8-micras-taller-santiago.webp', alt: 'Toyota RAV4 2027 con láminas de seguridad de 8 micras instaladas en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/toyota-rav4-2027-parabrisas-lamina-seguridad-taller-optimus-santiago.webp', alt: 'Parabrisas de la Toyota RAV4 2027 con lámina de seguridad, en el taller Optimus Cars de Santiago' },
      { src: '/imagen/trabajos/luneta-trasera-toyota-rav4-2027-lamina-seguridad-santiago.webp', alt: 'Luneta trasera de la Toyota RAV4 2027 con lámina de seguridad, Santiago' },
      { src: '/imagen/trabajos/toyota-rav4-2027-puerta-trasera-lamina-seguridad-instalada-santiago.webp', alt: 'Vidrios traseros de la Toyota RAV4 2027 con lámina de seguridad instalada, Santiago' },
      { src: '/imagen/trabajos/pisos-calce-perfecto-5d-instalados-toyota-rav4-2027-santiago.webp', alt: 'Pisos Calce Perfecto 5D instalados en la parte trasera de la Toyota RAV4 2027, Santiago' },
      { src: '/imagen/trabajos/proteccion-tablero-instalacion-lamina-parabrisas-toyota-rav4-santiago.webp', alt: 'Tablero de la Toyota RAV4 protegido con toallas antes de instalar la lámina del parabrisas, Santiago' },
      { src: '/imagen/trabajos/aplicacion-lamina-seguridad-parabrisas-toyota-rav4-santiago.webp', alt: 'Aplicación de la lámina de seguridad con solución de montaje en el parabrisas de la Toyota RAV4, Santiago' },
      { src: '/imagen/trabajos/tecnico-instalando-lamina-seguridad-parabrisas-toyota-rav4-santiago.webp', alt: 'Técnico de Optimus Cars instalando la lámina de seguridad en el parabrisas de la Toyota RAV4, Santiago' },
      { src: '/imagen/trabajos/instalacion-lamina-seguridad-parabrisas-exterior-toyota-rav4-santiago.webp', alt: 'Parabrisas de la Toyota RAV4 durante la instalación de la lámina de seguridad, Santiago' },
      { src: '/imagen/trabajos/proteccion-panel-puerta-lamina-seguridad-toyota-rav4-santiago.webp', alt: 'Panel de puerta de la Toyota RAV4 cubierto con plástico durante la instalación de la lámina, Santiago' },
      { src: '/imagen/trabajos/tecnico-aplicando-lamina-seguridad-ventana-toyota-rav4-santiago.webp', alt: 'Técnico aplicando la lámina de seguridad en la ventana de la puerta de la Toyota RAV4, Santiago' },
      { src: '/imagen/trabajos/instalacion-lamina-luneta-trasera-portalon-toyota-rav4-santiago.webp', alt: 'Instalación de la lámina de seguridad en la luneta trasera del portalón de la Toyota RAV4, Santiago' },
    ],
  },
  {
    slug: 'exeed-lx-2023-cambio-optico-delantero-domicilio-lo-barnechea',
    vehiculo: 'Exeed LX 2023',
    marca: 'Exeed',
    modelo: 'LX 2023',
    servicio: 'Cambio de óptico delantero',
    servicioUrl: '/pulido-de-focos',
    categoria: 'focos',
    modalidad: 'domicilio',
    comuna: 'Lo Barnechea',
    resumen:
      'Cambio de óptico delantero en un Exeed LX 2023, hecho a domicilio en Lo Barnechea: retiro del parachoques y del óptico dañado y montaje del óptico nuevo.',
    descripcion: [
      'Fuimos con nuestro servicio a domicilio hasta Lo Barnechea para cambiar el óptico delantero de este Exeed LX 2023. El óptico original tenía el lente roto y le había entrado humedad, lo que afecta la iluminación y deja pasar agua y polvo al interior del foco.',
      'Trabajamos en la entrada de la casa del cliente: retiramos el parachoques delantero para llegar al óptico, lo cambiamos por uno nuevo y volvimos a armar todo. El Exeed quedó con su óptico delantero nuevo, sin que el cliente tuviera que llevar el auto al taller.',
    ],
    detalles: [
      'Retiro del parachoques delantero para acceder al óptico',
      'Cambio del óptico dañado (lente roto y con humedad) por uno nuevo',
      'Armado completo del frontal',
      'Trabajo realizado a domicilio · Lo Barnechea',
    ],
    fotos: [
      { src: '/imagen/trabajos/cambio-optico-delantero-exeed-lx-2023-domicilio-lo-barnechea.webp', alt: 'Exeed LX 2023 con el óptico delantero nuevo instalado a domicilio en Lo Barnechea' },
      { src: '/imagen/trabajos/retiro-parachoques-optico-delantero-exeed-lx-a-domicilio-lo-barnechea.webp', alt: 'Exeed LX con el parachoques retirado para cambiar el óptico delantero a domicilio, Lo Barnechea' },
      { src: '/imagen/trabajos/optico-nuevo-y-optico-danado-exeed-lx-servicio-domicilio-lo-barnechea.webp', alt: 'Óptico nuevo y óptico dañado del Exeed LX durante el servicio a domicilio en Lo Barnechea' },
      { src: '/imagen/trabajos/optico-delantero-danado-humedad-exeed-lx-lo-barnechea.webp', alt: 'Óptico delantero del Exeed LX con el lente roto y humedad en su interior, Lo Barnechea' },
    ],
  },
  {
    slug: 'bmw-218-2022-cambio-de-parabrisas-santiago',
    vehiculo: 'BMW 218 2022',
    marca: 'BMW',
    modelo: '218 2022',
    servicio: 'Cambio de parabrisas',
    servicioUrl: '/cambio-de-parabrisas',
    categoria: 'vidriosparabrisas',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Cambio de parabrisas en un BMW 218 2022: retiro del vidrio, limpieza del marco, adhesivo nuevo y montaje del parabrisas en nuestro taller de Santiago.',
    descripcion: [
      'Este BMW 218 2022 llegó a nuestro taller en Eduardo Matte 1998, Santiago, para el cambio de parabrisas. Retiramos el vidrio anterior y dejamos limpio el marco, protegiendo el tablero y los asientos durante todo el trabajo.',
      'Aplicamos un cordón de adhesivo de poliuretano en todo el marco y montamos el parabrisas nuevo con ventosas, centrándolo y fijándolo con cinta mientras el adhesivo cura. El resultado: un parabrisas nuevo, bien asentado y con la visibilidad original desde la cabina.',
    ],
    detalles: [
      'Retiro del parabrisas anterior y limpieza del marco',
      'Protección del tablero y los asientos durante el trabajo',
      'Adhesivo de poliuretano aplicado en todo el contorno',
      'Montaje del parabrisas nuevo con ventosas y fijación con cinta durante el curado',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/cambio-parabrisas-bmw-218-2022-taller-santiago.webp', alt: 'BMW 218 2022 con parabrisas nuevo instalado en el taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/parabrisas-nuevo-instalado-cinta-fijacion-bmw-218-santiago.webp', alt: 'Parabrisas nuevo del BMW 218 fijado con cinta mientras cura el adhesivo, Santiago' },
      { src: '/imagen/trabajos/retiro-parabrisas-marco-limpio-bmw-218-taller-santiago.webp', alt: 'BMW 218 sin parabrisas, con el marco limpio antes del montaje, en el taller de Santiago' },
      { src: '/imagen/trabajos/aplicacion-adhesivo-poliuretano-marco-parabrisas-bmw-218-santiago.webp', alt: 'Técnico aplicando adhesivo de poliuretano en el marco del parabrisas del BMW 218, Santiago' },
      { src: '/imagen/trabajos/parabrisas-nuevo-ventosas-antes-montaje-bmw-218-santiago.webp', alt: 'Parabrisas nuevo con ventosas listo para montar en el BMW 218, Santiago' },
      { src: '/imagen/trabajos/montaje-parabrisas-nuevo-ventosas-bmw-218-santiago.webp', alt: 'Montaje del parabrisas nuevo con ventosas en el BMW 218, Santiago' },
      { src: '/imagen/trabajos/vista-interior-parabrisas-nuevo-espejo-retrovisor-bmw-218-santiago.webp', alt: 'Vista desde la cabina del parabrisas nuevo y el espejo retrovisor del BMW 218, Santiago' },
      { src: '/imagen/trabajos/vista-interior-cabina-parabrisas-instalado-bmw-218-santiago.webp', alt: 'Cabina del BMW 218 con el parabrisas nuevo instalado, Santiago' },
    ],
  },
  {
    slug: 'suzuki-jimny-2026-diseno-instalacion-graficas-personalizadas-santiago',
    vehiculo: 'Suzuki Jimny 2026',
    marca: 'Suzuki',
    modelo: 'Jimny 2026',
    servicio: 'Diseño e instalación de gráficas personalizadas',
    servicioUrl: '/wrapping',
    categoria: 'vinilos',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Diseño e instalación de gráficas personalizadas "Terraventura", con montañas y franjas, en un Suzuki Jimny 2026, en nuestro taller de Santiago.',
    descripcion: [
      'Este Suzuki Jimny 2026 llegó a nuestro taller en Eduardo Matte 1998, Santiago, para llevar gráficas personalizadas. Diseñamos en el computador una gráfica a la medida de su carrocería: la palabra "Terraventura", una silueta de montañas, franjas en amarillo y negro, una textura de piedras y el logo Jimny 4x4.',
      'Luego marcamos la posición con cinta guía, aplicamos cada pieza de vinilo con espátula y retiramos el papel de transferencia, haciendo calzar las líneas de una puerta a la otra. La gráfica quedó instalada en ambos costados, siguiendo las líneas de las puertas y los tapabarros.',
    ],
    detalles: [
      'Diseño de gráficas personalizadas hecho a medida para el Jimny 2026',
      'Gráficas en vinilo en ambos costados: franjas, montañas, "Terraventura" y logo Jimny 4x4',
      'Instalación con cinta guía, espátula y papel de transferencia',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/diseno-instalacion-graficas-personalizadas-suzuki-jimny-2026-santiago.webp', alt: 'Suzuki Jimny 2026 con gráficas personalizadas Terraventura instaladas en Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/suzuki-jimny-franjas-vinilo-amarillo-negro-vista-lateral-santiago.webp', alt: 'Suzuki Jimny con franjas de vinilo amarillo y negro y gráfica de montañas, Santiago' },
      { src: '/imagen/trabajos/suzuki-jimny-4x4-wrapping-vinilo-vista-frontal-santiago.webp', alt: 'Vista frontal del Suzuki Jimny 4x4 con wrapping decorativo frente al taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/suzuki-jimny-2026-graficas-personalizadas-terraventura-santiago.webp', alt: 'Suzuki Jimny 2026 con gráficas personalizadas Terraventura en la entrada del taller, Santiago' },
      { src: '/imagen/trabajos/suzuki-jimny-4x4-grafica-vinilo-terraventura-taller-optimus-santiago.webp', alt: 'Suzuki Jimny 4x4 con gráfica de vinilo Terraventura frente al taller Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/detalle-vinilo-montanas-terraventura-puertas-suzuki-jimny-santiago.webp', alt: 'Detalle del vinilo de montañas y la palabra Terraventura en las puertas del Suzuki Jimny, Santiago' },
      { src: '/imagen/trabajos/diseno-grafica-vinilo-terraventura-suzuki-jimny-computador-santiago.webp', alt: 'Diseño en computador de la gráfica de vinilo Terraventura para el Suzuki Jimny, Santiago' },
      { src: '/imagen/trabajos/preparacion-cinta-guia-vinilo-lateral-suzuki-jimny-taller-santiago.webp', alt: 'Técnico marcando con cinta guía la posición del vinilo lateral del Suzuki Jimny en el taller, Santiago' },
      { src: '/imagen/trabajos/aplicacion-vinilo-terraventura-espatula-suzuki-jimny-taller-santiago.webp', alt: 'Aplicación del vinilo Terraventura con espátula en el costado del Suzuki Jimny, Santiago' },
      { src: '/imagen/trabajos/instalacion-vinilo-decorativo-montanas-puerta-suzuki-jimny-santiago.webp', alt: 'Dos técnicos instalando el vinilo de montañas en la puerta del Suzuki Jimny, Santiago' },
      { src: '/imagen/trabajos/retiro-papel-transfer-vinilo-puerta-suzuki-jimny-santiago.webp', alt: 'Retiro del papel de transferencia del vinilo en la puerta del Suzuki Jimny, Santiago' },
    ],
  },
  {
    slug: 'kia-rio-5-laminas-seguridad-polarizadas-domicilio-conchali',
    vehiculo: 'Kia Rio 5',
    marca: 'Kia',
    modelo: 'Rio 5',
    servicio: 'Instalación de láminas de seguridad polarizadas',
    servicioUrl: '/laminas-de-seguridad',
    categoria: 'laminas',
    modalidad: 'domicilio',
    comuna: 'Conchalí',
    resumen:
      'Instalación de láminas de seguridad polarizadas en un Kia Rio 5, hecha a domicilio en la comuna de Conchalí, frente a la casa del cliente.',
    descripcion: [
      'Fuimos con nuestro servicio a domicilio hasta Conchalí para instalar láminas de seguridad polarizadas en este Kia Rio 5. El trabajo se hizo en la calle, frente a la casa del cliente, sin que tuviera que mover el auto ni ir al taller.',
      'Trabajamos los vidrios laterales con las puertas abiertas y aplicamos la lámina también en la luneta trasera. El auto quedó con todos sus vidrios polarizados y protegidos: más privacidad, menos calor en la cabina y mayor resistencia ante impactos y portonazos.',
    ],
    detalles: [
      'Láminas de seguridad polarizadas en vidrios laterales y luneta trasera',
      'Instalación hecha en la calle, frente a la casa del cliente',
      'Protección contra impactos, portonazos y rayos UV',
      'Trabajo realizado a domicilio · Conchalí',
    ],
    fotos: [
      { src: '/imagen/trabajos/instalacion-laminas-seguridad-polarizadas-kia-rio-5-domicilio-conchali.webp', alt: 'Kia Rio 5 con láminas de seguridad polarizadas instaladas a domicilio en Conchalí' },
      { src: '/imagen/trabajos/kia-rio-5-vista-lateral-laminas-polarizadas-servicio-domicilio-conchali.webp', alt: 'Vista lateral del Kia Rio 5 con láminas polarizadas, servicio a domicilio en Conchalí' },
      { src: '/imagen/trabajos/kia-rio-5-vista-trasera-laminas-seguridad-polarizadas-conchali.webp', alt: 'Vista trasera del Kia Rio 5 con láminas de seguridad polarizadas, Conchalí' },
      { src: '/imagen/trabajos/luneta-trasera-kia-rio-5-lamina-polarizada-conchali.webp', alt: 'Luneta trasera del Kia Rio 5 con lámina polarizada, Conchalí' },
      { src: '/imagen/trabajos/instalacion-lamina-seguridad-puertas-kia-rio-5-a-domicilio-conchali.webp', alt: 'Instalación de lámina de seguridad con las puertas del Kia Rio 5 abiertas, a domicilio en Conchalí' },
    ],
  },
  {
    slug: 'jeep-wrangler-unlimited-rubicon-laminas-seguridad-polarizadas-santiago',
    vehiculo: 'Jeep Wrangler Unlimited Rubicon 4x4',
    marca: 'Jeep',
    modelo: 'Wrangler Unlimited Rubicon 4x4',
    servicio: 'Instalación de láminas de seguridad polarizadas',
    servicioUrl: '/laminas-de-seguridad',
    categoria: 'laminas',
    modalidad: 'taller',
    comuna: 'Santiago',
    resumen:
      'Instalación de láminas de seguridad polarizadas en todos los vidrios de un Jeep Wrangler Unlimited Rubicon 4x4, realizada en nuestro taller de Santiago.',
    descripcion: [
      'Este Jeep Wrangler Unlimited Rubicon 4x4 llegó a nuestro taller en Eduardo Matte 1998, Santiago, para la instalación de láminas de seguridad polarizadas. El objetivo: sumar protección contra impactos y portonazos, más privacidad para los ocupantes y menos calor dentro de la cabina.',
      'Desarmamos los paneles de puerta para trabajar el vidrio completo, cortamos cada lámina a la medida exacta de los vidrios del Wrangler y la aplicamos a mano, incluida la luneta trasera del portalón. El resultado es un acabado limpio, sin burbujas y con el vidrio protegido de borde a borde.',
    ],
    detalles: [
      'Láminas de seguridad polarizadas en vidrios laterales y luneta trasera',
      'Desarme de paneles de puerta para una instalación completa',
      'Corte de lámina a medida de cada vidrio del Wrangler',
      'Protección contra impactos, portonazos y rayos UV',
      'Trabajo realizado en taller · Santiago',
    ],
    fotos: [
      { src: '/imagen/trabajos/instalacion-laminas-seguridad-polarizadas-jeep-wrangler-unlimited-rubicon-santiago.webp', alt: 'Jeep Wrangler Unlimited Rubicon con láminas de seguridad polarizadas instaladas en Optimus Cars, Santiago' },
      { src: '/imagen/trabajos/jeep-wrangler-rubicon-4x4-laminas-polarizadas-frontal-santiago.webp', alt: 'Vista frontal del Jeep Wrangler Rubicon 4x4 con láminas polarizadas en el taller de Santiago' },
      { src: '/imagen/trabajos/jeep-wrangler-unlimited-laminas-seguridad-instaladas-taller-santiago.webp', alt: 'Jeep Wrangler Unlimited con láminas de seguridad instaladas en el taller Optimus Cars de Santiago' },
      { src: '/imagen/trabajos/puerta-jeep-wrangler-unlimited-lamina-seguridad-polarizada-santiago.webp', alt: 'Puerta del Jeep Wrangler Unlimited con lámina de seguridad polarizada, Santiago' },
      { src: '/imagen/trabajos/desarme-panel-puerta-instalacion-lamina-seguridad-jeep-santiago.webp', alt: 'Desarme del panel de puerta del Jeep para instalar la lámina de seguridad, Santiago' },
      { src: '/imagen/trabajos/corte-lamina-seguridad-polarizada-medida-jeep-wrangler-santiago.webp', alt: 'Corte a medida de la lámina de seguridad polarizada para el Jeep Wrangler, Santiago' },
      { src: '/imagen/trabajos/aplicacion-lamina-polarizada-luneta-trasera-jeep-wrangler-santiago.webp', alt: 'Técnico aplicando lámina polarizada en la luneta trasera del Jeep Wrangler, Santiago' },
      { src: '/imagen/trabajos/jeep-rubicon-vista-lateral-laminas-seguridad-polarizadas-santiago.webp', alt: 'Vista lateral del Jeep Rubicon con láminas de seguridad polarizadas terminadas, Santiago' },
    ],
  },
];

export const categoriaTexto = (c: CategoriaTrabajo) => CATEGORIAS_TRABAJO[c].nombre;

export const modalidadTexto = (m: Trabajo['modalidad']) => (m === 'taller' ? 'En taller' : 'A domicilio');
