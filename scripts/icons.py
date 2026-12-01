"""Luo omat sovelluskuvakkeet. Käyttää Pillow'ta vain materiaalin valmistelussa."""
from math import cos, sin, pi
from pathlib import Path
from PIL import Image, ImageDraw

size = 1024
icon = Image.new("RGB", (size, size), "#e9c9f3")
draw = ImageDraw.Draw(icon)
draw.ellipse((202, 202, 822, 822), fill="#fff1ed")
ink = "#67467b"
paw = "#e495c9"
draw.ellipse((368, 480, 656, 700), fill=paw, outline=ink, width=16)
for center_x, center_y, radius_x, radius_y, tilt in (
    (346, 478, 50, 68, 23), (450, 400, 48, 72, 8),
    (572, 400, 48, 72, -8), (678, 478, 50, 68, -23),
):
    toe = Image.new("RGBA", (180, 180))
    ImageDraw.Draw(toe).ellipse(
        (90-radius_x, 90-radius_y, 90+radius_x, 90+radius_y),
        fill=paw, outline=ink, width=16,
    )
    toe = toe.rotate(tilt, resample=Image.Resampling.BICUBIC)
    icon.paste(toe, (center_x-90, center_y-90), toe)
points = [
    (512 + sin(i*pi/5)*r, 586 - cos(i*pi/5)*r)
    for i, r in enumerate((39, 20)*5)
]
draw.polygon(points, fill="#fff2b3", outline=ink, width=7)
for width in (192, 512):
    icon.resize((width, width), Image.Resampling.LANCZOS).save(
        Path(__file__).resolve().parents[1] / "public" / "assets" / f"icon-{width}.png",
        optimize=True,
    )
