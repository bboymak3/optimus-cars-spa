from PIL import Image, ImageDraw, ImageFont
import os

# Paths
logo_path = "/home/z/my-project/optimus-cars/public/imagen/banner/logo.webp"
output_png = "/home/z/my-project/optimus-cars/public/imagen/banner/og-image.png"

# Load logo
logo = Image.open(logo_path).convert("RGBA")
# Make it circular
size = min(logo.size)
logo = logo.resize((size, size), Image.LANCZOS)
mask = Image.new("L", (size, size), 0)
draw_mask = ImageDraw.Draw(mask)
draw_mask.ellipse([0, 0, size, size], fill=255)
logo.putalpha(mask)
logo = logo.resize((180, 180), Image.LANCZOS)

# Create canvas 1200x630
W, H = 1200, 630
img = Image.new("RGB", (W, H), (10, 10, 10))
draw = ImageDraw.Draw(img)

# Green accent bar left
draw.rectangle([0, 0, 8, H], fill=(57, 255, 20))

# Green subtle gradient background accents
for i in range(200):
    alpha = int(15 * (1 - i/200))
    draw.line([(W-i*3, 0), (W-i*3, H)], fill=(57, 255, 20, alpha))

# Paste logo centered-left
logo_x = 80
logo_y = (H - 180) // 2
img.paste(logo, (logo_x, logo_y), logo)

# Neon green circle behind logo
glow = Image.new("RGBA", (W, H), (0,0,0,0))
glow_draw = ImageDraw.Draw(glow)
glow_draw.ellipse([logo_x-15, logo_y-15, logo_x+195, logo_y+195], outline=(57,255,20,60), width=3)
glow_draw.ellipse([logo_x-25, logo_y-25, logo_x+205, logo_y+205], outline=(57,255,20,30), width=2)
img_rgba = img.convert("RGBA")
img_rgba = Image.alpha_composite(img_rgba, glow)
img = img_rgba.convert("RGB")
draw = ImageDraw.Draw(img)

# Text area
text_x = 310
neon = (57, 255, 20)
white = (255, 255, 255)
gray = (200, 200, 200)

# Fonts
font_paths = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
]
font_big = ImageFont.truetype(font_paths[0], 52)
font_med = ImageFont.truetype(font_paths[0], 36)
font_small = ImageFont.truetype(font_paths[1], 24)
font_tag = ImageFont.truetype(font_paths[1], 18)

# Main title
y = 140
draw.text((text_x, y), "OPTIMUS CARS SPA", fill=neon, font=font_big)
y += 70

# Three service lines
services = [
    ("Laminas de Seguridad", "Certificadas - 10 anos garantia"),
    ("Polarizado Profesional", "Solar Gard - Saint Gobain"),
    ("Autolavado Premium", "100% a mano - Santiago"),
]

for title, sub in services:
    draw.text((text_x, y), title, fill=white, font=font_med)
    y += 42
    draw.text((text_x + 4, y), sub, fill=gray, font=font_small)
    y += 40

# Bottom green line
draw.rectangle([text_x, H-60, text_x + 400, H-56], fill=neon)
draw.text((text_x, H-50), "Eduardo Matte 1998, Santiago | +56 9 4539 8710", fill=(150,150,150), font=font_tag)

# Right side decorative elements
draw.rectangle([W-12, 0, W, H], fill=(57, 255, 20))

# Save
img.save(output_png, "PNG", quality=95)
print(f"OG image saved: {output_png} ({os.path.getsize(output_png)} bytes)")