# Optimus Cars SPA

Sitio web de estética automotriz y detailing de alta gama en Santiago de Chile.
Construido con [Astro 4.x](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), desplegado en [Cloudflare Pages](https://pages.cloudflare.com).

**URL:** [https://optimuscars.cl](https://optimuscars.cl)

## Últimos cambios (octubre–noviembre 2026)

- **Fotos de la tienda en optimuscars.cl, con enlace a cada producto:** las fotos de R2 se sirven desde el dominio propio `fotos.optimuscars.cl` (bucket `optimus`). El home ("Destacados de nuestra tienda"), `/productos` ("Fotos de cada modelo" y la lista de modelos) y las páginas de servicio ("Productos relacionados en nuestra tienda") muestran fotos que enlazan a la ficha de cada producto en `tienda.optimuscars.cl/producto/<id>/`. **Los productos salen del panel de la tienda** (`tienda.optimuscars.cl/admin`): al construir el sitio se descarga `https://tienda.optimuscars.cl/catalogo-optimuscars.json`, y en el navegador `ProductosTienda.astro` lo vuelve a leer y actualiza precios, fotos y productos sin volver a publicar. Los destacados del home son los marcados como "Destacado" en el panel. Copia de respaldo en `src/data/catalogo-tienda.json` (`node scripts/catalogo-tienda.mjs`); selección por servicio en `src/data/tiendaR2.ts`. `robots.txt` anuncia también el sitemap de la tienda.

- **Tienda en línea mudada a [tienda.optimuscars.cl](https://tienda.optimuscars.cl/)** (repositorio `bboymak3/tiendaoptimus`, 166 productos): todos los enlaces del sitio (menú, hero, home, modal, botón flotante, `/productos`, buscador) llevan allá y `/tienda` redirige con 301. Se quitaron la página `/tienda` y su chatbot.
- **Seguridad:** headers de seguridad en `_headers` (clickjacking, nosniff, HSTS, Referrer-Policy, Permissions-Policy), firma de integridad (SRI) en Leaflet, y la sesión del panel `/admin` exige el secreto `ADMIN_SESSION_SECRET` (o `ADMIN_PASSWORD`) en Cloudflare: ya no usa un valor del código.
- **Nuestros Trabajos:** fichas de Hyundai i20 2027 (láminas 8 micras, a domicilio, Maipú), Jeep Patriot (llantas negro satinado), BMW 550i 2013 (polarizado nanocerámico), Suzuki Jimny 2026 (láminas nanocerámicas), Jeep Wrangler Rubicon (vinilo protector en zócalos), Hyundai Tucson (limpieza de tapicería), Toyota Hilux doble cabina (láminas 12 micras), llantas negro satinado, Toyota RAV4 2027, Exeed LX 2023 (a domicilio, Lo Barnechea), BMW 218 2022 y Suzuki Jimny 2026; categoría de servicio obligatoria, filtros y fotos en la Galería por categoría.
- **Buscador inteligente de servicios** en el hero del home.
- **Galería de videos** `/videos` (primer video: llantas negro satinado).
- **Servicio nuevo** Extracción de Humedad y Secado de Alfombra, con modal en el home y banner.
- **Banners (afiches)** en Recarga de Aire Acondicionado y Extracción de Humedad.
- **Footer:** "Sitio web desarrollado por makeseo.app" en todas las páginas.
- **Tienda:** ficha con galería de fotos (84 fotos del catálogo) e instalación opcional.
- **Mapa de comunas:** fondo de OpenStreetMap; CARTO dejó de funcionar sin API key.

## Estructura

```
src/
├── components/        # Componentes reutilizables
│   ├── SEO.astro                  # Meta tags, OG, Twitter, Schema.org, Search Console
│   ├── Header.astro               # Navegación fija superior (en escritorio, los enlaces secundarios van en el desplegable "Más")
│   ├── BottomNav.astro            # Barra inferior fija (Llamar / Galería / WhatsApp)
│   ├── Footer.astro               # Pie de página
│   ├── Hero.astro                 # Hero principal del home (buscador de servicios, Agendar cita, Ver servicios, Tienda en línea)
│   ├── BuscadorServicios.astro    # Buscador inteligente de servicios del hero (sin tildes, tolera errores, sinónimos y frases de problemas)
│   ├── Testimonials.astro         # Grid de reseñas (home) + recuadro de Google
│   ├── ResenasGoogle.astro        # Recuadro ★ 5.0 · +70 reseñas con enlace al perfil de Google
│   ├── WhatsAppCTA.astro          # Botón flotante WhatsApp
│   ├── ComunaSearch.astro         # Buscador de comunas desplegable + mapa Leaflet (fondo OpenStreetMap, sin API key)
│   ├── AgendarDomicilioModal.astro # Modal de agendamiento servicio a domicilio
│   ├── Services.astro             # Grid de tarjetas de servicios
│   ├── MarcaSlider.astro          # Carrusel de logos de marcas (vidrios y parabrisas)
│   ├── InfoVidriosModal.astro     # Modal informativo de vidrios y parabrisas
│   ├── CotizarVidriosModal.astro  # Modal de cotización de vidrios por WhatsApp
│   ├── InfoAireAcondicionadoModal.astro # Modal informativo de aire acondicionado
│   ├── VidriosInteractivo.astro   # Imagen interactiva de vidrios con fichas (home y páginas de vidrios)
│   ├── TiposDeVidrio.astro        # Selector de fotos por tipo de vidrio (sin uso hoy; se conserva)
│   ├── ProductosModal.astro       # Modal del home: Pisos Calce Perfecto 5D Ultra → /productos y tienda.optimuscars.cl
│   ├── VideoCard.astro            # Tarjeta de video (portada, carga al dar play, evento GA4 video_start)
│   ├── HumedadModal.astro         # Home: tarjeta + modal (galería y descripción) del servicio Extracción de Humedad
│   ├── ProductosTienda.astro      # Grilla de fotos de productos (R2) con enlace a su ficha en tienda.optimuscars.cl
│   └── TiendaFlotante.astro       # Botón flotante con efecto de onda hacia tienda.optimuscars.cl (todas las páginas)
├── data/              # Datos estáticos (TypeScript)
│   ├── comunas.ts         # 52 comunas oficiales de la RM + 2 localidades (San Matías, Lo Chacón)
│   ├── marcas.ts          # 20 marcas de vehículos
│   ├── servicios.ts       # 24 servicios principales con SEO
│   ├── subcategorias.ts   # 18 subcategorías de servicios
│   ├── galeria.ts         # 11 categorías y fotos de galería (incluye "Ópticos y Focos" y "Extracción de Humedad"; "Nuestros Trabajos" se arma sola desde trabajos.ts)
│   ├── buscador.ts        # Índice del buscador: servicios + subservicios + páginas útiles, con sinónimos por servicio
│   ├── videos.ts          # Galería de videos: título, descripción, categoría, ficha asociada, duración y fecha
│   ├── trabajos.ts        # Nuestros Trabajos: fichas de vehículos reales (taller o domicilio, comuna, fotos)
│   ├── tiposVidrio.ts     # 7 tipos de vidrio: nombre, ficha, tipo de cotización y fotos
│   ├── productosTienda.ts # Catálogo base de la tienda (29 productos de la lista Calce Perfecto)
│   ├── catalogo-tienda.json # Catálogo de tienda.optimuscars.cl (166 productos: nombre, precio, fotos R2 y URL de la ficha)
│   ├── tiendaR2.ts        # Destacados del home y productos de la tienda por servicio
│   └── testimonios.ts     # 16 reseñas reales del perfil de Google (interruptor MOSTRAR_RESENAS)
├── layouts/
│   └── BaseLayout.astro   # Layout global + Google Analytics + eventos de conversión + exit-toast
├── pages/             # Rutas
│   ├── index.astro             # Home
│   ├── auto.astro              # Selector de vehículos (32 autos)
│   ├── galeria.astro           # Galería de fotos
│   ├── contacto.astro          # Página de contacto
│   ├── quienes-somos.astro     # Sobre nosotros
│   ├── preguntas-frecuentes.astro  # FAQ
│   ├── politicas-de-privacidad.astro  # noindex, fuera del sitemap
│   ├── 404.astro               # Página de error 404 (noindex)
│   ├── productos.astro         # Landing Alfombras 5D Ultra (Pisos Calce Perfecto): 7 beneficios, comparativa y modelos
│   ├── videos.astro            # Galería de videos de trabajos (filtro por categoría, VideoObject)
│   ├── nuestros-trabajos.astro # Landing Nuestros Trabajos: fichas de los vehículos trabajados
│   ├── nuestros-trabajos/[slug].astro # Ficha de cada vehículo: fotos con visor, descripción, servicio, modalidad y comuna
│   ├── admin.astro             # Panel admin de la tienda (noindex, con contraseña)
│   ├── servicio-a-domicilio.astro  # Landing servicio a domicilio (52 comunas)
│   ├── desabolladura-y-pintura.astro # Landing desabolladura y pintura
│   ├── [servicio].astro        # Landing de servicio (24 páginas)
│   ├── [servicio]/[sub].astro  # Subcategoría de servicio (18 páginas)
│   ├── comunas/[comuna].astro  # 54 landings locales SEO
│   └── vehiculos/[brand].astro # 20 landings por marca de auto
├── styles/
│   └── global.css          # Tailwind + clases custom (neon-glow, btn-neon, wa-pulse)
└── pages/
    └── sitemap.xml.ts      # Sitemap dinámico generado en build
public/
├── robots.txt              # Reglas de crawleo
├── _redirects              # Redirecciones 301 de Cloudflare Pages
├── _headers                # Headers de seguridad (clickjacking, nosniff, HSTS, Referrer/Permissions-Policy) y no-store en /admin
├── llms.txt                # Resumen del negocio para LLMs
├── site.webmanifest        # Manifest PWA + favicons/android-chrome
├── videos/                 # Videos de trabajos (.mp4) y sus portadas (.webp), con nombre SEO
├── imagen/                 # Imágenes en formato WebP
│   ├── banner/             # Banners, logo, OG images (.webp, .png)
│   ├── galerila/           # Fotos de trabajos realizados (.jpg)
│   ├── autolavado/         # Fotos de autolavado (.webp)
│   ├── laminas/            # Fotos de láminas/polarizado (.webp)
│   ├── pulidos/            # Fotos de pulido/detailing (.webp)
│   ├── vinilos/            # Fotos de wrapping/vinilos (.webp)
│   ├── pintura/            # Fotos de pintura/carrocería (.webp)
│   ├── scaliper/           # Fotos de calipers/llantas (.webp)
│   ├── vehiculos/          # Fotos por marca de vehículo (.webp)
│   ├── marcas-logos/       # Logos de marcas para el carrusel (.webp)
│   ├── calefaccionsantiago/ # Fotos de aire acondicionado y parabrisas (.jpeg)
│   ├── tipos-de-vidrio/    # 8 fotos de la RAV4 con cada tipo de vidrio marcado (.webp)
│   ├── productos/          # Foto principal Pisos Calce Perfecto 5D Ultra (+ versión 640 y OG)
│   ├── humedad/            # 11 fotos del servicio Extracción de Humedad y Secado de Alfombra (.webp)
│   ├── trabajos/           # Fotos de Nuestros Trabajos (.webp, nombre con palabras clave y la comuna al final)
│   ├── tienda/             # 28 miniaturas antiguas de productos (.webp, ya sin uso en el catálogo); las fotos nuevas se suben desde el panel a R2
│   │   └── fotos/          # 84 fotos del catálogo Optimus Trexon (3 por producto, 1000×1000 WebP, con banda Optimus, modelo y año)
│   └── icon.webp           # Favicon
└── ...
database/
├── schema.sql              # Esquema Cloudflare D1 (contactos, cotizaciones; uso futuro)
├── optimus_productos_seed.sql # Tabla y catálogo inicial de la tienda (generado)
└── fotos-tienda-catalogo-trexon.sql # Pone las 84 fotos nuevas en D1 (portada + galería); aplicar una vez tras publicar
functions/                  # Cloudflare Pages Functions (API de la tienda)
├── _lib/tienda.ts          # D1, R2, validación y sesión del panel admin
├── api/productos.ts        # GET catálogo público
├── api/admin/              # Login, CRUD de productos y subida de fotos (protegido)
│   ├── login.ts
│   ├── _middleware.ts      # Exige sesión en /api/admin/*
│   ├── imagenes.ts         # POST foto → R2 (carpeta tienda/)
│   └── productos/          # GET/POST y PUT/DELETE :id
└── imagenes-tienda/[nombre].ts  # GET foto desde R2 (público)
docs/
└── publicaciones-google.md  # Textos listos para el Perfil de Empresa de Google (uno por vehículo de Nuestros Trabajos)
scripts/
├── optimize_galerila.py    # Script de optimización/renombrado de fotos a WebP
├── video-trabajo.sh        # Optimiza un video de trabajo (MP4 ≤720 px, faststart) y genera su portada WebP
├── foto-trabajo.py         # Convierte fotos de Nuestros Trabajos a WebP 1200 px con nombre SEO (valida el nombre)
├── seed-tienda.mjs         # Genera database/optimus_productos_seed.sql desde productosTienda.ts
└── catalogo-tienda.mjs     # Actualiza src/data/catalogo-tienda.json desde tienda.optimuscars.cl
```

## Páginas generadas (144 HTML + sitemap)

| Tipo | Cantidad | Ruta |
|------|----------|------|
| Home + estáticas | 14 | `/`, `/auto`, `/galeria`, `/contacto`, `/quienes-somos`, `/preguntas-frecuentes`, `/politicas-de-privacidad`, `/servicio-a-domicilio`, `/desabolladura-y-pintura`, `/productos`, `/nuestros-trabajos`, `/videos`, `/admin`, `/404` |
| Nuestros Trabajos (fichas) | 14 | `/nuestros-trabajos/:slug` |
| Servicios | 24 | `/:slug` (ej. `/autolavado`, `/aire-acondicionado`, `/vidrios-y-parabrisas`) |
| Subcategorías | 18 | `/:parent/:slug` (ej. `/aire-acondicionado/carga-gas`) |
| Marcas de vehículos | 20 | `/vehiculos/:brand` |
| Comunas | 54 | `/comunas/:comuna` |
| Sitemap | 1 | `/sitemap.xml` |

## SEO y Herramientas

- **Google Search Console:** verificación por meta tag
- **Google Analytics:** gtag.js (G-ZRBD102289), cargado una sola vez por página desde `BaseLayout.astro`
- **Eventos de conversión (GA4):** `click_tienda` y `click_productos` (clics hacia `tienda.optimuscars.cl` y `/productos`), con el parámetro `ubicacion` que indica desde dónde fue el clic: `menu`, `hero_tienda`, `boton_flotante_tienda`, `modal_productos`, `seccion_productos` (bloque del home), `productos_hero`, `productos_modelos`, `productos_cierre`, `tienda_hero`, `tienda_hero_foto` o `footer`; `click_trabajos` (clics hacia `/nuestros-trabajos` y sus fichas; `ubicacion`: `menu`, `index_trabajo_ficha`, `index_nuestros_trabajos`, `trabajo_ficha` o la sección); `view_item` (al abrir la ficha de un producto), `add_to_cart` y `generate_lead` (`pedido_tienda`) en la tienda; los botones Cotizar y Agendar de la ficha llegan como `click_whatsapp` con `ubicacion` `ficha_cotizar` / `ficha_agendar`; `click_whatsapp`, `click_llamar`, `click_perfil_google`, `click_mapa`, `click_directorio`, `click_desarrollador` (enlace a makeseo.app), `video_start` (al reproducir un video), `search` y `select_content` (buscador de servicios del home), `abrir_chatbot` (al abrir el asistente de la tienda), `abrir_modal` (modal del servicio Extracción de Humedad en el home), `abrir_cotizacion` y `generate_lead` (formularios de cotización de vidrios y agendamiento a domicilio). Marcar `generate_lead`, `click_whatsapp` y `click_llamar` como eventos clave en GA4
- **Perfil de Google:** [maps.app.goo.gl/rqVWJ3vfiEHGNvhf6](https://maps.app.goo.gl/rqVWJ3vfiEHGNvhf6) — calificación 5.0 con 74 reseñas; enlazado desde el home y las páginas de servicio, e incluido en `sameAs`
- **Schema.org (fragmentos enriquecidos):** AutoRepair JSON-LD con horarios, servicios, rating (5.0, 74 reseñas), medios de pago, coordenadas reales del taller y `areaServed`; `Service` + `FAQPage` en cada página de servicio; `BreadcrumbList` automático en todas las páginas indexables
- **Open Graph:** imagen 1200x630, locale es_CL, títulos por página
- **Meta descripciones:** todas entre 70 y 160 caracteres; la marca no se repite en el `<title>`
- **Manifest PWA:** `site.webmanifest` con idioma, alcance, iconos y accesos directos (aire acondicionado, parabrisas, láminas, domicilio)
- **Directorio comercial:** enlace de salida a [En-Santiago.com](https://en-santiago.com) en el footer de todas las páginas
- **Créditos del desarrollador:** "Sitio web desarrollado por [makeseo.app](https://makeseo.app)" en la barra inferior del footer, junto a En-Santiago.com, en todas las páginas (incluidas tienda, productos, servicios, subcategorías, comunas, vehículos, Nuestros Trabajos y galería; el panel `/admin` tiene su propio pie con los mismos dos enlaces). En móvil el footer deja espacio al final para que la barra inferior y los botones flotantes no tapen estos enlaces
- **Sitemap:** `/sitemap.xml` dinámico — 141 URLs indexables con imágenes (incluye `/nuestros-trabajos` y cada ficha de vehículo con sus fotos) (excluye `/politicas-de-privacidad`, `/admin` y `/404`, noindex)
- **robots.txt:** permite crawleo completo, apunta al sitemap
- **SEO local:** meta tags GEO, coordenadas, 52 páginas de comuna
- **Servicio a domicilio:** sección Cobertura Total RM en home y todas las fichas de vehículos, con modal de agendamiento por WhatsApp
- **Imágenes:** formato WebP optimizado, lazy loading, bordes neón

## Banners (afiches) de servicios

- Afiches verticales que se muestran completos (sin recortar) al inicio de la landing del servicio, configurados en `[servicio].astro` (`bannerMap` + `posterVertical` con su tamaño real) y, para subservicios, en `[servicio]/[sub].astro` (`subBannerMap` + `subPosterVertical`). Cada uno tiene un recorte 1200×630 como `og:image` (`ogPorServicio` / `subOg`) y va primero en el sitemap de imágenes de su página (`banners` en `sitemap.xml.ts`).
- **Recarga de Aire Acondicionado:** `/aire-acondicionado` y `/aire-acondicionado/carga-gas` (`public/imagen/calefaccionsantiago/banner-recarga-aire-acondicionado-auto-santiago.webp`, 1024×1536). La foto anterior de recarga de gas sigue en la galería de la página.
- **Extracción de Humedad y Secado Completo de Alfombra:** `/extraccion-de-humedad` (`public/imagen/humedad/banner-extraccion-humedad-secado-completo-alfombra-auto-santiago.webp`, 1086×1448).
- **Agregar otro:** convertir a WebP con nombre SEO en la carpeta del servicio, sumarlo en `bannerMap`/`posterVertical` (y `subBannerMap`/`subPosterVertical` si aplica), el recorte OG en `ogPorServicio`/`subOg` y la entrada en `banners` del sitemap.

## Servicio Extracción de Humedad y Secado de Alfombra

- **Banner:** afiche vertical "Extracción de humedad y secado completo de alfombra" al inicio de la página (`public/imagen/humedad/banner-extraccion-humedad-secado-completo-alfombra-auto-santiago.webp`, se muestra completo sin recortar: `posterVertical` en `[servicio].astro`) y recorte 1200×630 como imagen para redes (`og-extraccion-humedad-secado-alfombra-auto.jpg`, `ogPorServicio`).
- **Página:** `/extraccion-de-humedad` (generada desde `src/data/servicios.ts` por `[servicio].astro`): qué es la humedad bajo la alfombra, el proceso (bajar alfombra y aislante, extraer el agua, secar piso y alfombra, reinstalar el interior), beneficios, preguntas frecuentes y galería con las 11 fotos. No se indican tiempos ni precios: se confirman al revisar el auto.
- **Título en el home:** "Extracción de humedad y secado completo de la alfombra" (tarjeta y modal).
- **Home:** justo después de la imagen interactiva de vidrios ("Toca o pasa el mouse sobre un vidrio…") hay una tarjeta con 3 fotos (Antes, Secado, Después) y los botones "Ver fotos y detalles" (abre el modal) y "Ver servicio". El modal (`HumedadModal.astro`) muestra las 11 fotos con miniaturas, flechas, teclado y deslizar con el dedo, la descripción de ~500 caracteres y los botones "Cotizar por WhatsApp" y "Ver servicio". No se abre solo. Evento GA4 `abrir_modal` (`modal: extraccion_humedad`); los enlaces llevan `ubicacion` `index_humedad` / `modal_humedad`.
- **Galería:** categoría "Extracción de Humedad y Secado de Alfombra" (slug `humedad`, fotos en `public/imagen/humedad/`), también disponible como categoría de Nuestros Trabajos (`humedad`).
- **Otros enlaces:** footer, menú de servicios (automático), grid de servicios del home (el contador "N Servicios" se calcula solo), sitemap con sus fotos y `llms.txt`.

## Buscador inteligente de servicios (home)

- **Dónde:** en el hero del home, bajo el texto de presentación (`BuscadorServicios.astro` dentro de `Hero.astro`).
- **Qué busca:** los servicios, los subservicios, la tienda (pisos 5D), Desabolladura y Pintura, Servicio a Domicilio, Nuestros Trabajos, Videos y Contacto. El índice (`src/data/buscador.ts`) se arma solo desde `servicios.ts` y `subcategorias.ts`; un servicio nuevo aparece en el buscador sin tocar nada más.
- **Cómo busca:** sin importar tildes ni mayúsculas; tolera errores de tipeo ("polarisado" → Polarizado); entiende plurales; ignora palabras genéricas ("auto", "quiero", "necesito"); y usa sinónimos y frases de problemas por servicio (`sinonimos` en `buscador.ts`): "parabrisas trizado", "me quebraron el vidrio", "olor a humedad", "el aire no enfría", "rayas en la pintura", "choque", "frenos", etc. Muestra hasta 6 resultados con la coincidencia resaltada y una etiqueta (Servicio, Subservicio, Tienda, Página).
- **Uso:** botones de búsquedas sugeridas, flechas ↑ ↓ y Enter (abre el primero o el marcado), Esc para borrar. Si no hay resultados, ofrece "Pregúntanos por WhatsApp" con lo escrito.
- **Analytics (GA4):** `search` (término buscado; con `sin_resultados: true` cuando no encuentra nada, útil para saber qué sinónimos agregar) y `select_content` (`content_type: buscador_servicios`, página elegida).
- **Mejorarlo:** si la gente busca algo que no encuentra (ver `search` con `sin_resultados` en GA4), agregar esas palabras en `sinonimos` del servicio que corresponde.

## Galería de videos

- **Página:** `/videos` (datos en `src/data/videos.ts`, tarjeta en `VideoCard.astro`). Cada video muestra su portada y solo se descarga al darle play (`preload="none"`); al reproducir uno se pausan los demás. Filtro por categoría cuando hay más de una. Schema `CollectionPage` con un `VideoObject` por video.
- **Acceso:** menú ("Más" → Videos en escritorio; menú móvil), enlace "Videos (N)" en las pestañas de `/galeria` y sección "Video del trabajo" en la ficha del vehículo asociado (campo `trabajo`).
- **SEO:** el sitemap incluye `/videos` y las fichas con videos con etiquetas `<video:video>` (miniatura, título, descripción, URL, duración y fecha); `llms.txt` describe la galería.
- **Agregar un video:** `bash scripts/video-trabajo.sh <video.mp4> <nombre-seo-comuna> <segundo_portada>` (deja `public/videos/<nombre>.mp4` y `.webp`) y sumar el objeto al inicio de `videos` en `src/data/videos.ts`. Pasos completos en la skill **Fichas vehículos** (sección Videos).
- **Videos publicados:** pintura de llantas negro satinado, efecto plástico (18 s, vertical; enlazado a su ficha).
- **Evento GA4:** `video_start` (una vez por video y página, con `video_id` y `video_title`).

## Nuestros Trabajos

- **Páginas:** `/nuestros-trabajos` (landing con las fichas) y `/nuestros-trabajos/:slug` (ficha de cada vehículo: fotos con visor, descripción, puntos del trabajo, enlace al servicio, modalidad —taller o domicilio— y comuna, con cotización por WhatsApp; esos clics llegan como `click_whatsapp` con `ubicacion` `trabajo_whatsapp` o `trabajos_whatsapp`).
- **Acceso:** menú ("Nuestros Trabajos") y la sección "Nuestros Trabajos" del home: tarjetas grandes con foto de los 6 últimos vehículos (en el celular se deslizan de lado), las portadas de los vehículos primero en la grilla de fotos de la sección y el botón "Ver todos nuestros trabajos".
- **Categoría de servicio (obligatoria):** cada vehículo tiene `categoria` (clave de `CATEGORIAS_TRABAJO` en `trabajos.ts` = slug de la categoría de la Galería: `laminas`, `vinilos`, `pulidos`, etc.). Con eso, `/nuestros-trabajos` muestra filtros por categoría y una etiqueta en cada tarjeta, la ficha enlaza al servicio, y las fotos del vehículo aparecen primero en esa categoría de `/galeria` y en la galería de la página del servicio (campo `trabajos` de cada categoría en `galeria.ts`, sin tocar las fotos fijas que usa el home).
- **Galería:** las fotos de todos los vehículos aparecen en `/galeria` en la categoría "Nuestros Trabajos" y, además, en la categoría de su servicio.
- **SEO:** schema `CollectionPage`/`ItemList` en la landing y `WebPage` + `Service` en cada ficha; migas de pan con el nombre del vehículo; sitemap con las fotos de cada ficha.
- **Agregar un vehículo:** seguir la skill **Fichas vehículos** (`.claude/skills/fichas-vehiculos/SKILL.md`, en la raíz del repositorio). En resumen: convertir las fotos con `python3 -I scripts/foto-trabajo.py <foto> <nombre-seo-comuna>`, que las deja en `public/imagen/trabajos/` en WebP (máx. 1200 px), con nombre de palabras clave separadas con guiones y la comuna al final (ej. `instalacion-laminas-seguridad-polarizadas-jeep-wrangler-unlimited-rubicon-santiago.webp`) y agregar un objeto al inicio de `trabajos` en `src/data/trabajos.ts`. La ficha, la tarjeta del home, la galería, el sitemap y las migas se actualizan solos; sumar la línea en `public/llms.txt`.
- **Publicaciones en Google:** `docs/publicaciones-google.md` tiene textos listos (máx. 1.500 caracteres) para el Perfil de Empresa de Google, con la foto recomendada: Toyota RAV4 2027, Exeed LX 2023, BMW 218 2022 y Suzuki Jimny 2026. Aún faltan los del Hyundai i20 2027 (láminas, Maipú), el Jeep Patriot (llantas), el BMW 550i 2013 (polarizado), el Suzuki Jimny 2026 (láminas nanocerámicas), el Jeep Wrangler Rubicon (zócalos), el Hyundai Tucson, la Toyota Hilux doble cabina, las llantas negro satinado, el Kia Rio 5 y el Jeep Wrangler. Usar siempre las fotos de la web (patentes y datos difuminados), no las originales.
- **Vehículos publicados:**
  - Hyundai i20 2027 — láminas de seguridad certificadas 8 micras (vidrios laterales y luneta), a domicilio, Maipú; categoría Láminas de seguridad y polarizado (11 fotos únicas de 20 enviadas; patente grabada en los vidrios "WBYH40" y patente trasera difuminadas, más números de casa, letrero de alarma, patentes de otros autos y stickers con código de barras).
  - Jeep Patriot — pintura de llantas negro satinado, en taller, Santiago; categoría Pintura de llantas y calipers (6 fotos; difuminados el letrero de precios del fondo, un sticker del parabrisas y un papel sobre la mesa).
  - BMW 550i 2013 — retiro e instalación de polarizado certificado nanocerámico (26,4 % de transmisión medida con Tint-Chek Pro), en taller, Santiago; categoría Láminas de seguridad y polarizado (8 fotos únicas de 15 enviadas; patente grabada en los vidrios y sticker difuminados).
  - Suzuki Jimny 2026 — láminas de seguridad nanocerámicas (vidrios de puertas, ventanas laterales traseras y luneta), en taller, Santiago; categoría Láminas de seguridad y polarizado (8 fotos únicas de 17 enviadas; patente trasera, patentes grabadas en los vidrios y espejo, stickers y un reflejo con rostro difuminados).
  - Jeep Wrangler Rubicon — instalación de vinilo protector en zócalo interior (moldeado con pistola de calor), en taller, Santiago; categoría Wrapping y vinilos (8 fotos únicas de 15 enviadas: se descartaron las repetidas; sin patentes ni seriales a la vista).
  - Hyundai Tucson — limpieza de tapicería (desmontaje de asientos, limpieza de alfombra y tela de asientos), en taller, Santiago; categoría Autolavado y detailing (13 fotos únicas de 20 enviadas: se descartaron las repetidas; etiqueta del asiento y marcas del vidrio difuminadas).
  - Toyota Hilux doble cabina (pickup) — láminas de seguridad polarizadas 12 micras, en taller, Santiago; categoría Láminas de seguridad y polarizado (9 fotos; patente en papel y patentes grabadas en los vidrios difuminadas).
  - Llantas de aleación (sin marca indicada) — pintura de llantas negro satinado, efecto plástico, en taller, Santiago; categoría Pintura de llantas y calipers (3 fotos).
  - Toyota RAV4 2027 — láminas de seguridad 8 micras y Pisos Calce Perfecto 5D, en taller, Santiago; categoría Láminas de seguridad y polarizado (12 fotos; patente y patente grabada en el parabrisas difuminadas).
  - Exeed LX 2023 — cambio de óptico delantero, a domicilio, Lo Barnechea; categoría Ópticos y focos (4 fotos; patente y número de la casa difuminados).
  - BMW 218 2022 — cambio de parabrisas, en taller, Santiago; categoría Vidrios y parabrisas (8 fotos; patente y nombre del perfil de conductor difuminados).
  - Suzuki Jimny 2026 — diseño e instalación de gráficas personalizadas "Terraventura", en taller, Santiago; categoría Wrapping y vinilos (11 fotos; patente difuminada).
  - Kia Rio 5 — instalación de láminas de seguridad polarizadas, a domicilio, Conchalí; categoría Láminas de seguridad y polarizado (5 fotos; patentes difuminadas).
  - Jeep Wrangler Unlimited Rubicon 4x4 — instalación de láminas de seguridad polarizadas, en taller, Santiago; categoría Láminas de seguridad y polarizado (8 fotos).
- **Privacidad:** antes de publicar, difuminar las patentes legibles (del cliente o de autos vecinos), el número de la casa en trabajos a domicilio y los nombres que se vean en pantallas. Las capturas de pantalla que el cliente envía para mostrar un cambio no se publican.
- **Vehículos del home ("Trabajamos con tu vehículo"):** fichas compactas, 2 columnas en móvil y 4 en escritorio, 8 visibles y el resto con "Ver más vehículos".

## Tienda en línea

> **Desde noviembre 2026 la tienda está en [tienda.optimuscars.cl](https://tienda.optimuscars.cl/)**, un sitio aparte (repositorio `bboymak3/tiendaoptimus`, 166 productos, carrito y pedido por WhatsApp, más el bot de pedidos de `sgc-tienda`). En este sitio `/tienda` redirige con 301 y todos los enlaces apuntan allá; `/productos` sigue como landing de Pisos Calce Perfecto 5D. Lo que sigue describe la tienda antigua: el panel `/admin`, la tabla D1 y las fotos en R2 siguen existiendo pero ya no alimentan ninguna página pública.

- **Fotos originales del catálogo para otros sistemas:** la carpeta `catalogo-fotos-tienda/` (en la raíz del repositorio, fuera de `optimus-cars/`) tiene las 84 fotos JPG originales en 28 carpetas, una por producto, con `README.md` y `catalogo.json` (código, nombre, categoría, precio sin instalación, enlace a la ficha y URL pública WebP de cada foto) para bots u otras IA. El repositorio es privado: quien no tenga acceso debe usar las URL públicas de `catalogo.json`. Los precios de ese índice salen de `productosTienda.ts`; los vigentes son los del panel `/admin`.

- **Páginas:** `/productos` (landing *Alfombras 5D Ultra*: intro, 7 beneficios, tabla comparativa vs alfombras tradicionales, modelos disponibles, cierre con consulta por WhatsApp), `/tienda` (catálogo, carrito, pedido por WhatsApp) y `/admin` (panel). Acceso desde el menú ("Tienda"), el botón "Tienda en Línea" del hero del home, el bloque de productos del home (antes de "Nuestras Redes"), el modal del home y el botón flotante.
- **Lista de precios del proveedor (PDF):** no se publica. Se retiró del sitio (`/descargas/` también bloqueado en `robots.txt`).
- **Datos:** tabla `optimus_productos` en Cloudflare D1 (`generico_db`, binding `DB` en `wrangler.toml`; base compartida, por eso el prefijo `optimus_`). El catálogo inicial son los 29 productos de la lista *Calce Perfecto (Trexon)* del proveedor.
- **Panel admin (`/admin`):** crear, editar, ocultar, marcar "Próximamente", destacar, poner precio oferta y eliminar productos. Los cambios se ven en la tienda en menos de un minuto, sin volver a publicar el sitio. **Fotos:** botón "Subir foto" para la foto principal (portada; en el celular permite usar la cámara) y "Agregar fotos" para la galería de la ficha (varias a la vez, hasta 9 más, con botones para quitar ✕ y mover ←). Cada foto se achica en el navegador a máx. 1200 px en WebP (o JPG) y se guarda en R2. También se puede pegar un enlace (`https://...` o `/imagen/...`) para la portada.
- **Contraseña del panel:** configurar en Cloudflare Pages → Settings → Variables and Secrets los secretos `ADMIN_PASSWORD` (contraseña) y `ADMIN_SESSION_SECRET` (texto largo aleatorio). Sin `ADMIN_SESSION_SECRET` ni `ADMIN_PASSWORD` el panel no inicia sesión (la sesión nunca se firma con un valor del código).
- **Si la API no responde**, la tienda muestra el catálogo base de `src/data/productosTienda.ts`, que también es el HTML que indexa Google.
- **Reiniciar el catálogo** (solo si la tabla está vacía): `node --experimental-strip-types scripts/seed-tienda.mjs` y luego `npx wrangler d1 execute generico_db --remote --file=database/optimus_productos_seed.sql`.
- **Probar en local con la API:** `npm run build && npx wrangler pages dev dist` (usa una copia local de D1).
- **Ficha del producto:** al tocar la foto, el nombre o "Ver ficha" de una tarjeta se abre la ficha (pantalla completa en móvil, ventana de dos columnas en escritorio) con: galería de fotos (miniaturas, flechas, deslizar con el dedo y teclado; la tarjeta muestra "N fotos" cuando hay más de una), categoría, nombre, año (sale del nombre, ej. "2026"), precio (con oferta tachada si hay), aviso de disponibilidad, opción de instalación (solo el producto, en taller o a domicilio; el valor se confirma por WhatsApp), botones Comprar ahora (agrega y abre el carrito), Agregar al carrito, Cotizar y Agendar (WhatsApp con el producto y la instalación elegida), Compartir (menú del teléfono o copia el enlace), sellos y descripción. Abajo, "También para tu {vehículo}" con los otros productos del mismo auto (o de la misma marca). Cada ficha tiene enlace directo: `/tienda?p=CODIGO` (ej. `/tienda?p=CP-03`). Las fotos que no cargan se sacan solas de la galería.
- **Fotos del catálogo:** 3 por producto (juego completo, detalle del piso delantero y asientos traseros o vista diagonal; en los protectores de cabina: vista completa, superior y detalle del borde), en `public/imagen/tienda/fotos/` con nombre SEO (`pisos-calce-perfecto-5d-ultra-{marca-modelo}-2026-{vista}.webp`). La primera es la portada (`imagen_url`) y las otras dos van en `imagenes`. Kia Sorento 2026 no tiene fotos (sigue "Próximamente"). En producción se cargan en D1 con `npx wrangler d1 execute generico_db --remote --file=database/fotos-tienda-catalogo-trexon.sql`, **después** de publicar el sitio; solo cambia `imagen_url` e `imagenes`.
- **Datos de la galería:** columna `imagenes` de `optimus_productos` (JSON con las URLs; la portada sigue en `imagen_url`). La columna se agrega sola la primera vez que la API arranca con la versión nueva (migración en `asegurarTabla`), sin borrar datos.
- **Pedido:** el carrito se guarda en el navegador del cliente; al enviar se abre WhatsApp con productos, cantidades, instalación elegida (si la hay, con valor a confirmar), total, nombre, comuna y comentario. No hay pago en línea.
- **Productos "Próximamente":** se muestran con el botón deshabilitado (hoy, Kia Sorento 2026: molde no disponible).

### Rastreo e indexación de la tienda (SEO)

Lo que permite que Google y otros buscadores encuentren e indexen la tienda (verificado en el build):

| Elemento | `/tienda` | `/productos` |
|----------|-----------|--------------|
| URL canónica | `https://optimuscars.cl/tienda` | `https://optimuscars.cl/productos` |
| Meta robots | `index, follow` | `index, follow` |
| Título | Tienda en Línea: Pisos Calce Perfecto 5D y Protectores | Alfombras 5D Ultra a la Medida – Pisos Calce Perfecto |
| Schema.org | `ItemList` con 29 `Product` (precio CLP, disponibilidad, SKU, imagen) + `BreadcrumbList` | `Product` "Alfombras 5D Ultra" (alias "Pisos Calce Perfecto 5D Ultra") con `AggregateOffer` ($143.000–$169.000, marca Trexon) + `BreadcrumbList` |
| Sitemap | Prioridad 0.8, 29 imágenes (foto principal + miniaturas) | Prioridad 0.8, foto principal |
| HTML inicial | Los 29 productos ya vienen en el HTML (no dependen de JavaScript) | Modelos disponibles por marca |
| Imagen al compartir (Open Graph) | `/imagen/productos/pisos-calce-perfecto-5d-ultra-og.jpg` (1200×630) | La misma |

- **`robots.txt`:** permite todo el sitio, bloquea `/admin`, `/api/` y `/descargas/` e indica el sitemap. Las fotos subidas (`/imagenes-tienda/...`) sí se pueden rastrear.
- **`llms.txt`:** describe `/productos` y `/tienda` para asistentes de IA.
- **`/admin`:** `noindex, nofollow` y fuera del sitemap.
- **Enlaces internos hacia la tienda:** menú, hero del home, bloque de productos del home, modal de productos, botón flotante (todas las páginas) y landing `/productos`.
- **Ojo:** los cambios hechos en el panel admin (precios, nombres, productos nuevos) se ven en la tienda al instante, pero el HTML que lee Google y el schema salen de `src/data/productosTienda.ts`. Si se cambia el catálogo de forma permanente, actualizar también ese archivo para que Google vea los mismos datos.
- **Después de publicar:** en Google Search Console, enviar `https://optimuscars.cl/sitemap.xml` y usar "Inspeccionar URL" → "Solicitar indexación" en `/tienda` y `/productos`.

### Catálogo inicial (lista Calce Perfecto, modelos 2026)

| Código | Modelo | Categoría | Precio | Estado |
|--------|--------|-----------|--------|--------|
| CP-01 | Toyota Yaris | Pisos 5 asientos | $143.000 | Disponible |
| CP-02 | Toyota Corolla Sedan | Pisos 5 asientos | $143.000 | Disponible |
| CP-03 | Toyota Hilux | Pisos 5 asientos | $143.000 | Disponible |
| CP-04 | Toyota RAV4 | Pisos 5 asientos | $143.000 | Disponible |
| CP-05 | Toyota Corolla Cross | Pisos 5 asientos | $143.000 | Disponible |
| CP-06 | Toyota Fortuner | Pisos 7 asientos | $169.000 | Disponible |
| CP-07 | Toyota 4Runner | Pisos 7 asientos | $169.000 | Disponible |
| CP-08 | Hyundai Tucson | Pisos 5 asientos | $143.000 | Disponible |
| CP-09 | Hyundai Santa Fe | Pisos 7 asientos | $169.000 | Disponible |
| CP-10 | Nissan Kicks | Pisos 5 asientos | $143.000 | Disponible |
| CP-11 | Nissan Versa | Pisos 5 asientos | $143.000 | Disponible |
| CP-12 | Mitsubishi L200 | Pisos 5 asientos | $143.000 | Disponible |
| CP-13 | Mitsubishi Montero | Pisos 7 asientos | $169.000 | Disponible |
| CP-14 | Jetour X70 | Pisos 7 asientos | $169.000 | Disponible |
| CP-15 | Jetour X70 Plus | Pisos 7 asientos | $169.000 | Disponible |
| CP-16 | Ford Ranger | Pisos 5 asientos | $143.000 | Disponible |
| CP-17 | Ford F-150 | Pisos 5 asientos | $143.000 | Disponible |
| CP-18 | Ford Territory | Pisos 5 asientos | $143.000 | Disponible |
| CP-19 | Kia Sportage | Pisos 5 asientos | $143.000 | Disponible |
| CP-20 | Kia Sorento | Pisos 7 asientos | $169.000 | Próximamente |
| CP-21 | Kia Soluto | Pisos 5 asientos | $143.000 | Disponible |
| CP-22 | Citroen C-Elysée | Pisos 5 asientos | $143.000 | Disponible |
| CP-23 | Peugeot 5008 | Pisos 5 asientos | $143.000 | Disponible |
| CP-24 | Peugeot 3008 | Pisos 5 asientos | $143.000 | Disponible |
| CP-25 | Chery Tiggo 8 Pro | Pisos 7 asientos | $169.000 | Disponible |
| CP-26 | Toyota Prado | Pisos 7 asientos | $169.000 | Disponible |
| CP-27 | Chevrolet Silverado | Pisos 5 asientos | $143.000 | Disponible |
| CP-28 | Toyota Hilux | Protector de cabina | $143.000 | Disponible |
| CP-29 | Mitsubishi L200 | Protector de cabina | $143.000 | Disponible |

Precios de venta = lista del proveedor + 30% (5 asientos y protector de cabina $143.000, 7 asientos $169.000). El PDF del proveedor no se publica. Los precios vigentes son los del panel `/admin`.

### API (Cloudflare Pages Functions)

| Método | Ruta | Acceso | Uso |
|--------|------|--------|-----|
| `GET` | `/api/productos` | Público (caché 30 s) | Productos visibles de la tienda |
| `POST` | `/api/admin/login` | Público | Inicia sesión con `{ "clave": "..." }` (cookie de 12 h) |
| `DELETE` | `/api/admin/login` | Público | Cierra la sesión |
| `GET` | `/api/admin/productos` | Sesión | Todos los productos, incluidos los ocultos |
| `POST` | `/api/admin/productos` | Sesión | Crea un producto |
| `PUT` | `/api/admin/productos/:id` | Sesión | Edita un producto (incluye `imagenes`: arreglo de URLs de la galería) |
| `DELETE` | `/api/admin/productos/:id` | Sesión | Elimina un producto |
| `POST` | `/api/admin/imagenes` | Sesión | Sube una foto (cuerpo = archivo JPG/PNG/WebP, máx. 4 MB); responde `{ url }` |
| `GET` | `/imagenes-tienda/:nombre` | Público (caché 1 año) | Entrega una foto guardada en R2 |

Campos de `optimus_productos`: `codigo`, `nombre`, `categoria`, `descripcion`, `presentacion`, `precio` y `precio_oferta` (pesos sin decimales; acepta "99.990"), `imagen_url`, `activo`, `disponible`, `destacado`, `orden`.

## Desarrollo

```bash
npm install
npm run dev        # Servidor local en localhost:4321
npm run build      # Genera dist/ estático (144 páginas)
npm run preview    # Previsualiza el build local (sin API de la tienda)
npx wrangler pages dev dist   # Build + API de la tienda con D1 local
npx tsc -p functions/tsconfig.json   # Revisa los tipos de functions/
```

## Deploy en Cloudflare Pages

1. Repositorio conectado: `bboymak3/optimus-cars-spa`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy automático al push a `main`
5. Proyecto Pages: `autolavadopremiun` (ver `wrangler.toml`)
6. Functions: carpeta `functions/` (se publica junto al sitio)
7. Base de datos: D1 `generico_db` con binding `DB`, definido en `wrangler.toml`
8. Fotos de la tienda: bucket R2 `optimus` con binding `IMAGENES` (carpeta `tienda/`), definido en `wrangler.toml`
9. Secretos del panel: `ADMIN_PASSWORD` y `ADMIN_SESSION_SECRET` en Settings → Variables and Secrets

## Redirecciones (`public/_redirects`)

| Origen | Destino |
|--------|---------|
| `www.optimuscars.cl/*` | `optimuscars.cl/:splat` (301) |
| `autolavadopremiun.pages.dev/*` | `optimuscars.cl/:splat` (301) |
| `recargadeaireacondicionado.cl/*` (y `www.`) | `optimuscars.cl/aire-acondicionado/` (301) |
| `/carroceria` | `/desabolladura-y-pintura` (301) |

## Variables de Entorno

| Variable | Descripción | Default |
|----------|-------------|---------|
| `PUBLIC_WHATSAPP_NUMBER` | Número WhatsApp sin + | `56945398710` |
| `PUBLIC_PHONE` | Teléfono para Schema.org | `+56945398710` |
| `PUBLIC_SITE_URL` | URL del sitio | `https://optimuscars.cl` |
| `ADMIN_PASSWORD` | Secreto en Cloudflare: contraseña del panel `/admin` | Hash de respaldo en `functions/_lib/tienda.ts` |
| `ADMIN_SESSION_SECRET` | Secreto en Cloudflare: clave para firmar la sesión del panel | Usa `ADMIN_PASSWORD`; si tampoco existe, el panel no inicia sesión |

## Diseño

- **Paleta:** fondo negro, texto blanco, acento verde neón (#39FF14), púrpura (#c084fc)
- **Estilos custom:** `neon-glow-card`, `neon-border`, `btn-neon`, `btn-neon-outline`, `wa-pulse`, `hero-gradient`, `carbon-texture`
- **Mobile-first:** navegación inferior fija con 3 botones (Llamar, Galería, WhatsApp)
- **Bordes de fotos:** 6px con efecto neón verde
- **Imágenes:** formato WebP optimizado, lazy loading, bordes neón
- **Modal de domicilio:** formulario de agendamiento con envío por WhatsApp, campo de vehículo pre-llenado por marca
- **Modales de vidrios y aire acondicionado:** información y cotización por WhatsApp
- **Imagen interactiva de vidrios:** en el home (bajo "Láminas de Seguridad") y en las 4 páginas de vidrios; el primer toque resalta el vidrio y el segundo abre su ficha con "Cotizar este vidrio" (usa el modal de cotización existente) y "Ver servicio"
- **Reseñas:** reales del perfil de Google; en el home se muestran 12 al azar por build y en cada servicio las de ese servicio. Las que Google corta con "… más" quedan con el texto visible y las que no tienen texto no se muestran
- **Banners tipo láminas:** en autolavado, aire acondicionado y vidrios y parabrisas
- **Bloque de productos (home):** tarjeta fija antes de "Nuestras Redes / Síguenos en Instagram", con la foto de Pisos Calce Perfecto 5D Ultra y enlaces a `/productos` y `/tienda` (sección `#productos-destacados` en `index.astro`)
- **Modal de productos (home):** foto de Pisos Calce Perfecto 5D Ultra; se abre solo una vez al día a los 6 segundos (también con cualquier elemento `data-abrir-productos`)
- **Botón flotante de la tienda:** abajo a la derecha, con ondas animadas (se desactivan si el usuario pide menos movimiento); lleva a `https://tienda.optimuscars.cl/` desde todas las páginas.

## Notas de mantenimiento

- Si se agregan servicios, subcategorías, comunas o marcas en `src/data/`, las páginas y el sitemap se generan solos en el build; actualizar las cifras de este README.
- Las cifras de este README se verificaron con `npm run build` (144 páginas, 141 URLs en el sitemap).
- Ubicación del taller (Google Maps): -33.4713548, -70.6384554. Se usa en el schema y en el marcador del mapa de comunas.
- Mapa de comunas (`ComunaSearch.astro`, Leaflet): fondo de OpenStreetMap (`tile.openstreetmap.org`, gratis, sin API key) oscurecido con CSS (clase `optimus-tiles`). No usar los fondos de CARTO (`basemaps.cartocdn.com`): desde 2026 exigen API key y muestran "API KEY REQUIRED" sobre el mapa. OpenStreetMap pide mantener la atribución visible y es para tráfico moderado; si el sitio crece mucho, pasar a un proveedor con cuenta (MapTiler, Stadia o Mapbox).
- Reseñas: para agregar nuevas, sumarlas en `src/data/testimonios.ts` copiando el texto tal cual aparece en Google. Si cambia la calificación o el total, actualizar `ratingValue`/`reviewCount` en `SEO.astro`, `comunas/[comuna].astro` y `vehiculos/[brand].astro`, y el texto de `ResenasGoogle.astro`.
- Zonas de la imagen interactiva: están en `VidriosInteractivo.astro` en coordenadas de la foto original (1536×1024); si se cambia la foto, hay que volver a trazarlas.
- Teléfono: los enlaces de llamada usan `tel:+56945398710` (con código de país).
- `npx astro check` reporta 6 errores de tipos previos en `galeria.astro`, `desabolladura-y-pintura.astro` y `[servicio].astro`; no impiden el build.
