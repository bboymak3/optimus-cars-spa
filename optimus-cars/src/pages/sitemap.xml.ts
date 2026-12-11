import type { APIRoute } from 'astro';
import { servicios } from '../data/servicios';
import { marcas } from '../data/marcas';
import { comunas } from '../data/comunas';
import { subcategorias } from '../data/subcategorias';
import { galeriaCategorias } from '../data/galeria';
import { FOTO_PRODUCTO } from '../data/productosTienda';
import { trabajos } from '../data/trabajos';
import { articulos } from '../data/blog';
import { afichesPorPagina } from '../data/afiches';
import { productosTiendaR2, TIENDA_URL, guiasTienda, BLOG_TIENDA_URL } from '../data/tiendaR2';
import { videos, videoSrc, videoPoster, type Video } from '../data/videos';
import { paginasB2B } from '../data/b2b';
import { serviciosElectromecanicos } from '../data/electromecanica';

const SITE_URL = 'https://optimuscars.cl';
// Servicios electromecánicos (páginas propias en src/pages/): misma prioridad y frecuencia que los servicios
const SERVICIO_PATHS = new Set([...servicios.map((s) => `/${s.slug}`), ...serviciosElectromecanicos.map((e) => `/${e.slug}`)]);
// Landings B2B (flotas, minería y leasing); se guardan sin barra aquí y la barra final se agrega al escribir <loc>
const B2B_PATHS = paginasB2B.map((p) => p.href.replace(/\/$/, ''));
// Cloudflare Pages sirve cada página en su ruta con barra final (dist/<ruta>/index.html): esa es la URL canónica
const conBarra = (p: string) => (p === '/' || p.endsWith('/') ? p : `${p}/`);

interface ImageEntry {
  loc: string;
  title?: string;
  caption?: string;
}

