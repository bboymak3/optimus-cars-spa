# Optimus Cars SPA — optimuscars.cl

Sitio web, tienda en línea y contenidos de **Optimus Cars SPA**, taller de estética automotriz,
láminas de seguridad, aire acondicionado, vidrios y servicios electromecánicos en **Eduardo Matte 1998,
Santiago Centro**, con servicio a domicilio en toda la Región Metropolitana.

- **Sitio principal:** https://optimuscars.cl (este repositorio, carpeta `optimus-cars/`)
- **Tienda en línea:** https://tienda.optimuscars.cl (repositorio `tiendaoptimus`)
- **Fotos de la tienda:** https://fotos.optimuscars.cl (bucket R2 `optimus`)
- **Asistente OptimusBot:** chat de la tienda (repositorio `sgc-tienda`, tenant 37)
- **Perfil de Google:** 4,9 ★ con 102 reseñas — https://maps.app.goo.gl/rqVWJ3vfiEHGNvhf6

Todo está **hospedado en Cloudflare**, con una arquitectura **serverless**: no hay servidores propios
que mantener. El sitio principal es estático (Cloudflare Pages). La tienda usa Pages Functions, la base
de datos D1 y el almacenamiento R2.

> La documentación técnica detallada del sitio (componentes, SEO, eventos de GA4, redirecciones,
> historial de cambios) está en [`optimus-cars/README.md`](optimus-cars/README.md).

---

## Caracterización del proyecto

| Aspecto | Descripción |
|---|---|
| **Empresa** | Optimus Cars SPA, taller automotriz en Eduardo Matte 1998, Santiago Centro, Región Metropolitana, Chile. |
| **Rubro** | Estética automotriz y detailing, láminas de seguridad y polarizado, vidrios y parabrisas, aire acondicionado, desabolladura y pintura, electromecánica, accesorios y venta en línea. |
| **Público** | Particulares de la Región Metropolitana, en taller o a domicilio, y empresas con flotas o faenas mineras (B2B). |
| **Objetivo del sitio** | Aparecer en Google cuando alguien busca un servicio automotriz en su comuna y convertir la visita en contacto por WhatsApp, llamada, agendamiento o compra en la tienda. |
| **Estrategia** | **Método de malla local** (sección 2), con contenido real de vehículos trabajados como prueba. |
| **Componentes** | Sitio principal `optimuscars.cl`, tienda en línea `tienda.optimuscars.cl`, fotos en `fotos.optimuscars.cl` y el asistente OptimusBot. |
| **Hosting** | Cloudflare: Pages, Pages Functions, D1, R2, Workers AI y DNS. Arquitectura serverless. |
| **Código** | HTML, CSS y JavaScript generados con el **framework Astro**. Estilos con **Tailwind CSS** y datos en **TypeScript**. Scripts de imágenes y video en **Python** y **Bash**; la base de datos usa **SQL** (D1/SQLite). |
| **Desarrollo** | Todo el sitio, la tienda, los scripts y la documentación se hicieron con **Claude Code**, el asistente de programación de Anthropic. El dueño indica qué necesita, Claude Code escribe el código y abre un PR con vista previa, y el dueño aprueba la fusión en `main`. |
| **Contenido** | 29 vehículos reales con 257 fotos, 3 videos, 10 artículos de blog y 166 productos. |
| **Repositorios** | `optimus-cars-spa` (este, sitio principal), `tiendaoptimus` (tienda) y `sgc-tienda` (OptimusBot, compartido). |

---

## 1. El proyecto en cifras

Cifras verificadas con `npm run build` el 19-12-2026.

