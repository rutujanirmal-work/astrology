"""Cuts the four consulting photos beside the FAQ for the web.
Run: python scripts/optimize-consult.py <couple> <phone> <family> <desk>"""
import os
import sys
from PIL import Image, ImageOps

OUT = 'src/assets/consult'
os.makedirs(OUT, exist_ok=True)
for name, file in zip(('couple', 'phone', 'family', 'desk'), sys.argv[1:], strict=True):
    im = ImageOps.fit(Image.open(file).convert('RGB'), (720, 720), Image.LANCZOS, centering=(0.5, 0.35))
    im.save(f'{OUT}/{name}.webp', quality=74, method=6)
    print(name, os.path.getsize(f'{OUT}/{name}.webp') // 1024, 'KB')