export const GET: APIRoute = async () => {
  // Páginas estáticas
  const staticPages: string[] = [
    '/',
    '/auto',
    '/galeria',
    '/contacto',
    '/quienes-somos',
    '/preguntas-frecuentes',
    '/servicio-a-domicilio',
    '/desabolladura-y-pintura',
    '/productos',
    '/nuestros-trabajos',
    '/videos',
    '/blog',
    ...B2B_PATHS,
  ];

  // Páginas de servicios
  // /carroceria redirige (301) a /desabolladura-y-pintura en _redirects: no va al sitemap
  const servicioPages = servicios.map((s) => `/${s.slug}`).filter((p) => p !== '/carroceria');

  // Subcategorías de servicios (ruta: /parentSlug/slug)
  // Se excluyen las mismas que no genera [servicio]/[sub].astro para no enviar URLs 404
  const subPages = subcategorias
    .filter((s) => !['marcas', 'modelos'].includes(s.slug))
    .map((s) => `/${s.parentSlug}/${s.slug}`);

  // Páginas de marcas
  const marcaPages = marcas.map((m) => `/vehiculos/${m.slug}`);

  // Páginas de comunas
  const comunaPages = comunas.map((c) => `/comunas/${c.slug}`);

  // Fichas de vehículos de Nuestros Trabajos
  const trabajoPages = trabajos.map((t) => `/nuestros-trabajos/${t.slug}`);

  // Artículos del blog de trabajos realizados
  const blogPages = articulos.map((a) => `/blog/${a.slug}`);

  // Combinar todas las URLs
  const allPaths = [
    ...staticPages,
    ...trabajoPages,
    ...blogPages,
    ...servicioPages,
    ...serviciosElectromecanicos.map((e) => `/${e.slug}`),
    ...subPages,
    ...marcaPages,
    ...comunaPages,
  ];

  // Mapear imágenes por ruta para el image sitemap
  const imagesByPath = new Map<string, ImageEntry[]>();

  // ========================================
  // BANNERS — disponibles en todo el sitio
  // ========================================
  const allBanners: ImageEntry[] = [
    { loc: `${SITE_URL}/imagen/banner/bannerprincipal.webp`, title: 'Optimus Cars SPA - Centro Automotriz Premium Santiago' },
    { loc: `${SITE_URL}/imagen/banner/bannercarwash.webp`, title: 'Autolavado Premium en Santiago - Optimus Cars SPA' },
    { loc: `${SITE_URL}/imagen/banner/bannerlaminasdeseguridad.webp`, title: 'Láminas de Seguridad Automotriz Certificadas' },
    { loc: `${SITE_URL}/imagen/banner/bannerpulido.webp`, title: 'Pulido y Detailing Profesional Santiago' },
    { loc: `${SITE_URL}/imagen/banner/bannervinilos.webp`, title: 'Wrapping y Vinilos Automotrices Santiago' },
    { loc: `${SITE_URL}/imagen/banner/bannerllantas.webp`, title: 'Pintura de Llantas y Calipers Santiago' },
    { loc: `${SITE_URL}/imagen/banner/pinturadepiezas.webp`, title: 'Pintura de Piezas Automotrices Santiago' },
    { loc: `${SITE_URL}/imagen/banner/logo.webp`, title: 'Optimus Cars SPA - Logo' },
    { loc: `${SITE_URL}/imagen/banner/og-image.webp`, title: 'Optimus Cars SPA - Imagen de compartición' },
    { loc: `${SITE_URL}/imagen/icon.webp`, title: 'Optimus Cars SPA - Favicon' },
  ];

  // ========================================
  // NUEVAS PÁGINAS — Vidrios y AC/calefacción
  // ========================================
  const newServicePages = [
    '/aire-acondicionado',
    '/cambio-de-parabrisas',
    '/cambio-de-vidrios-laterales',
    '/pulido-de-vidrios',
    '/vidrios-y-parabrisas',
  ];

  // Agregar nuevas páginas que no estén ya en servicios
  const existingSlugs = new Set(servicioPages);
  newServicePages.forEach((p) => {
    if (!existingSlugs.has(p)) {
      allPaths.push(p);
    }
  });

  // ========================================
  // NUEVAS IMÁGENES — calefaccionsantiago y marcas-logos
  // ========================================
  const calefaccionImages: ImageEntry[] = [
    { loc: `${SITE_URL}/imagen/calefaccionsantiago/recarga-de-gas-en-santiago-para-vehiculos-calefaccion-optimuscars.jpeg`, title: 'Recarga de gas aire acondicionado y calefacción en Santiago' },
    { loc: `${SITE_URL}/imagen/calefaccionsantiago/cambio-de-parabrisas-en-santiago-optimuscars.jpeg`, title: 'Cambio de parabrisas en Santiago - Optimus Cars SPA' },
    { loc: `${SITE_URL}/imagen/calefaccionsantiago/cambio-de-parabrisas-en-santiago-servicio-a-domicilio-optimuscars.jpeg`, title: 'Cambio de parabrisas a domicilio en Santiago - Optimus Cars SPA' },
    { loc: `${SITE_URL}/imagen/calefaccionsantiago/instalacion-cambio-de-parabrisas-optimuscars.jpeg`, title: 'Instalación profesional de parabrisas - Optimus Cars SPA' },
  ];

  // Asignar imágenes: la de recarga de gas a las páginas de aire acondicionado; las de parabrisas a las de vidrios
  const [fotoRecargaAC, ...fotosParabrisas] = calefaccionImages;
  fotoRecargaAC.title = 'Recarga de gas del aire acondicionado del auto en Santiago, ideal cuando hay mucho calor - Optimus Cars SPA';
  ['/aire-acondicionado', '/aire-acondicionado/carga-gas'].forEach((path) => {
    imagesByPath.set(path, [...(imagesByPath.get(path) || []), fotoRecargaAC]);
  });
  ['/vidrios-y-parabrisas', '/cambio-de-parabrisas', '/cambio-de-vidrios-laterales', '/pulido-de-vidrios'].forEach((path) => {
    imagesByPath.set(path, [...(imagesByPath.get(path) || []), ...fotosParabrisas]);
  });

  // Marcas logos
  const marcaLogos: ImageEntry[] = [
    'chevrolet.webp', 'toyota.webp', 'suzuki.webp', 'hyundai.webp', 'kia.webp',
    'nissan.webp', 'mazda.webp', 'volkswagen.webp', 'bmw.webp', 'mercedes-benz.webp',
    'ford.webp', 'peugeot.webp', 'renault.webp', 'mitsubishi.webp', 'jeep.webp',
    'mg.jpg', 'citroen.webp', 'dodge.webp', 'land-rover.webp',
  ].map((f) => ({
    loc: `${SITE_URL}/imagen/marcas-logos/${f}`,
    title: `Logo ${f.split('.')[0].replace(/-/g, ' ')} - Vidrios y Parabrisas Optimus Cars`,
  }));

  // Tipos de vidrio (fotos de las fichas de la imagen interactiva)
  const tiposVidrio: ImageEntry[] = [
    ['parabrisas-delantero-1', 'Parabrisas delantero'],
    ['parabrisas-delantero-2', 'Parabrisas delantero'],
    ['aleta-delantera', 'Aleta delantera'],
    ['vidrio-puerta-delantero-1', 'Vidrio de puerta delantero'],
    ['vidrio-puerta-delantero-2', 'Vidrio de puerta delantero'],
    ['vidrio-puerta-trasero', 'Vidrio de puerta trasero'],
    ['vidrio-aleta-trasero', 'Vidrio de aleta trasero'],
    ['vidrio-lateral-trasero', 'Vidrio lateral trasero'],
  ].map(([f, nombre]) => ({
    loc: `${SITE_URL}/imagen/tipos-de-vidrio/${f}-optimuscars-santiago.webp`,
    title: `${nombre} - Cambio de vidrios en Santiago - Optimus Cars SPA`,
  }));
  ['/', '/vidrios-y-parabrisas', '/cambio-de-parabrisas', '/cambio-de-vidrios-laterales'].forEach((path) => {
    imagesByPath.set(path, [...(imagesByPath.get(path) || []), ...tiposVidrio]);
  });

  const vidriosExisting = imagesByPath.get('/vidrios-y-parabrisas') || [];
  imagesByPath.set('/vidrios-y-parabrisas', [...vidriosExisting, ...marcaLogos]);

  // ========================================
  // GALERÍA — mapear TODAS las imágenes
  // ========================================
  // Galería: mapear por slug a ruta directa
  galeriaCategorias.forEach((cat) => {
    // Mapear slug de galería a ruta de servicio
    const galeriaToPath: Record<string, string> = {
      calefaccionsantiago: '/aire-acondicionado',
      vidriosparabrisas: '/vidrios-y-parabrisas',
      focos: '/pulido-de-focos',
      humedad: '/extraccion-de-humedad',
      laminas: '/laminas-de-seguridad',
      pulidos: '/pulido-de-autos',
      scaliper: '/pintura-de-llantas',
      vinilos: '/wrapping',
      pintura: '/desabolladura-y-pintura',
      trabajos: '/nuestros-trabajos',
      electromecanica: '/scanner-automotriz',
      'seguridad-automotriz': '/seguridad-automotriz',
      accesorios: '/nuestros-trabajos/gwm-wingle-7-instalacion-pisaderas-laterales-aluminio-santiago',
    };
    const servicePath = galeriaToPath[cat.slug] || `/${cat.slug}`;
    const serviceImages = [...(cat.trabajos || []), ...cat.imagenes].map((img) => ({
      loc: `${SITE_URL}${img.src}`,
      title: img.alt,
    }));

    const existing = imagesByPath.get(servicePath) || [];
    imagesByPath.set(servicePath, [...existing, ...serviceImages]);

    // Asignar primeras 10 a la página de galería
    const galExisting = imagesByPath.get('/galeria') || [];
    imagesByPath.set('/galeria', [...galExisting, ...cat.imagenes.slice(0, 10).map((img) => ({
      loc: `${SITE_URL}${img.src}`,
      title: img.alt,
    }))]);

    // Asignar primeras 3 al index
    const idxExisting = imagesByPath.get('/') || [];
    imagesByPath.set('/', [...idxExisting, ...cat.imagenes.slice(0, 3).map((img) => ({
      loc: `${SITE_URL}${img.src}`,
      title: img.alt,
    }))]);
  });

  // ========================================
  // SUBCATEGORÍAS — heredar imágenes del padre
  // ========================================
  subcategorias.forEach((sub) => {
    const subPath = `/${sub.parentSlug}/${sub.slug}`;
    const parentCat = galeriaCategorias.find((c) => c.slug === sub.parentSlug);
    if (parentCat) {
      const imgs = parentCat.imagenes.slice(0, 6).map((img) => ({
        loc: `${SITE_URL}${img.src}`,
        title: img.alt,
      }));
      imagesByPath.set(subPath, imgs);
    }
  });

  // ========================================
  // MARCAS — imágenes de vehículos
  // ========================================
  marcas.forEach((marca) => {
    const marcaPath = `/vehiculos/${marca.slug}`;
    const marcaImgs: ImageEntry[] = [];

    if (marca.imagen) {
      marcaImgs.push({ loc: `${SITE_URL}${marca.imagen}`, title: `${marca.nombre} - Optimus Cars SPA` });
    }

    // Agregar imágenes de modelos que tengan foto
    marca.modelos.forEach((modelo) => {
      if (modelo.imagen) {
        marcaImgs.push({
          loc: `${SITE_URL}${modelo.imagen}`,
          title: modelo.alt || `${marca.nombre} ${modelo.nombre} - Optimus Cars SPA`,
        });
      }
    });

    if (marcaImgs.length > 0) {
      imagesByPath.set(marcaPath, marcaImgs);
    }
  });

  // ========================================
  // COMUNAS — banners
  // ========================================
  comunaPages.forEach((path) => {
    imagesByPath.set(path, allBanners.slice(0, 7));
  });

  // ========================================
  // SERVICIOS ELECTROMECÁNICOS — foto real de cada página
  // ========================================
  serviciosElectromecanicos.forEach((e) => {
    imagesByPath.set(`/${e.slug}`, [{ loc: `${SITE_URL}${e.imagen}`, title: e.alt }]);
  });

  // ========================================
  // AUTO (página de todos los vehículos)
  // ========================================
  const autoImgs: ImageEntry[] = [
    { loc: `${SITE_URL}/imagen/banner/logo.webp`, title: 'Optimus Cars SPA - Logo' },
  ];
  marcas.forEach((marca) => {
    if (marca.imagen) {
      autoImgs.push({ loc: `${SITE_URL}${marca.imagen}`, title: `${marca.nombre} - Optimus Cars SPA` });
    }
  });
  imagesByPath.set('/auto', autoImgs);

  // ========================================
  // INDEX — logo + banners + galería
  // ========================================
  const idxImgs = imagesByPath.get('/') || [];
  imagesByPath.set('/', [
    { loc: `${SITE_URL}/imagen/banner/logo.webp`, title: 'Optimus Cars SPA - Logo' },
    ...allBanners.slice(0, 7),
    ...idxImgs,
  ]);

  // ========================================
  // OTRAS PÁGINAS ESTÁTICAS — logo
  // ========================================
  const logoImg = { loc: `${SITE_URL}/imagen/banner/logo.webp`, title: 'Optimus Cars SPA - Logo' };
  const pagesWithLogo = ['/contacto', '/quienes-somos', '/preguntas-frecuentes', '/servicio-a-domicilio', '/desabolladura-y-pintura'];
  pagesWithLogo.forEach((path) => {
    imagesByPath.set(path, [logoImg, ...(imagesByPath.get(path) || [])]);
  });

  // ========================================
  // PRODUCTOS Y TIENDA
  // ========================================
  const fotoProducto: ImageEntry = { loc: `${SITE_URL}${FOTO_PRODUCTO}`, title: 'Pisos Calce Perfecto 5D Ultra - Optimus Cars SPA' };
  imagesByPath.set('/productos', [fotoProducto]);
  // La tienda en línea vive en tienda.optimuscars.cl (sitio aparte); /tienda redirige allá.

  // ========================================
  // NUESTROS TRABAJOS — fotos de cada ficha de vehículo
  // ========================================
  trabajos.forEach((t) => {
    imagesByPath.set(`/nuestros-trabajos/${t.slug}`, t.fotos.map((f) => ({ loc: `${SITE_URL}${f.src}`, title: f.alt })));
  });

  // BLOG — portada y fotos de cada artículo (sin repetir)
  articulos.forEach((a) => {
    const fotos = [a.portada, ...a.secciones.flatMap((s) => s.fotos || [])];
    const unicas = fotos.filter((f, i) => fotos.findIndex((g) => g.src === f.src) === i);
    imagesByPath.set(`/blog/${a.slug}`, unicas.map((f) => ({ loc: `${SITE_URL}${f.src}`, title: f.alt })));
  });
  imagesByPath.set('/blog', articulos.map((a) => ({ loc: `${SITE_URL}${a.portada.src}`, title: a.titulo })));

  // ========================================
  // BANNERS (afiches) de servicios: primero en la lista de imágenes de su página
  // ========================================
  const banners: Record<string, ImageEntry> = {
    '/aire-acondicionado': { loc: `${SITE_URL}/imagen/calefaccionsantiago/banner-recarga-aire-acondicionado-auto-santiago.webp`, title: 'Recarga de aire acondicionado: más frío, más confort en cada viaje - Optimus Cars SPA' },
    '/aire-acondicionado/carga-gas': { loc: `${SITE_URL}/imagen/calefaccionsantiago/banner-recarga-aire-acondicionado-auto-santiago.webp`, title: 'Recarga de gas de aire acondicionado - Optimus Cars SPA' },
    '/extraccion-de-humedad': { loc: `${SITE_URL}/imagen/humedad/banner-extraccion-humedad-secado-completo-alfombra-auto-santiago.webp`, title: 'Extracción de humedad y secado completo de alfombra - Optimus Cars SPA' },
  };
  Object.entries(banners).forEach(([path, img]) => imagesByPath.set(path, [img, ...(imagesByPath.get(path) || [])]));

  // ========================================
  // VIDEOS — /videos con todos y cada ficha con los suyos (sitemap de videos de Google)
  // ========================================
  const videosByPath = new Map<string, Video[]>();
  videosByPath.set('/videos', videos);
  videos.forEach((v) => {
    if (!v.trabajo) return;
    const path = `/nuestros-trabajos/${v.trabajo}`;
    videosByPath.set(path, [...(videosByPath.get(path) || []), v]);
  });

  const today = new Date().toISOString().split('T')[0];

  // AFICHES de servicio (src/data/afiches.ts): en su landing, sin repetir imágenes
  Object.entries(afichesPorPagina).forEach(([path, afiches]) => {
    const actuales = imagesByPath.get(path) || [];
    const nuevos = afiches.map((af) => ({ loc: `${SITE_URL}${af.src}`, title: af.alt })).filter((n) => !actuales.some((x) => x.loc === n.loc));
    imagesByPath.set(path, [...nuevos, ...actuales]);
  });

  // ========================================
  // LANDINGS B2B (flotas, minería y leasing): fotos reales que usa cada página
  // ========================================
  imagesByPath.set('/flotas-y-mineria', [
    { loc: `${SITE_URL}/imagen/autolavado/autolavado-mano-motor-detallado-13.webp`, title: 'Car wash técnico de motor para flotas en Santiago' },
    { loc: `${SITE_URL}/imagen/trabajos/limpieza-tapiceria-hyundai-tucson-asientos-limpios-vista-lateral-santiago.webp`, title: 'Sanitización de cabinas para cambio de turno' },
    { loc: `${SITE_URL}/imagen/calefaccionsantiago/banner-recarga-aire-acondicionado-auto-santiago.webp`, title: 'Aire acondicionado para flotas en Santiago' },
    { loc: `${SITE_URL}/imagen/trabajos/suzuki-jimny-franjas-vinilo-amarillo-negro-vista-lateral-santiago.webp`, title: 'Rotulación y wrapping corporativo' },
  ]);
  imagesByPath.set('/habilitacion-estandar-minero', [
    { loc: `${SITE_URL}/imagen/trabajos/toyota-hilux-doble-cabina-laminas-seguridad-polarizadas-12-micras-santiago.webp`, title: 'Toyota Hilux con láminas de seguridad de 12 micras para faena minera' },
    { loc: `${SITE_URL}/imagen/trabajos/luneta-cabina-toyota-hilux-doble-cabina-lamina-12-micras-santiago.webp`, title: 'Luneta de Hilux con lámina de seguridad de 12 micras' },
    { loc: `${SITE_URL}/imagen/tienda/fotos/pisos-calce-perfecto-5d-ultra-toyota-hilux-2026-detalle-piso-delantero.webp`, title: 'Pisos Calce Perfecto 5D de alto tráfico para Toyota Hilux' },
  ]);
  imagesByPath.set('/pre-devolucion-leasing-flotas', [
    { loc: `${SITE_URL}/imagen/pintura/pintura-carroceria-santiago-chile-3.webp`, title: 'Pintura de carrocería antes de la devolución de leasing' },
    { loc: `${SITE_URL}/imagen/pintura/pintura-reparacion-piezas-auto-2.webp`, title: 'Desabolladura y pintura computarizada para flotas' },
    { loc: `${SITE_URL}/imagen/trabajos/llantas-aleacion-pintadas-negro-satinado-optimus-santiago.webp`, title: 'Restauración de llantas para devolución de leasing' },
  ]);

  // ========================================
  // TIENDA EN LÍNEA (tienda.optimuscars.cl, de Optimus Cars SPA): portada y fichas de producto con sus fotos.
  // Google acepta URLs de otro subdominio en este sitemap si el dominio optimuscars.cl está verificado
  // como propiedad de dominio en Search Console; la tienda además publica su propio sitemap (ver robots.txt).
  // Validez según sitemaps.org (envío entre hosts): el robots.txt de tienda.optimuscars.cl declara
  // `Sitemap: https://optimuscars.cl/sitemap.xml`, lo que autoriza a este sitemap a listar sus URLs.
  // ========================================
  const tiendaPaths = [TIENDA_URL, ...productosTiendaR2.map((p) => p.url).filter((u) => u && u.startsWith(TIENDA_URL)),
    ...(guiasTienda.length ? [BLOG_TIENDA_URL, ...guiasTienda.map((g) => g.url)] : [])];
  productosTiendaR2.forEach((p) => {
    if (p.url) imagesByPath.set(p.url, (p.fotos || []).slice(0, 3).map((f) => ({ loc: f, title: `${p.nombre} - Tienda Optimus Cars` })));
  });
  imagesByPath.set(TIENDA_URL, productosTiendaR2.filter((p) => p.categoria === 'pisos-calce-perfecto-5d').slice(0, 5).map((p) => ({ loc: p.fotos[0], title: `${p.nombre} - Pisos Calce Perfecto 5D` })).filter((i) => i.loc));
  allPaths.push(...[...new Set(tiendaPaths)]);

  const urls = allPaths.map((path) => {
    const priority = getPriority(path);
    const changefreq = getChangefreq(path);
    const images = imagesByPath.get(path) || [];

    const imageXml = images
      .map((img) => `
    <image:image>
      <image:loc>${img.loc}</image:loc>
      ${img.title ? `<image:title>${escapeXml(img.title)}</image:title>` : ''}
    </image:image>`)
      .join('');

    const videoXml = (videosByPath.get(path) || [])
      .map((v) => `
    <video:video>
      <video:thumbnail_loc>${SITE_URL}${videoPoster(v)}</video:thumbnail_loc>
      <video:title>${escapeXml(v.titulo)}</video:title>
      <video:description>${escapeXml(v.descripcion)}</video:description>
      <video:content_loc>${SITE_URL}${videoSrc(v)}</video:content_loc>
      <video:duration>${v.duracion}</video:duration>
      <video:publication_date>${v.fecha}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`)
      .join('');

    return `
  <url>
    <loc>${path.startsWith('https://') ? escapeXml(path) : SITE_URL + conBarra(path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${imageXml}${videoXml}
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

function getPriority(path: string): string {
  if (path === 'https://tienda.optimuscars.cl/') return '0.8';
  if (path.startsWith('https://tienda.optimuscars.cl/')) return '0.6';
  if (path === '/') return '1.0';
  if (path === '/servicio-a-domicilio') return '0.9';
  if (B2B_PATHS.includes(path)) return '0.9';
  if (path === '/auto') return '0.9';
  if (path === '/galeria') return '0.8';
  if (path === '/productos') return '0.8';
  if (path === '/nuestros-trabajos') return '0.8';
  if (path === '/videos') return '0.7';
  if (path === '/blog') return '0.8';
  if (path.startsWith('/blog/')) return '0.7';
  if (path.startsWith('/nuestros-trabajos/')) return '0.7';
  if (path === '/contacto') return '0.7';
  if (path === '/desabolladura-y-pintura') return '0.7';
  if (SERVICIO_PATHS.has(path)) return '0.8';
  if (path.startsWith('/aire-acondicionado')) return '0.8';
  if (path.startsWith('/vidrios-y-parabrisas')) return '0.8';
  if (path.startsWith('/cambio-de-parabrisas')) return '0.8';
  if (path.startsWith('/cambio-de-vidrios-laterales')) return '0.8';
  if (path.startsWith('/pulido-de-vidrios')) return '0.8';
  if (path.startsWith('/vehiculos/')) return '0.7';
  if (path.startsWith('/comunas/')) return '0.6';
  return '0.5';
}

function getChangefreq(path: string): string {
  if (path.startsWith('https://tienda.optimuscars.cl/')) return 'weekly';
  if (path === '/') return 'daily';
  if (B2B_PATHS.includes(path)) return 'weekly';
  if (SERVICIO_PATHS.has(path)) return 'weekly';
  if (path.startsWith('/aire-acondicionado')) return 'weekly';
  if (path.startsWith('/vidrios-y-parabrisas')) return 'weekly';
  if (path.startsWith('/cambio-de-parabrisas')) return 'weekly';
  if (path.startsWith('/cambio-de-vidrios-laterales')) return 'weekly';
  if (path.startsWith('/pulido-de-vidrios')) return 'weekly';
  if (path.startsWith('/vehiculos/')) return 'weekly';
  if (path === '/nuestros-trabajos') return 'weekly';
  if (path === '/videos') return 'weekly';
  if (path === '/blog') return 'weekly';
  if (path.startsWith('/comunas/')) return 'monthly';
  return 'monthly';
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}