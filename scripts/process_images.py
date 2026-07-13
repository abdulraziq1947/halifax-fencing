"""Convert images to WebP and add Halifax / Calderdale geotags."""
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    import subprocess
    subprocess.check_call(["pip", "install", "Pillow", "-q"])
    from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "assets" / "images"

# Office: 81 Shay Ln, Ovenden, Halifax HX3 6RL
LAT = 53.7450827
LON = -1.8775954

AREA_COORDS = {
    "ovenden": (53.7451, -1.8776),
    "illingworth": (53.7480, -1.8900),
    "mixenden": (53.7600, -1.8950),
    "sowerby-bridge": (53.7090, -1.9100),
    "elland": (53.6860, -1.8400),
    "brighouse": (53.7020, -1.7840),
    "hebden-bridge": (53.7420, -2.0130),
    "mytholmroyd": (53.7300, -1.9820),
    "hipperholme": (53.7280, -1.8120),
    "northowram": (53.7370, -1.8300),
    "southowram": (53.7150, -1.8400),
    "greetland": (53.6900, -1.8700),
    "west-vale": (53.6880, -1.8550),
    "stainland": (53.6700, -1.8800),
    "barkisland": (53.6750, -1.9200),
    "ripponden": (53.6750, -1.9450),
    "lightcliffe": (53.7250, -1.7900),
    "rastrick": (53.6950, -1.7900),
    "todmorden": (53.7140, -2.0970),
    "queensbury": (53.7680, -1.8490),
    "luddenden-foot": (53.7250, -1.9450),
    "denholme": (53.8000, -1.8950),
    "cullingworth": (53.8250, -1.9000),
    "siddal": (53.7100, -1.8500),
    "pellon": (53.7300, -1.8800),
    "boothtown": (53.7400, -1.8650),
    "halifax": (53.7220, -1.8570),
    "default": (53.7450827, -1.8775954),
}


def get_coords(filename: str) -> tuple[float, float]:
    name = filename.lower()
    for area, coords in AREA_COORDS.items():
        if area in name:
            return coords
    return AREA_COORDS["default"]


def convert_to_webp(src: Path, dest: Path, quality: int = 82, max_width: int = 1200) -> None:
    img = Image.open(src)
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")
    if img.width > max_width:
        ratio = max_width / img.width
        img = img.resize((max_width, int(img.height * ratio)), Image.Resampling.LANCZOS)
    img.save(dest, "WEBP", quality=quality, method=6)
    print(f"Converted {src.name} -> {dest.name} ({img.size[0]}x{img.size[1]})")


def make_transparent_webp(
    src: Path,
    dest: Path,
    max_size: tuple[int, int],
    white_threshold: int = 235,
    dark_threshold: int = 35,
) -> None:
    """Strip near-white or near-black backgrounds and save as transparent WebP."""
    img = Image.open(src).convert("RGBA")
    pixels = img.load()
    width, height = img.size
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            if r >= white_threshold and g >= white_threshold and b >= white_threshold:
                pixels[x, y] = (r, g, b, 0)
            elif r <= dark_threshold and g <= dark_threshold and b <= dark_threshold:
                pixels[x, y] = (r, g, b, 0)
    img.thumbnail(max_size, Image.Resampling.LANCZOS)
    img.save(dest, "WEBP", quality=92, method=6)
    print(f"Created transparent image: {dest.name} ({img.size[0]}x{img.size[1]})")


def make_transparent_logo(src: Path, dest: Path, threshold: int = 235) -> None:
    make_transparent_webp(src, dest, (320, 120), white_threshold=threshold)


def make_favicon(src: Path, dest: Path, size: int = 64, threshold: int = 235) -> None:
    img = Image.open(src).convert("RGBA")
    pixels = img.load()
    width, height = img.size
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            if r >= threshold and g >= threshold and b >= threshold:
                pixels[x, y] = (r, g, b, 0)
            elif r <= 35 and g <= 35 and b <= 35:
                pixels[x, y] = (r, g, b, 0)
    img.thumbnail((size - 8, size - 8), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    x = (size - img.width) // 2
    y = (size - img.height) // 2
    canvas.paste(img, (x, y), img)
    canvas.save(dest, "WEBP", quality=92, method=6)
    print(f"Created transparent favicon: {dest.name} ({size}x{size})")


def process_images() -> None:
    IMG_DIR.mkdir(parents=True, exist_ok=True)

    logo_png = IMG_DIR / "logo.png"
    logo_webp = IMG_DIR / "logo.webp"
    logo_footer = IMG_DIR / "logo-footer.webp"
    if logo_png.exists():
        make_transparent_webp(logo_png, logo_webp, (512, 160))
        make_transparent_logo(logo_png, logo_footer)

    favicon_png = IMG_DIR / "favicon.png"
    favicon_webp = IMG_DIR / "favicon.webp"
    favicon_src = favicon_png if favicon_png.exists() else logo_png
    if favicon_src.exists():
        make_favicon(favicon_src, favicon_webp)

    for src in list(IMG_DIR.iterdir()):
        if src.suffix.lower() in (".png", ".jpg", ".jpeg") and src.stem not in {"logo", "favicon"}:
            dest = src.with_suffix(".webp")
            if not dest.exists() or src.stat().st_mtime > dest.stat().st_mtime:
                convert_to_webp(src, dest)
        elif src.suffix.lower() in (".png", ".jpg", ".jpeg") and src.stem in {"logo", "favicon"}:
            continue

    skip = {"logo.webp", "logo-footer.webp", "favicon.webp"}
    for webp in IMG_DIR.glob("*.webp"):
        if webp.name in skip:
            continue
        img = Image.open(webp)
        if img.width > 1200:
            ratio = 1200 / img.width
            resized = img.resize((1200, int(img.height * ratio)), Image.Resampling.LANCZOS)
            exif = img.info.get("exif")
            resized.save(webp, "WEBP", quality=82, method=6, exif=exif if exif else b"")
            print(f"Resized {webp.name} -> {resized.size[0]}x{resized.size[1]}")

    try:
        import piexif

        def to_dms(dec: float) -> tuple:
            dec = abs(dec)
            d = int(dec)
            m = int((dec - d) * 60)
            s = (dec - d - m / 60) * 3600
            return ((d, 1), (m, 1), (int(s * 100), 100))

        for webp in IMG_DIR.glob("*.webp"):
            if webp.name in {"logo.webp", "logo-footer.webp", "favicon.webp"}:
                continue
            lat, lon = get_coords(webp.name)
            exif_dict = {
                "GPS": {
                    piexif.GPSIFD.GPSLatitudeRef: b"N" if lat >= 0 else b"S",
                    piexif.GPSIFD.GPSLatitude: to_dms(lat),
                    piexif.GPSIFD.GPSLongitudeRef: b"W" if lon < 0 else b"E",
                    piexif.GPSIFD.GPSLongitude: to_dms(abs(lon)),
                }
            }
            exif_bytes = piexif.dump(exif_dict)
            img = Image.open(webp)
            img.save(webp, "WEBP", quality=82, exif=exif_bytes)
            print(f"Geotagged {webp.name} ({lat}, {lon})")
    except ImportError:
        print("piexif not installed — skipping EXIF geotagging (images still converted)")


if __name__ == "__main__":
    process_images()
