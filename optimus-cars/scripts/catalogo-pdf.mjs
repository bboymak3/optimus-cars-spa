#!/usr/bin/env node
// Genera el catálogo PDF descargable de todos los productos de la tienda (tienda.optimuscars.cl):
//   public/productos-optimuscars-santiago-los-mejores-del-mercado.pdf
// 12 productos por hoja A4 (3 × 4), agrupados por categoría, con foto, nombre, código, precio y enlace a su ficha.
//
// Uso (desde optimus-cars/):
//   node scripts/catalogo-pdf.mjs
// Antes, para traer los productos y precios vigentes de la tienda:
//   node scripts/catalogo-tienda.mjs
//
// Fotos: primero las de fotos.optimuscars.cl (las de la tienda); si no se alcanzan, copias locales:
//   - TIENDA_IMG_DIR (por defecto ../../tiendaoptimus/site/img/<id>/1.webp, repositorio de la tienda)
//   - public/imagen/tienda/fotos/<archivo> (fotos de los Pisos Calce Perfecto 5D)
//   - foto genérica de los pisos 5D
// Requiere sharp (dependencia del proyecto) y Playwright con Chromium.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NOMBRE = 'productos-optimuscars-santiago-los-mejores-del-mercado';
const SALIDA = path.join(ROOT, 'public', `${NOMBRE}.pdf`);
const TIENDA_IMG_DIR = process.env.TIENDA_IMG_DIR || path.resolve(ROOT, '..', '..', 'tiendaoptimus', 'site', 'img');
const FOTOS_LOCALES = path.join(ROOT, 'public', 'imagen', 'tienda', 'fotos');
const FOTO_GENERICA = path.join(ROOT, 'public', 'imagen', 'productos', 'pisos-calce-perfecto-5d-ultra-optimuscars.webp');
const LOGO = path.join(ROOT, 'public', 'imagen', 'banner', 'logo.png');
const WHATSAPP = '+56 9 4539 8710';

const catalogo = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'catalogo-tienda.json'), 'utf8'));

// Nombres de categoría con tildes
const NOMBRES_CAT = {
  'pisos-calce-perfecto-5d': 'Pisos Calce Perfecto 5D',
  'protectores-de-cabina': 'Protectores de Cabina',
  'sistemas-de-seguridad': 'Sistemas de Seguridad',
  equipamiento: 'Equipamiento 4x4 y Camionetas',
  'sistemas-de-audio': 'Sistemas de Audio',
  iluminacion: 'Iluminación',
  'accesorios-automotrices': 'Accesorios Automotrices',
  'sistemas-video': 'Sistemas de Video',
  'cubre-pick-up': 'Cubre Pick-up',
  defensas: 'Defensas',
  minero: 'Kit Minero',
  otros: 'Otros Productos',
  pisaderas: 'Pisaderas',
  'tapas-plegables': 'Tapas Plegables',
  'tapa-retractil': 'Tapa Retráctil',
};

const clp = (n) => (n == null ? 'Precio a consultar' : new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(n));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

async function bajar(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (r.ok) return Buffer.from(await r.arrayBuffer());
  } catch {}
  return null;
}

let remotas = 0, locales = 0, genericas = 0;
async function fotoDe(p) {
  for (const url of p.fotos || []) {
    const b = await bajar(url);
    if (b) { remotas++; return b; }
  }
  const candidatos = [
    path.join(TIENDA_IMG_DIR, p.id, '1.webp'),
    ...(p.fotos || []).map((u) => path.join(FOTOS_LOCALES, u.split('/').pop())),
  ];
  for (const c of candidatos) if (fs.existsSync(c)) { locales++; return fs.readFileSync(c); }
  genericas++;
  return fs.readFileSync(FOTO_GENERICA);
}

async function aDataUri(buf, lado = 420) {
  const jpg = await sharp(buf).rotate().resize(lado, lado, { fit: 'contain', background: '#ffffff' }).flatten({ background: '#ffffff' }).jpeg({ quality: 74, mozjpeg: true }).toBuffer();
  return `data:image/jpeg;base64,${jpg.toString('base64')}`;
}

// Orden: categorías como en la tienda; dentro de cada una, como en el catálogo
const orden = catalogo.categorias.map((c) => c.id);
const grupos = orden
  .map((id) => ({ id, nombre: NOMBRES_CAT[id] || id, productos: catalogo.productos.filter((p) => p.categoria === id) }))
  .filter((g) => g.productos.length);
const sinCat = catalogo.productos.filter((p) => !orden.includes(p.categoria));
if (sinCat.length) grupos.push({ id: 'otros-sin-categoria', nombre: 'Otros Productos', productos: sinCat });

console.log(`Procesando ${catalogo.productos.length} productos en ${grupos.length} categorías…`);
for (const g of grupos) for (const p of g.productos) p._foto = await aDataUri(await fotoDe(p));
const logo = fs.existsSync(LOGO) ? `data:image/png;base64,${(await sharp(LOGO).resize(160).png().toBuffer()).toString('base64')}` : '';

const fechaCat = new Date(`${catalogo.generado}T12:00:00`).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });

