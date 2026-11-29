#!/usr/bin/env python3
"""Gör bilderna i public/assets/gallery/ redo för webben.

Kör efter att ha lagt till bilder:   python3 scripts/bilder.py

- Bilder större än 1600 px krymps till 1600 px (på plats). En mobilbild är
  3–5 MB; 200 sådana gör galleriet oladdbart på en telefon.
- Varje bild får en miniatyr i public/assets/gallery/thumbs/ (480 px).
  Galleriet visar miniatyrer i rutnätet och den stora bilden först när man
  klickar. Utan miniatyr visas en trasig bild i rutnätet.
- Skriver ut en rad per ny bild att klistra in i src/content/bilder.ts.

Kräver Python med Pillow (pip install pillow). Claude har det installerat.
"""
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow saknas: pip install pillow")

ROOT = Path(__file__).resolve().parent.parent
GALLERY = ROOT / "public" / "assets" / "gallery"
THUMBS = GALLERY / "thumbs"
MAX, THUMB = 1600, 480

THUMBS.mkdir(exist_ok=True)
known = (ROOT / "src" / "content" / "bilder.ts").read_text(encoding="utf-8")
new = []
for f in sorted(GALLERY.iterdir()):
    if f.suffix.lower() not in (".jpg", ".jpeg", ".png") or not f.is_file():
        continue
    im = Image.open(f)
    exif = im.getexif()
    date = (exif.get(36867) or exif.get(306) or "")[:10].replace(":", "-")
    im = ImageOps.exif_transpose(im)
    if max(im.size) > MAX:
        im.thumbnail((MAX, MAX))
        im.convert("RGB").save(f, quality=82, optimize=True, progressive=True)
        print(f"krympt: {f.name}")
    t = THUMBS / (f.stem + ".jpg")
    if not t.exists():
        th = im.copy()
        th.thumbnail((THUMB, THUMB))
        th.convert("RGB").save(t, quality=74, optimize=True, progressive=True)
    if f"'{f.name}'" not in known:
        new.append(f"  {{ fil: '{f.name}', text: '', datum: '{date}' }},")

if new:
    print("\nNya bilder — lägg till i src/content/bilder.ts och skriv en bildtext:")
    print("\n".join(new))
else:
    print("Alla bilder har miniatyrer och finns i bilder.ts.")
