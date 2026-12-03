"""Build transparent logo + favicon assets from public/logo-original.jpeg."""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parents[1] / "public"
SOURCE = ROOT / "logo-original.jpeg"
WHITE_FUZZ = 30
FAVICON_INSET = 0.02  # small inset; browser tabs look better when the mark fills the square


def remove_white(im: Image.Image) -> Image.Image:
    rgba = im.convert("RGBA")
    pixels = rgba.load()
    w, h = rgba.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if r >= 255 - WHITE_FUZZ and g >= 255 - WHITE_FUZZ and b >= 255 - WHITE_FUZZ:
                pixels[x, y] = (r, g, b, 0)
    return rgba


def trim_alpha(im: Image.Image, pad: int = 6) -> Image.Image:
    rgba = im.convert("RGBA")
    bbox = rgba.getchannel("A").getbbox()
    if not bbox:
        return rgba
    left, top, right, bottom = bbox
    left = max(0, left - pad)
    top = max(0, top - pad)
    right = min(rgba.width, right + pad)
    bottom = min(rgba.height, bottom + pad)
    return rgba.crop((left, top, right, bottom))


def extract_icon_mark(src: Image.Image) -> Image.Image:
    """Top lockup mark only — trim by transparency so the full 'b' loop is kept."""
    w, h = src.size
    band_h = int(h * 0.49)
    icon = trim_alpha(remove_white(src.convert("RGB").crop((0, 0, w, band_h))), pad=10)

    rgba = icon.convert("RGBA")
    pixels = rgba.load()
    w0, h0 = rgba.size
    # Drop tiny splatter on the far left; keep the main mark.
    cols = [0] * w0
    for y in range(h0):
        for x in range(w0):
            if pixels[x, y][3] > 40:
                cols[x] += 1
    core_left = 0
    for x in range(w0):
        if cols[x] > h0 * 0.08:
            core_left = x
            break
    if core_left > 12:
        icon = icon.crop((max(0, core_left - 8), 0, w0, h0))

    return trim_alpha(icon, pad=6)


def square_icon(im: Image.Image) -> Image.Image:
    side = max(im.size)
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(im, ((side - im.width) // 2, (side - im.height) // 2), im)
    return square


def resize_favicon(im: Image.Image, size: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    inner = int(size * (1 - FAVICON_INSET * 2))
    ratio = min(inner / im.width, inner / im.height)
    w = max(1, int(im.width * ratio))
    h = max(1, int(im.height * ratio))
    resized = im.resize((w, h), Image.Resampling.LANCZOS)
    canvas.paste(resized, ((size - w) // 2, (size - h) // 2), resized)
    return canvas


def sharpen_small(im: Image.Image, size: int) -> Image.Image:
    if size > 32:
        return im
    boosted = ImageEnhance.Contrast(im).enhance(1.06)
    return boosted.filter(ImageFilter.UnsharpMask(radius=0.8, percent=140, threshold=2))


def save_multi_ico(images: dict[int, Image.Image], path: Path) -> None:
    ordered = [images[s] for s in sorted(images)]
    master = ordered[-1]
    master.save(
        path,
        format="ICO",
        sizes=[(s, s) for s in images],
        append_images=ordered[:-1],
    )


def main() -> None:
    src = Image.open(SOURCE)
    full = trim_alpha(remove_white(src.convert("RGB")), pad=8)
    full.save(ROOT / "logo.png", optimize=True)

    icon = square_icon(extract_icon_mark(src))
    icon.save(ROOT / "logo-icon.png", optimize=True)

    master = resize_favicon(icon, 512)
    favicon_sizes = (16, 32, 48, 64, 128, 192, 256)
    images: dict[int, Image.Image] = {}
    for size in favicon_sizes:
        out = sharpen_small(resize_favicon(master, size), size)
        images[size] = out
        out.save(ROOT / f"favicon-{size}x{size}.png")

    images[32].save(ROOT / "favicon-32x32.png")
    images[192].save(ROOT / "apple-touch-icon.png")
    save_multi_ico(images, ROOT / "favicon.ico")

    print("[brand] wrote logo.png, logo-icon.png, and favicon set")
    print(f"[brand] logo.png {full.size}; icon master {master.size}")


if __name__ == "__main__":
    main()