"""Turn raw captures into the WebP sizes the site uses.
Usage: python src/images.py <folder with <slug>-home.png, <slug>-phone.png, <slug>-inner.png>"""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

src, out = Path(sys.argv[1]), Path(__file__).parent.parent / "public" / "img"
SIZES = {"home": (720, 1440), "inner": (720, 1440), "phone": (240, 480)}

def run(f):
    slug, kind = f.stem.rsplit("-", 1)
    im = Image.open(f).convert("RGB")
    w, h = im.size
    im = im.crop((0, 0, w, min(h, round(w * (844 / 390 if kind == "phone" else 0.58)))))
    for size in SIZES[kind]:
        im.resize((size, round(size * im.height / im.width)), Image.LANCZOS).save(out / f"{slug}-{kind}-{size}.webp", quality=78, method=5)

files = [f for f in src.glob("*.png") if f.stem.rsplit("-", 1)[1] in SIZES]
with ThreadPoolExecutor(8) as pool:
    list(pool.map(run, files))
print(len(files), "captures done")
