#!/usr/bin/env python3
"""Generate OG image in both WebP and PNG for max compatibility."""
from PIL import Image
import os

webp_path = "/home/z/my-project/optimus-cars/public/imagen/banner/og-image.webp"
png_path = "/home/z/my-project/optimus-cars/public/imagen/banner/og-image.png"

img = Image.open(webp_path).convert("RGB")

# Save as high-quality PNG for OG compatibility
img.save(png_path, "PNG", optimize=True)
print(f"PNG saved: {png_path} ({os.path.getsize(png_path) // 1024}KB)")
print(f"WEBP: {os.path.getsize(webp_path) // 1024}KB")