const tarjeta = (p) => `
  <a class="card" href="${esc(p.url)}">
    <div class="foto"><img src="${p._foto}" alt="${esc(p.nombre)}"></div>
    <div class="info">
      <p class="nombre">${esc(p.nombre)}</p>
      <p class="codigo">Código: ${esc(p.codigo || p.id)}</p>
      <p class="precio${p.precio == null ? ' consultar' : ''}">${clp(p.precio)}</p>
    </div>
  </a>`;

const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><title>Productos Optimus Cars Santiago – Los mejores del mercado</title>
<style>
  @page { size: A4; margin: 12mm 10mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #1c1c1c; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .portada { background: #0a0a0a; color: #fff; border-radius: 10px; padding: 14px 18px; display: flex; align-items: center; gap: 16px; margin-bottom: 6mm; }
  .portada img { width: 64px; height: 64px; border-radius: 50%; }
  .portada h1 { margin: 0; font-size: 21px; line-height: 1.15; }
  .portada h1 span { color: #ccff00; }
  .portada p { margin: 4px 0 0; font-size: 10.5px; color: #d4d4d4; }
  .portada .contacto { margin-left: auto; text-align: right; font-size: 10.5px; line-height: 1.5; white-space: nowrap; }
  .portada .contacto b { color: #ccff00; }
  .categoria { break-before: auto; }
  h2 { font-size: 15px; margin: 0 0 3mm; padding: 5px 10px; background: #0a0a0a; color: #ccff00; border-radius: 6px; break-after: avoid; }
  h2 small { color: #bdbdbd; font-weight: 400; font-size: 11px; }
  .grilla { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.2mm; margin-bottom: 5mm; }
  .card { display: block; height: 61mm; border: 1px solid #e3e3e3; border-radius: 8px; overflow: hidden; text-decoration: none; color: inherit; break-inside: avoid; background: #fff; }
  .foto { height: 39mm; background: #fff; display: flex; align-items: center; justify-content: center; border-bottom: 1px solid #efefef; }
  .foto img { max-width: 100%; max-height: 100%; object-fit: contain; }
  .info { padding: 2mm 3mm; }
  .nombre { margin: 0; font-size: 10.5px; font-weight: 700; line-height: 1.25; height: 2.5em; overflow: hidden; }
  .codigo { margin: 1mm 0 0; font-size: 8px; color: #8a8a8a; }
  .precio { margin: 1mm 0 0; font-size: 13px; font-weight: 800; color: #3d7d0a; }
  .precio.consultar { font-size: 10.5px; color: #555; }
  .nota { font-size: 9px; color: #666; margin: 0 0 5mm; }
</style></head>
<body>
  <header class="portada">
    ${logo ? `<img src="${logo}" alt="Optimus Cars SPA">` : ''}
    <div>
      <h1>Productos Optimus Cars Santiago<br><span>Los mejores del mercado</span></h1>
      <p>${catalogo.productos.length} productos: Pisos Calce Perfecto 5D, protectores de cabina, equipamiento 4x4, audio, seguridad y más.</p>
    </div>
    <div class="contacto">
      <b>tienda.optimuscars.cl</b><br>WhatsApp ${WHATSAPP}<br>Eduardo Matte 1998, Santiago
    </div>
  </header>
  <p class="nota">Toca cualquier producto para ver su ficha y comprarlo en tienda.optimuscars.cl. Precios en pesos chilenos, referenciales al ${fechaCat} y sujetos a cambio: el precio vigente es el de la tienda. Instalación en nuestro taller de Santiago y despacho a todo Chile.</p>
  ${grupos.map((g) => `
  <section class="categoria">
    <h2>${esc(g.nombre)} <small>(${g.productos.length} productos)</small></h2>
    <div class="grilla">${g.productos.map(tarjeta).join('')}</div>
  </section>`).join('')}
</body></html>`;

// Playwright: dependencia local o instalación global
async function cargarPlaywright() {
  try { return await import('playwright'); } catch {}
  const global = execSync('npm root -g').toString().trim();
  const require = createRequire(import.meta.url);
  return require(path.join(global, 'playwright'));
}
const { chromium } = await cargarPlaywright();
const exe = fs.existsSync('/opt/pw-browsers/chromium') ? { executablePath: '/opt/pw-browsers/chromium' } : {};
const navegador = await chromium.launch(exe);
const pagina = await navegador.newPage();
await pagina.setContent(html, { waitUntil: 'load' });
await pagina.pdf({
  path: SALIDA,
  format: 'A4',
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: `<div style="width:100%;font-size:8px;color:#777;padding:0 10mm;display:flex;justify-content:space-between;font-family:Arial,sans-serif;">
    <span>Optimus Cars SPA · tienda.optimuscars.cl · WhatsApp ${WHATSAPP}</span>
    <span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span></div>`,
  margin: { top: '12mm', bottom: '14mm', left: '10mm', right: '10mm' },
});
await navegador.close();
console.log(`Fotos: ${remotas} de fotos.optimuscars.cl, ${locales} locales, ${genericas} genéricas`);
console.log(`Listo: ${path.relative(ROOT, SALIDA)} (${Math.round(fs.statSync(SALIDA).size / 1024)} KB)`);
