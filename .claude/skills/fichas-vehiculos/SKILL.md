---
name: fichas-vehiculos
description: "Fichas vehículos — agrega un vehículo trabajado por Optimus Cars a la sección Nuestros Trabajos (fotos con nombre SEO + comuna, categoría de servicio obligatoria, ficha propia, Index, galería por categoría, sitemap, llms.txt y README). Usar cuando el usuario envíe fotos y datos de un vehículo al que se le hizo un trabajo en el taller o a domicilio."
---

# Fichas vehículos

Cada vehículo que el usuario envía (fotos + "MARCA MODELO VERSIÓN – servicio") se publica en
**Nuestros Trabajos**. Todo sale de un solo archivo de datos: `optimus-cars/src/data/trabajos.ts`.
Al agregar un objeto ahí se generan solos: la ficha `/nuestros-trabajos/<slug>`, la tarjeta en
`/nuestros-trabajos` (con filtro por categoría de servicio), la tarjeta grande del home (sección
`#nuestros-trabajos`, muestra los 6 primeros, y la portada va primera en la grilla de fotos), la
categoría "Nuestros Trabajos" de `/galeria`, **la categoría de servicio del vehículo en `/galeria`
y en la galería de la página del servicio** (fotos primero), el sitemap con las fotos y las migas.

**Siempre** se asigna una categoría de servicio (campo `categoria`, obligatorio). Ver paso 3.

## 1. Datos que hacen falta

- Vehículo completo (marca, modelo, versión) y servicio realizado.
- **Modalidad**: `taller` o `domicilio`. **Comuna** donde se hizo.
  - Si las fotos muestran el taller (logo Optimus en la pared, techo con luces hexagonales), es
    `taller` y la comuna es **Santiago** (Eduardo Matte 1998). Igual confirmarlo con el usuario.
  - Si es a domicilio y no dice la comuna, preguntarla: va en el nombre de cada foto.
- Ejemplos ya publicados: Jeep Wrangler Unlimited Rubicon 4x4 (láminas de seguridad
  polarizadas, en taller, Santiago, 8 fotos) y Kia Rio 5 (láminas de seguridad polarizadas,
  a domicilio, Conchalí, 5 fotos con patentes difuminadas).

## 2. Fotos

0. **Sacar las repetidas.** El usuario a veces envía la misma foto dos veces (por ejemplo, 20
   imágenes donde la segunda mitad repite la primera). Antes de convertir, comparar con
   `md5sum <fotos>` y agrupar por hash. Ojo: si el chat recomprimió las fotos, las repetidas
   tienen md5 distinto; por eso además comparar en miniatura (reducir a 16×16 en grises con PIL y
   medir la diferencia media de píxeles: < 12 = misma foto) y confirmar en la hoja de contactos.
   Quedarse con una sola de cada grupo. **Nunca publicar repetidas**
   y avisarle al usuario cuántas eran únicas.
1. Mirar cada foto (armar una hoja de contactos con PIL y revisarla) para nombrarla según lo que
   realmente muestra: vehículo terminado, vista frontal, detalle de puerta, desarme, corte de
   lámina, aplicación, etc. No inventar lo que no se ve.
2. Nombre SEO: minúsculas, sin tildes ni ñ, palabras clave separadas con guiones y **la comuna al
   final**. Ej.: `instalacion-laminas-seguridad-polarizadas-jeep-wrangler-unlimited-rubicon-santiago`.
   Nombres distintos por foto (no `-1`, `-2`): describir la escena.
3. Convertir (corrige orientación EXIF, máx. 1200 px, WebP calidad 80):
   ```bash
   cd optimus-cars
   python3 -I scripts/foto-trabajo.py <origen.jpg> <nombre-seo-comuna> [<origen2.jpg> <nombre2> ...]
   ```
   Queda en `public/imagen/trabajos/<nombre>.webp`.
4. **Patentes, seriales y datos personales:** si en alguna foto aparece una patente/placa/matrícula
   (del cliente o de otro auto, también la grabada en los vidrios o en papel), un número de serie o
   VIN (etiquetas de puerta o pilar, marcas del vidrio, etiquetas de asientos, stickers u órdenes de
   trabajo pegadas), el número de la casa del cliente (trabajos a domicilio) o un nombre en
   pantalla, aunque no se alcance a leer bien (en fotos de interior revisar el
   parabrisas, el pilar de la puerta y la parte trasera de los asientos), difuminarlo
   en el WebP ya convertido (pixelado + desenfoque con PIL sobre el recuadro) y revisar un recorte
   ampliado para confirmar que no se lee. Avisarle al usuario que se difuminó.
   - En Chile la patente va **grabada en todos los vidrios** (4 letras + 2 números, ej. `ABCD12`,
     en una esquina de cada vidrio lateral, la luneta y el parabrisas): buscarla en cada foto.
   - A domicilio, revisar también la casa del cliente: número de casa (también los vecinos),
     letreros de alarma y patentes de otros autos estacionados en la calle.
