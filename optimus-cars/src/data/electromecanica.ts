// Servicios electromecánicos de Optimus Cars SPA (Portafolio de Servicios Automotrices).
// Contenido tomado solo del portafolio: sin precios ni garantías que el documento no indique.
// Se atienden en el taller de Eduardo Matte 1998, Santiago Centro, y en terreno en la Región Metropolitana.
// Cada servicio tiene su página propia en src/pages/<slug>.astro, que usa ElectromecanicaLanding.astro.
// Para no competir con páginas existentes, title y H1 no usan "domicilio": la atención en terreno
// se explica en el cuerpo y enlaza a /servicio-a-domicilio.

export interface EnlaceRelacionado {
  href: string;
  texto: string;
  /** Frase que acompaña al enlace */
  contexto: string;
  externo?: boolean;
}

export interface ServicioElectromecanico {
  slug: string;
  /** Nombre corto (menú, tarjetas y breadcrumb) */
  nombre: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  /** Párrafos del portafolio */
  parrafos: string[];
  /** Línea destacada del portafolio (Modalidad, Alcance, Beneficio...) */
  destacado: { titulo: string; texto: string };
  incluye: { titulo: string; desc: string }[];
  faq: { q: string; a: string }[];
  imagen: string;
  imagenAncho: number;
  imagenAlto: number;
  alt: string;
  keywords: string[];
  enlaces: EnlaceRelacionado[];
  /** Ícono SVG (path de 24x24, trazo) */
  icono: string;
  /** Categorías de Nuestros Trabajos que se muestran primero en la galería */
  galeriaPrimero?: string[];
}

const TIENDA = 'https://tienda.optimuscars.cl/';

