from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1] / "tmp" / "pdfs"
files = sorted(root.glob("*.png"))
thumbs = []
for file in files:
    image = Image.open(file).convert("RGB")
    image.thumbnail((420, 600))
    canvas = Image.new("RGB", (440, 650), "white")
    canvas.paste(image, ((440 - image.width) // 2, 28))
    ImageDraw.Draw(canvas).text((12, 8), file.name, fill="black")
    thumbs.append(canvas)

sheet = Image.new("RGB", (440 * 5, 650 * 2), "#d9d9d9")
for index, thumb in enumerate(thumbs):
    sheet.paste(thumb, ((index % 5) * 440, (index // 5) * 650))
sheet.save(root / "contact-sheet.png")