5. La primera foto del arreglo es la portada: usar la del vehículo terminado de cuerpo entero (en
   trabajos de interior, la foto del resultado terminado). Después, el antes y el proceso.

## 3. Datos en `src/data/trabajos.ts`

Agregar el objeto **al inicio** del arreglo `trabajos` (el más nuevo primero):

```ts
{
  slug: 'marca-modelo-version-servicio-comuna',   // único, mismo estilo que los nombres de foto
  vehiculo: 'Marca Modelo Versión',
  marca: 'Marca',
  modelo: 'Modelo Versión',
  servicio: 'Servicio realizado',
  servicioUrl: '/laminas-de-seguridad',          // ruta real de un servicio existente (src/data/servicios.ts)
  categoria: 'laminas',                           // OBLIGATORIO: clave de CATEGORIAS_TRABAJO (ver abajo)
  modalidad: 'taller',                            // o 'domicilio'
  comuna: 'Santiago',
  resumen: '1–2 frases (70–160 caracteres): se usa como meta description y en las tarjetas.',
  descripcion: ['Párrafo 1…', 'Párrafo 2…'],     // solo lo que muestran las fotos o dijo el usuario
  detalles: ['Punto 1', 'Punto 2', '…', 'Trabajo realizado en taller · Santiago'],
  fotos: [{ src: '/imagen/trabajos/<nombre>.webp', alt: 'Descripción de la foto con vehículo y comuna' }, …],
},
```

- `alt` en español natural, con vehículo, acción y comuna.
- No inventar marcas de lámina, garantías ni precios que el usuario no haya dado.
- **Antes y después (opcional, cuando el usuario lo pida):** agregar `antesDespues: [{ titulo: 'Piso del copiloto', antes: { src, alt }, despues: { src, alt } }, …]`.
  La ficha muestra la sección "Antes y después" con un deslizador por par (encima de los videos).
  Cada par debe ser la **misma zona y un ángulo parecido**; las fotos pueden repetirse en `fotos`.
  Alt con "Antes:" / "Después:" al inicio. Ejemplo: Fiat Fullback (limpieza de tapiz, 3 pares).

**Categoría de servicio (`categoria`, obligatoria).** Es la clave de `CATEGORIAS_TRABAJO` en
`trabajos.ts`, que coincide con el slug de la categoría de la Galería:

| Clave | Categoría | Para trabajos de… |
|---|---|---|
| `laminas` | Láminas de seguridad y polarizado | láminas, polarizado |
| `vinilos` | Wrapping y vinilos | wrapping, vinilos, gráficas personalizadas, PPF de color |
| `pulidos` | Pulido y sellado cerámico | pulido, corrección de pintura, cerámico |
| `autolavado` | Autolavado y detailing | lavado, detailing, interior |
| `scaliper` | Pintura de llantas y calipers | llantas, calipers |
| `pintura` | Desabolladura y pintura | desabolladura, pintura de piezas |
| `calefaccionsantiago` | Aire acondicionado | carga de gas, calefacción |
| `vidriosparabrisas` | Vidrios y parabrisas | parabrisas, vidrios |
| `focos` | Ópticos y focos | cambio de ópticos, pulido o restauración de focos |
| `humedad` | Extracción de humedad | humedad bajo la alfombra, secado de alfombra |
| `accesorios` | Instalación de accesorios | pisaderas, defensas, barras y otros accesorios (sin landing propia: `servicioUrl` a la tienda en línea) |

Si el servicio (`servicioUrl`) no tiene categoría propia en la Galería (ej. `/limpieza-de-tapiz`,
`/estetica-interior`, `/detailing`), su página igual muestra las fotos del trabajo: `[servicio].astro`
usa las fotos de los trabajos cuyo `servicioUrl` apunta a ese servicio.