| Qué | Cantidad |
|---|---|
| Páginas HTML generadas | **181** |
| URLs en el sitemap | **358** (178 de optimuscars.cl + 180 de tienda.optimuscars.cl) |
| Fotos declaradas en el sitemap (`<image:image>`) | **1.894** |
| Videos en el sitemap (`<video:video>`) | 6 etiquetas (3 videos, cada uno en `/videos` y en su ficha) |
| **Páginas de comuna (malla local)** | **54** (las 52 comunas de la Región Metropolitana + las localidades San Matías y Lo Chacón) |
| Landings de servicio | 24 |
| Servicios electromecánicos (landing propia) | 9 (incluye Seguridad Automotriz) |
| Subcategorías de servicio | 18 |
| Landings para empresas y flotas (B2B) | 3 |
| Páginas por marca de vehículo | 20 |
| **Vehículos publicados en Nuestros Trabajos** | **29** fichas (23 en taller, 6 a domicilio) |
| Fotos de vehículos trabajados | **257** (WebP con nombre SEO y comuna) |
| Imágenes WebP en el sitio | 645 |
| Artículos del blog de trabajos | 10 |
| Videos de trabajos | 3 |
| Categorías de la galería | 14 |
| **Productos en la tienda en línea** | **166** en 15 categorías, con 12 guías de compra |

---

## 2. Estrategia: método de malla local (prioridad)

La estrategia principal de posicionamiento es una **malla local**. La malla es una red de páginas que
une cada **servicio** con cada **comuna** donde trabajamos, con pruebas reales (fotos de vehículos con
su comuna) y datos estructurados que le dicen a Google dónde está el taller y a quién atiende.

### 2.0 Los tres pilares: sitio web + En-Santiago.com + Perfil de Google

La malla local no vive solo en el sitio. Se integran **tres fuentes** que se enlazan entre sí y publican
**la misma información del negocio** (lo que en SEO local se llama consistencia NAP: nombre, dirección y
teléfono):

```
              optimuscars.cl (sitio web)
             ╱  servicios · comunas · trabajos
            ╱   schema AutoRepair · sameAs
           ╱                       ╲
   En-Santiago.com  ─────────────  Perfil de Empresa de Google
   (directorio comercial)          (Maps, reseñas, publicaciones)
```

