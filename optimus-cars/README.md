# Optimus Cars SPA

> Visión general del proyecto (malla local, infraestructura Cloudflare con D1 y R2, arquitectura, cifras y skill de vehículos): [README principal](../README.md).

Sitio web de estética automotriz y detailing de alta gama en Santiago de Chile.
Construido con [Astro 4.x](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), desplegado en [Cloudflare Pages](https://pages.cloudflare.com).

**URL:** [https://optimuscars.cl](https://optimuscars.cl)

## Últimos cambios (octubre–diciembre 2026)

- **Nuestros Trabajos: calipers y tambores de freno en fucsia:** ficha de pintura de calipers delanteros y tambores traseros en fucsia, en taller, Santiago (14 fotos: enmascarado, pintura con pistola, tambores en el mesón y resultado; sin marca ni modelo del auto) y 5 videos en `/videos`. Un 6.º video de 2 s quedó fuera por ser repetido. Sin antes/después: no hay fotos de la misma pieza antes y después. Categoría Pintura de llantas y calipers.
- **Nuestros Trabajos: Toyota Fortuner, láminas de seguridad:** ficha de láminas de seguridad de 8 micras en los laterales y 4 micras en el parabrisas, en taller, Santiago (13 fotos: limpieza, moldeado con calor, instalación por dentro y resultado; patente grabada en el vidrio difuminada) y 4 videos en `/videos`. Un 5.º video quedó fuera porque aparece una persona que no es del equipo. Sin antes/después: no había fotos de la misma zona antes y después. Sin año.
- **Nuestros Trabajos: Mazda CX-5, pintura automotriz:** ficha de pintura del capot y el alerón por pintura deteriorada y mal producto aplicado (10 fotos: 8 enviadas + 2 fotogramas de video para el antes/después del capot), 2 pares antes/después con deslizador y 5 videos en `/videos`. Categoría Desabolladura y pintura, enlaza a `/desabolladura-y-pintura`. Patentes del CX-5 y de otros autos difuminadas en fotos y videos. Sin año.
- **Nuestros Trabajos: Fiat Fullback, limpieza de tapiz por derrame de pintura:** ficha con 15 fotos (desarme, piso metálico con la pintura, aspirado, alfombra reinstalada y resultado), 8 videos en `/videos` y una sección nueva **Antes y después** con deslizador (3 pares). La sección es opcional para cualquier ficha: campo `antesDespues` en `src/data/trabajos.ts`. Categoría Autolavado y detailing, enlaza a `/limpieza-de-tapiz`. Sin año.
- **Nuestros Trabajos: Hyundai i10, instalación de pantalla multimedia:** ficha del cambio de la radio original por una pantalla multimedia Android Hawk con marco adaptador, en taller, Santiago (18 fotos únicas de 19 enviadas: resultado, desarme, armado de soportes, cableado y montaje; categoría Instalación de accesorios, enlaza a `/instalacion-reparacion-radio-auto`) y video de 5 s en `/videos`. Sin año: completarlo cuando se sepa.
- **Suzuki Celerio:** la ficha de aire acondicionado del Suzuki pasa a "Suzuki Celerio" (modelo confirmado); la URL anterior redirige con 301 en `_redirects`.
- **Nuestros Trabajos: Toyota FJ Cruiser y Suzuki Celerio, aire acondicionado:** dos fichas de revisión de presiones con manómetros y recarga de gas del aire acondicionado, en taller, Santiago (FJ Cruiser 3 fotos, Suzuki Celerio 2 fotos; primeras fichas de la categoría Aire acondicionado, enlazan a `/aire-acondicionado`). Sin año (no hay más datos).
- **Nuestros Trabajos: Toyota Yaris, lavado premium y lavado de motor:** ficha del lavado premium y lavado de motor de un Toyota Yaris sedán rojo, en taller, Santiago (7 fotos: resultado, vano motor y antes; categoría Autolavado y detailing, enlaza a `/autolavado`). Sin año: completarlo cuando se sepa.
- **Nuestros Trabajos: Hyundai i10, pulido de parabrisas:** ficha del pulido del parabrisas delantero de un Hyundai i10 blanco, en taller, Santiago (4 fotos del proceso, sin foto del resultado; categoría Vidrios y parabrisas, enlaza a `/pulido-de-vidrios`). Sin año: completarlo cuando se sepa.
- **Nuestros Trabajos: Ford F-150 Platinum, instalación de fender:** ficha de la instalación de fender negro mate (extensiones de guardabarros) con luz lateral ámbar en una Ford F-150 Platinum, en taller, Santiago (13 fotos únicas de 20 enviadas: resultado, proceso y antes; categoría Instalación de accesorios, enlaza a la categoría Equipamiento de la tienda). Sin año: completarlo cuando se sepa.
- **Nuestros Trabajos: Mitsubishi Lancer, pulido de parabrisas:** ficha del pulido de parabrisas para eliminar rayones de plumillas en un Mitsubishi Lancer rojo, en taller, Santiago (7 fotos: resultado y proceso; categoría Vidrios y parabrisas, enlaza a `/pulido-de-vidrios`). Sin año: completarlo cuando se sepa.
- **Nuestros Trabajos: GWM Wingle 7 y categoría "Instalación de accesorios":** ficha de la GWM Wingle 7 con pisaderas laterales de aluminio instaladas en ambos costados, en taller, Santiago (11 fotos). Nueva categoría `accesorios` en `CATEGORIAS_TRABAJO` y en la Galería (pestaña "Instalación de Accesorios"); como no hay landing de accesorios, la ficha enlaza a la categoría Pisaderas de la tienda en línea (pestaña nueva) y los mapas de galería apuntan a la ficha. Si `servicioUrl` empieza con `http`, la ficha lo trata como enlace externo.
- **Afiches como Hero y nueva página Seguridad Automotriz:** las páginas electromecánicas usan como Hero su afiche (`public/imagen/afiches/`, WebP 1200×900 con variantes -640/-960 para `srcset`, también como imagen para compartir); luces mantiene la foto real del Exeed. Nueva página `/seguridad-automotriz` (alarma, GPS, inmovilizador y cortacorriente) como 9.º servicio de `electromecanica.ts`, enlazada con cierre centralizado y electricidad. La Galería suma las categorías "Servicios Electromecánicos" y "Seguridad Automotriz".
- **Servicios electromecánicos (8 páginas nuevas):** `/scanner-automotriz`, `/electricidad-automotriz`, `/reparacion-motores-arranque`, `/instalacion-reparacion-radio-auto`, `/cierre-centralizado-automotriz`, `/reparacion-instalacion-luces-auto`, `/reparacion-mantenimiento-alternador` y `/diagnostico-reparacion-frenos`, con contenido del *Portafolio de Servicios Automotrices* (datos en `src/data/electromecanica.ts`, diseño en `src/components/ElectromecanicaLanding.astro`). Cada una tiene JSON-LD AutoRepair + Service + FAQPage (+ BreadcrumbList de `SEO.astro`). Para no canibalizar, el title y el H1 no usan "domicilio": la atención en terreno se explica en el cuerpo con enlace a `/servicio-a-domicilio`. Enlaces: electricidad → aire acondicionado, alternador y arranque; frenos ↔ `/mecanica-ligera` (solo un párrafo en su cuerpo); luces → pulido de focos. `/servicio-a-domicilio` y cada comuna tienen una sección nueva con las 8 tarjetas; el buscador del home y `llms.txt` también los incluyen. Ninguna página existente cambió su title, H1 ni meta description (comparado página por página contra el build anterior).
- **Servicios electromecánicos: ubicación, galería y vehículos:** cada página suma la ubicación del taller (Eduardo Matte 1998, 8320000 Santiago, Región Metropolitana, Chile) con horario, mapa y botones a Google Maps y Waze (código postal y coordenadas también en el JSON-LD); una galería de trabajos realizados con fotos reales de Nuestros Trabajos (un vehículo por ficha, primero los afines al servicio según `galeriaPrimero`) con visor de fotos; y el modal "Vehículos que atendemos" con las 20 marcas enlazadas a `/vehiculos/<marca>`. Cuando lleguen fotos de trabajos electromecánicos se agregan como fichas en `src/data/trabajos.ts` y aparecen solas en la galería.
- **Instagram y Google en la barra de todas las páginas:** los botones de `PerfilesNav.astro` (antes solo en el home) ahora van en la barra superior de todo el sitio y ya no hay botones flotantes de Instagram/Google (`BaseLayout` usa `perfilesEnNav = true` por defecto). En escritorio, "Nuestros Trabajos" y "Servicio a Domicilio" también se escriben en dos líneas para que todo quepa a 1024–1366 px.
- **Scroll más fluido (menos lag):** en celular la barra superior y la inferior ya no usan `backdrop-blur` (fondo casi opaco; en escritorio se mantiene el vidrio esmerilado). En el tema claro, el fondo metalizado va en una capa fija propia (`body::after`) en vez de `background-attachment: fixed`, y el brillo se anima con `transform` en vez de `background-position` + `mix-blend-mode`: el trabajo de pintado al hacer scroll en el home bajó de ~8,1 s a ~0,4 s (medido con trazas de Chrome). Las luces del hero usan un degradado radial en vez de `blur-3xl` animado.
- **Barra superior:** "Servicios" pasa a **Servicios Autolavado** (mismos enlaces) y se suma el desplegable **Servicios Electromecánicos** (en escritorio se escriben en dos líneas para que quepan). En escritorio, Blog y Tienda Online pasan al desplegable "Más"; en el menú del celular siguen en la lista. Los desplegables se identifican por `tipo` (no por el texto visible).
- **PageSpeed (móvil):** el mapa de comunas (Leaflet + teselas de OpenStreetMap) y el catálogo de la tienda se cargan recién cuando se acercan a la pantalla (`ComunaSearch.astro`, `ProductosTienda.astro`); imágenes con `srcset` y versiones livianas `<nombre>-<ancho>.webp` creadas con `scripts/variantes-imagen.py` (banner principal 640/960, banner de láminas 640/1024, foto de vidrios 800/1536, fotos de humedad 420 y logo 96 px); contraste, links del pie y nombres accesibles corregidos. En Lighthouse local (móvil, con compresión): rendimiento 77 → 85, accesibilidad 93 → 100, peso del home 1.309 → 732 KiB. El CSS se mantiene como archivo aparte (`inlineStylesheets: 'auto'`): incrustado empeoraba el FCP.
- **Barra superior más delgada:** 60 px en celular y escritorio (antes 96/80 px), igual que la de tienda.optimuscars.cl; logo de 44 px. La barra de categorías fija de `/galeria` se ajustó a la nueva altura (`top-[62px]`).
- **Instagram y Google en la barra superior del home:** en `/` los dos botones van al lado del botón de tema claro/oscuro (`PerfilesNav.astro`, celular y escritorio) y abren los mismos modales; en el home no se muestran los flotantes (`BaseLayout` con `perfilesEnNav`). El resto de las páginas mantiene los botones flotantes.
- **Guías de productos del blog de la tienda:** `/productos` y `/blog` muestran el bloque "Guías de productos" (`GuiasTienda.astro`) con las 12 guías de `tienda.optimuscars.cl/blog/` (una por grupo de productos, con la definición de cada producto); la lista viene en `catalogo-optimuscars.json` (`guias`) y se lee en `src/data/tiendaR2.ts` (`guiasTienda`). Las guías también van en el sitemap.
- **Fotos de la tienda en optimuscars.cl, con enlace a cada producto:** las fotos de R2 se sirven desde el dominio propio `fotos.optimuscars.cl` (bucket `optimus`). El home ("Destacados de nuestra tienda"), `/productos` ("Fotos de cada modelo" y la lista de modelos) y las páginas de servicio ("Productos relacionados en nuestra tienda") muestran fotos que enlazan a la ficha de cada producto en `tienda.optimuscars.cl/producto/<id>/`. **Los productos salen del panel de la tienda** (`tienda.optimuscars.cl/admin`): al construir el sitio se descarga `https://tienda.optimuscars.cl/catalogo-optimuscars.json`, y en el navegador `ProductosTienda.astro` lo vuelve a leer y actualiza precios, fotos y productos sin volver a publicar. Los destacados del home son los marcados como "Destacado" en el panel. Copia de respaldo en `src/data/catalogo-tienda.json` (`node scripts/catalogo-tienda.mjs`); selección por servicio en `src/data/tiendaR2.ts`. `robots.txt` anuncia también el sitemap de la tienda.

- **Tienda en línea mudada a [tienda.optimuscars.cl](https://tienda.optimuscars.cl/)** (repositorio `bboymak3/tiendaoptimus`, 166 productos): todos los enlaces del sitio (menú, hero, home, modal, botón flotante, `/productos`, buscador) llevan allá y `/tienda` redirige con 301. Se quitaron la página `/tienda` y su chatbot.
- **Seguridad:** headers de seguridad en `_headers` (clickjacking, nosniff, HSTS, Referrer-Policy, Permissions-Policy), firma de integridad (SRI) en Leaflet. Se eliminaron el panel `/admin`, las APIs de la tienda antigua (`functions/`) y las conexiones a D1 y R2: el sitio quedó 100 % estático, sin contraseñas ni datos que proteger.
- **Blog de trabajos realizados (`/blog`):** 10 artículos (9 con trabajos reales de Nuestros Trabajos y una guía de Recarga de Aire Acondicionado), con fotos, visor, filtro por servicio, schema `BlogPosting`, enlace a la ficha del trabajo, a la landing del servicio y a la tienda. "Blog" en el menú; las landings de servicio muestran "Del blog" y las fichas enlazan a su artículo.
- **SEO + GEO (buscadores e IA):**
  - `src/data/entidad.ts`: en todas las páginas, el negocio (`AutoRepair`) con las 52 comunas (`areaServed`), su catálogo de servicios, la garantía de láminas, el precio desde $35.000 de la recarga y su tienda (`OnlineStore` tienda.optimuscars.cl, con Optimus Cars SPA como organización matriz).
  - Las landings de servicio, Desabolladura y Servicio a Domicilio tienen schema `Service` enlazado al negocio.
  - `robots.txt` permite explícitamente a Google/Gemini, Bing/Copilot, ChatGPT, Apple (Siri), Amazon (Alexa), Perplexity y Claude; `llms.txt` resume los datos clave.
- **Botón flotante de Instagram** (`InstagramFlotante.astro`, solo HTML/CSS) sobre el de la tienda, enlazado a instagram.com/optimuscars.cl (evento GA4 `click_instagram`).
- **Aire acondicionado:** frase "hay mucho calor" en el texto del servicio, en el `alt` del banner y de la foto de recarga; la galería del servicio ya no muestra fotos de parabrisas.
- **Optimización:** títulos de servicios en 60 caracteres o menos con "Santiago"; H2 de las landings con intención local; `alt` de galería con "en Santiago"; inicio con un solo H1; enlaces rotos de `/auto` corregidos; 6 imágenes de más de 300 KB comprimidas (mismo nombre).
- **Nuestros Trabajos:** fichas de calipers y tambores de freno en fucsia (taller, con videos), Toyota Fortuner (láminas de seguridad 8 micras laterales y 4 micras parabrisas, taller, con videos), Mazda CX-5 (pintura automotriz de capot y alerón, taller, con antes/después y videos), Fiat Fullback (limpieza de tapiz por derrame de pintura, taller, con antes/después y videos), Hyundai i10 (pantalla multimedia, taller, con video), Toyota FJ Cruiser y Suzuki Celerio (recarga de aire acondicionado, taller), Toyota Yaris (lavado premium y de motor, taller), Hyundai i10 (pulido de parabrisas, taller), Ford F-150 Platinum (fender, taller), Mitsubishi Lancer (pulido de parabrisas, taller), GWM Wingle 7 (pisaderas laterales de aluminio, taller), Audi Q5 2015 (láminas certificadas 12 micras, a domicilio, Puente Alto), Toyota Rush 2018 (láminas 8 micras y pulido de focos, a domicilio, Pudahuel), JAC JS8 2026 (láminas 8 micras, a domicilio, Maipú), Mazda 3 2021 (corrección de barniz, cerámico y PPF Piano Black), Dongfeng Nammi 2027 (polarizado nanocerámico, taller), Yamaha R15 V4 (llantas de moto en rojo candy, con video), Honda City (desabolladura sin pintura en puertas, taller), Hyundai i20 2027 (láminas 8 micras, a domicilio, Maipú), Jeep Patriot (llantas negro satinado), BMW 550i 2013 (polarizado nanocerámico), Suzuki Jimny 2026 (láminas nanocerámicas), Jeep Wrangler Rubicon (vinilo protector en zócalos), Hyundai Tucson (limpieza de tapicería), Toyota Hilux doble cabina (láminas 12 micras), llantas negro satinado, Toyota RAV4 2027, Exeed LX 2023 (a domicilio, Lo Barnechea), BMW 218 2022 y Suzuki Jimny 2026; categoría de servicio obligatoria, filtros y fotos en la Galería por categoría.
- **Buscador inteligente de servicios** en el hero del home.
- **Galería de videos** `/videos` (videos: calipers y tambores fucsia (5), Toyota Fortuner láminas (4), Mazda CX-5 pintura (5), Fiat Fullback limpieza de tapiz (8), Hyundai i10 pantalla multimedia, Yamaha R15 V4 llantas rojo candy y llantas negro satinado).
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
│   ├── GuiasTienda.astro          # Guías de productos del blog de la tienda (tienda.optimuscars.cl/blog/), en /productos y /blog
│   ├── PerfilesNav.astro          # Instagram y Perfil de Google en la barra superior (solo home)
│   ├── ElectromecanicaLanding.astro # Página de cada servicio electromecánico (hero, qué incluye, taller/terreno, FAQ, comunas, schema)
│   └── TiendaFlotante.astro       # Botón flotante con efecto de onda hacia tienda.optimuscars.cl (todas las páginas)
├── data/              # Datos estáticos (TypeScript)
│   ├── comunas.ts         # 52 comunas oficiales de la RM + 2 localidades (San Matías, Lo Chacón)
│   ├── marcas.ts          # 20 marcas de vehículos
│   ├── servicios.ts       # 24 servicios principales con SEO
│   ├── electromecanica.ts # 9 servicios electromecánicos (portafolio): H1, meta, FAQ, enlaces cruzados
│   ├── subcategorias.ts   # 18 subcategorías de servicios
│   ├── galeria.ts         # 11 categorías y fotos de galería (incluye "Ópticos y Focos" y "Extracción de Humedad"; "Nuestros Trabajos" se arma sola desde trabajos.ts)
│   ├── buscador.ts        # Índice del buscador: servicios + subservicios + páginas útiles, con sinónimos por servicio
│   ├── videos.ts          # Galería de videos: título, descripción, categoría, ficha asociada, duración y fecha
│   ├── trabajos.ts        # Nuestros Trabajos: fichas de vehículos reales (taller o domicilio, comuna, fotos)
│   ├── tiposVidrio.ts     # 7 tipos de vidrio: nombre, ficha, tipo de cotización y fotos
│   ├── productosTienda.ts # Catálogo base de la tienda (29 productos de la lista Calce Perfecto)
│   ├── catalogo-tienda.json # Catálogo de tienda.optimuscars.cl (166 productos: nombre, precio, fotos R2 y URL de la ficha)
│   ├── tiendaR2.ts        # Destacados del home y productos de la tienda por servicio
│   ├── blog.ts            # Artículos del blog de trabajos realizados (fotos tomadas de las fichas)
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
│   ├── blog/index.astro        # Blog de trabajos realizados: listado con filtro por servicio
│   ├── blog/[slug].astro       # Artículo del blog: secciones con fotos y visor, ficha del trabajo, servicio y tienda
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
├── _headers                # Headers de seguridad (clickjacking, nosniff, HSTS, Referrer/Permissions-Policy) 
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
│   ├── tienda/             # 28 miniaturas antiguas de productos (.webp, sin uso)
│   │   └── fotos/          # 84 fotos del catálogo Optimus Trexon (3 por producto, 1000×1000 WebP, con banda Optimus, modelo y año)
│   └── icon.webp           # Favicon
└── ...
database/
└── schema.sql              # Esquema Cloudflare D1 (contactos, cotizaciones; uso futuro)
docs/
└── publicaciones-google.md  # Textos listos para el Perfil de Empresa de Google (uno por vehículo de Nuestros Trabajos)
scripts/
├── optimize_galerila.py    # Script de optimización/renombrado de fotos a WebP
├── video-trabajo.sh        # Optimiza un video de trabajo (MP4 ≤720 px, faststart) y genera su portada WebP
├── foto-trabajo.py         # Convierte fotos de Nuestros Trabajos a WebP 1200 px con nombre SEO (valida el nombre)
├── variantes-imagen.py     # Versiones livianas <nombre>-<ancho>.webp para srcset (PageSpeed); --cuadrado para logos
├── catalogo-tienda.mjs     # Actualiza src/data/catalogo-tienda.json desde tienda.optimuscars.cl
└── catalogo-pdf.mjs        # Genera el catálogo PDF de la tienda (public/productos-optimuscars-santiago-los-mejores-del-mercado.pdf)
```

## Páginas generadas (185 HTML + sitemap)

| Tipo | Cantidad | Ruta |
|------|----------|------|
| Home + estáticas | 14 | `/`, `/auto`, `/galeria`, `/contacto`, `/quienes-somos`, `/preguntas-frecuentes`, `/politicas-de-privacidad`, `/servicio-a-domicilio`, `/desabolladura-y-pintura`, `/productos`, `/nuestros-trabajos`, `/videos`, `/blog`, `/404` |
| Empresas y Flotas (B2B) | 3 | `/flotas-y-mineria/`, `/habilitacion-estandar-minero/`, `/pre-devolucion-leasing-flotas/` |
| Nuestros Trabajos (fichas) | 33 | `/nuestros-trabajos/:slug` |
| Blog (artículos) | 10 | `/blog/:slug` |
| Servicios | 24 | `/:slug` (ej. `/autolavado`, `/aire-acondicionado`, `/vidrios-y-parabrisas`) |
| Servicios electromecánicos | 8 | `/scanner-automotriz`, `/electricidad-automotriz`, `/reparacion-motores-arranque`, `/instalacion-reparacion-radio-auto`, `/cierre-centralizado-automotriz`, `/reparacion-instalacion-luces-auto`, `/reparacion-mantenimiento-alternador`, `/diagnostico-reparacion-frenos` |
| Subcategorías | 18 | `/:parent/:slug` (ej. `/aire-acondicionado/carga-gas`) |
| Marcas de vehículos | 20 | `/vehiculos/:brand` |
| Comunas | 54 | `/comunas/:comuna` |
| Sitemap | 1 | `/sitemap.xml` |

## SEO y Herramientas

- **Google Search Console:** verificación por meta tag
- **Google Analytics:** gtag.js (G-ZRBD102289), cargado una sola vez por página desde `BaseLayout.astro`
- **Eventos de conversión (GA4):** `click_tienda` y `click_productos` (clics hacia `tienda.optimuscars.cl` y `/productos`), con el parámetro `ubicacion` que indica desde dónde fue el clic: `menu`, `hero_tienda`, `boton_flotante_tienda`, `modal_productos`, `seccion_productos` (bloque del home), `productos_hero`, `productos_modelos`, `productos_cierre`, `tienda_hero`, `tienda_hero_foto` o `footer`; `click_trabajos` (clics hacia `/nuestros-trabajos` y sus fichas; `ubicacion`: `menu`, `index_trabajo_ficha`, `index_nuestros_trabajos`, `trabajo_ficha` o la sección); `view_item` (al abrir la ficha de un producto), `add_to_cart` y `generate_lead` (`pedido_tienda`) en la tienda; los botones Cotizar y Agendar de la ficha llegan como `click_whatsapp` con `ubicacion` `ficha_cotizar` / `ficha_agendar`; `click_whatsapp`, `click_llamar`, `click_perfil_google`, `click_mapa`, `click_directorio`, `click_desarrollador` (enlace a makeseo.app), `video_start` (al reproducir un video), `search` y `select_content` (buscador de servicios del home), `abrir_chatbot` (al abrir el asistente de la tienda), `abrir_modal` (modal del servicio Extracción de Humedad en el home), `abrir_cotizacion` y `generate_lead` (formularios de cotización de vidrios y agendamiento a domicilio). Marcar `generate_lead`, `click_whatsapp` y `click_llamar` como eventos clave en GA4
- **Perfil de Google:** [maps.app.goo.gl/rqVWJ3vfiEHGNvhf6](https://maps.app.goo.gl/rqVWJ3vfiEHGNvhf6) — calificación 4,9 con 102 reseñas; enlazado desde el home y las páginas de servicio, e incluido en `sameAs`
- **Schema.org (fragmentos enriquecidos):** AutoRepair JSON-LD con horarios, servicios, rating (4,9, 102 reseñas), medios de pago, coordenadas reales del taller y `areaServed`; `Service` + `FAQPage` en cada página de servicio; `BreadcrumbList` automático en todas las páginas indexables
- **Open Graph:** imagen 1200x630, locale es_CL, títulos por página
- **Meta descripciones:** todas entre 70 y 160 caracteres; la marca no se repite en el `<title>`
- **Manifest PWA:** `site.webmanifest` con idioma, alcance, iconos y accesos directos (aire acondicionado, parabrisas, láminas, domicilio)
- **Directorio comercial:** enlace de salida a [En-Santiago.com](https://en-santiago.com) en el footer de todas las páginas
- **Créditos del desarrollador:** "Sitio web desarrollado por [makeseo.app](https://makeseo.app)" en la barra inferior del footer, junto a En-Santiago.com, en todas las páginas (incluidas tienda, productos, servicios, subcategorías, comunas, vehículos, Nuestros Trabajos y galería; el panel `/admin` tiene su propio pie con los mismos dos enlaces). En móvil el footer deja espacio al final para que la barra inferior y los botones flotantes no tapen estos enlaces
- **URL canónica con barra final:** Cloudflare Pages sirve cada página en `/<ruta>/` (`dist/<ruta>/index.html`) y la versión sin barra redirige. `SEO.astro` normaliza canonical, `og:url` y migas de pan a la URL con barra, y el sitemap usa el mismo formato
- **Meta robots:** `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` en todas las páginas indexables
- **Sitemap:** `/sitemap.xml` dinámico (`src/pages/sitemap.xml.ts`, propio en vez de `@astrojs/sitemap` porque incluye fotos y videos) — 362 URLs: 182 de optimuscars.cl (incluidas las 3 landings B2B, los 9 servicios electromecánicos, las 54 comunas y los 11 del blog) y 180 de tienda.optimuscars.cl (portada, fichas de producto con sus fotos y las guías del blog de la tienda); `/carroceria` queda fuera porque redirige. Las URLs de la tienda son válidas según sitemaps.org porque el `robots.txt` de tienda.optimuscars.cl declara `Sitemap: https://optimuscars.cl/sitemap.xml` (envío entre hosts); además conviene tener `optimuscars.cl` como **propiedad de dominio** en Search Console. URLs indexables con imágenes (incluye `/nuestros-trabajos` y cada ficha de vehículo con sus fotos) (excluye `/politicas-de-privacidad` y `/404`, noindex)
- **robots.txt:** permite crawleo completo, apunta al sitemap
- **SEO local:** meta tags GEO, coordenadas, 52 páginas de comuna
- **Servicio a domicilio:** sección Cobertura Total RM en home y todas las fichas de vehículos, con modal de agendamiento por WhatsApp
- **Imágenes:** formato WebP optimizado, lazy loading, bordes neón

## Banners (afiches) de servicios

- **Afiches bajo el Hero (`src/data/afiches.ts` + `AfichesServicio.astro`):** 8 afiches WebP en `public/imagen/afiches/` (900×1200, nombres con palabras clave). Láminas de Seguridad (2), Aire Acondicionado (1, también en `/aire-acondicionado/carga-gas`), Vidrios y Parabrisas (2; uno en Cambio de Parabrisas, Vidrios Laterales y Pulido de Vidrios), Desabolladura y Pintura (2) y Servicio a Domicilio (1). También van primeros en la Galería de su categoría (el de domicilio en Láminas) y en el sitemap con su página. Para sumar uno: convertirlo a WebP en esa carpeta y agregarlo en `afiches.ts`.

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
- **Videos publicados:** Yamaha R15 V4 con llantas pintadas en rojo candy (21 s, vertical; enlazado a su ficha); pintura de llantas negro satinado, efecto plástico (18 s, vertical; enlazado a su ficha).
- **Evento GA4:** `video_start` (una vez por video y página, con `video_id` y `video_title`).

## Blog de trabajos realizados

- **Datos:** `src/data/blog.ts` (un objeto por artículo; el primero del arreglo es el más nuevo). Páginas: `src/pages/blog/index.astro` (listado con filtro por servicio) y `src/pages/blog/[slug].astro` (artículo).
- **Regla de contenido:** solo lo que muestran las fotos, lo que dicen las fichas de Nuestros Trabajos o lo que ya publica la landing del servicio. No inventar precios, marcas ni garantías.
- **Fotos:** se toman de las fichas con `foto('slug-del-trabajo', índice)`; si la foto no existe, el build falla. Cada artículo debe tener fotos que correspondan a lo que cuenta cada sección (revisar por el nombre SEO del archivo).
- **SEO:** `metaTitle` con "| Optimus Cars" al final y máximo 60 caracteres; `descripcion` de 70 a 160 caracteres; un H1 (el título) y un H2 por sección. Schema `BlogPosting` + `BreadcrumbList` (artículo) y `Blog` (listado).
- **Se genera solo:** la página del artículo, su tarjeta en `/blog`, el bloque "Del blog" en la landing del servicio (`servicio`), el enlace "Lee el artículo" en las fichas de los `trabajos` que cuenta, la tienda relacionada (`TIENDA_POR_SERVICIO`) y el sitemap con sus fotos. A mano: una línea en `public/llms.txt` (sección "Blog de trabajos realizados") y las cifras de este README.
- **Artículos publicados (20-11-2026):** recarga de aire acondicionado a domicilio (guía, con los afiches del servicio); láminas de seguridad a domicilio (Hyundai i20 2027 en Maipú y Kia Rio 5 en Conchalí); láminas de 8 o 12 micras (Toyota Hilux y RAV4 2027); polarizado nanocerámico (BMW 550i 2013); láminas en 4x4 (Suzuki Jimny 2026 y Jeep Wrangler Rubicon); pintura de llantas negro satinado (Jeep Patriot y llantas de 7 rayos); cambio de parabrisas (BMW 218 2022); cambio de óptico a domicilio (Exeed LX 2023, Lo Barnechea); limpieza de tapicería (Hyundai Tucson); vinilos (gráficas del Jimny 2026 y zócalos del Rubicon).
- **Pendiente:** un artículo de recarga de aire acondicionado con un trabajo real (hoy la galería del servicio solo tiene afiches; faltan fotos de una recarga hecha).

## Nuestros Trabajos

- **Páginas:** `/nuestros-trabajos` (landing con las fichas) y `/nuestros-trabajos/:slug` (ficha de cada vehículo: fotos con visor, descripción, puntos del trabajo, enlace al servicio, modalidad —taller o domicilio— y comuna, con cotización por WhatsApp; esos clics llegan como `click_whatsapp` con `ubicacion` `trabajo_whatsapp` o `trabajos_whatsapp`).
- **Acceso:** menú ("Nuestros Trabajos") y la sección "Nuestros Trabajos" del home: tarjetas grandes con foto de los 6 últimos vehículos (en el celular se deslizan de lado), las portadas de los vehículos primero en la grilla de fotos de la sección y el botón "Ver todos nuestros trabajos".
- **Categoría de servicio (obligatoria):** cada vehículo tiene `categoria` (clave de `CATEGORIAS_TRABAJO` en `trabajos.ts` = slug de la categoría de la Galería: `laminas`, `vinilos`, `pulidos`, etc.). Con eso, `/nuestros-trabajos` muestra filtros por categoría y una etiqueta en cada tarjeta, la ficha enlaza al servicio, y las fotos del vehículo aparecen primero en esa categoría de `/galeria` y en la galería de la página del servicio (campo `trabajos` de cada categoría en `galeria.ts`, sin tocar las fotos fijas que usa el home).
- **Galería:** las fotos de todos los vehículos aparecen en `/galeria` en la categoría "Nuestros Trabajos" y, además, en la categoría de su servicio.
- **SEO:** schema `CollectionPage`/`ItemList` en la landing y `WebPage` + `Service` en cada ficha; migas de pan con el nombre del vehículo; sitemap con las fotos de cada ficha.
- **Agregar un vehículo:** seguir la skill **Fichas vehículos** (`.claude/skills/fichas-vehiculos/SKILL.md`, en la raíz del repositorio). En resumen: convertir las fotos con `python3 -I scripts/foto-trabajo.py <foto> <nombre-seo-comuna>`, que las deja en `public/imagen/trabajos/` en WebP (máx. 1200 px), con nombre de palabras clave separadas con guiones y la comuna al final (ej. `instalacion-laminas-seguridad-polarizadas-jeep-wrangler-unlimited-rubicon-santiago.webp`) y agregar un objeto al inicio de `trabajos` en `src/data/trabajos.ts`. La ficha, la tarjeta del home, la galería, el sitemap y las migas se actualizan solos; sumar la línea en `public/llms.txt`.
- **Publicaciones en Google:** `docs/publicaciones-google.md` tiene textos listos (máx. 1.500 caracteres) para el Perfil de Empresa de Google, con la foto recomendada: Toyota RAV4 2027, Exeed LX 2023, BMW 218 2022 y Suzuki Jimny 2026. Aún faltan los de los calipers y tambores fucsia (taller, Santiago), la Toyota Fortuner (láminas de seguridad, taller, Santiago), el Mazda CX-5 (pintura automotriz, taller, Santiago), la Fiat Fullback (limpieza de tapiz por derrame de pintura, taller, Santiago), el Hyundai i10 (pantalla multimedia, taller, Santiago), el Toyota FJ Cruiser y el Suzuki Celerio (aire acondicionado, taller, Santiago), el Toyota Yaris (lavado premium y de motor, taller, Santiago), el Hyundai i10 (pulido de parabrisas, taller, Santiago), la Ford F-150 Platinum (fender, taller, Santiago), el Mitsubishi Lancer (pulido de parabrisas, taller, Santiago), la GWM Wingle 7 (pisaderas laterales de aluminio, taller, Santiago), la Audi Q5 2015 (láminas 12 micras, Puente Alto), la Toyota Rush 2018 (láminas y focos, Pudahuel), la JAC JS8 2026 (láminas, Maipú), el Mazda 3 2021 (corrección de barniz y cerámico), el Dongfeng Nammi 2027 (polarizado nanocerámico), la Yamaha R15 V4 (llantas rojo candy), el Honda City (desabolladura sin pintura), el Hyundai i20 2027 (láminas, Maipú), el Jeep Patriot (llantas), el BMW 550i 2013 (polarizado), el Suzuki Jimny 2026 (láminas nanocerámicas), el Jeep Wrangler Rubicon (zócalos), el Hyundai Tucson, la Toyota Hilux doble cabina, las llantas negro satinado, el Kia Rio 5 y el Jeep Wrangler. Usar siempre las fotos de la web (patentes y datos difuminados), no las originales.
- **Vehículos publicados:**
  - Calipers y tambores de freno en fucsia (auto celeste, sin marca ni modelo) — pintura de calipers delanteros y tambores traseros, en taller, Santiago; categoría Pintura de llantas y calipers (14 fotos) y 5 videos en /videos.
  - Toyota Fortuner (blanca, sin año) — láminas de seguridad de 8 micras en los vidrios laterales y 4 micras en el parabrisas, en taller, Santiago; categoría Láminas de seguridad y polarizado (13 fotos; patente grabada en el vidrio difuminada) y 4 videos en /videos (uno descartado por mostrar a una persona ajena al equipo).
  - Mazda CX-5 (gris, sin año) — pintura automotriz del capot y el alerón por pintura deteriorada y mal producto aplicado, en taller, Santiago; categoría Desabolladura y pintura (8 fotos + 2 fotogramas de video; patente del CX-5 y de otros autos difuminadas, también en 2 videos cuadro a cuadro), 2 pares antes/después y 5 videos en /videos.
  - Fiat Fullback (roja, sin año) — limpieza de tapiz por derrame de pintura en la tapicería, en taller, Santiago; categoría Autolavado y detailing (15 fotos, sin duplicados; TAG del parabrisas difuminado), 3 pares antes/después con deslizador y 8 videos en /videos (3 videos repetidos descartados).
  - Hyundai i10 (azul, sin año) — instalación de pantalla multimedia Android Hawk (radio con pantalla QLED) con marco adaptador, en taller, Santiago; categoría Instalación de accesorios (18 fotos únicas de 19 enviadas; patentes de otros autos, stickers del parabrisas, etiquetas con código de barras de las radios y pantallas de celular difuminadas) y video de 5 s en /videos.
  - Toyota FJ Cruiser (sin año) — revisión y recarga de gas del aire acondicionado, en taller, Santiago; categoría Aire acondicionado (3 fotos; patente y etiqueta del capot difuminadas).
  - Suzuki Celerio (gris, sin año) — revisión y recarga de gas del aire acondicionado, en taller, Santiago; categoría Aire acondicionado (2 fotos; patentes del Suzuki y de otro auto difuminadas).
  - Toyota Yaris (sedán rojo, sin año) — lavado premium y lavado de motor, en taller, Santiago; categoría Autolavado y detailing (7 fotos; patentes del Yaris y de otro auto, patente grabada en los vidrios, sticker del parabrisas, código de barras de la batería y una persona al fondo difuminados).
  - Hyundai i10 (blanco, sin año) — pulido del parabrisas delantero con pulidora rotativa, en taller, Santiago; categoría Vidrios y parabrisas (4 fotos; personas al fondo, una persona reflejada en una ventana, stickers del parabrisas y la patente reflejada en el espejo difuminados).
  - Ford F-150 Platinum (negra, sin año) — instalación de fender negro mate (extensiones de guardabarros) con luz lateral ámbar, en taller, Santiago; categoría Instalación de accesorios (13 fotos; patentes de la camioneta y de otro auto, patente grabada en el parabrisas, stickers del parabrisas, etiquetas con código y una persona al fondo difuminados).
  - Mitsubishi Lancer (rojo, sin año) — pulido de parabrisas con pulidora rotativa para eliminar rayones de plumillas, en taller, Santiago; categoría Vidrios y parabrisas (7 fotos; papeles del parabrisas, patente grabada en el parabrisas, pizarra de ingresos del taller y una persona al fondo difuminados).
  - GWM Wingle 7 — instalación de pisaderas laterales de aluminio (franjas antideslizantes y puntas negras, ambos costados), en taller, Santiago; categoría Instalación de accesorios (11 fotos; papeles del parabrisas, sticker de la luneta y personas difuminados). Sin año: completarlo cuando se sepa.
  - Audi Q5 2015 — láminas de seguridad certificadas 12 micras (vidrios laterales y luneta, vidrios desmontados para cubrir el vidrio completo), a domicilio, Puente Alto; categoría Láminas de seguridad y polarizado (8 fotos; patente del Audi y de otros autos, número de casa y sello verde del parabrisas difuminados).
  - Toyota Rush 2018 — láminas de seguridad certificadas 8 micras (vidrios laterales y luneta) y pulido de focos, a domicilio, Pudahuel; categoría Láminas de seguridad y polarizado (12 fotos; patente delantera, patente grabada en el parabrisas y documentos sobre el tablero difuminados).
  - JAC JS8 2026 — láminas de seguridad certificadas 8 micras (vidrios laterales y luneta), a domicilio, Maipú; categoría Láminas de seguridad y polarizado (10 fotos; patente trasera, números de casa, patente de un auto estacionado, "VX" grabado en el vidrio y etiqueta de la silla de niño difuminados).
  - Mazda 3 2021 — corrección de barniz, sellado cerámico y PPF en molduras Piano Black, en taller, Santiago; categoría Pulido y sellado cerámico (9 fotos; patente delantera, patente grabada en los vidrios, documentos en el parabrisas y pizarra del taller difuminados).
  - Dongfeng Nammi 2027 — polarizado nanocerámico en vidrios laterales y luneta, en taller, Santiago; categoría Láminas de seguridad y polarizado (13 fotos; patente trasera y patente grabada en los vidrios "WDYY24" difuminadas).
  - Yamaha R15 V4 — pintura de llantas de moto en rojo candy (fondo negro, base metalizada y color), detalles en vinilo negro y rojo y cera Blend, en taller, Santiago; categoría Pintura de llantas y calipers (12 fotos únicas de 15 enviadas; etiquetas con código de barras del chasis difuminadas) y video de 21 s en /videos.
  - Honda City — desabolladura sin pintura (PDR) en puerta delantera y trasera, en taller, Santiago; categoría Desabolladura y pintura (14 fotos únicas de 20 enviadas; patente grabada en el vidrio trasero difuminada). Sin año: completar cuando se conozca.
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

## Empresas y Flotas (B2B)

Línea para flotas corporativas, leasing, rent-a-car y contratistas de la minería. Datos compartidos en `src/data/b2b.ts`
(páginas, comunas industriales, enlaces de WhatsApp y tienda, schema `Service` + `FAQPage`); componentes en `src/components/b2b/`.

- **`/flotas-y-mineria/`** (hub): operativos en terreno en comunas industriales y atención prioritaria en taller, servicios de convenio (car wash técnico, sanitización de cabinas, aire acondicionado, rotulación), cómo funciona el convenio, respaldo administrativo (F30/F30-1, OC, HSEC) y banner de la tienda
- **`/habilitacion-estandar-minero/`**: Pack Habilitación Faena (láminas 4/8/12 micras con certificado por patente, Pisos 5D de alto tráfico, rotulación) con el botón "Ver Catálogo de Pisos 5D para Faena en Tienda Online"
- **`/pre-devolucion-leasing-flotas/`**: checklist de recuperación estética (desabolladura y pintura, vidrios, llantas, detailing interior) e inspección pre-devolución
- **Enlazado:** desplegable "Empresas y Flotas" en el menú (escritorio y móvil), columna en el footer, franja `B2BBanda` en el inicio y en las comunas industriales (`COMUNAS_INDUSTRIALES`), y `OfferCatalog` B2B en el schema del negocio (`entidad.ts`)
- **Enlaces a la tienda:** todos con `target="_blank" rel="noopener"` y sin `nofollow` (ambos sitios son de Optimus Cars SPA)

## Tienda en línea

La tienda es **[tienda.optimuscars.cl](https://tienda.optimuscars.cl/)**, un sitio aparte: productos, precios, fotos, carrito, pedidos por WhatsApp y el asistente con IA (OptimusBot, de `sgc-tienda`) se manejan allá, no en este repositorio.

- **En este sitio solo hay enlaces:** menú ("Tienda"), botón "Tienda en Línea" del hero, bloque de productos del home, modal de productos, botón flotante (todas las páginas), landing `/productos` y buscador. `/tienda` redirige con 301 a la tienda.
- **`/productos`:** landing *Alfombras 5D Ultra* (intro, 7 beneficios, tabla comparativa, modelos disponibles por marca, schema `Product`). Sus modelos y precios salen de `src/data/productosTienda.ts` (29 modelos Calce Perfecto 2026: 5 asientos y protector de cabina $143.000, 7 asientos $169.000; Kia Sorento "Próximamente"). Si cambian en la tienda, actualizarlos aquí también.
- **Fotos originales del catálogo para otros sistemas:** la carpeta `catalogo-fotos-tienda/` (en la raíz del repositorio, fuera de `optimus-cars/`) tiene las 84 fotos JPG originales en 28 carpetas, una por producto, con `README.md` y `catalogo.json` (código, nombre, categoría, precio sin instalación, enlace a la ficha y URL pública WebP de cada foto) para bots u otras IA. El repositorio es privado: quien no tenga acceso debe usar las URL públicas de `catalogo.json`. Los precios de ese índice salen de `productosTienda.ts`; los vigentes son los de tienda.optimuscars.cl.
- **Catálogo PDF de la tienda:** `public/productos-optimuscars-santiago-los-mejores-del-mercado.pdf` (166 productos, 12 por hoja A4, fotos, código, precio y enlace a cada ficha; se descarga en https://optimuscars.cl/productos-optimuscars-santiago-los-mejores-del-mercado.pdf). Se regenera con `node scripts/catalogo-tienda.mjs` (productos y precios vigentes) y `node scripts/catalogo-pdf.mjs`. Botón "Descargar catálogo PDF" en `/productos`; para la tienda, el bloque listo para pegar está en `docs/tienda-boton-catalogo-pdf.html`. `_headers` fuerza la descarga.
- **Precios referenciales:** las secciones de productos de la tienda en optimuscars.cl (`ProductosTienda.astro`) y `/productos` muestran "Todos los precios son referenciales…", igual que el PDF. Para la tienda, la franja de aviso lista para pegar está en `docs/tienda-aviso-precios-referenciales.html`.
- **Lista de precios del proveedor (PDF):** no se publica (`/descargas/` bloqueado en `robots.txt`).
- **Tienda antigua (eliminada en noviembre 2026):** la página `/tienda`, el panel `/admin`, la API en `functions/` y los scripts del catálogo. En Cloudflare queda sin uso la tabla `optimus_productos` de la base D1 `generico_db` (se puede borrar). **El bucket R2 `optimus` NO se borra:** sirve las fotos de la tienda en `fotos.optimuscars.cl`.
- **Después de publicar cambios en `/productos`:** en Google Search Console, "Inspeccionar URL" → "Solicitar indexación".

## Desarrollo

```bash
npm install
npm run dev        # Servidor local en localhost:4321
npm run build      # Genera dist/ estático (185 páginas)
npm run preview    # Previsualiza el build local
```

## Deploy en Cloudflare Pages

1. Repositorio conectado: `bboymak3/optimus-cars-spa`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy automático al push a `main`
5. Proyecto Pages: `autolavadopremiun` (ver `wrangler.toml`)
6. Sitio 100 % estático: sin Functions, sin conexiones a D1 ni R2 y sin secretos que configurar (las fotos de la tienda se cargan desde `fotos.optimuscars.cl`, el dominio público del bucket R2 `optimus`)

## Redirecciones (`public/_redirects`)

| Origen | Destino |
|--------|---------|
| `www.optimuscars.cl/*` | `optimuscars.cl/:splat` (301) |
| `autolavadopremiun.pages.dev/*` | `optimuscars.cl/:splat` (301) |
| `recargadeaireacondicionado.cl/*` (y `www.`) | `optimuscars.cl/aire-acondicionado/` (301) |
| `/carroceria` | `/desabolladura-y-pintura` (301) |
| `/tienda`, `/tienda/*` | `https://tienda.optimuscars.cl/` (301) |

## Variables de Entorno

| Variable | Descripción | Default |
|----------|-------------|---------|
| `PUBLIC_WHATSAPP_NUMBER` | Número WhatsApp sin + | `56945398710` |
| `PUBLIC_PHONE` | Teléfono para Schema.org | `+56945398710` |
| `PUBLIC_SITE_URL` | URL del sitio | `https://optimuscars.cl` |

## Diseño

- **Tema claro "gris metalizado" (botón sol/luna en el header):** `TemaToggle.astro` + `src/styles/tema-claro.css`. El oscuro sigue siendo el predeterminado; el elegido se guarda en el navegador (`localStorage` "optimus-tema") y se aplica antes de pintar (script en el `<head>` de `BaseLayout.astro`). La capa claro remapea las clases de color (bg-black, text-white, text-neutral-*…) solo con `<html data-tema="claro">`: fondo gris con reflejos y flake metálico y un brillo que recorre la página (se desactiva con "reducir movimiento"). Lo que va sobre fotos (Hero `.sobre-foto`, bandas con imagen de fondo, tarjetas con foto, visores) conserva sus colores oscuros. Evento GA4 `cambiar_tema`.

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
- Las cifras de este README se verificaron con `npm run build` (185 páginas, 362 URLs en el sitemap: 182 propias + 180 de la tienda).
- Ubicación del taller (Google Maps): -33.4713548, -70.6384554. Se usa en el schema y en el marcador del mapa de comunas.
- Mapa de comunas (`ComunaSearch.astro`, Leaflet): fondo de OpenStreetMap (`tile.openstreetmap.org`, gratis, sin API key) oscurecido con CSS (clase `optimus-tiles`). No usar los fondos de CARTO (`basemaps.cartocdn.com`): desde 2026 exigen API key y muestran "API KEY REQUIRED" sobre el mapa. OpenStreetMap pide mantener la atribución visible y es para tráfico moderado; si el sitio crece mucho, pasar a un proveedor con cuenta (MapTiler, Stadia o Mapbox).
- Reseñas: para agregar nuevas, sumarlas en `src/data/testimonios.ts` copiando el texto tal cual aparece en Google. Si cambia la calificación o el total, actualizar `ratingValue`/`reviewCount` en `SEO.astro`, `comunas/[comuna].astro` y `vehiculos/[brand].astro`, y el texto de `ResenasGoogle.astro`.
- Zonas de la imagen interactiva: están en `VidriosInteractivo.astro` en coordenadas de la foto original (1536×1024); si se cambia la foto, hay que volver a trazarlas.
- Teléfono: los enlaces de llamada usan `tel:+56945398710` (con código de país).
- `npx astro check` reporta 6 errores de tipos previos en `galeria.astro`, `desabolladura-y-pintura.astro` y `[servicio].astro`; no impiden el build.
