#!/usr/bin/env python3
"""Optimize and rename vehicle photos to WebP with SEO names."""
import os
from PIL import Image

SRC_DIR = '/home/z/my-project/optimus-cars/public/imagen/vehiculos'

RENAME_MAP = {
    # Toyota
    'toyota-yaris-1024x683.png': 'optimuscars-toyota-yaris-detailing-santiago.webp',
    'toyota-corolla.png': 'optimuscars-toyota-corolla-polarizado-proteccion.webp',
    # Honda
    'honda-civic.png': 'optimuscars-honda-civic-laminas-seguridad-santiago.webp',
    'honda-city.png': 'optimuscars-honda-city-autolavado-premium-chile.webp',
    'honda-crv.png': 'optimuscars-honda-cr-v-polarizado-detailing-optimus.webp',
    # Hyundai
    'hyundai-accent-1024x680.png': 'optimuscars-hyundai-accent-ceramic-coating-santiago.webp',
    'hyundai-tucson.png': 'optimuscars-hyundai-tucson-laminas-proteccion-uv.webp',
    'hyundai-grandi10.png': 'optimuscars-hyundai-grand-i10-pulido-brillo-auto.webp',
    # Kia
    'kia-rio.png': 'optimuscars-kia-rio-wrapping-vinilo-santiago-chile.webp',
    '33678-MORNING-1024x768.jpg': 'optimuscars-kia-morning-polarizado-certificado.webp',
    # Mazda
    'mazda-3.png': 'optimuscars-mazda-3-detailing-pulido-premium.webp',
    'mazda-cx-5-1024x680.png': 'optimuscars-mazda-cx5-laminas-seguridad-optimus.webp',
    # Nissan
    'nissan-kicks-1024x502.png': 'optimuscars-nissan-kicks-polarizado-vidrios-auto.webp',
    'nissan-versa.png': 'optimuscars-nissan-versa-autolavado-detallado.webp',
    # Peugeot
    'peugeot-208.png': 'optimuscars-peugeot-208-ceramic-coating-proteccion.webp',
    'peugeot-3008.png': 'optimuscars-peugeot-3008-laminas-antivandalismo.webp',
    # Renault
    'renault-duster.png': 'optimuscars-renault-duster-pintura-llantas-calipers.webp',
    'Renault-logan.png': 'optimuscars-renault-logan-detailing-interior-limpieza.webp',
    # Subaru
    'subaru-forester-1024x587.png': 'optimuscars-subaru-forester-polarizado-proteccion.webp',
    'subaru-xv.png': 'optimuscars-subaru-xv-laminas-seguridad-santiago.webp',
    # Suzuki
    'suzuki-baleno.png': 'optimuscars-suzuki-baleno-pulido-sellado-ceramico.webp',
    'suzuki-celerio.png': 'optimuscars-suzuki-celerio-autolavado-premium-optimus.webp',
    # Ford
    'ford-ecosport.png': 'optimuscars-ford-ecosport-wrapping-vinilo-completo.webp',
    'ford-fiesta-1024x680.png': 'optimuscars-ford-fiesta-laminas-polarizado-chile.webp',
    # Chevrolet
    'chevrolet-sail.png': 'optimuscars-chevrolet-sail-detailing-profesional.webp',
    'chevrolet-sonic-1024x676.png': 'optimuscars-chevrolet-sonic-polarizado-vidrios-uv.webp',
    'chevrolet-spark-1024x768.png': 'optimuscars-chevrolet-spark-laminas-seguridad-auto.webp',
    # Volkswagen
    'volkswagen-gol.png': 'optimuscars-volkswagen-gol-pulido-focos-restauracion.webp',
}

MAX_WIDTH = 800
QUALITY = 78

for old_name, new_name in RENAME_MAP.items():
    old_path = os.path.join(SRC_DIR, old_name)
    new_path = os.path.join(SRC_DIR, new_name)
    
    if not os.path.exists(old_path):
        print(f'SKIP: {old_name}')
        continue
    
    img = Image.open(old_path)
    
    # Handle transparency (RGBA) -> white bg for WebP
    if img.mode == 'RGBA':
        bg = Image.new('RGB', img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[3])
        img = bg
    elif img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Resize
    if img.width > MAX_WIDTH:
        ratio = MAX_WIDTH / img.width
        new_h = int(img.height * ratio)
        img = img.resize((MAX_WIDTH, new_h), Image.LANCZOS)
        print(f'RESIZED: {old_name} -> {MAX_WIDTH}x{new_h}')
    
    img.save(new_path, 'WEBP', quality=QUALITY)
    os.remove(old_path)
    
    new_size_kb = os.path.getsize(new_path) / 1024
    print(f'  -> {new_name} ({new_size_kb:.0f}KB)')

print('\nDONE!')