| Pilar | Rol en la malla | Cómo se conecta |
|---|---|---|
| **optimuscars.cl** | Página oficial: servicios, 54 comunas, trabajos reales y tienda. | Enlaza el Perfil de Google (home, servicios, schema `sameAs`) y En-Santiago.com (pie de todas las páginas). |
| **[En-Santiago.com](https://en-santiago.com)** | Directorio comercial de Santiago: cita al negocio desde un sitio externo y local. | El pie de todas las páginas enlaza el directorio, y el clic se mide en GA4 (`click_directorio`). La ficha del taller en el directorio debe llevar los mismos datos y el enlace a optimuscars.cl. |
| **Perfil de Empresa de Google** | Aparece en Maps y en el paquete local; muestra reseñas (4,9 ★, 102) y publicaciones. | Enlaza a optimuscars.cl. Cada trabajo nuevo tiene su texto listo en `docs/publicaciones-google.md`. Se vincula con Merchant Center (inventario local de la tienda). |

**Datos que deben ser idénticos en las tres:**

- **Nombre:** Optimus Cars SPA.
- **Dirección:** Eduardo Matte 1998, 8320000 Santiago, Región Metropolitana, Chile.
- **Teléfono y WhatsApp:** +56 9 4539 8710.
- **Sitio:** https://optimuscars.cl.
- **Horarios, categoría (taller automotriz) y área de servicio:** comunas de la Región Metropolitana.

Si cambia alguno de estos datos, se actualiza **en los tres a la vez**. En el sitio, eso se hace en
`src/data/entidad.ts` y en las variables `PUBLIC_*`.

### 2.1 Cómo está armada la malla

```
                    ┌──────────────── Home (/) ────────────────┐
                    │   buscador de servicios · 30 comunas      │
                    └──────┬───────────────┬───────────────┬────┘
                           │               │               │
         Servicios (24 + 9 + 18)    Comunas (54)     Nuestros Trabajos (29)
         /aire-acondicionado        /comunas/maipu   /nuestros-trabajos/<vehículo>-<servicio>-<comuna>
         /laminas-de-seguridad      /comunas/...     fotos: <servicio>-<vehiculo>-<comuna>.webp
         /aire-acondicionado/carga-gas      │               │
                  ▲    │                    │               │
                  │    └──── enlaces ───────┼───────────────┘
                  └─────── cada comuna enlaza a los servicios, la galería,
                           los 9 electromecánicos y 12 comunas cercanas
```

1. **Una página por comuna** (`/comunas/<comuna>`, 54 páginas): título y descripción con el nombre de
   la comuna, schema `AutoRepair` con `areaServed` y las coordenadas de la comuna, descripción de cada
   servicio escrita para esa comuna, galería con 6 fotos por categoría, los 9 servicios
   electromecánicos, la sección de servicio a domicilio y enlaces a 12 comunas más.
2. **Comunas industriales con oferta B2B:** Quilicura, Pudahuel, Maipú, Lampa, Huechuraba, San Bernardo y
   Puente Alto muestran además la banda de Empresas y Flotas.
3. **Enlaces desde todo el sitio:** el menú de todas las páginas enlaza 30 comunas. Las landings de
   servicio, el home y `/servicio-a-domicilio` traen además el buscador de comunas. Así cada comuna
   queda a un clic desde cualquier página.
4. **Entidad única en todas las páginas** (`src/data/entidad.ts`): JSON-LD `AutoRepair` con la dirección
   real del taller, horarios, teléfono, calificación (4,9 ★, 102 reseñas), catálogo de servicios y
   `areaServed` con cada comuna (`City` con su URL). La tienda aparece como `OnlineStore` de la misma
   organización.
5. **Prueba local con trabajos reales:** cada vehículo de Nuestros Trabajos lleva la comuna donde se
   hizo el trabajo en el slug, en el nombre de cada foto, en el texto alternativo y en la ficha
   (ej. `hyundai-i20-2027-laminas-de-seguridad-8-micras-maipu`). Las fotos también aparecen en la
   página del servicio y en la galería de su categoría.
6. **Sitemap con fotos y videos:** las comunas entran con prioridad 0.6 y frecuencia mensual. Las fichas
   y servicios incluyen sus fotos (`<image:image>`) y videos (`<video:video>`).
7. **Perfil de Empresa de Google:** el sitio enlaza el perfil y `docs/publicaciones-google.md` trae los
   textos de cada trabajo para publicarlos en Google con su foto.
8. **`llms.txt`:** índice del sitio para buscadores con IA. Lista servicios, comunas y cada ficha de
   vehículo.

### 2.2 Reglas para mantener la malla

- Cada vehículo nuevo se publica con su **comuna real** (si fue a domicilio, la comuna del cliente).
- No se crean páginas de comuna vacías ni con texto copiado sin la comuna. Cada página nombra la comuna
  y sus coordenadas.
- Los nombres de archivo van en minúsculas, sin tildes, con palabras clave y **la comuna al final**.
- Las páginas existentes no cambian su `title`, H1 ni meta description sin revisarlo. Las fichas nuevas
  se comparan contra el build anterior.

### 2.3 SEO en cada página

| Elemento | Cómo se hace |
|---|---|
| **Title** | Único por página, con servicio + comuna o vehículo (ej. *"Suzuki Celerio: Revisión y recarga de gas del aire acondicionado en Santiago \| Optimus Cars SPA"*). |
| **Meta description** | Única, de 70 a 160 caracteres, con el beneficio y la comuna. En las fichas sale del campo `resumen`. |
| **H1 y migas de pan** | Un H1 por página. Migas visibles y `BreadcrumbList` en JSON-LD. |
| **URL canónica** | Con barra final, igual en canonical, `og:url`, migas y sitemap. |
| **Schema (JSON-LD)** | `AutoRepair` (negocio, dirección, coordenadas, horarios, calificación, `areaServed`, `sameAs`) en todas las páginas, más `OnlineStore` (tienda), `Service` + `FAQPage` (servicios), `VideoObject` (videos), `CollectionPage` + `ItemList` (listados) y `Blog` + `BlogPosting` (blog). |
| **Fragmentos enriquecidos** | Estrellas de calificación, preguntas frecuentes, migas de pan y videos en los resultados de Google, a partir del schema. |
| **Imágenes** | WebP con nombre SEO (servicio-vehículo-comuna), `alt` descriptivo, tamaño fijo y carga diferida; todas declaradas en el sitemap. |
| **Open Graph** | Imagen 1200×630, título y descripción por página, `locale` es_CL. |
| **Meta robots** | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`. |
| **Sitemap y robots** | `/sitemap.xml` propio con fotos y videos (358 URLs, incluida la tienda). `robots.txt` anuncia ambos sitemaps. |
| **Search Console y GA4** | Verificación por meta tag; eventos de conversión (WhatsApp, llamada, tienda, cotización, directorio). |
| **IA** | `llms.txt` con el índice de servicios, comunas y trabajos para buscadores con IA. |

---

## 3. Infraestructura en Cloudflare (serverless)

```
 Usuario
   │
   ▼
 Cloudflare (DNS, CDN, HTTPS, redirecciones 301)
   │
   ├── optimuscars.cl ─────────► Pages "autolavadopremiun"   (sitio estático Astro, este repo)
   │                                 └─ carga fotos de productos desde fotos.optimuscars.cl
   │
   ├── tienda.optimuscars.cl ──► Pages "tienda-optimuscars"  (repo tiendaoptimus)
   │                                 ├─ Pages Functions (API del panel, fichas, feeds, reseñas)
   │                                 ├─ D1  "citas"   → binding DB    (productos y reseñas, tenant 37)
   │                                 └─ R2  "optimus" → binding FOTOS (fotos de productos)
   │
   ├── fotos.optimuscars.cl ───► R2 bucket "optimus" (dominio público)
   │
   └── OptimusBot ─────────────► Pages "sgc-tienda" (repo sgc-tienda, compartido con otros clientes)
                                     ├─ D1 "citas" (lee el mismo catálogo, tenant 37)
                                     └─ Workers AI (respuestas del asistente)
```

| Servicio de Cloudflare | Nombre | Para qué se usa |
|---|---|---|
| **Pages** | `autolavadopremiun` | Hospeda optimuscars.cl. Se publica solo con cada push a `main`. Sitio 100 % estático, sin Functions. |
| **Pages** | `tienda-optimuscars` | Hospeda tienda.optimuscars.cl y sus Pages Functions (panel `/admin`, fichas en vivo, Merchant Center, reseñas). |
| **D1** (base de datos SQL serverless) | `citas` (`678b4adc-232d-43db-86ec-230828268161`) | Catálogo de la tienda (`sgc_tie_Productos`) y reseñas (`sgc_tie_Resenas`), tenant 37. Es la misma base que lee OptimusBot: un cambio en el panel se ve en la tienda y en el bot. |
| **D1** | `generico_db` (`38dd85ba-03dc-4937-af19-4d1c41a18f27`) | Base antigua del sitio: tablas con prefijo `optimus_` (esquema en `optimus-cars/database/schema.sql`). Hoy no la usa ninguna página; la tabla `optimus_productos` quedó sin uso al eliminar la tienda antigua (nov. 2026). |
| **R2** (almacenamiento de archivos) | bucket `optimus` | Fotos de los productos de la tienda, servidas en `fotos.optimuscars.cl`. El panel las sube reducidas a 1200 px WebP. **No se borra.** |
| **KV** (clave-valor) | — | **No se usa hoy.** Ningún proyecto de Optimus tiene un espacio KV conectado. Si más adelante hace falta caché o configuración rápida, se crea uno y se documenta aquí. |
| **Workers AI** | binding `AI` en `sgc-tienda` | Respuestas de OptimusBot. |
| **DNS y reglas** | `optimuscars.cl` | Dominios, HTTPS y redirecciones 301 (`www`, `pages.dev`, `recargadeaireacondicionado.cl` → `/aire-acondicionado/`). |

**Por qué serverless:** el sitio se genera completo en el build y Cloudflare lo sirve desde su red.
Lo dinámico (panel de la tienda, base de datos, fotos y bot) corre en Functions, D1, R2 y Workers AI.
No hay servidores, sistema operativo ni base de datos propia que mantener.

> **Ojo:** `sgc-tienda` (OptimusBot) es compartido con otros bots y otros clientes. No se modifica
> para necesidades solo de Optimus, y su prompt no se toca desde este repositorio.

---

## 4. Arquitectura de las páginas internas

| Nivel | Páginas | Ejemplo | Archivo |
|---|---|---|---|
| Home | 1 | `/` | `src/pages/index.astro` |
| Servicios | 24 | `/aire-acondicionado` | `src/pages/[servicio].astro` + `src/data/servicios.ts` |
| Subcategorías | 18 | `/aire-acondicionado/carga-gas` | `src/pages/[servicio]/[sub].astro` + `src/data/subcategorias.ts` |
| Electromecánicos | 9 | `/scanner-automotriz`, `/seguridad-automotriz` | una página por servicio + `src/data/electromecanica.ts` |
| Comunas (malla local) | 54 | `/comunas/maipu` | `src/pages/comunas/[comuna].astro` + `src/data/comunas.ts` |
| Marcas de vehículos | 20 | `/vehiculos/toyota` | `src/pages/vehiculos/` + `src/data/marcas.ts` |
| Nuestros Trabajos | 1 + 29 | `/nuestros-trabajos/<slug>` | `src/pages/nuestros-trabajos/` + `src/data/trabajos.ts` |
| Blog de trabajos | 1 + 10 | `/blog/<slug>` | `src/pages/blog/` + `src/data/blog.ts` |
| Empresas y flotas (B2B) | 3 | `/flotas-y-mineria` | `src/pages/*.astro` + `src/data/b2b.ts` |
| Galería y videos | 2 | `/galeria`, `/videos` | `src/data/galeria.ts`, `src/data/videos.ts` |
| Estáticas | ~12 | `/contacto`, `/quienes-somos`, `/preguntas-frecuentes`, `/servicio-a-domicilio`, `/productos`, `/desabolladura-y-pintura`, `/juego` (juego "Lava el auto")… | `src/pages/*.astro` |
| Sitemap | 1 | `/sitemap.xml` | `src/pages/sitemap.xml.ts` |

**Total: 181 páginas HTML** (más `/sitemap.xml`). Las cifras exactas por tipo están en
[`optimus-cars/README.md`](optimus-cars/README.md#páginas-generadas-181-html--sitemap).

**Un solo archivo de datos genera muchas páginas.** Por ejemplo, agregar un vehículo en `trabajos.ts`
crea su ficha y su tarjeta en `/nuestros-trabajos` y en el home. También suma sus fotos a la galería y a
la página del servicio, y lo agrega al sitemap.

Todas las páginas usan `BaseLayout.astro`, que incluye `SEO.astro`: title, meta description, canonical
con barra final, Open Graph, `BreadcrumbList` y la entidad `AutoRepair`.

---

## 5. Estructura de carpetas

```
optimus-cars-spa/
├── README.md                     ← este archivo (visión general)
├── .claude/skills/fichas-vehiculos/   ← skill para publicar vehículos trabajados
├── catalogo-fotos-tienda/        ← fotos originales de 28 productos + catalogo.json (para bots/IA)
├── optimus-cars/                 ← el sitio optimuscars.cl (Astro)
│   ├── README.md                 ← documentación técnica detallada
│   ├── astro.config.mjs · tailwind.config.mjs · wrangler.toml (proyecto Pages autolavadopremiun)
│   ├── database/schema.sql       ← esquema de la base D1 antigua (generico_db)
│   ├── docs/                     ← textos para Google y bloques HTML para la tienda
│   ├── scripts/                  ← foto-trabajo.py, video-trabajo.sh, catálogo y PDF de la tienda
│   ├── public/
│   │   ├── imagen/               ← fotos por categoría (trabajos/, laminas/, vinilos/, afiches/, …)
│   │   ├── videos/               ← videos de trabajos (.mp4) y portadas (.webp)
│   │   ├── llms.txt · robots.txt · _redirects · _headers · site.webmanifest
│   │   └── productos-optimuscars-santiago-los-mejores-del-mercado.pdf
│   └── src/
│       ├── pages/                ← rutas (servicios, comunas, vehículos, trabajos, blog, B2B, sitemap)
│       ├── components/           ← Header, Footer, SEO, buscador, modales, galerías, b2b/
│       ├── layouts/              ← BaseLayout.astro
│       └── data/                 ← servicios, comunas, trabajos, videos, blog, galería, entidad, catálogo
└── scripts/ · src/ · upload/ · download/   ← material de apoyo antiguo
```

---

## 6. Servicios

- **Estética y detailing:** autolavado, car wash, detailing, estética interior, limpieza de tapiz,
  extracción de humedad, pulido de autos, sellado cerámico, pintura de llantas y calipers, wrapping.
- **Láminas y vidrios:** láminas de seguridad, polarizado, vidrios y parabrisas, cambio de parabrisas,
  cambio de vidrios laterales, pulido de vidrios, pulido de focos.
- **Mecánica y climatización:** aire acondicionado (carga de gas), mecánica ligera, desabolladura y
  pintura, paneles LED.
- **Electromecánica:** scanner automotriz, electricidad, motores de arranque, radio y multimedia, cierre
  centralizado, luces, alternador, frenos y seguridad automotriz (alarma, GPS, inmovilizador y
  cortacorriente).
- **Empresas y flotas:** flotas y minería, habilitación estándar minero, pre-devolución de leasing.
- **Modalidad:** en taller (Santiago Centro) o a domicilio en las comunas de la Región Metropolitana.

---

## 7. Tienda en línea

- **tienda.optimuscars.cl:** 166 productos en 15 categorías (pisos 5D, pisaderas, defensas, audio,
  seguridad, iluminación, equipamiento y más), con una ficha por producto y 12 guías de compra.
- **Panel `/admin`:** se agregan y editan productos y precios, se suben fotos y se moderan reseñas. Todo
  se guarda en D1 `citas` y en R2 `optimus`.
- **Google Merchant Center:** feed de productos, inventario local (tienda `OPTIMUS-STGO`) y reseñas.
- **En optimuscars.cl:** productos destacados en el home, `/productos`, productos relacionados en cada
  servicio y el catálogo PDF descargable. Se leen del catálogo público de la tienda, y
  `src/data/catalogo-tienda.json` queda como respaldo.

---

## 8. Contenido: vehículos, fotos y la skill `fichas-vehiculos`

### Qué es la skill

Una **skill** es un archivo de instrucciones que Claude Code sigue paso a paso para hacer siempre igual
una tarea repetitiva. La skill **`fichas-vehiculos`** (`.claude/skills/fichas-vehiculos/SKILL.md`) es el
procedimiento para publicar en **Nuestros Trabajos** cada vehículo atendido en el taller.

El dueño envía por el chat las fotos (y el video, si hay) con una línea como *"Instalación de pantalla
multimedia Hyundai i10"*. Claude Code hace todo lo demás y deja la publicación lista para aprobar.

**Por qué existe:** cada vehículo es una página nueva con fotos reales, el servicio y la comuna. Eso
alimenta la malla local y es contenido que Google valora (experiencia real). La skill asegura que todas
las fichas tengan el mismo formato, nombres SEO, privacidad y verificación.

### Lo que hace en cada vehículo

1. Se reciben las fotos y el dato "servicio – vehículo" (más modalidad y comuna).
2. Se descartan las fotos repetidas (comparación por miniatura), se nombra cada foto según lo que
   muestra, con la comuna al final, y se convierte a WebP (`scripts/foto-trabajo.py`).
3. **Privacidad:** se difuminan patentes (también las grabadas en los vidrios y las de otros autos),
   permisos y stickers, códigos de barras y números de serie, números de casa y pantallas o datos
   personales.
4. Se agrega la ficha en `src/data/trabajos.ts` con su **categoría de servicio** obligatoria. Si hay
   video, se procesa con `scripts/video-trabajo.sh` y se agrega a `src/data/videos.ts`.
5. Se actualizan `llms.txt` y los README. Luego se hace el build, se revisa a 390 y 1366 px y se abre
   un PR con vista previa en Cloudflare.
6. Se fusiona en `main` solo cuando el dueño lo pide; Cloudflare publica solo.

### Qué se genera solo con cada ficha

- La página `/nuestros-trabajos/<marca-modelo-servicio-comuna>`, con visor de fotos, descripción, puntos
  del trabajo, enlace al servicio y botón de cotización por WhatsApp.
- La tarjeta en `/nuestros-trabajos` (con filtro por categoría) y en el home (los 6 más recientes).
- Las fotos en `/galeria` (Nuestros Trabajos y la categoría del servicio) y en la página del servicio.
- Las URL con sus fotos en el sitemap, las migas de pan y, si hay video, su tarjeta en `/videos` con
  schema `VideoObject`.

Herramientas que usa la skill y el resto del repositorio: `scripts/foto-trabajo.py` (fotos), `scripts/video-trabajo.sh`
(videos), `scripts/catalogo-tienda.mjs` y `scripts/catalogo-pdf.mjs` (catálogo y PDF de la tienda).

---

## 9. Tecnología

| Capa | Herramienta |
|---|---|
| Desarrollo | **Claude Code** (Anthropic): escribe el código, procesa las fotos, verifica el build y abre los PR |
| Resultado publicado | **HTML + CSS + JavaScript** estáticos (lo que recibe el navegador) |
| Framework | [Astro 4.16](https://astro.build): componentes `.astro` que se convierten en HTML al hacer el build |
| Estilos | CSS con [Tailwind CSS 3.4](https://tailwindcss.com), modo claro y oscuro |
| Lenguajes | TypeScript (datos y lógica del build), JavaScript (interacciones en el navegador y Functions de la tienda), Python y Bash (scripts de fotos y video), SQL (D1) |
| Hosting | Cloudflare Pages (sitio y tienda), con despliegue automático desde GitHub |
| Backend serverless | Cloudflare Pages Functions, D1, R2 y Workers AI |
| Imágenes | WebP (Pillow), variantes para `srcset`; videos H.264 con `ffmpeg` |
| SEO | JSON-LD (AutoRepair, Service, FAQPage, BreadcrumbList, VideoObject), sitemap propio con fotos y videos, `llms.txt` |
| Analítica | Google Analytics 4 (eventos de WhatsApp, llamadas, tienda y trabajos) y Google Search Console |
| Contacto | WhatsApp (+56 9 4539 8710), cotización y agendamiento por formulario a WhatsApp |
| Control de versiones | GitHub (`bboymak3/optimus-cars-spa`); cada cambio va en un PR con vista previa |

---

## 10. Desarrollo y despliegue

```bash
cd optimus-cars
npm install
npm run dev        # localhost:4321
npm run build      # genera dist/ (181 páginas)
```

- **Producción:** al fusionar en `main`, Cloudflare Pages (`autolavadopremiun`) construye y publica
  optimuscars.cl.
- **Vista previa:** cada rama tiene su URL `https://<rama>.autolavadopremiun.pages.dev/`.
- **Sin secretos en el sitio:** solo variables públicas (`PUBLIC_WHATSAPP_NUMBER`, `PUBLIC_PHONE`,
  `PUBLIC_SITE_URL`). Las claves de la tienda (`ADMIN_PASSWORD`, `SESSION_SECRET`) viven en Cloudflare,
  nunca en el código.

---

## 11. Errores corregidos (selección)

Problemas detectados en el camino y cómo quedaron resueltos:

1. **Menú ilegible en modo claro:** al pasar el menú a blanco, las letras blancas y verde claro no se
   veían. Ahora el menú y la barra superior se ven iguales en modo claro y oscuro (dic. 2026).
2. **Scroll con lag en celular:** el desenfoque (`backdrop-blur`) de las barras y el fondo fijo del tema
   claro hacían lento el desplazamiento. Se quitó el desenfoque en celular y el fondo pasó a una capa
   propia (dic. 2026).
3. **Botones de Instagram y Google desordenados:** en el home iban en la barra y en el resto de las
   páginas eran flotantes. Ahora van en la barra superior de todas las páginas, igual en todo el sitio (dic. 2026).
4. **PageSpeed bajo en móvil:** el mapa de comunas y el catálogo cargaban de entrada. Ahora se cargan al
   acercarse a la pantalla y las imágenes tienen versiones livianas con `srcset`; accesibilidad 100 (dic. 2026).
5. **Fotos repetidas en las fichas:** a veces llegaban fotos duplicadas. La skill ahora las detecta por
   miniatura y publica solo las únicas (nov.–dic. 2026).
6. **Patentes y datos visibles en fotos:** se difuminan las patentes (también las grabadas en los vidrios
   y las reflejadas en espejos), permisos, stickers, códigos de barras y números de casa (oct.–dic. 2026).
7. **Modelo mal identificado:** la ficha "Suzuki" se renombró a Suzuki Celerio, con redirección 301 desde
   la URL anterior para no perder visitas (dic. 2026).
8. **Seguridad del sitio:** se escapó la búsqueda de comunas, se validó el hash de la galería, se sacó el
   `.env` del repositorio y se agregaron headers de seguridad (HSTS, nosniff, anti-clickjacking) y SRI
   en Leaflet (nov. 2026).
9. **Tienda antigua con panel y APIs dentro del sitio:** se eliminaron `/admin`, `functions/` y las
   conexiones a D1/R2 del sitio. La tienda pasó a tienda.optimuscars.cl y `/tienda` redirige con 301 (nov. 2026).
10. **Canonical inconsistente:** se normalizó la URL canónica con barra final en canonical, `og:url`,
    migas y sitemap (nov. 2026).
11. **Mapa de comunas sin fondo:** CARTO dejó de funcionar sin API key; se cambió a OpenStreetMap (oct. 2026).
12. **Enlaces rotos e imágenes pesadas:** se corrigieron los enlaces rotos de `/auto`, se comprimieron 6
    imágenes de más de 300 KB y quedó un solo H1 en el inicio (oct.–nov. 2026).
13. **Sitemap incompleto:** se corrigieron rutas y se agregaron las fotos de servicios, vidrios, AC,
    marcas, fichas, la tienda y los videos (sep.–dic. 2026).
14. **Deploy automático fallando:** faltaba `pages_build_output_dir` en `wrangler.toml` para que
    Cloudflare Pages publicara solo (jul. 2026).
15. **Contenido duplicado y fuera de lugar:** se eliminó la sección de láminas duplicada del inicio, la
    galería de aire acondicionado dejó de mostrar fotos de parabrisas y se quitaron los compresores del
    servicio de AC para enfocarlo en la recarga de gas (jul.–nov. 2026).
16. **Archivo con espacio en el nombre** que rompía una imagen; se renombró (sep. 2026).

---

## 12. Historial de versiones

Cada cambio se publica con un PR en GitHub (64 fusiones a `main` hasta diciembre de 2026). El detalle de
cada cambio está en "Últimos cambios" de [`optimus-cars/README.md`](optimus-cars/README.md) y en el
historial de commits.

| Período | Hitos principales |
|---|---|
| **Jul. 2026** | Primera versión (16-07): Astro + Tailwind en Cloudflare Pages, servicios, comunas con buscador y mapa Leaflet, FAQ, láminas de seguridad como servicio principal, deploy automático. |
| **Ago. 2026** | Servicio a domicilio con galería, vehículos, mapa y modal de agendamiento; sitemap con prioridades (120 páginas). |
| **Sep. 2026** | Vidrios y parabrisas, aire acondicionado y calefacción, banners, carrusel de marcas, redirección de recargadeaireacondicionado.cl; SEO con metas, fragmentos enriquecidos, manifest y 404. |
| **Oct. 2026** | Nuestros Trabajos (fichas de vehículos), skill `fichas-vehiculos`, publicaciones para Google, mapa con OpenStreetMap, extracción de humedad, galería de videos. |
| **Nov. 2026** | Tienda mudada a tienda.optimuscars.cl (D1 `citas` + R2 `optimus`), seguridad, blog de trabajos, SEO + GEO para IA (`entidad.ts`, `llms.txt`), tema claro/oscuro, afiches, landings B2B, canonical con barra final, fichas a domicilio (Maipú, Pudahuel, Puente Alto). |
| **Dic. 2026** | PageSpeed móvil, barra superior de 60 px, Instagram y Google en la barra, menú legible en modo claro, 9 servicios electromecánicos y Seguridad Automotriz, categoría Instalación de accesorios, 8 fichas nuevas (hasta 29), video del Hyundai i10, juego "Lava el auto" y este README principal. |

---

Sitio web desarrollado por [makeseo.app](https://makeseo.app).
