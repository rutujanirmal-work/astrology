"""Draws the Moon's near side from code (no photo, no licence needed).

Output: src/assets/moon-map.webp, a square disc seen from Earth.
  R, G = surface normal x, y (0.5 = flat towards us), B = brightness.
bodyPainter.js lights it from the real Sun angle, so every phase is right.
Run: python scripts/make-moon.py [preview.png]
"""
import os, sys
import numpy as np
from PIL import Image

N = 720
rng = np.random.default_rng(7)
ax = (np.arange(N) + 0.5) / N * 2 - 1
X, Y = np.meshgrid(ax, -ax)
R2 = X**2 + Y**2
Z = np.sqrt(np.clip(1 - R2, 0, 1))
P = np.stack([X, Y, Z], -1)


def noise3(p, freq, seed):
    """Smooth value noise on 3D points."""
    g = np.random.default_rng(seed).random((64, 64, 64))
    q = p * freq + 100
    i = np.floor(q).astype(int)
    f = q - i
    f = f * f * (3 - 2 * f)
    out = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = np.where(dx, f[..., 0], 1 - f[..., 0]) * np.where(dy, f[..., 1], 1 - f[..., 1]) * np.where(dz, f[..., 2], 1 - f[..., 2])
                out = out + w * g[(i[..., 0] + dx) % 64, (i[..., 1] + dy) % 64, (i[..., 2] + dz) % 64]
    return out


def fbm(p, freq, seed, octaves=5):
    out, amp, total = 0, 1, 0
    for o in range(octaves):
        out = out + amp * noise3(p, freq * 2**o, seed + o)
        total += amp
        amp *= 0.55
    return out / total


def at(lat, lon):
    a, b = np.radians(lat), np.radians(lon)
    return np.array([np.cos(a) * np.sin(b), np.sin(a), np.cos(a) * np.cos(b)])


def angle(c):
    return np.degrees(np.arccos(np.clip(P @ c, -1, 1)))


# Dark seas at their real places: lat, lon, radius, depth
SEAS = [
    (33, -16, 18, 1), (28, 18, 11, 1), (9, 30, 13, 1), (17, 59, 7.5, 1), (-8, 51, 11, 0.9),
    (-15, 35, 6, 0.9), (22, -52, 17, 0.9), (4, -50, 17, 0.9), (-12, -42, 12, 0.85), (-21, -16, 11, 0.8),
    (-24, -39, 7, 1), (-10, -22, 10, 0.8), (13, 4, 7, 0.8), (56, -20, 7, 0.6), (57, 5, 7, 0.6),
    (55, 28, 6, 0.55), (2, -28, 9, 0.6), (3, 3, 5, 0.5), (44, -45, 9, 0.8), (18, 20, 7, 0.9),
]
warp = (fbm(P, 3.5, 11) - 0.5) * 16 + (fbm(P, 13, 12) - 0.5) * 7
sea = np.zeros((N, N))
for lat, lon, r, d in SEAS:
    s = np.clip((r - angle(at(lat, lon)) + warp) / 4 + 0.5, 0, 1)
    sea = np.maximum(sea, d * s * s * (3 - 2 * s))

albedo = 0.80 + (fbm(P, 6, 21) - 0.5) * 0.30 + (fbm(P, 28, 22, 3) - 0.5) * 0.16
albedo -= sea * (0.40 + (fbm(P, 5, 23) - 0.5) * 0.25)
height = (fbm(P, 9, 31) - 0.5) * 0.030 * (1 - 0.8 * sea)


def crater(c, r, depth, bright=0.0):
    global height, albedo
    cx, cy = c[0], c[1]
    w = np.radians(r) * 2.2 + 0.01
    x0, x1 = np.searchsorted(ax, [cx - w, cx + w])
    y0, y1 = np.searchsorted(ax, [-cy - w, -cy + w])
    if x1 <= x0 or y1 <= y0:
        return
    sl = (slice(y0, y1), slice(x0, x1))
    t = np.degrees(np.arccos(np.clip(P[sl] @ c, -1, 1))) / r
    bowl = np.where(t < 1, np.maximum(t**2.6, 0.12) - 1, 0)
    rim = np.exp(-(((t - 1) / 0.22) ** 2)) * 0.45
    height[sl] += depth * (bowl + rim)
    if r > 1.6:
        height[sl] += depth * 0.45 * np.exp(-((t / 0.16) ** 2))
    if bright:
        albedo[sl] += bright * np.exp(-((t / 1.3) ** 2))


