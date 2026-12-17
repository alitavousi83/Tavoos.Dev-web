"""Generate the static brand assets for the TAVOOS site.

Everything here is deterministic and safe to re-run:
  python scripts/make_assets.py
"""

from __future__ import annotations

import math
import random
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
FONTS = ROOT / "assets_src" / "fonts"

CREAM = (245, 241, 232)
INK = (17, 17, 17)
LIME = (200, 255, 0)
GRAY = (138, 138, 132)

ANTON = FONTS / "Anton-Regular.ttf"
SERIF = FONTS / "InstrumentSerif-Regular.ttf"
SERIF_ITALIC = FONTS / "InstrumentSerif-Italic.ttf"
MONO = FONTS / "IBMPlexMono-Regular.ttf"
SANS = FONTS / "InstrumentSans.ttf"


def font(path: Path, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(path), size)


def tracked_width(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont, tracking: float) -> float:
    total = 0.0
    for i, char in enumerate(text):
        total += draw.textlength(char, font=f)
        if i < len(text) - 1:
            total += tracking
    return total


def draw_tracked(
    draw: ImageDraw.ImageDraw,
    text: str,
    f: ImageFont.FreeTypeFont,
    xy: tuple[float, float],
    fill: tuple[int, int, int] = INK,
    tracking: float = 0,
    anchor: str = "lm",
) -> None:
    """Draw text with manual letter spacing. anchor supports l/m/r horizontally."""
    x, y = xy
    width = tracked_width(draw, text, f, tracking)
    if anchor[0] == "m":
        x -= width / 2
    elif anchor[0] == "r":
        x -= width
    for i, char in enumerate(text):
        draw.text((x, y), char, font=f, fill=fill, anchor="l" + anchor[1])
        x += draw.textlength(char, font=f) + tracking


def plus(draw: ImageDraw.ImageDraw, x: float, y: float, r: float = 7, color=INK, width: int = 2) -> None:
    draw.line([(x - r, y), (x + r, y)], fill=color, width=width)
    draw.line([(x, y - r), (x, y + r)], fill=color, width=width)


def make_portrait() -> None:
    w, h = 1200, 1500
    img = Image.new("RGB", (w, h), CREAM)
    d = ImageDraw.Draw(img)

    d.rectangle([40, 40, w - 40, h - 40], outline=INK, width=2)

    # Masthead
    anton_28 = font(ANTON, 28)
    mono_15 = font(MONO, 15)
    draw_tracked(d, "TAVOOS", anton_28, (70, 84), INK, 2.4)
    draw_tracked(d, "PERSONAL INDEX / 2026", mono_15, (1130, 84), GRAY, 2.4, "rm")
    d.line([(70, 126), (1130, 126)], fill=(205, 200, 189), width=1)

    # Lime plate
    plate = [110, 196, 1090, 1080]
    d.rectangle(plate, fill=LIME, outline=INK, width=2)
    for cx, cy in ((plate[0], plate[1]), (plate[2], plate[1]), (plate[0], plate[3]), (plate[2], plate[3])):
        plus(d, cx, cy, 8, INK, 2)

    mono_16 = font(MONO, 16)
    mono_18 = font(MONO, 18)
    anton_176 = font(ANTON, 176)

    draw_tracked(d, "IMAGE PLACEHOLDER", mono_16, (600, 262), INK, 5, "mm")

    d.text((600, 396), "YOUR", font=anton_176, fill=INK, anchor="mm")

    # Outlined second line
    anton_168 = font(ANTON, 168)
    d.text((600, 545), "PORTRAIT", font=anton_168, fill=LIME, anchor="mm", stroke_width=3, stroke_fill=INK)

    d.line([(340, 648), (860, 648)], fill=INK, width=1)
    draw_tracked(d, "FRAME RESERVED FOR ALI TAVOUSI", mono_15, (600, 682), INK, 3.4, "mm")

    # Pill
    pill_text = "REPLACE  /public/portrait.jpg"
    pill_font = font(MONO, 19)
    pill_w = tracked_width(d, pill_text, pill_font, 0.6) + 74
    pill_h = 58
    px0 = 600 - pill_w / 2
    py0 = 742
    d.rounded_rectangle([px0, py0, px0 + pill_w, py0 + pill_h], radius=pill_h / 2, fill=INK)
    draw_tracked(d, pill_text, pill_font, (600, py0 + pill_h / 2 + 1), CREAM, 0.6, "mm")

    # Inner footer of the plate
    d.line([(190, 950), (1010, 950)], fill=(120, 150, 0), width=1)
    draw_tracked(d, "1200 × 1500  /  4:5", mono_15, (190, 986), INK, 2.2, "lm")
    draw_tracked(d, "NO. 01", mono_15, (1010, 986), INK, 2.2, "rm")

    # Name lockup below plate
    anton_96 = font(ANTON, 96)
    draw_tracked(d, "ALI TAVOUSI", anton_96, (600, 1178), INK, 1.2, "mm")

    serif_46 = font(SERIF_ITALIC, 46)
    d.text((600, 1272), "your portrait goes here", font=serif_46, fill=GRAY, anchor="mm")

    # Bottom meta row
    d.line([(70, 1348), (1130, 1348)], fill=(205, 200, 189), width=1)
    draw_tracked(d, "TECHNOLOGY / AI / SOFTWARE / PRODUCT", mono_15, (70, 1384), GRAY, 2.2)
    draw_tracked(d, "TAVOOS © 2026", mono_15, (1130, 1384), GRAY, 2.2, "rm")

    img.save(PUBLIC / "portrait.jpg", quality=90, optimize=True, progressive=True)


