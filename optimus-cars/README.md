# Optimus Cars SPA

Sitio web de estética automotriz y detailing de alta gama en Santiago de Chile.
Construido con [Astro 4.x](https://astro.build) + [Tailwind CSS](https://tailwindcss.com), desplegado en [Cloudflare Pages](https://pages.cloudflare.com).

**URL:** [https://optimuscars.cl](https://optimuscars.cl)

## Estructura

```
src/
├── components/        # Componentes reutilizables
│   ├── SEO.astro          # Meta tags, OG, Twitter, Schema.org, Search Console
│   ├── Header.astro       # Navegación fija superior
│   ├── BottomNav.astro    # Barra inferior fija (Llamar / Galería / WhatsApp)
│   ├── Footer.astro       # Pie de página
│   ├── Testimonials.astro # Grid de reseñas compactas
│   └── WhatsAppCTA.astro  # Botón flotante WhatsApp
├── data/              # Datos estáticos (typeScript)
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
│   ├── contacto.astro          # Página de contacto
│   ├── galeria.astro           # Galería de fotos
│   ├── quienes-somos.astro     # Sobre nosotros
│   ├── preguntas-frecuentes.astro  # FAQ
│   ├── politicas-de-privacidad.astro
│   ├── [servicio].astro        # Landing de servicio (20 páginas)
│   ├── [servicio]/[sub].astro  # Subcategoría de servicio
│   ├── comunas/[comuna].astro  # 52 landings locales SEO
│   └── vehiculos/[marca].astro # 20 landings por marca de auto
├── styles/
│   └── global.css          # Tailwind + clases custom (neon-glow, btn-neon, wa-pulse)
└── pages/
    └── sitemap.xml.ts      # Sitemap dinámico generado en build
public/
├── robots.txt              # Reglas de crawleo
├── imagen/                 # 133 imágenes en formato WebP
│   ├── banner/             # Banners, logo, OG image (.webp)
│   ├── autolavado/         # 14 fotos de autolavado (.webp)
│   ├── laminas/            # 18 fotos de láminas/polarizado (.webp)
│   ├── pulidos/            # 22 fotos de pulido/detailing (.webp)
│   ├── vinilos/            # 33 fotos de wrapping/vinilos (.webp)
│   ├── pintura/            # 14 fotos de pintura/carrocería (.webp)
│   ├── scaliper/           # 15 fotos de calipers/llantas (.webp)
│   ├── logo.webp           # Logo principal (header, footer, favicon)
│   └── icon.webp           # Favicon
└── ...
```

## SEO y Herramientas

- **Google Search Console:** verificación por meta tag
- **Google Analytics:** gtag.js (G-ZRBD102289) en todas las páginas
- **Schema.org:** AutoRepair JSON-LD con horarios, servicios, rating
- **Open Graph:** imagen 1200x630, locale es_CL, títulos por página
- **Sitemap:** `/sitemap.xml` dinámico — 119 URLs (6 estáticas + 20 servicios + 27 subcategorías + 20 marcas + 52 comunas)
- **robots.txt:** permite crawleo completo, apunta al sitemap
- **SEO local:** meta tags GEO, coordenadas, 52 páginas de comuna
- **Imágenes:** 133 fotos en WebP (26% más livianas que JPEG original)

## Desarrollo

```bash
npm install
npm run dev        # Servidor local en localhost:4321
npm run build      # Genera dist/ estático (117 páginas)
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
- **Estilos custom:** `neon-glow-card`, `neon-border`, `btn-neon`, `wa-pulse`, `hero-gradient`
- **Mobile-first:** navegación inferior fija con 3 botones (Llamar, Galería, WhatsApp)
- **Bordes de fotos:** 6px con efecto neón verde
- **Imágenes:** formato WebP optimizado, lazy loading, bordes neón