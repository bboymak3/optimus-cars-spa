#!/usr/bin/env python3
"""Fix accented characters in the prepended descriptions."""

FILE = "/home/z/my-project/optimus-cars/src/data/servicios.ts"

REPLACEMENTS = {
    "vehiculos de alta gama": "vehículos de alta gama",
    "limpieza tecnica": "limpieza técnica",
    "habitaculo y maletera": "habitáculo y maletera",
    "aplicacion de acondicionador de plasticos con terminacion premium": "aplicación de acondicionador de plásticos con terminación premium",
    "Estetica automotriz detallada. Limpieza tecnica del vano motor (remocion de grasa": "Estética automotriz detallada. Limpieza técnica del vano motor (remoción de grasa",
    "y detallado minucioso": "y detallado minucioso",
    "Instalacion de laminas de seguridad de alto micraje para proteccion contra impactos y robos, con filtrado UV. Servicio certificado con hasta 10 anos de garantia conforme a las normativas vigentes": "Instalación de láminas de seguridad de alto micraje para protección contra impactos y robos, con filtrado UV. Servicio certificado con hasta 10 años de garantía conforme a las normativas vigentes",
    "Instalacion premium de vinilo de alta calidad (revestimiento completo o parcial) para cambiar el color del vehiculo o proteger la pintura original, con acabados mate, satinado o brillante": "Instalación premium de vinilo de alta calidad (revestimiento completo o parcial) para cambiar el color del vehículo o proteger la pintura original, con acabados mate, satinado o brillante",
    "Correccion de pintura profesional para eliminar micro-rayas (swirls) y restaurar el brillo original. Aplicacion de sellado ceramico de alta gama para una proteccion hidrofobica prolongada contra rayos UV y agentes quimicos": "Corrección de pintura profesional para eliminar micro-rayas (swirls) y restaurar el brillo original. Aplicación de sellado cerámico de alta gama para una protección hidrofóbica prolongada contra rayos UV y agentes químicos",
    "Sanitizado y lavado profundo interior de asientos (tela o cuero), alfombras, techos y paneles de puertas. Eliminacion de manchas dificiles, olores y reacondicionamiento completo del habitaculo con productos de grado profesional": "Sanitizado y lavado profundo interior de asientos (tela o cuero), alfombras, techos y paneles de puertas. Eliminación de manchas difíciles, olores y reacondicionamiento completo del habitáculo con productos de grado profesional",
    "Tratamiento de restauracion para focos y opticas amarillentas u opacas debido al sol. Devuelve la transparencia original del policarbonato, mejorando radicalmente la estetica y la potencia luminica nocturna": "Tratamiento de restauración para focos y ópticas amarillentas u opacas debido al sol. Devuelve la transparencia original del policarbonato, mejorando radicalmente la estética y la potencia lumínica nocturna",
    "Personalizacion y restauracion estetica de llantas de aleacion y calipers de freno. Remocion de imperfecciones, aplicacion de pintura automotriz de alta resistencia y acabados personalizados": "Personalización y restauración estética de llantas de aleación y calipers de freno. Remoción de imperfecciones, aplicación de pintura automotriz de alta resistencia y acabados personalizados",
    "Instalacion y sustitucion de parabrisas, lunetas y vidrios laterales danados o trizados. Trabajamos con sellantes de alta resistencia que garantizan la hermeticidad y seguridad estructural del automovil": "Instalación y sustitución de parabrisas, lunetas y vidrios laterales dañados o trizados. Trabajamos con sellantes de alta resistencia que garantizan la hermeticidad y seguridad estructural del automóvil",
    "Diagnostico de fugas, reparacion de compresores, mantenimiento del sistema de climatizacion automotriz y recarga de gas refrigerante para mantener la temperatura ideal del habitaculo": "Diagnóstico de fugas, reparación de compresores, mantenimiento del sistema de climatización automotriz y recarga de gas refrigerante para mantener la temperatura ideal del habitáculo",
    "Integracion tecnica de pantallas y paneles LED informaticos o publicitarios en vehiculos comerciales y de transporte, optimizando el cableado y la sujecion estetica": "Integración técnica de pantallas y paneles LED informáticos o publicitarios en vehículos comerciales y de transporte, optimizando el cableado y la sujeción estética",
    "Servicio tecnico integral para la correccion de abolladuras menores, cuadratura de piezas exteriores y retoques de pintura localizada (carroceria) para devolverle al auto su aspecto impecable de concesionario": "Servicio técnico integral para la corrección de abolladuras menores, cuadratura de piezas exteriores y retoques de pintura localizada (carrocería) para devolverle al auto su aspecto impecable de concesionario",
}

with open(FILE, 'r', encoding='utf-8') as f:
    content = f.read()

for old, new in REPLACEMENTS.items():
    if old in content:
        content = content.replace(old, new, 1)
        print(f"Fixed: {old[:50]}...")
    else:
        print(f"NOT FOUND: {old[:50]}...")

with open(FILE, 'w', encoding='utf-8') as f:
    f.write(content)

print("\nDone!")