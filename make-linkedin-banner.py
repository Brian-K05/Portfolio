"""LinkedIn banner 1584x396 — cream studio, same as the portfolio."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1584, 396
CREAM = (245, 242, 236)
INK = (23, 20, 17)
MUTE = (110, 106, 100)
TERRACOTTA = (196, 92, 62)
FONT_DIR = r"C:\Users\Windows 11\Documents\Portfolio\assets\fonts"
OUT = r"C:\Users\Windows 11\Documents\Portfolio\linkedin-banner.jpg"

serif = ImageFont.truetype(fr"{FONT_DIR}\InstrumentSerif-Regular.ttf", 118)
serif_it = ImageFont.truetype(fr"{FONT_DIR}\InstrumentSerif-Italic.ttf", 118)
sans = ImageFont.truetype(fr"{FONT_DIR}\InstrumentSans-Regular.ttf", 26)
sans_sm = ImageFont.truetype(fr"{FONT_DIR}\InstrumentSans-Medium.ttf", 18)

img = Image.new("RGB", (W, H), CREAM)
draw = ImageDraw.Draw(img)

# Soft terracotta orb on the right (portfolio life-orb)
orb = Image.new("L", (720, 720), 0)
od = ImageDraw.Draw(orb)
od.ellipse((0, 0, 719, 719), fill=255)
orb = orb.filter(ImageFilter.GaussianBlur(90))
orb_col = Image.new("RGB", orb.size, TERRACOTTA)
img.paste(orb_col, (W - 620, -180), orb)

ink_orb = Image.new("L", (500, 500), 0)
idraw = ImageDraw.Draw(ink_orb)
idraw.ellipse((0, 0, 499, 499), fill=255)
ink_orb = ink_orb.filter(ImageFilter.GaussianBlur(100))
ink_col = Image.new("RGB", ink_orb.size, INK)
img.paste(ink_col, (980, 80), Image.eval(ink_orb, lambda p: int(p * 0.18)))

# Faint architectural grid
grid = ImageDraw.Draw(img)
for x in range(40, W, 48):
    grid.line([(x, 0), (x, H)], fill=(23, 20, 17, ), width=1)
for y in range(20, H, 48):
    grid.line([(0, y), (W, y)], fill=(23, 20, 17), width=1)
# Grid is too strong as opaque lines — overlay cream at 88%
wash = Image.new("RGB", (W, H), CREAM)
img = Image.blend(img, wash, 0.88)
draw = ImageDraw.Draw(img)

# Keep left ~420px quiet for the profile photo
right = 1500
# Wordmark
brian = "Brian"
dot = "."
bx = 720
by = 118
draw.text((bx, by), brian, font=serif, fill=INK)
bw = draw.textlength(brian, font=serif)
draw.text((bx + bw - 6, by), dot, font=serif, fill=TERRACOTTA)

# Hairline
line_y = by + 148
draw.line([(bx, line_y), (bx + 420, line_y)], fill=TERRACOTTA, width=2)

# Kicker
kicker = "Software developer  ·  Backend  ·  Taguig City"
draw.text((bx, line_y + 22), kicker, font=sans, fill=MUTE)

# Small index like the site
draw.text((bx, 48), "BRIAN KYLE SALOR", font=sans_sm, fill=MUTE)

img = img.convert("RGB")
img.save(OUT, "JPEG", quality=94, optimize=True)
print("wrote", OUT, img.size)
