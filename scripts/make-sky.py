"""Paints the hero sky from code: the hour before sunrise, peacock blue with a
gold glow on the horizon, the Milky Way and stars. Output: src/assets/sky.webp
Run: python scripts/make-sky.py"""
import os
import numpy as np
from PIL import Image, ImageFilter

W, H = 1600, 840
rng = np.random.default_rng(11)
x, y = np.meshgrid(np.linspace(0, 1, W), np.linspace(0, 1, H))


def cloud(scale, seed, octaves=5):
    r = np.random.default_rng(seed)
    out, amp, total = np.zeros((H, W)), 1.0, 0
    for o in range(octaves):
        n = max(2, int(scale * 2**o))
        g = Image.fromarray((r.random((max(2, n * H // W + 2), n + 2)) * 255).astype('uint8'))
        out += amp * np.asarray(g.resize((W, H), Image.BICUBIC)) / 255
        total += amp
        amp *= 0.55
    return out / total


def mix(a, b, t):
    return a + (b - a) * t[..., None]


rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float)
c = np.zeros((H, W, 3)) + rgb('03151d')
c = mix(c, rgb('0d5a66'), np.clip(y * 1.2, 0, 1) ** 1.2)
# teal light behind the wheel
c = mix(c, rgb('179aa3'), 0.6 * np.exp(-(((x - 0.72) / 0.30) ** 2 + ((y - 0.45) / 0.5) ** 2)))
# Milky Way, from lower left to upper right
band = np.exp(-(((y - (0.78 - 0.85 * x)) / 0.17) ** 2))
dust = cloud(5, 3)
c = mix(c, rgb('6fb7b4'), np.clip(band * (dust - 0.36) * 1.3, 0, 0.34))
c = mix(c, rgb('03151d'), np.clip(band * (cloud(7, 9) - 0.55) * 1.8, 0, 0.32))
# gold before sunrise
glow = np.exp(-(((x - 0.72) / 0.42) ** 2 + ((y - 0.90) / 0.30) ** 2))
c = mix(c, rgb('f0a23e'), 0.92 * glow)
c = mix(c, rgb('ffe0a0'), 0.7 * np.exp(-(((x - 0.72) / 0.24) ** 2 + ((y - 0.90) / 0.12) ** 2)))

stars = np.zeros((H, W))
for _ in range(1500):
    sx, sy = rng.random(), rng.random() ** 1.25
    if rng.random() > 0.35 + 0.65 * np.exp(-(((sy - (0.78 - 0.85 * sx)) / 0.2) ** 2)):
        continue
    stars[int(sy * H * 0.92), int(sx * (W - 1))] = rng.random() ** 2.2
soft = np.asarray(Image.fromarray((stars * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8)), float) / 255 * 4.2
c = mix(c, rgb('fff4da'), np.clip(soft, 0, 1) * (1 - glow))
c += rng.normal(0, 1.1, (H, W, 1))
os.makedirs('src/assets', exist_ok=True)
Image.fromarray(np.clip(c, 0, 255).astype('uint8')).save('src/assets/sky.webp', quality=66, method=6)
print(os.path.getsize('src/assets/sky.webp') // 1024, 'KB')
