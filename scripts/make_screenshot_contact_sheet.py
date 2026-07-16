from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[1]
PROJECTS = [
    "football-watch-party",
    "pet-grooming-assistant",
    "anti-fraud-dashboard",
    "store-weather-ops",
    "topic-radar-workbench",
]
OUTPUT = ROOT / "tmp" / "screenshots" / "contact-sheet.png"
THUMBNAIL = (420, 260)
CELL = (460, 320)


def font(size: int):
    candidates = [
        Path("C:/Windows/Fonts/msjh.ttc"),
        Path("C:/Windows/Fonts/arial.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size=size)
    return ImageFont.load_default()


shots = []
for project in PROJECTS:
    for path in sorted((ROOT / project / "portfolio").glob("*.png")):
        shots.append((project, path))

columns = 5
rows = (len(shots) + columns - 1) // columns
canvas = Image.new("RGB", (columns * CELL[0], rows * CELL[1]), "#eef2f5")
draw = ImageDraw.Draw(canvas)
label_font = font(18)

for index, (project, path) in enumerate(shots):
    image = Image.open(path).convert("RGB")
    image.thumbnail(THUMBNAIL, Image.Resampling.LANCZOS)
    x = (index % columns) * CELL[0] + (CELL[0] - image.width) // 2
    y = (index // columns) * CELL[1] + 10
    canvas.paste(image, (x, y))
    label = f"{project}\n{path.name}"
    draw.multiline_text((index % columns * CELL[0] + 18, y + image.height + 8), label, fill="#182126", font=label_font, spacing=3)

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
canvas.save(OUTPUT, quality=92)
print(OUTPUT)
