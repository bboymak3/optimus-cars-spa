#!/usr/bin/env bash
# Optimiza un video de trabajo para la web y genera su portada.
#
# Uso:
#   bash scripts/video-trabajo.sh <video_origen> <nombre-seo-comuna> [segundo_portada]
#
# Ejemplo:
#   bash scripts/video-trabajo.sh VID-20261028.mp4 pintura-llantas-negro-satinado-efecto-plastico-optimus-cars-santiago 16
#
# Deja en public/videos/:
#   <nombre>.mp4   H.264 (máx. 720 px de ancho, 30 fps, audio AAC 96k, sin metadatos, "faststart")
#   <nombre>.webp  portada (fotograma del segundo indicado; por defecto, el 1)
# Muestra la duración en segundos para el campo `duracion` de src/data/videos.ts.
# El nombre: minúsculas, sin tildes ni ñ, palabras clave separadas con guiones y la comuna al final.
set -euo pipefail

if [ $# -lt 2 ]; then
  sed -n '2,14p' "$0"
  exit 1
fi

ORIGEN="$1"
NOMBRE="${2%.mp4}"
SEG="${3:-1}"

if ! [[ "$NOMBRE" =~ ^[a-z0-9]+(-[a-z0-9]+)+$ ]]; then
  echo "Nombre no válido (solo a-z, 0-9 y guiones): $NOMBRE" >&2
  exit 1
fi

DIR="$(cd "$(dirname "$0")/.." && pwd)/public/videos"
mkdir -p "$DIR"

ffmpeg -v error -y -i "$ORIGEN" -map_metadata -1 \
  -vf "scale='min(720,iw)':-2,fps=30" \
  -c:v libx264 -preset slow -crf 31 -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart \
  "$DIR/$NOMBRE.mp4"

ffmpeg -v error -y -ss "$SEG" -i "$DIR/$NOMBRE.mp4" -frames:v 1 \
  -c:v libwebp -quality 80 "$DIR/$NOMBRE.webp"

DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$DIR/$NOMBRE.mp4")
TAM=$(du -k "$DIR/$NOMBRE.mp4" | cut -f1)
DIM=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$DIR/$NOMBRE.mp4")
echo "$DIR/$NOMBRE.mp4  ${DIM}  ${TAM} KB  duración ${DUR%.*} s (redondear hacia arriba en src/data/videos.ts)"
echo "$DIR/$NOMBRE.webp"