for _ in range(3400):
    v = rng.normal(size=3)
    v /= np.linalg.norm(v)
    if v[2] < 0.05:
        continue
    r = 0.42 * (rng.random() + 1e-3) ** -0.52
    if r > 3.6:
        continue
    ix, iy = min(N - 1, int((v[0] + 1) / 2 * N)), min(N - 1, int((1 - v[1]) / 2 * N))
    if rng.random() < sea[iy, ix] * 0.9:
        continue
    crater(v, r, 0.0052 * r**0.8, rng.choice([0, 0, 0.05, 0.14]))

# Bright young craters with rays: lat, lon, radius, ray length, strength
for lat, lon, r, reach, k in [(-43, -11, 1.9, 62, 0.34), (10, -20, 1.8, 17, 0.30), (8, -38, 0.9, 13, 0.30), (24, -47, 0.9, 7, 0.40), (16, 47, 0.7, 10, 0.22), (-9, 61, 1.6, 9, 0.2)]:
    c = at(lat, lon)
    crater(c, r, 0.010, 0.25)
    a = angle(c)
    e = np.cross([0, 1, 0], c)
    e /= np.linalg.norm(e)
    th = np.arctan2(P @ np.cross(c, e), P @ e)
    rays = np.zeros((N, N))
    for _ in range(26):
        t0, wd, ln = rng.uniform(-np.pi, np.pi), rng.uniform(0.015, 0.07), reach * rng.uniform(0.35, 1)
        d = np.abs((th - t0 + np.pi) % (2 * np.pi) - np.pi)
        rays += np.exp(-((d / wd) ** 2)) * np.clip(1 - a / ln, 0, 1) * rng.uniform(0.4, 1)
    rays *= 0.55 + 0.9 * (fbm(P, 22, 41, 3) - 0.3)
    albedo += k * np.clip(rays, 0, 1) + k * 0.8 * np.exp(-((a / (r * 2.4)) ** 2))

gy, gx = np.gradient(height, 2 / N)
# flatten towards the edge, where slopes are seen side-on
flat = np.clip(Z * 1.6, 0, 1) ** 1.5
n = np.stack([X - gx * flat, Y + gy * flat, Z], -1)
n /= np.linalg.norm(n, axis=-1, keepdims=True) + 1e-9
inside = R2 < 0.999
rgb = np.stack([n[..., 0] * 0.5 + 0.5, n[..., 1] * 0.5 + 0.5, np.clip(albedo, 0.12, 1)], -1)
# carry edge colours outwards so the rim stays clean when scaled
far = ~inside
scale = 0.995 / np.sqrt(np.maximum(R2, 1e-9))
ii = np.clip(((X * scale + 1) / 2 * N).astype(int), 0, N - 1)
jj = np.clip(((1 - Y * scale) / 2 * N).astype(int), 0, N - 1)
rgb[far] = rgb[jj[far], ii[far]]
os.makedirs('src/assets', exist_ok=True)
Image.fromarray((rgb * 255).astype('uint8')).save('src/assets/moon-map.webp', quality=80, method=6)
print(os.path.getsize('src/assets/moon-map.webp') // 1024, 'KB')

if len(sys.argv) > 1:
    out = []
    for ph in (60, 110, 178):
        t = np.radians(ph)
        L = np.array([np.sin(t), 0, -np.cos(t)])
        mu0 = np.clip(n @ L, 0, 1)
        base = np.clip((np.stack([X, Y, Z], -1) @ L + 0.02) / 0.16, 0, 1)
        mu0 = mu0 * base
        lit = mu0 / (mu0 + np.maximum(Z, 0.05)) * 2 * np.clip(albedo, 0, 1) * inside
        out.append(np.clip(lit, 0, 1) ** 1.1)
    Image.fromarray((np.hstack(out) * 255).astype('uint8')).resize((1440, 480)).save(sys.argv[1])
