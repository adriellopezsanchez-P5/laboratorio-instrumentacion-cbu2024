import sys
from PIL import Image, ImageFilter, ImageChops
import numpy as np
src, dst, maxw = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert('RGBA')
a = np.asarray(im).astype(np.float32) / 255
rgb, al = a[..., :3], a[..., 3:]
lum = (0.2126 * rgb[..., 0] + 0.7152 * rgb[..., 1] + 0.0722 * rgb[..., 2])
sat = rgb.max(-1) - rgb.min(-1)
mask = np.clip((lum - 0.55) / 0.35, 0, 1) * np.clip(sat * 2.2, 0.15, 1)
bright = rgb * mask[..., None] * al
b = Image.fromarray((np.clip(bright, 0, 1) * 255).astype(np.uint8))
g1 = np.asarray(b.filter(ImageFilter.GaussianBlur(8))).astype(np.float32) / 255
g2 = np.asarray(b.filter(ImageFilter.GaussianBlur(26))).astype(np.float32) / 255
glow = np.clip(g1 * 0.9 + g2 * 1.1, 0, 1)
out_rgb = 1 - (1 - rgb * al) * (1 - glow)  # screen over premultiplied
gl = glow.max(-1, keepdims=True)
out_a = np.clip(al + gl * 0.9, 0, 1)
out_rgb = np.where(out_a > 0, out_rgb / np.maximum(out_a, 1e-4), 0)
out = Image.fromarray((np.clip(np.concatenate([out_rgb, out_a], -1), 0, 1) * 255).astype(np.uint8), 'RGBA')
if out.width > maxw:
    out = out.resize((maxw, round(out.height * maxw / out.width)), Image.LANCZOS)
out.save(dst, optimize=True)
print(dst, out.size)
