// Índice del buscador inteligente del home (BuscadorServicios.astro).
// Se arma solo desde servicios.ts y subcategorias.ts, más algunas páginas útiles.
// `sinonimos` agrega palabras que la gente escribe cuando describe un problema
// ("vidrio trizado", "olor a humedad", "no enfría") para llevarla al servicio correcto.
import { servicios } from './servicios';
import { subcategorias } from './subcategorias';
import { serviciosElectromecanicos } from './electromecanica';

export interface EntradaBuscador {
  titulo: string;
  descripcion: string;
  url: string;
  tipo: 'Servicio' | 'Subservicio' | 'Tienda' | 'Página';
  /** Términos con su peso: título 3, sinónimos 2.5, palabras clave 2, descripción 1 */
  terminos: [string, number][];
}

/** Palabras y frases que la gente usa para cada servicio (sin tildes no hace falta: se normaliza). */
const sinonimos: Record<string, string[]> = {
  'laminas-de-seguridad': ['seguridad', 'antirrobo', 'robo', 'portonazo', 'turbazo', 'vandalismo', 'impacto', 'proteccion vidrios', 'lamina', 'laminas', 'pelicula', 'film', 'certificada', 'prt', 'micras'],
  polarizado: ['nanoceramica', 'nanoceramico', 'lamina ceramica', 'polarizar', 'polarizado', 'oscurecer vidrios', 'vidrios oscuros', 'papel ahumado', 'calor', 'sol', 'uv', 'privacidad', 'control solar', 'tintado', 'tinte'],
  'cambio-de-parabrisas': ['parabrisas', 'vidrio delantero', 'trizado', 'trizadura', 'piedrazo', 'piedra', 'roto', 'quebrado', 'fisura', 'grieta', 'luneta', 'cristal'],
  'cambio-de-vidrios-laterales': ['vidrio lateral', 'ventana', 'ventanilla', 'vidrio puerta', 'vidrio roto', 'aleta', 'custodia', 'quebraron vidrio'],
  'pulido-de-vidrios': ['vidrio rayado', 'rayas vidrio', 'sarro', 'manchas vidrio', 'plumilla', 'limpiaparabrisas'],
  'vidrios-y-parabrisas': ['vidrios', 'cristales', 'parabrisas', 'vidrio roto'],
  'extraccion-de-humedad': ['humedad', 'mojado', 'agua adentro', 'entra agua', 'alfombra mojada', 'olor', 'mal olor', 'olor a humedad', 'hongos', 'empanado', 'empañado', 'filtracion', 'secado', 'secado de alfombra', 'secar alfombra', 'inundado'],
  'aire-acondicionado': ['aire', 'aire acondicionado', 'ac', 'climatizador', 'no enfria', 'no tira frio', 'frio', 'recarga gas', 'gas', 'r134a', 'calefaccion', 'calienta', 'no calienta'],
  'pulido-de-autos': ['rayas', 'rayones', 'rayado', 'rayadura', 'swirls', 'hologramas', 'opaco', 'sin brillo', 'brillo', 'correccion pintura', 'pulir'],
  'sellado-ceramico': ['ceramico', 'ceramic', 'coating', 'nano', 'proteccion pintura', 'repelente agua', 'hidrofobico', 'brillo duradero'],
  'pulido-de-focos': ['focos', 'faros', 'opticos', 'opticas', 'focos amarillos', 'focos opacos', 'luces', 'restaurar focos', 'cambio optico'],
  'pintura-de-llantas': ['llantas', 'aros', 'rines', 'calipers', 'mordazas', 'pintar llantas', 'negro mate', 'satinado'],
  wrapping: ['vinilo', 'vinil', 'zocalo', 'zocalos', 'proteccion zocalo', 'pisadera', 'umbral puerta', 'wrap', 'ploteo', 'cambio de color', 'color', 'mate', 'satinado', 'fibra de carbono', 'graficas', 'stickers', 'decoracion'],
  autolavado: ['lavado', 'lavar', 'lavar auto', 'sucio', 'limpieza', 'lavado a mano', 'aspirado', 'shampoo'],
  'car-wash': ['car wash', 'lavado rapido', 'lavado express', 'lavado'],
  detailing: ['detallado', 'detailing', 'limpieza profunda', 'motor', 'lavado motor', 'auto como nuevo'],
  'limpieza-de-tapiz': ['tapiz', 'tapizado', 'asientos', 'manchas', 'butacas', 'alfombra', 'techo', 'shampoo tapiz', 'sillas'],
  'estetica-interior': ['interior', 'cuero', 'plasticos', 'tablero', 'ozono', 'olor', 'desinfeccion', 'sanitizado'],
  'mecanica-ligera': ['mecanica', 'mantencion', 'aceite', 'cambio aceite', 'frenos', 'pastillas', 'bateria', 'afinamiento', 'filtros', 'revision'],
  carroceria: ['carroceria', 'abolladura', 'choque', 'golpe', 'chocado', 'desabollar', 'parachoques', 'granizo'],
  'paneles-led': ['led', 'pantalla', 'panel', 'publicidad', 'letrero'],
  // Servicios electromecánicos (src/data/electromecanica.ts)
  'scanner-automotriz': ['scanner', 'escaner', 'luz check', 'check engine', 'luz de falla', 'testigo motor', 'codigo de falla', 'diagnostico computarizado', 'dpf', 'revision pre compra'],
  'electricidad-automotriz': ['electrico', 'electricista', 'cortocircuito', 'fusible', 'fusibles', 'rele', 'bateria se descarga', 'fuga de corriente', 'alzavidrios', 'limpiaparabrisas no funciona', 'electroventilador'],
  'reparacion-motores-arranque': ['auto no parte', 'no arranca', 'no enciende', 'chasquido al arrancar', 'motor de partida', 'burro de arranque', 'solenoide', 'automatico', 'bendix'],
  'instalacion-reparacion-radio-auto': ['radio', 'radio bloqueada', 'codigo radio', 'android auto', 'carplay', 'pantalla multimedia', 'camara retroceso', 'sensor estacionamiento', 'parlantes', 'sin sonido'],
  'cierre-centralizado-automotriz': ['cierre centralizado', 'cierre centralizado no funciona', 'seguro puertas', 'actuador', 'control remoto', 'no cierra puerta'],
  'reparacion-instalacion-luces-auto': ['luces no encienden', 'luz quemada', 'ampolleta', 'luces led', 'neblineros', 'luz de freno', 'intermitente', 'drl', 'barra led', 'baliza', 'revision tecnica luces'],
  'reparacion-mantenimiento-alternador': ['alternador', 'alternador no carga', 'bateria se descarga', 'luz bateria', 'testigo bateria', 'regulador voltaje', 'carga bateria'],
  'diagnostico-reparacion-frenos': ['frenos', 'frenos chillan', 'ruido frenos', 'testigo abs', 'abs', 'discos', 'pastillas', 'liquido de frenos', 'purga frenos', 'freno esponjoso', 'calipers'],
  'seguridad-automotriz': ['alarma', 'alarma auto', 'gps', 'rastreo', 'rastreador', 'cortacorriente', 'corta corriente', 'inmovilizador', 'robo de auto', 'antirrobo', 'bloqueo de motor', 'corte de motor'],
};