export const serviciosElectromecanicos: ServicioElectromecanico[] = [
  {
    slug: 'scanner-automotriz',
    nombre: 'Scanner Automotriz',
    h1: 'Scanner Automotriz y Diagnóstico Electrónico en Santiago',
    metaTitle: 'Scanner Automotriz y Diagnóstico en Santiago | Optimus Cars',
    metaDescription: 'Scanner automotriz multimarca: lectura de ECU, ABS, Airbag y transmisión, datos en tiempo real y borrado seguro de códigos. Taller en Santiago Centro.',
    tagline: 'Diagnóstico computarizado multimarca',
    parrafos: [
      'El diagnóstico computarizado es el primer paso para conocer el estado real de un vehículo moderno. Con equipos de scanner multimarca hacemos un barrido de los módulos electrónicos: motor (ECU), frenos ABS, Airbag, transmisión automática, carrocería y emisiones. Leemos los códigos de falla activos e históricos y revisamos parámetros en tiempo real como inyección, flujo de aire, sondas lambda, presión de riel y voltaje de los módulos.',
      'Además de leer códigos, realizamos calibraciones tras el reemplazo de componentes y hacemos una interpretación técnica de los resultados, lo que evita cambiar repuestos que no lo necesitan. Incluye borrado seguro de códigos y regeneración forzada del filtro de partículas (DPF) en camionetas diésel. También es la herramienta indicada para una verificación pre-compra o la pre-acreditación de vehículos de flota.',
    ],
    destacado: { titulo: 'Modalidad', texto: 'Disponible en nuestro taller de Santiago Centro y en terreno en toda la Región Metropolitana.' },
    incluye: [
      { titulo: 'Barrido de módulos', desc: 'Motor (ECU), ABS, Airbag, transmisión automática, carrocería y emisiones.' },
      { titulo: 'Códigos activos e históricos', desc: 'Lectura completa de fallas registradas, no solo la que enciende el testigo.' },
      { titulo: 'Datos en tiempo real', desc: 'Inyección, flujo de aire, sondas lambda, presión de riel y voltaje de módulos.' },
      { titulo: 'Calibraciones', desc: 'Ajustes y calibraciones después del reemplazo de componentes.' },
      { titulo: 'Regeneración de DPF', desc: 'Regeneración forzada del filtro de partículas en camionetas diésel.' },
      { titulo: 'Pre-compra y flotas', desc: 'Verificación antes de comprar un auto usado o para acreditar vehículos de flota.' },
    ],
    faq: [
      { q: '¿Qué sistemas revisa el scanner automotriz?', a: 'Hacemos un barrido de los módulos electrónicos del vehículo: motor (ECU), frenos ABS, Airbag, transmisión automática, carrocería y emisiones, con lectura de códigos de falla activos e históricos.' },
      { q: '¿Basta con borrar el código para apagar la luz de falla?', a: 'No. Primero revisamos parámetros en tiempo real (inyección, flujo de aire, sondas lambda, presión de riel y voltaje de módulos) e interpretamos el resultado. El borrado seguro de códigos se hace después del diagnóstico, para no ocultar una falla real ni cambiar repuestos innecesarios.' },
      { q: '¿Hacen regeneración del filtro DPF?', a: 'Sí, realizamos la regeneración forzada del filtro de partículas (DPF) en camionetas diésel mediante el equipo de diagnóstico.' },
      { q: '¿Sirve el scanner para revisar un auto antes de comprarlo?', a: 'Sí. El diagnóstico computarizado se usa como verificación pre-compra y para la pre-acreditación de vehículos de flota. Lo hacemos en el taller de Santiago Centro o en terreno en la Región Metropolitana.' },
    ],
    imagen: '/imagen/afiches/scanner-automotriz-diagnostico-computarizado-multimarca-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: técnico usando un scanner automotriz multimarca para el diagnóstico computarizado de motor, ABS, Airbag y transmisión en Santiago',
    keywords: ['scanner automotriz', 'diagnóstico electrónico', 'escáner de autos', 'luz check engine', 'lectura de códigos', 'regeneración DPF', 'scanner multimarca santiago'],
    enlaces: [
      { href: '/electricidad-automotriz', texto: 'electricidad automotriz', contexto: 'Si el scanner apunta a una falla del sistema eléctrico, la reparamos en nuestro servicio de' },
      { href: '/diagnostico-reparacion-frenos', texto: 'diagnóstico y reparación de frenos', contexto: 'Cuando el testigo ABS está encendido, complementamos con' },
    ],
    icono: 'M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25',
  },
  {
    slug: 'electricidad-automotriz',
    nombre: 'Electricidad Automotriz',
    h1: 'Electricidad Automotriz y Reparación Eléctrica en Santiago',
    metaTitle: 'Electricidad Automotriz en Santiago | Optimus Cars',
    metaDescription: 'Electricidad automotriz: fallas intermitentes, cortocircuitos, fugas de batería, relés, fusibleras y ramales. Taller en Santiago Centro y atención en terreno.',
    tagline: 'Diagnóstico y reparación de sistemas eléctricos',
    parrafos: [
      'Diagnosticamos y reparamos de forma especializada los sistemas eléctricos del vehículo. Localizamos fallas intermitentes, cortocircuitos, fugas de corriente que descargan la batería (consumo parásito) y daños en los ramales del cableado. Revisamos circuitos de carga y encendido, fusibleras, cajas de relés, alzavidrios, motores de limpiaparabrisas, electroventiladores y la alimentación auxiliar.',
      'Trabajamos con instrumental de precisión, soldadura técnica y aislación termocontraíble, para que la reparación quede firme y no vuelva a fallar. También hacemos la instalación limpia de accesorios eléctricos corporativos en vehículos de empresa.',
    ],
    destacado: { titulo: 'Alcance', texto: 'Fugas de batería, ramales, relés, fusibleras y circuitos auxiliares.' },
    incluye: [
      { titulo: 'Fallas intermitentes', desc: 'Búsqueda de fallas que aparecen y desaparecen, y de cortocircuitos.' },
      { titulo: 'Fugas de batería', desc: 'Detección de consumo parásito que descarga la batería con el auto detenido.' },
      { titulo: 'Fusibleras y relés', desc: 'Revisión y reparación de fusibleras, cajas de relés y circuitos de carga y encendido.' },
      { titulo: 'Confort y ventilación', desc: 'Alzavidrios, motores de limpiaparabrisas y electroventiladores.' },
      { titulo: 'Ramales y cableado', desc: 'Reparación con soldadura técnica y aislación termocontraíble.' },
      { titulo: 'Accesorios corporativos', desc: 'Instalación limpia de accesorios eléctricos y alimentación auxiliar.' },
    ],
    faq: [
      { q: '¿Por qué se descarga la batería de mi auto cuando está detenido?', a: 'Una causa frecuente es una fuga de corriente o consumo parásito: algún circuito sigue consumiendo energía con el auto apagado. La localizamos con instrumental de precisión y reparamos el ramal, relé o componente responsable.' },
      { q: '¿Reparan alzavidrios, limpiaparabrisas y electroventiladores?', a: 'Sí. Revisamos y reparamos alzavidrios, motores de limpiaparabrisas, electroventiladores, fusibleras, cajas de relés y circuitos de carga y encendido.' },
      { q: '¿Cómo reparan el cableado dañado?', a: 'Con soldadura técnica y aislación termocontraíble, en lugar de empalmes provisorios, para que la reparación sea duradera.' },
      { q: '¿Instalan accesorios eléctricos en vehículos de empresa?', a: 'Sí, hacemos la instalación limpia de accesorios eléctricos corporativos y circuitos de alimentación auxiliar, en nuestro taller de Santiago Centro o en terreno.' },
    ],
    imagen: '/imagen/afiches/electricidad-automotriz-fugas-bateria-cortocircuitos-reles-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: técnico midiendo con multímetro bajo el capó para detectar fugas de batería, cortocircuitos y fallas de relés en Santiago',
    keywords: ['electricidad automotriz', 'eléctrico automotriz santiago', 'fuga de batería', 'consumo parásito', 'reparación de ramales', 'relés y fusibles auto', 'cortocircuito auto'],
    enlaces: [
      { href: '/aire-acondicionado', texto: 'recarga y revisión del aire acondicionado', contexto: 'Si el electroventilador o un relé afectan la climatización, revisa también nuestro servicio de' },
      { href: '/reparacion-mantenimiento-alternador', texto: 'reparación y mantenimiento de alternadores', contexto: 'Cuando la batería no se carga bien, revisamos el sistema de carga con' },
      { href: '/reparacion-motores-arranque', texto: 'reparación de motores de arranque', contexto: 'Si el auto no parte o gira lento, el problema puede estar en el arranque:' },
    ],
    icono: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
  },
  {
    slug: 'reparacion-motores-arranque',
    nombre: 'Motores de Arranque',
    h1: 'Reparación y Cambio de Motores de Arranque en Santiago',
    metaTitle: 'Reparación de Motores de Arranque en Santiago | Optimus Cars',
    metaDescription: '¿Tu auto no parte o hace un chasquido al arrancar? Reparamos y cambiamos motores de arranque: solenoide, carbones y Bendix. Taller en Santiago Centro.',
    tagline: 'Diagnóstico y reconstrucción del sistema de partida',
    parrafos: [
      'Atendemos fallas del sistema de partida: dificultad para encender, un chasquido metálico al girar la llave o un motor que gira lento aunque la batería esté cargada. Hacemos pruebas de caída de tensión y revisamos el relé de encendido, el solenoide (automático), los carbones, los bujes, el inducido y el piñón Bendix.',
      'Según el estado del motor de arranque, lo reconstruimos o lo reemplazamos, para asegurar una partida confiable incluso en frío. Atendemos autos particulares, vehículos de reparto y camionetas 4x4.',
    ],
    destacado: { titulo: 'Beneficio', texto: 'Diagnóstico preciso para distinguir si la falla está en la batería, el alternador o el motor de arranque.' },
    incluye: [
      { titulo: 'Prueba de caída de tensión', desc: 'Medición del circuito de partida para ubicar la falla real.' },
      { titulo: 'Relé y solenoide', desc: 'Revisión del relé de encendido y del solenoide (automático).' },
      { titulo: 'Carbones y bujes', desc: 'Cambio de carbones y bujes desgastados.' },
      { titulo: 'Inducido y Bendix', desc: 'Revisión del inducido y del piñón Bendix.' },
      { titulo: 'Reconstrucción o reemplazo', desc: 'Según el estado del motor de arranque.' },
      { titulo: 'Particulares, reparto y 4x4', desc: 'Partida confiable incluso en frío.' },
    ],
    faq: [
      { q: '¿Por qué mi auto hace un chasquido y no arranca?', a: 'Un chasquido metálico al girar la llave suele indicar una falla en el solenoide (automático), el relé de encendido o el motor de arranque. Con pruebas de caída de tensión identificamos qué componente falla.' },
      { q: 'Mi batería está cargada y el motor gira lento, ¿qué puede ser?', a: 'Puede ser desgaste de carbones, bujes o inducido del motor de arranque. Hacemos un diagnóstico para distinguir entre batería, alternador y motor de arranque antes de cambiar piezas.' },
      { q: '¿Reparan el motor de arranque o lo cambian?', a: 'Depende de su estado: lo reconstruimos (carbones, bujes, solenoide, Bendix) o lo reemplazamos para asegurar una partida confiable incluso en frío.' },
    ],
    imagen: '/imagen/afiches/reparacion-cambio-motor-arranque-solenoide-carbones-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: técnico con un motor de arranque para reparación de solenoide, carbones e inducido en Santiago',
    keywords: ['motor de arranque', 'reparación de arranque', 'auto no parte', 'chasquido al arrancar', 'solenoide automático', 'piñón bendix', 'carbones motor de partida'],
    enlaces: [
      { href: '/reparacion-mantenimiento-alternador', texto: 'reparación y mantenimiento de alternadores', contexto: 'Si la batería no se recarga, la causa puede estar en el sistema de carga: revisa' },
      { href: '/electricidad-automotriz', texto: 'electricidad automotriz', contexto: 'Fugas de batería y fallas de relés se resuelven en' },
    ],
    icono: 'M5.636 5.636a9 9 0 1012.728 0M12 3v9',
  },
  {
    slug: 'instalacion-reparacion-radio-auto',
    nombre: 'Radios de Auto',
    h1: 'Instalación, Reparación y Desbloqueo de Radios de Auto en Santiago',
    metaTitle: 'Instalación y Desbloqueo de Radios de Auto | Optimus Cars',
    metaDescription: 'Radios multimedia con Android Auto y Apple CarPlay, cámaras de retroceso, mandos al volante y desbloqueo de radios por código. Taller en Santiago Centro.',
    tagline: 'Integración multimedia, cámaras y desbloqueo',
    parrafos: [
      'Instalamos y configuramos radios multimedia táctiles compatibles con Android Auto y Apple CarPlay, junto con cámaras de retroceso, sensores de estacionamiento y la integración de los mandos al volante. Usamos arneses adaptadores específicos por marca y modelo, sin cortar el cableado original del vehículo.',
      'También reparamos fallas de audio y de encendido de equipos originales, y desbloqueamos radios que quedaron bloqueadas por código después de desconectar o cambiar la batería.',
    ],
    destacado: { titulo: 'Especialidad', texto: 'Integración multimedia, cámaras de retroceso, mandos al volante y desbloqueo de radios.' },
    incluye: [
      { titulo: 'Radios multimedia', desc: 'Pantallas táctiles con Android Auto y Apple CarPlay.' },
      { titulo: 'Cámara y sensores', desc: 'Cámaras de retroceso y sensores de estacionamiento.' },
      { titulo: 'Mandos al volante', desc: 'Integración de los controles originales del volante.' },
      { titulo: 'Sin cortes', desc: 'Arneses adaptadores por marca y modelo, sin cortar el cableado original.' },
      { titulo: 'Reparación de audio', desc: 'Fallas de sonido y de encendido de equipos originales.' },
      { titulo: 'Desbloqueo por código', desc: 'Radios bloqueadas tras desconectar o cambiar la batería.' },
    ],
    faq: [
      { q: 'Mi radio pide un código después de cambiar la batería, ¿pueden desbloquearla?', a: 'Sí, desbloqueamos radios que quedan bloqueadas por código tras una desconexión o cambio de batería.' },
      { q: '¿Instalan radios con Android Auto y Apple CarPlay?', a: 'Sí, instalamos y configuramos radios multimedia táctiles compatibles con Android Auto y Apple CarPlay, además de cámaras de retroceso y sensores de estacionamiento.' },
      { q: '¿Hay que cortar el cableado original para instalar una radio nueva?', a: 'No. Usamos arneses adaptadores específicos por marca y modelo, así el cableado original queda intacto.' },
      { q: '¿Se pueden mantener los mandos al volante con una radio nueva?', a: 'Sí, integramos los mandos al volante con la radio multimedia instalada.' },
    ],
    imagen: '/imagen/afiches/instalacion-desbloqueo-radio-auto-carplay-android-auto-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: instalación de radio multimedia con Apple CarPlay y Android Auto en el tablero de un auto en Santiago',
    keywords: ['instalación de radio auto', 'radio android auto', 'apple carplay', 'desbloqueo de radio', 'código de radio', 'cámara de retroceso', 'mandos al volante'],
    enlaces: [
      { href: TIENDA, texto: 'tienda en línea de Optimus Cars', contexto: 'Revisa accesorios para tu vehículo en nuestra', externo: true },
      { href: '/electricidad-automotriz', texto: 'electricidad automotriz', contexto: 'Si el equipo no enciende por una falla de alimentación, la revisamos con' },
    ],
    icono: 'M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z',
  },
  {
    slug: 'cierre-centralizado-automotriz',
    nombre: 'Cierre Centralizado',
    h1: 'Instalación y Reparación de Cierre Centralizado en Santiago',
    metaTitle: 'Cierre Centralizado en Santiago | Optimus Cars',
    metaDescription: 'Reparación e instalación de cierre centralizado: actuadores, chapas, módulos y controles remotos; kits integrables a alarma. Taller en Santiago Centro.',
    tagline: 'Actuadores, módulos y kits completos',
    parrafos: [
      'Diagnosticamos y reparamos el sistema de bloqueo de puertas y portalón. Revisamos actuadores eléctricos, chapas electromecánicas, módulos de control, controles remotos y el cableado fatigado que suele cortarse en las bisagras de las puertas.',
      'Para vehículos comerciales, utilitarios y modelos base que no traen cierre centralizado, instalamos kits completos que se pueden integrar con alarma y apertura a distancia.',
    ],
    destacado: { titulo: 'Aplicación', texto: 'Vehículos particulares, furgones de reparto y flotas.' },
    incluye: [
      { titulo: 'Actuadores eléctricos', desc: 'Diagnóstico y cambio de actuadores de puertas y portalón.' },
      { titulo: 'Chapas electromecánicas', desc: 'Revisión y reparación de chapas.' },
      { titulo: 'Módulos y controles', desc: 'Módulos de control y controles remotos.' },
      { titulo: 'Cableado fatigado', desc: 'Reparación del cableado dañado entre carrocería y puertas.' },
      { titulo: 'Kits completos', desc: 'Instalación en comerciales, utilitarios y modelos base.' },
      { titulo: 'Alarma y apertura remota', desc: 'Kits integrables con alarma y apertura a distancia.' },
    ],
    faq: [
      { q: '¿Por qué una puerta no se bloquea con el cierre centralizado?', a: 'Lo más común es un actuador eléctrico dañado, una chapa electromecánica con falla o cableado fatigado. Diagnosticamos el sistema completo, incluidos el módulo y el control remoto.' },
      { q: '¿Se puede instalar cierre centralizado en un auto que no lo trae?', a: 'Sí. Instalamos kits completos en vehículos comerciales, utilitarios y modelos base, integrables con alarma y apertura a distancia.' },
      { q: '¿Atienden furgones de reparto y flotas?', a: 'Sí, trabajamos con vehículos particulares, furgones de reparto y flotas, en el taller de Santiago Centro o en terreno.' },
    ],
    imagen: '/imagen/afiches/instalacion-reparacion-cierre-centralizado-actuadores-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: puerta desarmada para reparar el actuador del cierre centralizado en Santiago',
    keywords: ['cierre centralizado', 'reparación cierre centralizado', 'actuador de puerta', 'instalación cierre centralizado', 'control remoto auto', 'kit cierre centralizado'],
    enlaces: [
      { href: '/electricidad-automotriz', texto: 'electricidad automotriz', contexto: 'Si la falla viene de fusibles o relés, la resolvemos con' },
      { href: '/seguridad-automotriz', texto: 'alarma, GPS y cortacorriente', contexto: 'Para sumar protección contra robo, instalamos' },
    ],
    icono: 'M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z',
  },
  {
    slug: 'reparacion-instalacion-luces-auto',
    nombre: 'Luces Automotrices',
    h1: 'Revisión, Reparación e Instalación de Luces Automotrices en Santiago',
    metaTitle: 'Reparación de Luces de Auto en Santiago | Optimus Cars',
    metaDescription: 'Revisión, reparación e instalación de luces de auto para la Revisión Técnica: fallas de masa, kits LED, DRL y barras faeneras. Taller en Santiago Centro.',
    tagline: 'Iluminación lista para la Revisión Técnica',
    parrafos: [
      'La iluminación es clave para la seguridad vial nocturna y para aprobar la Revisión Técnica (PRT). Revisamos y reparamos luces bajas, altas, neblineros, intermitentes, luces de freno, de retroceso y tercera luz de freno, incluyendo fallas de masa, conectores quemados y módulos de control.',
      'Instalamos kits LED con proyección regulada, luces diurnas (DRL) e iluminación auxiliar y faenera: barras LED, focos de trabajo y balizas estroboscópicas para vehículos que operan en faena minera.',
    ],
    destacado: { titulo: 'Cumplimiento', texto: 'Dejamos tu vehículo con la iluminación lista para la Revisión Técnica.' },
    incluye: [
      { titulo: 'Luces de carretera', desc: 'Luces bajas, altas y neblineros.' },
      { titulo: 'Señalización', desc: 'Intermitentes, luces de freno, retroceso y tercera luz.' },
      { titulo: 'Fallas eléctricas', desc: 'Fallas de masa, conectores quemados y módulos.' },
      { titulo: 'Kits LED', desc: 'Kits LED con proyección regulada y luces diurnas (DRL).' },
      { titulo: 'Iluminación faenera', desc: 'Barras LED, focos de trabajo y balizas estroboscópicas.' },
      { titulo: 'Revisión Técnica', desc: 'Iluminación revisada antes de ir a la planta (PRT).' },
    ],
    faq: [
      { q: '¿Por qué no enciende una luz si la ampolleta está buena?', a: 'Muchas veces la causa es una falla de masa, un conector quemado o un módulo de control. Revisamos el circuito completo y no solo la ampolleta.' },
      { q: '¿Me dejan las luces listas para la Revisión Técnica?', a: 'Sí. Revisamos luces bajas, altas, neblineros, intermitentes, freno, retroceso y tercera luz para que el vehículo quede listo para la Revisión Técnica (PRT).' },
      { q: '¿Instalan kits LED y luces diurnas?', a: 'Sí, instalamos kits LED con proyección regulada y luces diurnas (DRL).' },
      { q: '¿Instalan iluminación para camionetas de faena minera?', a: 'Sí, instalamos iluminación auxiliar y faenera: barras LED, focos de trabajo y balizas estroboscópicas.' },
    ],
    imagen: '/imagen/trabajos/cambio-optico-delantero-exeed-lx-2023-domicilio-lo-barnechea.webp',
    imagenAncho: 900,
    imagenAlto: 1200,
    alt: 'Cambio de óptico delantero de un Exeed LX 2023 realizado por Optimus Cars SPA',
    keywords: ['reparación de luces auto', 'instalación luces led auto', 'luces revisión técnica', 'luces DRL', 'barra led faenera', 'baliza estroboscópica', 'neblineros'],
    enlaces: [
      { href: '/pulido-de-focos', texto: 'pulido y restauración de focos', contexto: 'Si los focos están opacos o amarillos, mejora la proyección con nuestro' },
      { href: '/electricidad-automotriz', texto: 'electricidad automotriz', contexto: 'Las fallas de cableado y relés se resuelven en' },
    ],
    galeriaPrimero: ['focos'],
    icono: 'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18',
  },
  {
    slug: 'reparacion-mantenimiento-alternador',
    nombre: 'Alternadores',
    h1: 'Reparación y Mantenimiento de Alternadores en Santiago',
    metaTitle: 'Reparación de Alternadores en Santiago | Optimus Cars',
    metaDescription: 'Reparación de alternadores con pruebas de voltaje y amperaje: escobillas, diodos, regulador, rodamientos y polea. Protege tu batería. Taller en Santiago Centro.',
    tagline: 'Sistema de carga revisado bajo demanda',
    parrafos: [
      'Mantenemos y reparamos el sistema de carga del vehículo con pruebas dinámicas de voltaje y amperaje. Revisamos escobillas, placa rectificadora de diodos, regulador de voltaje, rodamientos, polea libre y correa.',
      'Según el estado del alternador, lo reconstruimos o lo reemplazamos. Un alternador en buen estado protege la batería y evita sobretensiones que pueden dañar los módulos electrónicos del vehículo.',
    ],
    destacado: { titulo: 'Diagnóstico', texto: 'Medición en ralentí y bajo demanda, con luces y aire acondicionado encendidos.' },
    incluye: [
      { titulo: 'Pruebas dinámicas', desc: 'Medición de voltaje y amperaje en ralentí y bajo demanda.' },
      { titulo: 'Escobillas y regulador', desc: 'Cambio de escobillas y regulador de voltaje.' },
      { titulo: 'Placa de diodos', desc: 'Revisión de la placa rectificadora de diodos.' },
      { titulo: 'Rodamientos y polea', desc: 'Rodamientos, polea libre y correa.' },
      { titulo: 'Reconstrucción o reemplazo', desc: 'Según el estado del alternador.' },
      { titulo: 'Protección eléctrica', desc: 'Protege la batería y evita sobretensiones.' },
    ],
    faq: [
      { q: '¿Cómo saben si el alternador está fallando?', a: 'Hacemos pruebas dinámicas de voltaje y amperaje en ralentí y bajo demanda, con luces y aire acondicionado encendidos, para ver si el sistema de carga responde cuando más se le exige.' },
      { q: '¿Qué piezas del alternador se reparan?', a: 'Escobillas, placa rectificadora de diodos, regulador de voltaje, rodamientos y polea libre, además de revisar la correa. Según su estado, reconstruimos o reemplazamos el alternador.' },
      { q: '¿Un alternador en mal estado puede dañar otras piezas?', a: 'Sí. Una carga insuficiente agota la batería y un regulador defectuoso puede producir sobretensiones. Mantener el alternador protege la batería y el sistema eléctrico.' },
    ],
    imagen: '/imagen/afiches/reparacion-mantenimiento-alternador-sistema-de-carga-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: alternador revisado con multímetro para la reparación y mantenimiento del sistema de carga en Santiago',
    keywords: ['reparación de alternador', 'alternador no carga', 'regulador de voltaje', 'escobillas alternador', 'batería se descarga', 'sistema de carga auto'],
    enlaces: [
      { href: '/reparacion-motores-arranque', texto: 'reparación de motores de arranque', contexto: 'Si el auto no parte aunque la batería esté cargada, revisa nuestra' },
      { href: '/electricidad-automotriz', texto: 'electricidad automotriz', contexto: 'Para fugas de corriente que descargan la batería, revisa' },
    ],
    icono: 'M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99',
  },
  {
    slug: 'diagnostico-reparacion-frenos',
    nombre: 'Frenos',
    h1: 'Diagnóstico, Mantenimiento y Reparación de Frenos en Santiago',
    metaTitle: 'Reparación de Frenos en Santiago | Optimus Cars',
    metaDescription: 'Diagnóstico y reparación de frenos: pastillas, discos, calipers, tambores, purga del líquido y revisión de sensores ABS. Taller en Santiago Centro y en terreno.',
    tagline: 'Sistema de frenado revisado de punta a punta',
    parrafos: [
      'Hacemos una inspección completa del sistema de frenado: pastillas, discos, balatas, tambores, flexibles, cilindros de rueda y calipers, además del nivel y la humedad del líquido de frenos.',
      'Realizamos cambio de pastillas, rectificado o sustitución de discos, limpieza y lubricación de las guías del caliper, purga completa del sistema hidráulico y revisión electrónica de los sensores ABS.',
    ],
    destacado: { titulo: 'Seguridad', texto: 'Componentes de fricción de alta calidad y purga técnica del sistema hidráulico.' },
    incluye: [
      { titulo: 'Inspección completa', desc: 'Pastillas, discos, balatas, tambores, flexibles y cilindros de rueda.' },
      { titulo: 'Líquido de frenos', desc: 'Control de nivel y humedad, con purga completa del sistema.' },
      { titulo: 'Discos', desc: 'Rectificado o sustitución de discos.' },
      { titulo: 'Calipers', desc: 'Limpieza y lubricación de guías del caliper.' },
      { titulo: 'Sensores ABS', desc: 'Revisión electrónica de los sensores ABS.' },
      { titulo: 'Pastillas', desc: 'Cambio de pastillas con componentes de fricción de alta calidad.' },
    ],
    faq: [
      { q: '¿Qué revisan en un diagnóstico de frenos?', a: 'Pastillas, discos, balatas, tambores, flexibles, cilindros de rueda y calipers, además del nivel y la humedad del líquido de frenos y los sensores ABS.' },
      { q: '¿Por qué se enciende el testigo ABS?', a: 'Puede deberse a un sensor ABS con falla. Hacemos una revisión electrónica de los sensores y, si es necesario, un diagnóstico con scanner del módulo ABS.' },
      { q: '¿Cuándo se rectifican los discos y cuándo se cambian?', a: 'Depende del desgaste y del estado de la superficie del disco: tras la inspección indicamos si corresponde rectificarlos o sustituirlos.' },
      { q: '¿Por qué hacer la purga del líquido de frenos?', a: 'El líquido absorbe humedad con el tiempo. La purga técnica completa del sistema hidráulico ayuda a mantener un frenado firme y seguro.' },
    ],
    imagen: '/imagen/afiches/diagnostico-reparacion-frenos-pastillas-discos-abs-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: cambio de pastillas, discos y revisión del caliper de freno con el auto en elevador en Santiago',
    keywords: ['reparación de frenos', 'diagnóstico de frenos', 'cambio de discos', 'purga de frenos', 'sensor ABS', 'testigo ABS', 'frenos chillan'],
    enlaces: [
      { href: '/mecanica-ligera', texto: 'mecánica ligera', contexto: 'Para cambio de pastillas, aceite y filtros junto a otras mantenciones, revisa nuestra' },
      { href: '/scanner-automotriz', texto: 'scanner automotriz', contexto: 'Si el testigo ABS sigue encendido, lo diagnosticamos con' },
    ],
    galeriaPrimero: ['scaliper'],
    icono: 'M12 21a9 9 0 100-18 9 9 0 000 18zm0-5.25a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z',
  },
  {
    slug: 'seguridad-automotriz',
    nombre: 'Seguridad Automotriz',
    h1: 'Instalación de Alarmas, GPS, Inmovilizador y Cortacorriente en Santiago',
    metaTitle: 'Alarmas, GPS y Cortacorriente en Santiago | Optimus Cars',
    metaDescription: 'Instalación de alarma con control remoto, GPS con rastreo en tiempo real y corte de motor, inmovilizador y cortacorriente. Taller en Santiago Centro.',
    tagline: 'Alarma, GPS, inmovilizador y cortacorriente',
    parrafos: [
      'Protegemos tu vehículo contra robo con distintas capas de seguridad. Instalamos alarmas con control remoto y corte de corriente, con sensores de impacto, apertura de puertas y movimiento interior, y dispositivos GPS que te muestran la ubicación del auto en tiempo real desde una aplicación en tu celular, con historial de recorridos, geocercas y alertas ante movimientos no autorizados.',
      'El GPS permite además el corte de motor remoto, y el inmovilizador impide que el motor arranque sin la autorización correspondiente. Como complemento instalamos cortacorrientes que interrumpen el circuito de partida. La instalación es oculta, compatible con cualquier marca y modelo, y la combinación que más recomendamos es alarma + GPS + inmovilizador.',
    ],
    destacado: { titulo: 'Modalidad', texto: 'Instalación en nuestro taller de Santiago Centro o en terreno en la Región Metropolitana.' },
    incluye: [
      { titulo: 'Rastreo GPS en tiempo real', desc: 'Ubicación del vehículo desde el celular, historial de recorridos y geocercas.' },
      { titulo: 'Corte de motor remoto', desc: 'Detención del motor a distancia desde la aplicación del GPS.' },
      { titulo: 'Alarma con control remoto', desc: 'Sensores de impacto, apertura de puertas, movimiento interior y sirena.' },
      { titulo: 'Inmovilizador', desc: 'Impide el arranque del motor sin la autorización correspondiente.' },
      { titulo: 'Cortacorriente', desc: 'Interruptor oculto que corta el circuito de partida del vehículo.' },
      { titulo: 'Instalación oculta', desc: 'Compatible con cualquier marca y modelo, en taller o en terreno.' },
    ],
    faq: [
      { q: '¿Qué permite el GPS que instalan?', a: 'Ver la ubicación del vehículo en tiempo real desde una aplicación en tu celular, revisar el historial de recorridos, configurar geocercas, recibir alertas ante movimientos no autorizados y hacer el corte de motor remoto.' },
      { q: '¿Cuál es la diferencia entre inmovilizador y cortacorriente?', a: 'El inmovilizador impide que el motor arranque sin la autorización correspondiente. El cortacorriente es un interruptor oculto que interrumpe el circuito de partida. Ambos se pueden combinar con alarma y GPS.' },
      { q: '¿Qué combinación de seguridad recomiendan?', a: 'Alarma + GPS + inmovilizador, porque crea varias capas de protección que disuaden y dificultan el robo del vehículo. Te asesoramos por WhatsApp según tu auto.' },
      { q: '¿Instalan en el taller o en terreno?', a: 'Ambas. Instalamos en nuestro taller de Eduardo Matte 1998, Santiago Centro, o en terreno en la Región Metropolitana, en cualquier marca y modelo.' },
    ],
    imagen: '/imagen/afiches/instalacion-gps-alarma-cortacorriente-inmovilizador-auto-santiago.webp',
    imagenAncho: 1200,
    imagenAlto: 900,
    alt: 'Afiche de Optimus Cars: instalación de GPS bajo el tablero con rastreo en tiempo real en el celular, alarma y cortacorriente en Santiago',
    keywords: ['alarma para auto', 'instalación de GPS', 'rastreo en tiempo real', 'cortacorriente', 'inmovilizador', 'corte de motor remoto', 'seguridad automotriz santiago'],
    enlaces: [
      { href: '/cierre-centralizado-automotriz', texto: 'cierre centralizado', contexto: 'La alarma se puede integrar con el' },
      { href: '/electricidad-automotriz', texto: 'electricidad automotriz', contexto: 'Si el auto tiene fugas de batería o fallas eléctricas, las revisamos con' },
    ],
    icono: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
  },
];

export const getServicioElectromecanico = (slug: string) =>
  serviciosElectromecanicos.find((s) => s.slug === slug);
