"""Bake the analog photographic treatment into the Plazma page's photographs.

Run from the repo root:  python3 tools/analog/analog.py
Settings come from css/plazma/analog.css (the --film-* variables), the list of
photographs and their cut pieces from tools/analog/manifest.json.
Needs numpy, scipy and Pillow.
"""
import json, re
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

ROOT = __file__.rsplit("/tools/", 1)[0]


def settings():
    css = open(f"{ROOT}/css/plazma/analog.css").read()
    return {k: float(v) for k, v in re.findall(r"--film-([a-z-]+):\s*([0-9.]+)", css)}


def srgb_to_lin(c):
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)


def lin_to_srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)


def treat(rgb, s, seed):
    """rgb: float sRGB 0-1, H x W x 3. Returns the treated picture."""
    h, w, _ = rgb.shape
    luma = lambda a: a[..., 0] * .2126 + a[..., 1] * .7152 + a[..., 2] * .0722

    # 03 optical softness: a little of a fine blur mixed back in
    soft = gaussian_filter(rgb, (.9, .9, 0))
    img = rgb + (soft - rgb) * s["softness"]

    # 03 halation and bloom: only the brightest highlights, warm, very subtle
    lin = srgb_to_lin(img)
    hi = np.clip((luma(lin) - .72) / .28, 0, 1) ** 2
    glow = gaussian_filter(hi, 14)[..., None] * np.array([1, .62, .36])
    lin = lin + glow * .22 * s["halation"]
    img = lin_to_srgb(lin)

    # 01 tone: compressed range round the middle, soft shoulder, lifted blacks
    y = luma(img)
    img = .5 + (img - .5) * s["contrast"]
    img = np.where(img > .78, .78 + (img - .78) * (1 - (img - .78) * .9), img)
    img = s["black-lift"] + img * (1 - s["black-lift"])

    # 01 split toning: creamy warm highlights, cool blue-green shadows
    y = luma(img)[..., None]
    wh, wsh = np.clip((y - .5) / .5, 0, 1) ** 1.5, np.clip((.5 - y) / .5, 0, 1) ** 1.5
    img = img + wh * np.array([.022, .012, -.016]) * s["warmth"] + wsh * np.array([-.012, .004, .016]) * s["warmth"]

    # 01 a little less colour, but strong reds (Plazma red) keep theirs
    y = luma(img)[..., None]
    red = np.clip((img[..., 0] - np.maximum(img[..., 1], img[..., 2]) - .25) / .3, 0, 1)[..., None]
    sat = s["saturation"] + (1 - s["saturation"]) * red
    img = y + (img - y) * sat

    # 03 lens falloff over the whole print
    yy, xx = np.mgrid[0:h, 0:w]
    r = np.hypot((xx - w / 2) / (w / 2), (yy - h / 2) / (h / 2)) / np.sqrt(2)
    img = img * (1 - s["vignette"] * np.clip((r - .45) / .55, 0, 1) ** 2)[..., None]

    # 02 grain: monochrome, organic (two scales), still, more in mids and shadows
    rng = np.random.default_rng(seed)
    g = gaussian_filter(rng.standard_normal((h, w)), .55) * 1.6 + gaussian_filter(rng.standard_normal((h, w)), 1.2) * 1.2
    g /= g.std()
    y = luma(np.clip(img, 0, 1))
    weight = .55 + .45 * (1 - y) - .35 * np.clip((y - .85) / .15, 0, 1)
    # grain-opacity is the strength of the grain layer as a whole (3-5 %),
    # the per-pixel swing it gives is about a third of that
    img = img + (g * weight * s["grain-opacity"] * .32)[..., None]
    return np.clip(img, 0, 1)


def main():
    s = settings()
    man = json.load(open(f"{ROOT}/tools/analog/manifest.json"))
    for ph in man["photos"]:
        src = np.asarray(Image.open(f"{ROOT}/{ph['source']}").convert("RGB")).astype(np.float64) / 255
        out = treat(src, s, ph.get("seed", 0))
        for pc in ph["pieces"]:
            a = Image.open(f"{ROOT}/{pc['alpha']}").convert("RGBA")
            w, h = a.size
            x, y = pc["x"], pc["y"]
            rgb = (out[y:y + h, x:x + w] * 255 + .5).astype(np.uint8)
            res = np.dstack([rgb, np.asarray(a)[..., 3]])
            Image.fromarray(res, "RGBA").save(f"{ROOT}/{pc['out']}", "WEBP", quality=92, method=6)
            print("wrote", pc["out"], w, "x", h)


if __name__ == "__main__":
    main()