const extras: EntradaBuscador[] = [
  {
    titulo: 'Desabolladura y Pintura',
    descripcion: 'Desabolladura, reparación de choques y pintura de piezas',
    url: '/desabolladura-y-pintura',
    tipo: 'Servicio',
    terminos: [['desabolladura pintura', 3], ['abolladura choque golpe chocado desabollar granizo pintura pintar pieza parachoques rayon profundo', 2.5]],
  },
  {
    titulo: 'Servicio a Domicilio',
    descripcion: 'Vamos a tu casa u oficina en las 52 comunas de la Región Metropolitana',
    url: '/servicio-a-domicilio',
    tipo: 'Página',
    terminos: [['servicio a domicilio', 3], ['domicilio a domicilio casa oficina comuna voy no puedo ir movil terreno', 2.5]],
  },
  {
    titulo: 'Pisos Calce Perfecto 5D Ultra',
    descripcion: 'Alfombras 5D a la medida de tu auto: protegen el piso del agua y el barro',
    url: '/productos',
    tipo: 'Tienda',
    terminos: [['pisos calce perfecto 5d', 3], ['alfombras alfombra pisos piso 5d 3d bandeja goma barro agua proteccion piso', 2.5]],
  },
  {
    titulo: 'Tienda en línea',
    descripcion: 'Compra pisos y protectores para tu auto y pide por WhatsApp',
    url: 'https://tienda.optimuscars.cl/',
    tipo: 'Tienda',
    terminos: [['tienda', 3], ['comprar compra productos accesorios protector cabina alfombras pisos precio', 2.5]],
  },
  {
    titulo: 'Nuestros Trabajos',
    descripcion: 'Vehículos reales que atendimos, con fotos del antes, durante y después',
    url: '/nuestros-trabajos',
    tipo: 'Página',
    terminos: [['nuestros trabajos', 3], ['trabajos fotos ejemplos resultados antes despues clientes', 2]],
  },
  {
    titulo: 'Blog de trabajos realizados',
    descripcion: 'Trabajos reales contados paso a paso: aire acondicionado, láminas, polarizado, parabrisas y más',
    url: '/blog',
    tipo: 'Página',
    terminos: [['blog', 3], ['blog articulos articulo noticias consejos guia paso a paso trabajos realizados antes despues', 2]],
  },
  {
    titulo: 'Videos de trabajos',
    descripcion: 'Mira en video trabajos reales hechos en Optimus Cars',
    url: '/videos',
    tipo: 'Página',
    terminos: [['videos', 3], ['video ver trabajos', 2]],
  },
  {
    titulo: 'Contacto y ubicación',
    descripcion: 'Eduardo Matte 1998, Santiago. WhatsApp, horarios y cómo llegar',
    url: '/contacto',
    tipo: 'Página',
    terminos: [['contacto', 3], ['direccion ubicacion donde estan horario telefono whatsapp como llegar mapa agendar cita hora', 2.5]],
  },
];

