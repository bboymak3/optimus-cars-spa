-- ============================================================
-- Optimus Cars SPA - Cloudflare D1 Database Schema
-- D1 Database ID: 38dd85ba-03dc-4937-af19-4d1c41a18f27
-- Todas las tablas usan prefijo "optimus-" para identificación.
-- 
-- NOTAS FUTURAS:
-- - R2 Bucket para imágenes: ID 6fc12c9a89723c0039cf189380c0b02f
--   Carpeta dentro del bucket: usar prefijo "optimus-cars/"
--   Ruta ejemplo: r2://optimus-cars/vehiculos/chevrolet/sail-01.webp
-- ============================================================

CREATE TABLE IF NOT EXISTS optimus_contactos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT,
  telefono TEXT,
  email TEXT,
  servicio_slug TEXT,
  comuna TEXT,
  vehiculo TEXT,
  mensaje TEXT,
  fuente TEXT DEFAULT 'web',
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS optimus_cotizaciones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  contacto_id INTEGER REFERENCES optimus_contactos(id),
  servicio_slug TEXT NOT NULL,
  vehiculo_marca TEXT,
  vehiculo_modelo TEXT,
  estado TEXT DEFAULT 'pendiente',
  monto_estimado INTEGER,
  observaciones TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS optimus_servicios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  precio_base INTEGER,
  duracion_minutos INTEGER,
  activo INTEGER DEFAULT 1,
  orden INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS optimus_galeria (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  servicio_slug TEXT REFERENCES optimus_servicios(slug),
  vehiculo_marca TEXT,
  vehiculo_modelo TEXT,
  titulo TEXT,
  descripcion TEXT,
  r2_key TEXT NOT NULL,
  url_publica TEXT,
  orden INTEGER DEFAULT 0,
  activo INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS optimus_resenas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  google_id TEXT UNIQUE,
  autor TEXT NOT NULL,
  texto TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  vehiculo TEXT,
  servicio_slug TEXT,
  fecha TEXT,
  respuesta_negocio TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS optimus_vehiculos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  marca TEXT NOT NULL,
  modelo TEXT NOT NULL,
  anio INTEGER,
  patente TEXT,
  color TEXT,
  cliente_id INTEGER REFERENCES optimus_contactos(id),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS optimus_historial (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  vehiculo_id INTEGER REFERENCES optimus_vehiculos(id),
  servicio_slug TEXT REFERENCES optimus_servicios(slug),
  cotizacion_id INTEGER REFERENCES optimus_cotizaciones(id),
  fecha_servicio TEXT,
  observaciones TEXT,
  costo_final INTEGER,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_optimus_contactos_servicio ON optimus_contactos(servicio_slug);
CREATE INDEX IF NOT EXISTS idx_optimus_contactos_fecha ON optimus_contactos(created_at);
CREATE INDEX IF NOT EXISTS idx_optimus_cotizaciones_estado ON optimus_cotizaciones(estado);
CREATE INDEX IF NOT EXISTS idx_optimus_galeria_servicio ON optimus_galeria(servicio_slug);
CREATE INDEX IF NOT EXISTS idx_optimus_resenas_servicio ON optimus_resenas(servicio_slug);
CREATE INDEX IF NOT EXISTS idx_optimus_vehiculos_marca ON optimus_vehiculos(marca);
CREATE INDEX IF NOT EXISTS idx_optimus_historial_vehiculo ON optimus_historial(vehiculo_id);