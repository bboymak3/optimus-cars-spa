import { trabajos } from './trabajos';
import { AFICHE } from './afiches';

export interface GaleriaCategoria {
  slug: string;
  nombre: string;
  banner: string;
  folder: string;
  imagenes: { src: string; alt: string }[];
  /** Fotos de vehículos de Nuestros Trabajos de esta categoría (se muestran primero en /galeria y en la página del servicio) */
  trabajos?: { src: string; alt: string }[];
}

const categoriasBase: GaleriaCategoria[] = [
  {
    slug: 'autolavado',
    nombre: 'Autolavado Premium',
    banner: '/imagen/banner/bannercarwash.webp',
    folder: 'autolavado',
    imagenes: [
      { src: '/imagen/autolavado/lavado-exterior-autos-alta-gama-1.webp', alt: 'Lavado exterior de autos de alta gama en Santiago' },
      { src: '/imagen/autolavado/car-wash-profesional-mano-santiago-2.webp', alt: 'Car wash profesional 100% a mano Santiago' },
      { src: '/imagen/autolavado/autolavado-detallado-llantas-premium-3.webp', alt: 'Autolavado detallado de llantas premium' },
      { src: '/imagen/autolavado/lavado-interior-habitaculo-autos-4.webp', alt: 'Lavado interior y habitáculo de autos' },
      { src: '/imagen/autolavado/limpieza-tapiz-asientos-cuero-5.webp', alt: 'Limpieza de tapiz y asientos de cuero' },
      { src: '/imagen/autolavado/car-wash-shampoo-neutro-santiago-6.webp', alt: 'Car wash con shampoo neutro en Santiago' },
      { src: '/imagen/autolavado/autolavado-aspirado-profundo-maletera-7.webp', alt: 'Autolavado con aspirado profundo de maletera' },
      { src: '/imagen/autolavado/lavado-autos-lujo-providencia-8.webp', alt: 'Lavado de autos de lujo en Providencia' },
      { src: '/imagen/autolavado/car-wash-acabado-brillante-negro-9.webp', alt: 'Car wash con acabado brillante en autos negros' },
      { src: '/imagen/autolavado/autolavado-plasticos-acondicionados-10.webp', alt: 'Autolavado con plásticos acondicionados' },
      { src: '/imagen/autolavado/lavado-completo-santiago-centro-11.webp', alt: 'Lavado completo en Santiago centro' },
      { src: '/imagen/autolavado/car-wash-premium-vitacura-chile-12.webp', alt: 'Car wash premium en Vitacura Chile' },
      { src: '/imagen/autolavado/autolavado-mano-motor-detallado-13.webp', alt: 'Autolavado a mano con motor detallado' },
      { src: '/imagen/autolavado/lavado-alfa-romeo-detallado-14.webp', alt: 'Lavado detallado Alfa Romeo' },
    ],
  },
  {
    slug: 'laminas',
    nombre: 'Láminas de Seguridad - Polarizado y Autolavado Premium',
    banner: '/imagen/banner/bannerlaminasdeseguridad.webp',
    folder: 'laminas',
    imagenes: [
      { src: '/imagen/laminas/polarizado-laminas-seguridad-certificado-1.webp', alt: 'Polarizado y láminas de seguridad certificadas Santiago' },
      { src: '/imagen/laminas/instalacion-polarizado-alta-gama-2.webp', alt: 'Instalación de polarizado para autos alta gama' },
      { src: '/imagen/laminas/laminas-seguridad-garantia-diez-anos-3.webp', alt: 'Láminas de seguridad con 10 años de garantía' },
      { src: '/imagen/laminas/polarizado-autos-proteccion-uv-4.webp', alt: 'Polarizado de autos con protección UV' },
      { src: '/imagen/laminas/instalacion-laminas-certificado-santiago-5.webp', alt: 'Instalación de láminas certificadas en Santiago' },
      { src: '/imagen/laminas/laminas-seguridad-antivandalismo-6.webp', alt: 'Láminas de seguridad antivandalismo Santiago centro' },
      { src: '/imagen/laminas/polarizado-premium-vehiculos-7.webp', alt: 'Polarizado premium para vehículos' },
      { src: '/imagen/laminas/laminas-seguridad-autos-santiago-8.webp', alt: 'Láminas de seguridad para autos Santiago' },
      { src: '/imagen/laminas/polarizado-profesional-chile-9.webp', alt: 'Polarizado profesional en Chile' },
      { src: '/imagen/laminas/laminas-certificadas-proteccion-10.webp', alt: 'Láminas certificadas con protección total' },
      { src: '/imagen/laminas/polarizado-vidrios-automotrices-11.webp', alt: 'Polarizado de vidrios automotrices' },
      { src: '/imagen/laminas/instalacion-polarizado-garantia-12.webp', alt: 'Instalación de polarizado con garantía' },
      { src: '/imagen/laminas/laminas-seguridad-alta-gama-13.webp', alt: 'Láminas de seguridad para autos alta gama' },
      { src: '/imagen/laminas/polarizado-certificado-lo-barnechea-14.webp', alt: 'Polarizado certificado Lo Barnechea' },
      { src: '/imagen/laminas/laminas-proteccion-impactos-15.webp', alt: 'Láminas de protección contra impactos' },
      { src: '/imagen/laminas/polarizado-vehiculos-lujo-16.webp', alt: 'Polarizado para vehículos de lujo' },
      { src: '/imagen/laminas/instalacion-laminas-profesional-17.webp', alt: 'Instalación profesional de láminas' },
      { src: '/imagen/laminas/laminas-seguridad-optimus-cars-18.webp', alt: 'Láminas de seguridad Optimus Cars SPA' },
      { src: '/imagen/laminas/optimuscars-laminas-seguridad-certificadas-santiago-chile.webp', alt: 'Láminas de seguridad certificadas en Santiago Chile - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-polarizado-vidrios-proteccion-uv-auto.webp', alt: 'Polarizado de vidrios con protección UV para autos - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-instalacion-laminas-impactos-vehiculo.webp', alt: 'Instalación de láminas contra impactos en vehículos - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-laminas-antivandalismo-alta-gama-santiago.webp', alt: 'Láminas antivandalismo para autos de alta gama Santiago - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-polarizado-ceramic-coating-proteccion-solar.webp', alt: 'Polarizado y ceramic coating con protección solar - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-laminas-seguridad-garantia-diez-anos.webp', alt: 'Láminas de seguridad con garantía de 10 años - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-laminas-transparentes-certificacion-prt.webp', alt: 'Láminas transparentes con certificación PRT Chile - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-polarizado-autos-lujo-providencia-chile.webp', alt: 'Polarizado para autos de lujo en Providencia Chile - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-instalacion-profesional-laminas-optimus.webp', alt: 'Instalación profesional de láminas Optimus Cars SPA' },
      { src: '/imagen/laminas/optimuscars-laminas-seguridad-resistencia-rasgado.webp', alt: 'Láminas de seguridad con resistencia al rasgado - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-proteccion-uv-filtro-solar-automotriz.webp', alt: 'Protección UV y filtro solar automotriz - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-polarizado-vidrios-privacidad-vehiculo.webp', alt: 'Polarizado de vidrios para privacidad del vehículo - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-laminas-seguridad-antes-despues-auto.webp', alt: 'Láminas de seguridad antes y después en auto - Optimus Cars' },
      { src: '/imagen/laminas/optimuscars-laminas-proteccion-total-habitaculo.webp', alt: 'Láminas de seguridad para protección total del habitáculo - Optimus Cars' },
    ],
  },
  {
    slug: 'pulidos',
    nombre: 'Pulido y Sellado Cerámico',
    banner: '/imagen/banner/bannerpulido.webp',
    folder: 'pulidos',
    imagenes: [
      { src: '/imagen/pulidos/pulido-autos-profesional-santiago-1.webp', alt: 'Pulido de autos profesional en Santiago' },
      { src: '/imagen/pulidos/detailing-correccion-pintura-2.webp', alt: 'Detailing y corrección de pintura profesional' },
      { src: '/imagen/pulidos/pulido-focos-restauracion-optica-3.webp', alt: 'Pulido de focos y restauración óptica' },
      { src: '/imagen/pulidos/detailing-sellado-ceramico-4.webp', alt: 'Detailing con sellado cerámico premium' },
      { src: '/imagen/pulidos/pulido-eliminacion-rayas-pintura-5.webp', alt: 'Pulido de eliminación de rayas en pintura' },
      { src: '/imagen/pulidos/restauracion-focos-amarillos-6.webp', alt: 'Restauración de focos amarillos a transparente' },
      { src: '/imagen/pulidos/detailing-premium-alta-gama-7.webp', alt: 'Detailing premium para autos de alta gama' },
      { src: '/imagen/pulidos/sello-ceramico-proteccion-pintura-8.webp', alt: 'Sello cerámico de protección para pintura' },
      { src: '/imagen/pulidos/pulido-brillo-espejo-autos-9.webp', alt: 'Pulido de autos con brillo espejo' },
      { src: '/imagen/pulidos/correccion-pintura-santiago-10.webp', alt: 'Corrección de pintura en Santiago' },
      { src: '/imagen/pulidos/pulido-autos-lo-barnechea-11.webp', alt: 'Pulido de autos en Lo Barnechea' },
      { src: '/imagen/pulidos/sellado-ceramico-uv-autos-12.webp', alt: 'Sellado cerámico con protección UV' },
      { src: '/imagen/pulidos/pulido-focos-restauracion-premium-13.webp', alt: 'Pulido de focos restauración premium' },
      { src: '/imagen/pulidos/detailing-auto-nunoa-14.webp', alt: 'Detailing de autos en Ñuñoa' },
      { src: '/imagen/pulidos/pulido-autos-brillo-intenso-15.webp', alt: 'Pulido de autos con brillo intenso' },
      { src: '/imagen/pulidos/sellado-ceramico-autos-lujo-16.webp', alt: 'Sellado cerámico para autos de lujo' },
      { src: '/imagen/pulidos/pulido-focos-antes-despues-17.webp', alt: 'Pulido de focos antes y después' },
      { src: '/imagen/pulidos/pulido-profesional-brillo-18.webp', alt: 'Pulido profesional brillo intenso' },
      { src: '/imagen/pulidos/detailing-auto-eduardo-matte-19.webp', alt: 'Detailing auto en Eduardo Matte Santiago' },
      { src: '/imagen/pulidos/pulido-eliminacion-rayas-20.webp', alt: 'Pulido eliminación de rayas profesional' },
      { src: '/imagen/pulidos/sello-ceramico-cuarzo-premium-21.webp', alt: 'Sello cerámico de cuarzo premium' },
      { src: '/imagen/pulidos/pulido-autos-alta-gama-22.webp', alt: 'Pulido de autos de alta gama Santiago' },
    ],
  },
  {
    slug: 'scaliper',
    nombre: 'Pintura de Llantas y Calipers',
    banner: '/imagen/banner/bannerllantas.webp',
    folder: 'scaliper',
    imagenes: [
      { src: '/imagen/scaliper/pintura-calipers-freno-alta-1.webp', alt: 'Pintura de calipers de freno alta gama' },
      { src: '/imagen/scaliper/pintura-llantas-aleacion-estetica-2.webp', alt: 'Pintura de llantas de aleación estética automotriz' },
      { src: '/imagen/scaliper/restauracion-llantas-deportivas-3.webp', alt: 'Restauración de llantas deportivas Optimus' },
      { src: '/imagen/scaliper/personalizacion-calipers-deportivo-4.webp', alt: 'Personalización de calipers color deportivo' },
      { src: '/imagen/scaliper/pintura-calipers-santiago-5.webp', alt: 'Pintura de calipers en Santiago centro' },
      { src: '/imagen/scaliper/pintura-llantas-aleacion-6.webp', alt: 'Pintura de llantas de aleación' },
      { src: '/imagen/scaliper/restauracion-llantas-alta-gama-7.webp', alt: 'Restauración de llantas de alta gama' },
      { src: '/imagen/scaliper/pintura-llantas-negro-brillante-8.webp', alt: 'Pintura de llantas negro brillante Santiago' },
      { src: '/imagen/scaliper/personalizacion-calipers-las-condes-9.webp', alt: 'Personalización de calipers Las Condes' },
      { src: '/imagen/scaliper/pintura-llantas-providencia-10.webp', alt: 'Pintura de llantas en Providencia' },
      { src: '/imagen/scaliper/pintura-calipers-rojo-premium-11.webp', alt: 'Pintura de calipers rojo premium' },
      { src: '/imagen/scaliper/restauracion-llantas-deportivas-gama-12.webp', alt: 'Restauración de llantas deportivas' },
      { src: '/imagen/scaliper/pintura-llantas-calipers-santiago-13.webp', alt: 'Pintura de llantas y calipers Santiago' },
      { src: '/imagen/scaliper/personalizacion-llantas-lujo-14.webp', alt: 'Personalización de llantas autos de lujo' },
      { src: '/imagen/scaliper/pintura-calipers-deportivo-15.webp', alt: 'Pintura de calipers deportivo premium' },
    ],
  },
  {
    slug: 'vinilos',
    nombre: 'Wrapping y Vinilos',
    banner: '/imagen/banner/bannervinilos.webp',
    folder: 'vinilos',
    imagenes: [
      { src: '/imagen/vinilos/wrapping-cambio-color-vinilo-1.webp', alt: 'Wrapping de cambio de color con vinilo' },
      { src: '/imagen/vinilos/personalizacion-vinilo-premium-2.webp', alt: 'Personalización con vinilo premium' },
      { src: '/imagen/vinilos/instalacion-vinilo-completo-3.webp', alt: 'Instalación de vinilo completo' },
      { src: '/imagen/vinilos/wrapping-vinilo-mate-santiago-4.webp', alt: 'Wrapping en vinilo mate Santiago' },
      { src: '/imagen/vinilos/vinilo-protector-pintura-5.webp', alt: 'Vinilo protector de pintura original' },
      { src: '/imagen/vinilos/wrapping-negro-mate-premium-6.webp', alt: 'Wrapping negro mate premium' },
      { src: '/imagen/vinilos/instalacion-vinilo-las-condes-7.webp', alt: 'Instalación de vinilo Las Condes' },
      { src: '/imagen/vinilos/wrapping-completo-alta-gama-8.webp', alt: 'Wrapping completo para autos alta gama' },
      { src: '/imagen/vinilos/personalizacion-vinilo-santiago-9.webp', alt: 'Personalización con vinilo en Santiago' },
      { src: '/imagen/vinilos/vinilo-wrapping-cambio-color-10.webp', alt: 'Vinilo wrapping para cambio de color' },
      { src: '/imagen/vinilos/wrapping-vitacura-chile-11.webp', alt: 'Wrapping de autos en Vitacura Chile' },
      { src: '/imagen/vinilos/instalacion-vinilo-techo-12.webp', alt: 'Instalación de vinilo en techo' },
      { src: '/imagen/vinilos/wrapping-parcial-fibra-carbono-13.webp', alt: 'Wrapping parcial con vinilo fibra de carbono' },
      { src: '/imagen/vinilos/vinilo-personalizacion-lujo-14.webp', alt: 'Vinilo para personalización de autos de lujo' },
      { src: '/imagen/vinilos/wrapping-profesional-eduardo-matte-15.webp', alt: 'Wrapping profesional Eduardo Matte' },
      { src: '/imagen/vinilos/wrapping-lo-barnechea-16.webp', alt: 'Wrapping de autos Lo Barnechea' },
      { src: '/imagen/vinilos/instalacion-vinilo-optimus-17.webp', alt: 'Instalación de vinilo Optimus SPA' },
      { src: '/imagen/vinilos/wrapping-vinilo-satinado-18.webp', alt: 'Wrapping con vinilo satinado premium' },
      { src: '/imagen/vinilos/personalizacion-vinilo-deportivos-19.webp', alt: 'Personalización con vinilo para autos deportivos' },
      { src: '/imagen/vinilos/vinilo-protector-pintura-lujo-20.webp', alt: 'Vinilo protector para autos de lujo' },
      { src: '/imagen/vinilos/wrapping-cambio-color-profesional-21.webp', alt: 'Wrapping profesional cambio de color' },
      { src: '/imagen/vinilos/instalacion-vinilo-nunoa-22.webp', alt: 'Instalación de vinilo en Ñuñoa' },
      { src: '/imagen/vinilos/wrapping-alta-gama-santiago-23.webp', alt: 'Wrapping de alta gama en Santiago' },
      { src: '/imagen/vinilos/personalizacion-wrapping-gama-24.webp', alt: 'Personalización wrapping de alta gama' },
      { src: '/imagen/vinilos/vinilo-wrapping-optimus-25.webp', alt: 'Vinilo wrapping Optimus Cars' },
      { src: '/imagen/vinilos/wrapping-vinilo-diferente-1-26.webp', alt: 'Wrapping con vinilo diferente' },
      { src: '/imagen/vinilos/wrapping-vinilo-diferente-2-27.webp', alt: 'Wrapping vinilo acabado especial' },
      { src: '/imagen/vinilos/wrapping-vinilo-diferente-3-28.webp', alt: 'Wrapping vinilo estética automotriz' },
      { src: '/imagen/vinilos/wrapping-vinilo-diferente-4-29.webp', alt: 'Wrapping vinilo personalización única' },
      { src: '/imagen/vinilos/restauracion-vinilo-premium-30.webp', alt: 'Restauración con vinilo premium' },
      { src: '/imagen/vinilos/pintura-vinilo-especial-31.webp', alt: 'Pintura y vinilo especial automotriz' },
      { src: '/imagen/vinilos/vinilo-automotriz-cambio-color-32.webp', alt: 'Vinilo automotriz para cambio de color' },
      { src: '/imagen/vinilos/estetica-vinilo-wrapping-33.webp', alt: 'Estética automotriz con vinilo wrapping' },
      { src: '/imagen/vinilos/personalizacion-vehiculo-vinilo-34.webp', alt: 'Personalización de vehículo con vinilo' },
      { src: '/imagen/vinilos/wrapping-santiago-profesional-35.webp', alt: 'Wrapping profesional en Santiago' },
      { src: '/imagen/vinilos/vinilo-alta-gama-optimus-36.webp', alt: 'Vinilo de alta gama Optimus Cars' },
      { src: '/imagen/vinilos/estetica-wrapping-completo-37.webp', alt: 'Estética wrapping completo' },
    ],
  },
  {
    slug: 'pintura',
    nombre: 'Pintura de Piezas Automotrices',
    banner: '/imagen/banner/pinturadepiezas.webp',
    folder: 'pintura',
    imagenes: [
      { src: '/imagen/pintura/pintura-piezas-automotriz-santiago-1.webp', alt: 'Pintura de piezas automotriz en Santiago' },
      { src: '/imagen/pintura/pintura-reparacion-piezas-auto-2.webp', alt: 'Reparación y pintura de piezas de auto' },
      { src: '/imagen/pintura/pintura-carroceria-santiago-chile-3.webp', alt: 'Pintura de carrocería Santiago Chile' },
      { src: '/imagen/pintura/retoque-pintura-piezas-auto-4.webp', alt: 'Retoque de pintura en piezas de auto' },
      { src: '/imagen/pintura/pintura-piezas-detalles-auto-5.webp', alt: 'Pintura de piezas y detalles de auto' },
      { src: '/imagen/pintura/restauracion-pintura-piezas-auto-6.webp', alt: 'Restauración de pintura en piezas de auto' },
      { src: '/imagen/pintura/pintura-automotriz-profesional-santiago-7.webp', alt: 'Pintura automotriz profesional en Santiago' },
      { src: '/imagen/pintura/retoque-pintura-chapa-auto-8.webp', alt: 'Retoque de pintura y chapa automotriz' },
      { src: '/imagen/pintura/pintura-piezas-espejos-auto-9.webp', alt: 'Pintura de piezas y espejos de auto' },
      { src: '/imagen/pintura/repintado-piezas-automotriz-chile-10.webp', alt: 'Repintado de piezas automotriz en Chile' },
      { src: '/imagen/pintura/pintura-carroceria-alta-gama-11.webp', alt: 'Pintura de carrocería autos de alta gama' },
      { src: '/imagen/pintura/retoque-pintura-parachoques-auto-12.webp', alt: 'Retoque de pintura en parachoques de auto' },
      { src: '/imagen/pintura/pintura-piezas-molduras-auto-13.webp', alt: 'Pintura de piezas y molduras de auto' },
      { src: '/imagen/pintura/restauracion-pintura-estetica-auto-14.webp', alt: 'Restauración y pintura estética de auto' },
    ],
  },
  {
    slug: 'calefaccionsantiago',
    nombre: 'Aire Acondicionado y Calefacción',
    banner: '/imagen/calefaccionsantiago/recarga-de-gas-en-santiago-para-vehiculos-calefaccion-optimuscars.jpeg',
    folder: 'calefaccionsantiago',
    imagenes: [
      { src: '/imagen/calefaccionsantiago/banner-recarga-aire-acondicionado-auto-santiago.webp', alt: 'Afiche de recarga de aire acondicionado del auto en Santiago: más frío y más confort en cada viaje' },
      { src: '/imagen/calefaccionsantiago/recarga-de-gas-en-santiago-para-vehiculos-calefaccion-optimuscars.jpeg', alt: 'Técnico de Optimus Cars haciendo la recarga de gas del aire acondicionado del auto en Santiago, ideal cuando hay mucho calor' },
    ],
  },
  {
    slug: 'vidriosparabrisas',
    nombre: 'Vidrios y Parabrisas',
    banner: '/imagen/calefaccionsantiago/cambio-de-parabrisas-en-santiago-optimuscars.jpeg',
    folder: 'calefaccionsantiago',
    imagenes: [
      { src: '/imagen/calefaccionsantiago/cambio-de-parabrisas-en-santiago-optimuscars.jpeg', alt: 'Cambio de parabrisas en Santiago - Optimus Cars SPA' },
      { src: '/imagen/calefaccionsantiago/cambio-de-parabrisas-en-santiago-servicio-a-domicilio-optimuscars.jpeg', alt: 'Cambio de parabrisas a domicilio en Santiago - Optimus Cars SPA' },
      { src: '/imagen/calefaccionsantiago/instalacion-cambio-de-parabrisas-optimuscars.jpeg', alt: 'Instalación profesional de parabrisas - Optimus Cars SPA' },
    ],
  },
  {
    slug: 'focos',
    nombre: 'Ópticos y Focos',
    banner: '/imagen/pulidos/pulido-focos-antes-despues-17.webp',
    folder: 'pulidos',
    imagenes: [
      { src: '/imagen/pulidos/pulido-focos-antes-despues-17.webp', alt: 'Pulido de focos antes y después - Optimus Cars SPA' },
      { src: '/imagen/pulidos/pulido-focos-restauracion-optica-3.webp', alt: 'Pulido de focos y restauración óptica - Optimus Cars SPA' },
      { src: '/imagen/pulidos/restauracion-focos-amarillos-6.webp', alt: 'Restauración de focos amarillos a transparente - Optimus Cars SPA' },
      { src: '/imagen/pulidos/pulido-focos-restauracion-premium-13.webp', alt: 'Pulido de focos restauración premium - Optimus Cars SPA' },
    ],
  },
  {
    slug: 'humedad',
    nombre: 'Extracción de Humedad y Secado de Alfombra',
    banner: '/imagen/humedad/secado-completo-alfombra-auto-taller-optimus-santiago.webp',
    folder: 'humedad',
    imagenes: [
      { src: '/imagen/humedad/piso-auto-con-humedad-y-oxido-sin-alfombra-santiago.webp', alt: 'Piso del auto con humedad y óxido bajo la alfombra - Optimus Cars Santiago' },
      { src: '/imagen/humedad/humedad-y-oxido-piso-delantero-bajo-alfombra-auto-santiago.webp', alt: 'Humedad y óxido en el piso delantero del auto, bajo la alfombra - Optimus Cars' },
      { src: '/imagen/humedad/retiro-alfombra-piso-mojado-interior-auto-santiago.webp', alt: 'Interior del auto sin alfombra para extraer la humedad del piso - Optimus Cars' },
      { src: '/imagen/humedad/retiro-alfombra-y-aislante-humedo-piso-auto-santiago.webp', alt: 'Retiro de la alfombra y del aislante húmedo del piso del auto - Optimus Cars' },
      { src: '/imagen/humedad/desarme-interior-alfombra-humeda-piso-auto-santiago.webp', alt: 'Desarme del interior para bajar la alfombra húmeda del auto - Optimus Cars' },
      { src: '/imagen/humedad/secado-completo-alfombra-auto-taller-optimus-santiago.webp', alt: 'Secado completo de la alfombra del auto en el taller Optimus Cars, Santiago' },
      { src: '/imagen/humedad/piso-auto-seco-y-limpio-sin-alfombra-santiago.webp', alt: 'Piso del auto seco y limpio antes de volver a instalar la alfombra - Optimus Cars' },
      { src: '/imagen/humedad/piso-auto-seco-antes-de-reinstalar-alfombra-santiago.webp', alt: 'Piso del auto seco y limpio, listo para reinstalar la alfombra - Optimus Cars' },
      { src: '/imagen/humedad/reinstalacion-alfombra-seca-piso-auto-santiago.webp', alt: 'Reinstalación de la alfombra seca en el piso del auto - Optimus Cars Santiago' },
      { src: '/imagen/humedad/alfombra-seca-reinstalada-piso-delantero-auto-santiago.webp', alt: 'Alfombra seca reinstalada en el piso delantero del auto - Optimus Cars' },
      { src: '/imagen/humedad/alfombra-seca-reinstalada-piso-trasero-auto-santiago.webp', alt: 'Alfombra seca reinstalada en el piso trasero del auto - Optimus Cars' },
    ],
  },
  // Afiches de los servicios electromecánicos (cada uno es el Hero de su landing, src/data/electromecanica.ts)
  {
    slug: 'electromecanica',
    nombre: 'Servicios Electromecánicos',
    banner: AFICHE.scanner.src,
    folder: 'afiches',
    imagenes: [AFICHE.scanner, AFICHE.electricidad, AFICHE.motorArranque, AFICHE.alternador, AFICHE.frenos, AFICHE.radio, AFICHE.cierreCentralizado],
  },
  {
    slug: 'seguridad-automotriz',
    nombre: 'Seguridad Automotriz: Alarma, GPS, Inmovilizador y Cortacorriente',
    banner: AFICHE.seguridad.src,
    folder: 'afiches',
    imagenes: [AFICHE.seguridad],
  },
  // Instalación de accesorios (pisaderas, etc.): las fotos llegan solas desde trabajos.ts (categoria: 'accesorios')
  {
    slug: 'accesorios',
    nombre: 'Instalación de Accesorios',
    banner: '/imagen/trabajos/gwm-wingle-7-pisaderas-laterales-aluminio-instaladas-taller-santiago.webp',
    folder: 'trabajos',
    imagenes: [],
  },
  // Fotos de los vehículos de Nuestros Trabajos (se agregan solas al sumar un vehículo en trabajos.ts)
  {
    slug: 'trabajos',
    nombre: 'Nuestros Trabajos',
    banner: trabajos[0].fotos[0].src,
    folder: 'trabajos',
    imagenes: trabajos.flatMap((t) => t.fotos),
  },
];

