---
name: fichas-vehiculos
description: "Fichas vehículos — agrega un vehículo trabajado por Optimus Cars a la sección Nuestros Trabajos (fotos con nombre SEO + comuna, ficha propia, Index, galería, sitemap, llms.txt y README). Usar cuando el usuario envíe fotos y datos de un vehículo al que se le hizo un trabajo en el taller o a domicilio."
---

# Fichas vehículos

Cada vehículo que el usuario envía (fotos + "MARCA MODELO VERSIÓN – servicio") se publica en
**Nuestros Trabajos**. Todo sale de un solo archivo de datos: `optimus-cars/src/data/trabajos.ts`.
Al agregar un objeto ahí se generan solos: la ficha `/nuestros-trabajos/<slug>`, la tarjeta en
`/nuestros-trabajos`, la tarjeta del home (sección `#nuestros-trabajos`, muestra los 3 primeros),
la categoría "Nuestros Trabajos" de `/galeria`, el sitemap con las fotos y las migas de pan.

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
4. **Patentes:** si en alguna foto se lee una patente (del cliente o de otro auto), difuminarla
   en el WebP ya convertido (pixelado + desenfoque con PIL sobre el recuadro) y revisar un recorte
   ampliado para confirmar que no se lee. Avisarle al usuario que se difuminó.
5. La primera foto del arreglo es la portada: usar la del vehículo terminado de cuerpo entero.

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

## 4. Lo que hay que actualizar a mano

- `optimus-cars/public/llms.txt`: una línea bajo "## Nuestros Trabajos" con el enlace a la ficha.
- `optimus-cars/README.md`, sección "Nuestros Trabajos" → "Vehículos publicados", y las cifras
  de páginas y URLs del sitemap (verificarlas con el build, no estimarlas).

## 5. Verificar antes de subir

```bash
cd optimus-cars && npm run build          # +1 página por vehículo
grep -c "<url>" dist/sitemap.xml          # +1 URL por vehículo
```
- Revisar en Playwright (390 px y 1366 px) la ficha nueva, `/nuestros-trabajos`, el home y
  `/galeria`: sin scroll horizontal, fotos correctas y visor funcionando.
- Commit en español con el trailer de sesión, push a la rama de trabajo y PR a `main`.
  Fusionar solo cuando el usuario lo pida ("fusiona en main").
