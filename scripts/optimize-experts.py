"""Cuts the experts' photos for the web: 1536 and 960 wide, plus a small face
for the chooser. Run: python scripts/optimize-experts.py <folder with the PNGs>"""
import os
import sys
from PIL import Image

OUT = 'src/assets/experts'
# file, and the centre of the face in the 1536x1024 original
PHOTOS = {
    'kundli': ('Scholarly Astrologer with Ancient Chart.png', 880, 290),
    'vastu': ('Heritage Courtyard Blueprint Portrait.png', 866, 300),
    'numbers': ('Warm Study Portrait with Notebook and Stars.png', 904, 310),
    'puja': ('Devotional Temple Elder with Glowing Diya.png', 924, 290),
}
os.makedirs(OUT, exist_ok=True)
for name, (file, x, y) in PHOTOS.items():
    im = Image.open(os.path.join(sys.argv[1], file)).convert('RGB')
    im.save(f'{OUT}/{name}-1536.webp', quality=74, method=6)
    im.resize((960, 640), Image.LANCZOS).save(f'{OUT}/{name}-960.webp', quality=74, method=6)
    im.crop((x - 175, y - 175, x + 175, y + 175)).resize((144, 144), Image.LANCZOS).save(f'{OUT}/{name}-face.webp', quality=80, method=6)
    print(name, *(f'{os.path.getsize(f"{OUT}/{name}-{s}.webp") // 1024}KB' for s in (1536, 960, 'face')))