const NO_SERVICIO = ['optimus-cars-spa', 'resenas', 'agendamiento'];

export const entradasBuscador: EntradaBuscador[] = [
  ...servicios
    .filter((s) => !NO_SERVICIO.includes(s.slug))
    .map((s): EntradaBuscador => ({
      titulo: s.nombre,
      descripcion: s.tagline,
      url: `/${s.slug}`,
      tipo: 'Servicio',
      terminos: [
        [s.nombre, 3],
        ...(sinonimos[s.slug] || []).map((t): [string, number] => [t, 2.5]),
        ...s.keywords.map((k): [string, number] => [k, 2]),
        [s.tagline, 1],
      ],
    })),
  ...serviciosElectromecanicos.map((e): EntradaBuscador => ({
    titulo: e.nombre,
    descripcion: e.tagline,
    url: `/${e.slug}`,
    tipo: 'Servicio',
    terminos: [
      [e.nombre, 3],
      ...(sinonimos[e.slug] || []).map((t): [string, number] => [t, 2.5]),
      ...e.keywords.map((k): [string, number] => [k, 2]),
      [e.tagline, 1],
    ],
  })),
  ...subcategorias
    .filter((sc) => !['marcas', 'modelos'].includes(sc.slug) && !['optimus-cars-spa', 'vehiculos'].includes(sc.parentSlug))
    .map((sc): EntradaBuscador => {
      const padre = servicios.find((s) => s.slug === sc.parentSlug);
      return {
        titulo: padre ? `${padre.nombre}: ${sc.nombre}` : sc.nombre,
        descripcion: sc.metaDescription.split('. ')[0],
        url: `/${sc.parentSlug}/${sc.slug}`,
        tipo: 'Subservicio',
        terminos: [
          [sc.nombre, 2.5],
          [padre?.nombre || '', 1.5],
          ...sc.keywords.map((k): [string, number] => [k, 1.5]),
          [sc.h1, 0.8],
        ],
      };
    }),
  ...extras,
];

/** Búsquedas sugeridas que se muestran como botones bajo la barra */
export const sugerenciasBuscador = ['Láminas de seguridad', 'Polarizado', 'Parabrisas trizado', 'Olor a humedad', 'Aire no enfría', 'Rayas en la pintura'];
