#!/usr/bin/env python3
"""Convert all jpg/jpeg/png images in public/imagen/ to webp format."""
from PIL import Image
import os
import sys

BASE = "/home/z/my-project/optimus-cars/public/imagen"
quality = 80  # Good balance quality/size

converted = []
skipped = []
errors = []

for root, dirs, files in os.walk(BASE):
    for fname in files:
        if not fname.lower().endswith(('.jpg', '.jpeg', '.png')):
            continue
        
        src = os.path.join(root, fname)
        # New filename: same name but .webp
        new_name = os.path.splitext(fname)[0] + '.webp'
        dst = os.path.join(root, new_name)
        
        # Skip if webp already exists and is newer
        if os.path.exists(dst):
            skipped.append(src)
            continue
        
        try:
            img = Image.open(src)
            # Handle RGBA (PNG with transparency)
            if img.mode == 'RGBA':
                img.save(dst, 'WEBP', quality=quality, lossless=False)
            else:
                img.convert('RGB').save(dst, 'WEBP', quality=quality)
            
            old_size = os.path.getsize(src)
            new_size = os.path.getsize(dst)
            savings = (1 - new_size / old_size) * 100
            converted.append((src, dst, old_size, new_size, savings))
            print(f"  OK: {fname} -> {new_name} ({old_size//1024}KB -> {new_size//1024}KB, -{savings:.0f}%)")
        except Exception as e:
            errors.append((src, str(e)))
            print(f"  ERR: {fname}: {e}")

print(f"\n=== RESUMEN ===")
print(f"Convertidas: {len(converted)}")
print(f"Saltadas (ya existían): {len(skipped)}")
print(f"Errores: {len(errors)}")

if converted:
    total_old = sum(c[2] for c in converted)
    total_new = sum(c[3] for c in converted)
    print(f"Tamaño total antes: {total_old // 1024}KB ({total_old // (1024*1024)}MB)")
    print(f"Tamaño total después: {total_new // 1024}KB ({total_new // (1024*1024)}MB)")
    print(f"Ahorro total: {(1 - total_new/total_old)*100:.1f}%")