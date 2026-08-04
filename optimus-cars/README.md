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
│   └── AgendarDomicilioModal.astro # Modal de agendamiento servicio a domicilio
├── data/              # Datos estáticos (TypeScript)
│   ├── comunas.ts         # 52 comunas de la Región Metropolitana
│   ├── marcas.ts          # 20 marcas de vehículos
│   ├── servicios.ts       # Servicios principales con SEO
│   ├── subcategorias.ts   # Subcategorías de servicios
│   ├── galeria.ts         # Categorías y fotos de galería
│   └── testimonios.ts     # Reseñas de clientes
├── layouts/
│   └── BaseLayout.astro   # Layout global + Google Analytics + exit-toast
├── pages/             # Rutas
│   ├── index.astro             # Home
│   ├── auto.astro              # Selector de vehículos (32 autos)
│   ├── galeria.astro           # Galería de fotos
│   ├── contacto.astro          # Página de contacto
│   ├── quienes-somos.astro     # Sobre nosotros
│   ├── preguntas-frecuentes.astro  # FAQ
│   ├── politicas-de-privacidad.astro
│   ├── servicio-a-domicilio.astro  # Landing servicio a domicilio (52 comunas)
│   ├── desabolladura-y-pintura.astro # Landing desabolladura y pintura
│   ├── [servicio].astro        # Landing de servicio (20 páginas)
│   ├── [servicio]/[sub].astro  # Subcategoría de servicio (27 páginas)
│   ├── comunas/[comuna].astro  # 52 landings locales SEO
│   └── vehiculos/[brand].astro # 20 landings por marca de auto
├── styles/
│   └── global.css          # Tailwind + clases custom (neon-glow, btn-neon, wa-pulse)
└── pages/
    └── sitemap.xml.ts      # Sitemap dinámico generado en build
public/
├── robots.txt              # Reglas de crawleo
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
│   └── icon.webp           # Favicon
└── ...
```

## Páginas generadas (120)

| Tipo | Cantidad | Ruta |
|------|----------|------|
| Home + estáticas | 10 | `/`, `/auto`, `/galeria`, `/contacto`, `/quienes-somos`, `/preguntas-frecuentes`, `/politicas-de-privacidad`, `/servicio-a-domicilio`, `/desabolladura-y-pintura` |
| Servicios | 20 | `/servicio/:slug` |
| Subcategorías | 27 | `/servicio/:parent/:slug` |
| Marcas de vehículos | 20 | `/vehiculos/:brand` |
| Comunas | 52 | `/comunas/:comuna` |
| Sitemap | 1 | `/sitemap.xml` |

## SEO y Herramientas

- **Google Search Console:** verificación por meta tag
- **Google Analytics:** gtag.js (G-ZRBD102289) en todas las páginas
- **Schema.org:** AutoRepair JSON-LD con horarios, servicios, rating
- **Open Graph:** imagen 1200x630, locale es_CL, títulos por página
- **Sitemap:** `/sitemap.xml` dinámico — 121 URLs con imágenes
- **robots.txt:** permite crawleo completo, apunta al sitemap
- **SEO local:** meta tags GEO, coordenadas, 52 páginas de comuna
- **Servicio a domicilio:** sección Cobertura Total RM en home y todas las fichas de vehículos, con modal de agendamiento por WhatsApp
- **Imágenes:** formato WebP optimizado, lazy loading, bordes neón

## Desarrollo

```bash
npm install
npm run dev        # Servidor local en localhost:4321
npm run build      # Genera dist/ estático (120 páginas)
npm run preview    # Previsualiza el build local
```

## Deploy en Cloudflare Pages

1. Repositorio conectado: `bboymak3/optimus-cars-spa`
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy automático al push a `main`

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