def spark_points(cx: float, cy: float, outer: float, inner: float, points: int = 4) -> list[tuple[float, float]]:
    coords: list[tuple[float, float]] = []
    for i in range(points * 2):
        angle = -math.pi / 2 + i * math.pi / points
        radius = outer if i % 2 == 0 else inner
        coords.append((cx + math.cos(angle) * radius, cy + math.sin(angle) * radius))
    return coords


def make_og() -> None:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), CREAM)
    d = ImageDraw.Draw(img)

    d.rectangle([28, 28, w - 28, h - 28], outline=INK, width=2)

    anton_30 = font(ANTON, 30)
    mono_15 = font(MONO, 15)
    draw_tracked(d, "TAVOOS", anton_30, (64, 78), INK, 2.6)
    draw_tracked(d, "ALI TAVOUSI / 2026", mono_15, (1136, 78), GRAY, 2.4, "rm")
    d.line([(64, 120), (1136, 120)], fill=(205, 200, 189), width=1)

    # Lime circle + black spark on the right
    cx, cy, r = 946, 316, 146
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=LIME, outline=INK, width=2)
    d.polygon(spark_points(cx, cy, 96, 8, 4), fill=INK)
    d.ellipse([cx + 74, cy + 74, cx + 92, cy + 92], fill=INK)
    plus(d, 1136, 174, 7, INK, 2)

    anton_150 = font(ANTON, 150)
    d.text((64, 200), "TAVOOS", font=anton_150, fill=INK, anchor="lm")

    serif_58 = font(SERIF_ITALIC, 58)
    d.text((66, 322), "Turning ideas into", font=serif_58, fill=INK, anchor="lm")
    d.text((66, 392), "real experiences.", font=serif_58, fill=INK, anchor="lm")

    # Small lime rule under the headline
    d.rectangle([66, 444, 336, 452], fill=LIME)
    d.rectangle([66, 444, 336, 452], outline=INK, width=1)

    mono_16 = font(MONO, 16)
    d.line([(64, 512), (1136, 512)], fill=(205, 200, 189), width=1)
    draw_tracked(d, "TECHNOLOGY / AI / SOFTWARE / PRODUCT", mono_16, (64, 552), GRAY, 2.4)
    draw_tracked(d, "INSTAGRAM · YOUTUBE · TELEGRAM", mono_16, (1136, 552), GRAY, 2.4, "rm")

    img.save(PUBLIC / "og-image.png", optimize=True)


def make_icon(size: int, filename: str) -> None:
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    radius = int(s * 0.22)
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=radius, fill=INK)

    cx = cy = s / 2
    d.polygon(spark_points(cx, cy - s * 0.015, s * 0.36, s * 0.055, 4), fill=LIME)
    dot_r = s * 0.032
    d.ellipse([cx + s * 0.19 - dot_r, cy + s * 0.19 - dot_r, cx + s * 0.19 + dot_r, cy + s * 0.19 + dot_r], fill=LIME)

    img = img.resize((size, size), Image.LANCZOS)
    img.save(PUBLIC / filename, optimize=True)


def make_noise() -> None:
    size = 128
    rng = random.Random(20260101)
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    px = img.load()
    for y in range(size):
        for x in range(size):
            if rng.random() < 0.5:
                px[x, y] = (17, 17, 17, rng.randint(20, 90))
    img.save(PUBLIC / "noise.png", optimize=True)


def main() -> None:
    PUBLIC.mkdir(parents=True, exist_ok=True)
    make_portrait()
    make_og()
    make_icon(180, "apple-touch-icon.png")
    make_icon(192, "icon-192.png")
    make_icon(512, "icon-512.png")
    make_noise()
    print("Wrote assets to", PUBLIC)


if __name__ == "__main__":
    main()
