# Optimus Cars SPA

Sitio web de estética automotriz y detailing de alta gama en Santiago de Chile.
Construido con [Astro](https://astro.build), optimizado para Cloudflare Pages.

## Estructura

```
src/
├── components/     # Componentes reutilizables (SEO, Header, Footer, etc.)
├── data/           # Datos estáticos (comunas, marcas)
├── layouts/        # Layouts base
├── pages/          # Rutas
│   ├── index.astro          # Home
│   ├── comunas/[comuna].astro   # 52 landings locales
│   └── vehiculos/[marca].astro  # 20 landings por marca
└── styles/         # Estilos globales (Tailwind CSS)
```

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy en Cloudflare Pages

1. Sube el repo a GitHub
2. Conecta en Cloudflare Pages dashboard
3. Build command: `npm run build`
4. Output directory: `dist`
5. Configura las variables de entorno en Settings > Environment Variables

## Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `PUBLIC_WHATSAPP_NUMBER` | Número WhatsApp sin + | `56912345678` |
| `PUBLIC_PHONE` | Teléfono para Schema.org | `+56912345678` |
| `PUBLIC_SITE_URL` | URL del sitio | `https://optimuscars.cl` |

## Imágenes

Las imágenes se ubican en `public/imagen/`:
- `logo.jpeg` — Isologo (Header, Footer, Schema)
- `icon.jpeg` — Favicon
- `banner.jpeg` — Hero + Open Graph