#!/usr/bin/env python3
"""
Update servicios.ts with explicit service descriptions from the business owner.
Maps 13 user-provided service descriptions to existing service slugs.
Excludes services #9 (Mecanica ligera) and #10 (Cambio de pastillas).
"""

import re

FILE_PATH = "/home/z/my-project/optimus-cars/src/data/servicios.ts"

# Mapping: slug -> (new_tagline, explicit_description_prefix)
UPDATES = {
    "autolavado": (
        "Lavado de autos premium 100% a mano",
        "Servicio de autolavado detallado 100% a mano para vehiculos de alta gama. Incluye lavado exterior con shampoo pH neutro, limpieza tecnica de llantas, aspirado profundo de habitaculo y maletera, y aplicacion de acondicionador de plasticos con terminacion premium. "
    ),
    "limpieza-de-tapiz": (
        "Car wash y limpieza de tapiz profunda",
        "Sanitizado y lavado profundo interior de asientos (tela o cuero), alfombras, techos y paneles de puertas. Eliminacion de manchas dificiles, olores y reacondicionamiento completo del habitaculo con productos de grado profesional. "
    ),
    "detailing": (
        "Detailing auto y acondicionado de motor",
        "Estetica automotriz detallada. Limpieza tecnica del vano motor (remocion de grasa y suciedad acumulada de forma segura) y detallado minucioso de juntas, emblemas y contornos exteriores. "
    ),
    "sellado-ceramico": (
        "Pulido de autos y sello ceramicoo",
        "Correccion de pintura profesional para eliminar micro-rayas (swirls) y restaurar el brillo original. Aplicacion de sellado ceramico de alta gama para una proteccion hidrofobica prolongada contra rayos UV y agentes quimicos. "
    ),
    "laminas-de-seguridad": (
        "Polarizado y laminas de seguridad certificadas",
        "Instalacion de laminas de seguridad de alto micraje para proteccion contra impactos y robos, con filtrado UV. Servicio certificado con hasta 10 anos de garantia conforme a las normativas vigentes. "
    ),
    "wrapping": (
        "Wrapping y personalizacion con vinil",
        "Instalacion premium de vinilo de alta calidad (revestimiento completo o parcial) para cambiar el color del vehiculo o proteger la pintura original, con acabados mate, satinado o brillante. "
    ),
    "pulido-de-focos": (
        "Pulido de focos y restauracion optica",
        "Tratamiento de restauracion para focos y opticas amarillentas u opacas debido al sol. Devuelve la transparencia original del policarbonato, mejorando radicalmente la estetica y la potencia luminica nocturna. "
    ),
    "pintura-de-llantas": (
        "Pintura de llantas y calipers",
        "Personalizacion y restauracion estetica de llantas de aleacion y calipers de freno. Remocion de imperfecciones, aplicacion de pintura automotriz de alta resistencia y acabados personalizados. "
    ),
    "aire-acondicionado": (
        "Reparacion de aire acondicionado y calefaccion",
        "Diagnostico de fugas, reparacion de compresores, mantenimiento del sistema de climatizacion automotriz y recarga de gas refrigerante para mantener la temperatura ideal del habitaculo. "
    ),
    "cambio-de-parabrisas": (
        "Cambio de parabrisas y vidrios automotrices",
        "Instalacion y sustitucion de parabrisas, lunetas y vidrios laterales danados o trizados. Trabajamos con sellantes de alta resistencia que garantizan la hermeticidad y seguridad estructural del automovil. "
    ),
    "paneles-led": (
        "Instalacion de paneles LED publicitarios",
        "Integracion tecnica de pantallas y paneles LED informaticos o publicitarios en vehiculos comerciales y de transporte, optimizando el cableado y la sujecion estetica. "
    ),
    "carroceria": (
        "Taller de reparacion de autos y desabolladura ligera",
        "Servicio tecnico integral para la correccion de abolladuras menores, cuadratura de piezas exteriores y retoques de pintura localizada (carroceria) para devolverle al auto su aspecto impecable de concesionario. "
    ),
}

with open(FILE_PATH, 'r', encoding='utf-8') as f:
    content = f.read()

for slug, (new_tagline, desc_prefix) in UPDATES.items():
    # 1. Update tagline
    pattern = rf'(slug: "{slug}",\s+nombre: "[^"]+",\s+tagline: ")[^"]*(")'
    
    def make_replacer(tl):
        def replacer(m):
            return m.group(1) + tl + m.group(2)
        return replacer
    
    content_new = re.sub(pattern, make_replacer(new_tagline), content, count=1)
    
    if content_new == content:
        print(f"WARNING: Could not find tagline for slug '{slug}'")
    else:
        content = content_new
        print(f"OK: Updated tagline for '{slug}'")
    
    # 2. Prepend description to first paragraph
    first_para_pattern = rf'(slug: "{slug}".*?paragraphs: \[\s*")'
    para_match = re.search(first_para_pattern, content, re.DOTALL)
    
    if para_match:
        insert_pos = para_match.end(1)
        content = content[:insert_pos] + desc_prefix + content[insert_pos:]
        print(f"OK: Prepended description to '{slug}'")
    else:
        print(f"WARNING: Could not find paragraphs for slug '{slug}'")

# Add alarmas/GPS/dashcams info to laminas-de-seguridad as extra paragraph
# Find the closing of the paragraphs array in laminas-de-seguridad
sec_block_pattern = r'(slug: "laminas-de-seguridad".*?paragraphs: \[.*?\n      "[^"]*"\s*\n)(\s*\],)'
sec_match = re.search(sec_block_pattern, content, re.DOTALL)
if sec_match:
    extra = ('      "Ademas de las laminas de seguridad, en Optimus Cars SPA ofrecemos '
             'montaje y configuracion de alarmas premium, corta-corrientes, sensores de '
             'retroceso, camaras de tablero (dashcams) y dispositivos de rastreo GPS para '
             'la maxima proteccion de tu vehiculo. Todo en un mismo lugar, con instalacion '
             'profesional y garantia en cada sistema de seguridad que instalamos en nuestro '
             'taller de Eduardo Matte 1998, Santiago.",\n')
    insert_pos = sec_match.start(2)
    content = content[:insert_pos] + extra + content[insert_pos:]
    print("OK: Added alarmas/GPS/dashcams paragraph to laminas-de-seguridad")
else:
    print("WARNING: Could not find laminas-de-seguridad paragraph block")

with open(FILE_PATH, 'w', encoding='utf-8') as f:
    f.write(content)

print("\nDone! All service descriptions updated.")