// Cada trabajo se suma a su categoría de servicio (campo "categoria" en trabajos.ts)
// Texto alternativo con intención de búsqueda local: si el alt de una foto de galería no nombra la ciudad,
// se agrega "en Santiago" (antes de " - Optimus Cars…" si lo tiene). Las fotos de Nuestros Trabajos ya traen su comuna.
const altLocal = (alt: string) => {
  if (/santiago/i.test(alt)) return alt;
  const i = alt.search(/\s[-–]\s*Optimus/i);
  return i > 0 ? `${alt.slice(0, i)} en Santiago${alt.slice(i)}` : `${alt} en Santiago`;
};
const conAltLocal = (imgs: { src: string; alt: string }[]) => imgs.map((im) => ({ ...im, alt: altLocal(im.alt) }));

// Afiches de servicio (src/data/afiches.ts): primeros en la galería de su categoría
const afichesPorCategoria: Record<string, { src: string; alt: string }[]> = {
  laminas: [AFICHE.laminasCertificado, AFICHE.laminasPuerta, AFICHE.domicilio],
  calefaccionsantiago: [AFICHE.aireAcondicionado],
  vidriosparabrisas: [AFICHE.vidriosEquipo, AFICHE.vidriosPulido],
  pintura: [AFICHE.desabolladuraPintura, AFICHE.desabolladuraLijado],
};
categoriasBase.forEach((cat) => { if (afichesPorCategoria[cat.slug]) cat.imagenes = [...afichesPorCategoria[cat.slug], ...cat.imagenes]; });

export const galeriaCategorias: GaleriaCategoria[] = categoriasBase.map((cat) =>
  cat.slug === 'trabajos'
    ? cat
    : { ...cat, imagenes: conAltLocal(cat.imagenes), trabajos: trabajos.filter((t) => t.categoria === cat.slug).flatMap((t) => t.fotos) }
);
