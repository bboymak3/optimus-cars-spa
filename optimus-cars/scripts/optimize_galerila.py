#!/usr/bin/env python3
"""Rename, optimize and convert galerila photos to webp with SEO filenames."""
import os
from PIL import Image

SRC_DIR = "/home/z/my-project/optimus-cars/public/imagen/galerila"
DST_DIR = "/home/z/my-project/optimus-cars/public/imagen/laminas"

os.makedirs(DST_DIR, exist_ok=True)

# Mapping: original filename -> new SEO name (optimuscars + 4 keywords)
rename_map = {
    "WhatsApp Image 2026-07-17 at 10.00.45 AM.jpeg": "optimuscars-laminas-seguridad-certificadas-santiago-chile.webp",
    "WhatsApp Image 2026-07-17 at 10.00.45 AM (1).jpeg": "optimuscars-polarizado-vidrios-proteccion-uv-auto.webp",
    "WhatsApp Image 2026-07-17 at 10.00.45 AM (2).jpeg": "optimuscars-instalacion-laminas-impactos-vehiculo.webp",
    "WhatsApp Image 2026-07-17 at 10.00.46 AM.jpeg": "optimuscars-laminas-antivandalismo-alta-gama-santiago.webp",
    "WhatsApp Image 2026-07-17 at 10.00.46 AM (1).jpeg": "optimuscars-polarizado-ceramic-coating-proteccion-solar.webp",
    "WhatsApp Image 2026-07-17 at 10.00.47 AM.jpeg": "optimuscars-laminas-seguridad-garantia-diez-anos.webp",
    "WhatsApp Image 2026-07-17 at 10.12.58 AM.jpeg": "optimuscars-laminas-transparentes-certificacion-prt.webp",
    "WhatsApp Image 2026-07-17 at 10.12.59 AM.jpeg": "optimuscars-polarizado-autos-lujo-providencia-chile.webp",
    "WhatsApp Image 2026-07-17 at 10.12.59 AM (1).jpeg": "optimuscars-instalacion-profesional-laminas-optimus.webp",
    "WhatsApp Image 2026-07-17 at 10.12.59 AM (2).jpeg": "optimuscars-laminas-seguridad-resistencia-rasgado.webp",
    "WhatsApp Image 2026-07-17 at 10.12.59 AM (3).jpeg": "optimuscars-proteccion-uv-filtro-solar-automotriz.webp",
    "WhatsApp Image 2026-07-17 at 10.12.59 AM (4).jpeg": "optimuscars-polarizado-vidrios-privacidad-vehiculo.webp",
    "WhatsApp Image 2026-07-17 at 10.13.00 AM.jpeg": "optimuscars-laminas-seguridad-antes-despues-auto.webp",
    "WhatsApp Image 2026-07-17 at 10.13.00 AM (1).jpeg": "optimuscars-laminas-proteccion-total-habitaculo.webp",
}

results = []
for orig, new_name in rename_map.items():
    src_path = os.path.join(SRC_DIR, orig)
    dst_path = os.path.join(DST_DIR, new_name)
    
    if not os.path.exists(src_path):
        print(f"SKIP (not found): {orig}")
        continue
    
    # Check if destination already exists (from previous laminas images)
    if os.path.exists(dst_path):
        base, ext = new_name.rsplit('.', 1)
        dst_path = os.path.join(DST_DIR, f"{base}-extra-1.{ext}")
        new_name = f"{base}-extra-1.{ext}"
    
    # Open, resize if needed (max 1200px wide), convert to webp
    with Image.open(src_path) as img:
        w, h = img.size
        max_w = 1200
        if w > max_w:
            ratio = max_w / w
            new_h = int(h * ratio)
            img = img.resize((max_w, new_h), Image.LANCZOS)
            print(f"  Resized: {w}x{h} -> {max_w}x{new_h}")
        
        img.save(dst_path, 'WEBP', quality=80, method=4)
        new_size = os.path.getsize(dst_path)
        orig_size = os.path.getsize(src_path)
        savings = (1 - new_size / orig_size) * 100
        print(f"  OK: {orig} -> {new_name} ({orig_size//1024}KB -> {new_size//1024}KB, -{savings:.0f}%)")
        results.append((new_name, orig_size, new_size))

print(f"\nDone: {len(results)} images processed")