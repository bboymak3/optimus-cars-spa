#!/usr/bin/env python3
"""Variantes livianas de una imagen para srcset (PageSpeed: "Mejorar la entrega de imágenes").

Crea <nombre>-<ancho>.webp junto al original (corrige la orientación EXIF, no agranda).

Uso:
  python3 -I scripts/variantes-imagen.py <imagen> <ancho> [<ancho> ...] [--calidad 75] [--cuadrado]

  --cuadrado  recorta un cuadrado centrado antes de reducir (para logos mostrados en un círculo
              con object-cover); el ancho es el lado del cuadrado.

Ejemplos:
  python3 -I scripts/variantes-imagen.py public/imagen/humedad/foto.webp 420
  python3 -I scripts/variantes-imagen.py public/imagen/banner/logo.webp 96 --cuadrado
"""
import os
import sys

from PIL import Image, ImageOps


def main(argv):
    if len(argv) < 3:
        print(__doc__)
        return 1
    calidad = 75
    cuadrado = False
    args = []
    i = 1
    while i < len(argv):
        if argv[i] == '--calidad':
            calidad = int(argv[i + 1]); i += 2; continue
        if argv[i] == '--cuadrado':
            cuadrado = True; i += 1; continue
        args.append(argv[i]); i += 1
    origen, anchos = args[0], [int(a) for a in args[1:]]
    base = os.path.splitext(origen)[0]
    im = ImageOps.exif_transpose(Image.open(origen))
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
    if cuadrado:
        lado = min(im.size)
        x, y = (im.width - lado) // 2, (im.height - lado) // 2
        im = im.crop((x, y, x + lado, y + lado))
    for ancho in anchos:
        ancho_final = min(ancho, im.width)
        alto = round(im.height * ancho_final / im.width)
        salida = f'{base}-{ancho}.webp'
        im.resize((ancho_final, alto), Image.LANCZOS).save(salida, 'WEBP', quality=calidad, method=6)
        print(f'{salida}  {ancho_final}x{alto}  {os.path.getsize(salida) // 1024} KB')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
