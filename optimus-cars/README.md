# Optimus Cars SPA

Sitio web de estética automotriz y detailing de alta gama en Santiago de Chile.
Construido con [Astro 4.x](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), desplegado en [Cloudflare Pages](https://pages.cloudflare.com).

**URL:** [https://optimuscars.cl](https://optimuscars.cl)

## Estructura

```
src/
├── components/        # Componentes reutilizables
│   ├── SEO.astro                  # Meta tags, OG, Twitter, Schema.org, Search Console
│   ├── Header.astro               # Navegación fija superior
│   ├── BottomNav.astro            # Barra inferior fija (Llamar / Galería / WhatsApp)
│   ├── Footer.astro               # Pie de página
│   ├── Hero.astro                 # Hero principal del home
│   ├── Testimonials.astro         # Grid de reseñas compactas
│   ├── WhatsAppCTA.astro          # Botón flotante WhatsApp
│   ├── ComunaSearch.astro         # Buscador de comunas desplegable
│   ├── AgendarDomicilioModal.astro # Modal de agendamiento servicio a domicilio
│   ├── Services.astro             # Grid de tarjetas de servicios
│   ├── MarcaSlider.astro          # Carrusel de logos de marcas (vidrios y parabrisas)
│   ├── InfoVidriosModal.astro     # Modal informativo de vidrios y parabrisas
│   ├── CotizarVidriosModal.astro  # Modal de cotización de vidrios por WhatsApp
│   └── InfoAireAcondicionadoModal.astro # Modal informativo de aire acondicionado
├── data/              # Datos estáticos (TypeScript)
│   ├── comunas.ts         # 52 comunas oficiales de la RM + 2 localidades (San Matías, Lo Chacón)
│   ├── marcas.ts          # 20 marcas de vehículos
│   ├── servicios.ts       # 23 servicios principales con SEO
│   ├── subcategorias.ts   # 18 subcategorías de servicios
│   ├── galeria.ts         # 8 categorías y fotos de galería
│   └── testimonios.ts     # 46 reseñas de clientes
├── layouts/
│   └── BaseLayout.astro   # Layout global + Google Analytics + exit-toast
├── pages/             # Rutas
│   ├── index.astro             # Home
│   ├── auto.astro              # Selector de vehículos (32 autos)
│   ├── galeria.astro           # Galería de fotos
│   ├── contacto.astro          # Página de contacto
│   ├── quienes-somos.astro     # Sobre nosotros
│   ├── preguntas-frecuentes.astro  # FAQ
│   ├── politicas-de-privacidad.astro  # noindex, fuera del sitemap
│   ├── 404.astro               # Página de error 404 (noindex)
│   ├── servicio-a-domicilio.astro  # Landing servicio a domicilio (52 comunas)
│   ├── desabolladura-y-pintura.astro # Landing desabolladura y pintura
│   ├── [servicio].astro        # Landing de servicio (23 páginas)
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
├── _headers                # Cabeceras HTTP (X-Robots-Tag para bots de IA)
├── llms.txt                # Resumen del negocio para LLMs
├── site.webmanifest        # Manifest PWA + favicons/android-chrome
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
│   └── icon.webp           # Favicon
└── ...
database/
└── schema.sql              # Esquema Cloudflare D1 (contactos, cotizaciones; uso futuro)
scripts/
└── optimize_galerila.py    # Script de optimización/renombrado de fotos a WebP
```

## Páginas generadas (125 HTML + sitemap)

| Tipo | Cantidad | Ruta |
|------|----------|------|
| Home + estáticas | 10 | `/`, `/auto`, `/galeria`, `/contacto`, `/quienes-somos`, `/preguntas-frecuentes`, `/politicas-de-privacidad`, `/servicio-a-domicilio`, `/desabolladura-y-pintura`, `/404` |
| Servicios | 23 | `/:slug` (ej. `/autolavado`, `/aire-acondicionado`, `/vidrios-y-parabrisas`) |
| Subcategorías | 18 | `/:parent/:slug` (ej. `/aire-acondicionado/carga-gas`) |
| Marcas de vehículos | 20 | `/vehiculos/:brand` |
| Comunas | 54 | `/comunas/:comuna` |
| Sitemap | 1 | `/sitemap.xml` |

## SEO y Herramientas

- **Google Search Console:** verificación por meta tag
- **Google Analytics:** gtag.js (G-ZRBD102289) en todas las páginas
- **Schema.org (fragmentos enriquecidos):** AutoRepair JSON-LD con horarios, servicios, rating, medios de pago, coordenadas reales del taller y `areaServed`; `Service` + `FAQPage` en cada página de servicio; `BreadcrumbList` automático en todas las páginas indexables
- **Open Graph:** imagen 1200x630, locale es_CL, títulos por página
- **Meta descripciones:** todas entre 70 y 160 caracteres; la marca no se repite en el `<title>`
- **Manifest PWA:** `site.webmanifest` con idioma, alcance, iconos y accesos directos (aire acondicionado, parabrisas, láminas, domicilio)
- **Directorio comercial:** enlace de salida a [En-Santiago.com](https://en-santiago.com) en el footer de todas las páginas
- **Sitemap:** `/sitemap.xml` dinámico — 123 URLs indexables con imágenes (excluye `/politicas-de-privacidad` y `/404`, ambas noindex)
- **robots.txt:** permite crawleo completo, apunta al sitemap
- **SEO local:** meta tags GEO, coordenadas, 52 páginas de comuna
- **Servicio a domicilio:** sección Cobertura Total RM en home y todas las fichas de vehículos, con modal de agendamiento por WhatsApp
- **Imágenes:** formato WebP optimizado, lazy loading, bordes neón

## Desarrollo

```bash
npm install
npm run dev        # Servidor local en localhost:4321
npm run build      # Genera dist/ estático (125 páginas)
npm run preview    # Previsualiza el build local
```

## Deploy en Cloudflare Pages

1. Repositorio conectado: `bboymak3/optimus-cars-spa`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy automático al push a `main`
5. Proyecto Pages: `autolavadopremiun` (ver `wrangler.toml`)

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

## Diseño

- **Paleta:** fondo negro, texto blanco, acento verde neón (#39FF14), púrpura (#c084fc)
- **Estilos custom:** `neon-glow-card`, `neon-border`, `btn-neon`, `btn-neon-outline`, `wa-pulse`, `hero-gradient`, `carbon-texture`
- **Mobile-first:** navegación inferior fija con 3 botones (Llamar, Galería, WhatsApp)
- **Bordes de fotos:** 6px con efecto neón verde
- **Imágenes:** formato WebP optimizado, lazy loading, bordes neón
- **Modal de domicilio:** formulario de agendamiento con envío por WhatsApp, campo de vehículo pre-llenado por marca
- **Modales de vidrios y aire acondicionado:** información y cotización por WhatsApp
- **Banners tipo láminas:** en autolavado, aire acondicionado y vidrios y parabrisas

## Notas de mantenimiento

- Si se agregan servicios, subcategorías, comunas o marcas en `src/data/`, las páginas y el sitemap se generan solos en el build; actualizar las cifras de este README.
- Las cifras de este README se verificaron con `npm run build` (125 páginas, 123 URLs en el sitemap).
- Ubicación del taller (Google Maps): -33.4713548, -70.6384554. Se usa en el schema y en el marcador del mapa de comunas.
- `npx astro check` reporta 8 errores de tipos previos en `Header.astro`, `galeria.astro`, `desabolladura-y-pintura.astro` y `[servicio].astro`; no impiden el build.
