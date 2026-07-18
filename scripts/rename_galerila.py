#!/usr/bin/env python3
"""Rename and optimize galerila photos with SEO-friendly names."""
import os
import shutil
from PIL import Image

SRC_DIR = '/home/z/my-project/optimus-cars/public/imagen/galerila'

# Mapping: original filename -> new SEO filename
# All start with "optimuscars-" followed by 4 laminas-related keywords
RENAME_MAP = {
    'WhatsApp Image 2026-07-17 at 10.00.45 AM.jpeg':
        'optimuscars-laminas-seguridad-polarizado-vehiculo.jpg',
    'WhatsApp Image 2026-07-17 at 10.00.45 AM (1).jpeg':
        'optimuscars-laminas-proteccion-impactos-vidrio.jpg',
    'WhatsApp Image 2026-07-17 at 10.00.45 AM (2).jpeg':
        'optimuscars-polarizado-profesional-santiago-chile.jpg',
    'WhatsApp Image 2026-07-17 at 10.00.46 AM.jpeg':
        'optimuscars-laminas-antivandalismo-auto-lujo.jpg',
    'WhatsApp Image 2026-07-17 at 10.00.46 AM (1).jpeg':
        'optimuscars-laminas-transparentes-certificacion-prt.jpg',
    'WhatsApp Image 2026-07-17 at 10.00.47 AM.jpeg':
        'optimuscars-polarizado-vidrios-proteccion-uv.jpg',
    'WhatsApp Image 2026-07-17 at 10.12.58 AM.jpeg':
        'optimuscars-laminas-seguridad-resistencia-rasgado.jpg',
    'WhatsApp Image 2026-07-17 at 10.12.59 AM.jpeg':
        'optimuscars-polarizado-privacidad-habitaculo-auto.jpg',
    'WhatsApp Image 2026-07-17 at 10.12.59 AM (1).jpeg':
        'optimuscars-laminas-instalacion-profesional-optimus.jpg',
    'WhatsApp Image 2026-07-17 at 10.12.59 AM (2).jpeg':
        'optimuscars-laminas-proteccion-total-vidrios-auto.jpg',
    'WhatsApp Image 2026-07-17 at 10.12.59 AM (3).jpeg':
        'optimuscars-polarizado-ceramic-coating-proteccion-solar.jpg',
    'WhatsApp Image 2026-07-17 at 10.12.59 AM (4).jpeg':
        'optimuscars-laminas-garantia-diez-anos-santiago.jpg',
    'WhatsApp Image 2026-07-17 at 10.13.00 AM.jpeg':
        'optimuscars-polarizado-autos-alta-gama-providencia.jpg',
    'WhatsApp Image 2026-07-17 at 10.13.00 AM (1).jpeg':
        'optimuscars-laminas-seguridad-antes-despues-trabajo.jpg',
}

MAX_WIDTH = 960
QUALITY = 75

os.makedirs(SRC_DIR, exist_ok=True)

for old_name, new_name in RENAME_MAP.items():
    old_path = os.path.join(SRC_DIR, old_name)
    new_path = os.path.join(SRC_DIR, new_name)
    
    if not os.path.exists(old_path):
        print(f'SKIP (not found): {old_name}')
        continue
    
    img = Image.open(old_path)
    
    # Resize if wider than MAX_WIDTH, maintain aspect ratio
    if img.width > MAX_WIDTH:
        ratio = MAX_WIDTH / img.width
        new_h = int(img.height * ratio)
        img = img.resize((MAX_WIDTH, new_h), Image.LANCZOS)
        print(f'RESIZED: {old_name} -> {MAX_WIDTH}x{new_h}')
    else:
        print(f'OK size: {old_name} ({img.width}x{img.height})')
    
    # Convert to RGB if needed (remove alpha)
    if img.mode in ('RGBA', 'P'):
        img = img.convert('RGB')
    
    # Save optimized JPEG
    img.save(new_path, 'JPEG', quality=QUALITY, optimize=True)
    
    # Remove original
    os.remove(old_path)
    
    new_size_kb = os.path.getsize(new_path) / 1024
    print(f'  -> {new_name} ({new_size_kb:.0f}KB)')
    print()

print('DONE! All files renamed and optimized.')