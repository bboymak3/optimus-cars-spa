#!/usr/bin/env python3
"""Update all image references from .jpeg/.jpg/.png to .webp in source files."""
import os
import re

PROJECT = "/home/z/my-project/optimus-cars/src"

# Extensions to replace (order matters: .jpeg before .jpg)
REPLACEMENTS = [
    ('.jpeg', '.webp'),
    ('.jpg', '.webp'),
    ('.png', '.webp'),
]

# Files to process
extensions = ('.astro', '.ts', '.tsx', '.js', '.json', '.md')

updated_files = []
total_replacements = 0

for root, dirs, files in os.walk(PROJECT):
    for fname in files:
        if not fname.endswith(extensions):
            continue
        
        fpath = os.path.join(root, fname)
        with open(fpath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original = content
        file_changes = 0
        
        for old_ext, new_ext in REPLACEMENTS:
            # Match image paths like /imagen/.../*.jpeg or https://optimuscars.cl/imagen/.../*.jpeg
            # Only within image-related contexts
            pattern = re.compile(
                r'(/imagen/[^"\'`)\s>]+)' + re.escape(old_ext) + r'([^a-zA-Z0-9])',
                re.IGNORECASE
            )
            matches = pattern.findall(content)
            if matches:
                content = pattern.sub(r'\1' + new_ext + r'\2', content)
                file_changes += len(matches)
        
        if content != original:
            with open(fpath, 'w', encoding='utf-8') as f:
                f.write(content)
            rel_path = os.path.relpath(fpath, PROJECT)
            updated_files.append((rel_path, file_changes))
            total_replacements += file_changes
            print(f"  {rel_path}: {file_changes} reemplazos")

print(f"\n=== RESUMEN ===")
print(f"Archivos actualizados: {len(updated_files)}")
print(f"Total reemplazos: {total_replacements}")
for f, c in updated_files:
    print(f"  {f}: {c}")