Si un trabajo junta dos servicios, usar la categoría del servicio principal (el del campo
`servicio`). Si no calza ninguna, preguntar al usuario antes de inventar una categoría nueva; una
categoría nueva se agrega en `CATEGORIAS_TRABAJO` **y** en `src/data/galeria.ts` con el mismo slug.
Ejemplos: Jeep Wrangler y Kia Rio 5 → `laminas`; Suzuki Jimny 2026 (gráficas personalizadas) → `vinilos`;
BMW 218 2022 (cambio de parabrisas) → `vidriosparabrisas`; Exeed LX 2023 (cambio de óptico) → `focos`;
Hyundai Tucson (limpieza de tapicería, `servicioUrl: '/limpieza-de-tapiz'`) → `autolavado`;
Jeep Wrangler Rubicon (vinilo protector en zócalo interior, `servicioUrl: '/wrapping'`) → `vinilos`;
Hyundai i20 2027 (láminas de seguridad 8 micras, a domicilio, Maipú) → `laminas`;
GWM Wingle 7 (pisaderas laterales de aluminio, `servicioUrl: 'https://tienda.optimuscars.cl/?cat=pisaderas'`) → `accesorios`.
Si el usuario no da el año del vehículo, publicar sin año y avisarle para que lo complete.
Al crear una categoría nueva, sumar también su slug en los mapas de rutas de `[servicio].astro`
(`galeriaSlugMap`), `sitemap.xml.ts` (`galeriaToPath`), `servicio-a-domicilio.astro` y `comunas/[comuna].astro`.

## 4. Lo que hay que actualizar a mano

- `optimus-cars/public/llms.txt`: una línea bajo "## Nuestros Trabajos" con el enlace a la ficha.
- `optimus-cars/README.md`: "Últimos cambios", sección "Nuestros Trabajos" → "Vehículos publicados",
  la lista de "Publicaciones en Google" que faltan, y las cifras de páginas y URLs del sitemap en
  todos los lugares donde aparecen (`grep -n "páginas\|URLs\|fichas)" README.md`; verificarlas con
  el build, no estimarlas).

## 5. Videos (galería /videos)

Cuando el usuario envía un **video** (de un vehículo ya publicado o de otro trabajo):

1. Mirar el video (`ffmpeg -i video.mp4 -vf "fps=1/2,scale=200:-1,tile=8x1" -frames:v 1 hoja.jpg`)
   para saber qué muestra y elegir el segundo de la portada. Si se lee una patente o un dato
   personal, avisar al usuario antes de publicar (en video no se difumina automáticamente).
2. Nombre SEO igual que las fotos (palabras clave con guiones, comuna al final). Optimizar:
   ```bash
   cd optimus-cars
   bash scripts/video-trabajo.sh <video.mp4> <nombre-seo-comuna> <segundo_portada>
   ```
   Deja `public/videos/<nombre>.mp4` (H.264 ≤720 px, 30 fps, faststart) y `<nombre>.webp` (portada).
3. Agregar el objeto **al inicio** de `videos` en `src/data/videos.ts`: `slug` (= nombre del
   archivo), `titulo`, `descripcion` (solo lo que se ve), `categoria` (misma clave que en
   trabajos), `trabajo` (slug de la ficha, si corresponde), `duracion` (segundos, redondeado hacia
   arriba), `fecha` (AAAA-MM-DD) y `vertical`.
4. Se generan solos: la tarjeta en `/videos` (con filtro por categoría), la sección "Video del
   trabajo" en la ficha, el enlace "Videos (N)" en `/galeria`, el schema `VideoObject` y las
   etiquetas `<video:video>` del sitemap. Sumar la línea en `llms.txt` si es un video nuevo de
   un trabajo sin ficha, y actualizar README (cifras del build).

**Buscador del home:** los servicios nuevos aparecen solos en el buscador (`src/data/buscador.ts`).
Si se crea un servicio o una categoría nueva, sumar en `sinonimos` las palabras con que la gente
describiría el problema (ej. "olor a humedad", "vidrio trizado").

## 5b. Blog de trabajos realizados (opcional)

Si el trabajo da para contarlo paso a paso, se puede sumar un artículo en `src/data/blog.ts`
(ver la sección "Blog de trabajos realizados" del README): `foto('slug-de-la-ficha', índice)` para las
fotos, `trabajos: ['slug-de-la-ficha']` para que la ficha enlace al artículo y `servicio` con el slug
de la landing. Solo lo que muestran las fotos o dice la ficha; `metaTitle` con "| Optimus Cars" y
máximo 60 caracteres. Sumar la línea en `public/llms.txt`.

## 6. Verificar antes de subir

```bash
cd optimus-cars && npm run build          # +1 página por vehículo
grep -c "<url>" dist/sitemap.xml          # +1 URL por vehículo
```
- Revisar en Playwright (390 px y 1366 px) la ficha nueva, `/nuestros-trabajos` (y su filtro de
  categoría), el home (tarjeta grande visible en `#nuestros-trabajos`), `/galeria` (fotos en
  "Nuestros Trabajos" **y** en la pestaña de su categoría de servicio) y la página del servicio:
  sin scroll horizontal, fotos correctas y visor funcionando.
- Commit en español con el trailer de sesión, push a la rama de trabajo y PR a `main`.
  Fusionar solo cuando el usuario lo pida ("fusiona en main").
