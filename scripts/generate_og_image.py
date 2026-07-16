#!/usr/bin/env python3
"""Generate a high-quality OG image 1200x630 with logo."""
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
BG = (0, 0, 0)
GREEN = (57, 255, 20)
WHITE = (255, 255, 255)
GRAY = (160, 160, 160)
DARK_GRAY = (40, 40, 40)

# Load logo
logo_path = "/home/z/my-project/optimus-cars/public/imagen/banner/logo.webp"
logo = Image.open(logo_path).convert("RGBA")

# Resize logo to fit nicely (circle area ~200px diameter on left side)
logo_size = 220
logo = logo.resize((logo_size, logo_size), Image.LANCZOS)

# Create circular mask for logo
mask = Image.new("L", (logo_size, logo_size), 0)
draw_mask = Image.new("L", (logo_size, logo_size), 0)
mask_draw = ImageDraw.Draw(draw_mask)
mask_draw.ellipse([0, 0, logo_size-1, logo_size-1], fill=255)

# Apply circular mask
logo_circular = Image.new("RGBA", (logo_size, logo_size), (0, 0, 0, 0))
logo_circular.paste(logo, (0, 0), mask)

# Create main image
img = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(img)

# Subtle gradient overlay on left
for y in range(H):
    alpha = int(25 * (1 - abs(y - H/2) / (H/2)))
    green_dark = (0, int(GREEN[1] * 0.08), 0)
    draw.line([(0, y), (500, y)], fill=green_dark)

# Draw green accent line
draw.rectangle([(0, 0), (8, H)], fill=GREEN)
draw.rectangle([(0, H-8), (W, H)], fill=GREEN)

# Draw green glow circle behind logo
for r in range(140, 100, -2):
    alpha_ratio = (140 - r) / 40
    glow_color = (0, int(GREEN[1] * 0.12 * alpha_ratio), 0)
    cx, cy = 180, H // 2
    draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=glow_color)

# Paste logo centered on left area
logo_x = 180 - logo_size // 2
logo_y = H // 2 - logo_size // 2
img.paste(logo_circular, (logo_x, logo_y), logo_circular)

# Draw green ring around logo
ring_x = 180 - logo_size // 2 - 4
ring_y = H // 2 - logo_size // 2 - 4
ring_size = logo_size + 8
draw.ellipse([ring_x, ring_y, ring_x + ring_size, ring_y + ring_size], outline=GREEN, width=3)

# Load fonts
font_paths = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]
font_path = None
for fp in font_paths:
    if os.path.exists(fp):
        font_path = fp
        break

font_regular_path = font_path.replace("DejaVuSans-Bold", "DejaVuSans").replace("LiberationSans-Bold", "LiberationSans") if font_path else None

font_big = ImageFont.truetype(font_path, 62) if font_path else ImageFont.load_default()
font_med = ImageFont.truetype(font_path, 36) if font_path else ImageFont.load_default()
font_sm = ImageFont.truetype(font_regular_path, 24) if font_regular_path else ImageFont.load_default()
font_xs = ImageFont.truetype(font_regular_path, 20) if font_regular_path else ImageFont.load_default()

# Text area starts at x=340
text_x = 360

# "OPTIMUS" in white
draw.text((text_x, 140), "OPTIMUS", font=font_big, fill=WHITE)

# "CARS" in green
cars_width = draw.textlength("CARS", font=font_big)
draw.text((text_x, 215), "CARS", font=font_big, fill=GREEN)

# Green underline
line_y = 290
draw.rectangle([(text_x, line_y), (text_x + 400, line_y + 4)], fill=GREEN)

# "SPA" smaller
draw.text((text_x, 305), "S P A", font=font_med, fill=GRAY)

# Tagline
draw.text((text_x, 380), "Estética Automotriz Premium", font=font_sm, fill=GRAY)

# Location
draw.text((text_x, 420), "Santiago, Chile  •  Eduardo Matte 1998", font=font_xs, fill=DARK_GRAY)

# Bottom right - services
services = ["Autolavado  •  Detailing  •  Polarizado  •  Wrapping"]
draw.text((text_x, 520), services[0], font=font_xs, fill=(80, 80, 80))

# Green dot accents
for i, y_pos in enumerate([140, 215, 380]):
    draw.ellipse([text_x - 20, y_pos + 10, text_x - 12, y_pos + 18], fill=GREEN)

# Save
output = "/home/z/my-project/optimus-cars/public/imagen/banner/og-image.webp"
img.save(output, "WEBP", quality=95)
print(f"OG image saved: {output}")
print(f"Size: {img.size}")
print(f"File size: {os.path.getsize(output) // 1024}KB")