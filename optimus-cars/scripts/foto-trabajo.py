#!/usr/bin/env python3
"""Convierte fotos de Nuestros Trabajos a WebP (máx. 1200 px, orientación EXIF corregida).

Uso:
  python3 -I scripts/foto-trabajo.py <foto_origen> <nombre-seo-terminado-en-comuna> [<foto> <nombre> ...]

Ejemplo:
  python3 -I scripts/foto-trabajo.py IMG_001.jpg instalacion-laminas-seguridad-polarizadas-jeep-santiago

Guarda en public/imagen/trabajos/<nombre>.webp (relativo a la carpeta optimus-cars).
El nombre debe ir en minúsculas, sin tildes ni ñ, con palabras separadas por guiones y la comuna al final.
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

SALIDA = Path(__file__).resolve().parent.parent / 'public' / 'imagen' / 'trabajos'


def main(args):
    if len(args) < 2 or len(args) % 2:
        print(__doc__)
        return 1
    SALIDA.mkdir(parents=True, exist_ok=True)
    for origen, nombre in zip(args[::2], args[1::2]):
        nombre = nombre.removesuffix('.webp')
        if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)+', nombre):
            print(f'Nombre no válido (solo a-z, 0-9 y guiones): {nombre}')
            return 1
        im = ImageOps.exif_transpose(Image.open(origen)).convert('RGB')
        im.thumbnail((1200, 1200))
        destino = SALIDA / f'{nombre}.webp'
        im.save(destino, 'WEBP', quality=80, method=6)
        print(f'{destino}  {im.size[0]}x{im.size[1]}  {destino.stat().st_size // 1024} KB')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
