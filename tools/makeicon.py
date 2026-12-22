# Zeichnet das App-Icon und baut es in logbuch.js ein:  python tools/makeicon.py
# Danach index.html neu bauen:  python tools/rebuild.py
# Motiv: die Frucht aus der Obstkiste mit einer Hantel darin (Essen + Training).
# Die Farben kommen aus den Design-Tokens in logbuch.js. Braucht Pillow.
import base64, io, os, re
from PIL import Image, ImageDraw

TOOLS = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(TOOLS, "..", "logbuch.js")
src = open(APP, encoding="utf-8", newline="").read()

def tok(name):  # erster Treffer = helle Palette
    return re.search(re.escape(name) + r":\s*(#[0-9A-Fa-f]{6});", src).group(1)

GRUND, FRUCHT, BLATT = tok("--sonne"), tok("--mp"), tok("--auf-sonne")

# Masse im 512er-Raster. Alles liegt im Kreis mit Radius 205 um die Mitte,
# damit auch runde Android-Masken nichts abschneiden.
CX, CY, R = 256, 290, 152
FEIN = 4  # vergroessert zeichnen, dann verkleinern: glatte Kanten

def kurve(p0, p1, p2, p3, n=60):
    return [tuple((1-t)**3*a + 3*(1-t)**2*t*b + 3*(1-t)*t*t*c + t**3*d
                  for a, b, c, d in zip(p0, p1, p2, p3)) for t in (i/n for i in range(n+1))]

def icon(sz):
    k = sz * FEIN / 512
    img = Image.new("RGB", (sz*FEIN, sz*FEIN), GRUND)
    d = ImageDraw.Draw(img)
    def pille(cx, cy, w, h):
        d.rounded_rectangle([(cx-w/2)*k, (cy-h/2)*k, (cx+w/2)*k, (cy+h/2)*k], radius=min(w, h)/2*k, fill=GRUND)
    # Blatt und Kreis: gleiche Form wie die Fruechte in der Obstkiste (viewBox 30 x 34)
    f = R / 13.5
    blatt = kurve((15, 8), (16, 4), (19, 1), (23, 1)) + kurve((23, 1), (23, 5), (20, 8), (15, 8))
    d.polygon([((CX + (x-15)*f)*k, (CY + (y-20)*f)*k) for x, y in blatt], fill=BLATT)
    d.ellipse([(CX-R)*k, (CY-R)*k, (CX+R)*k, (CY+R)*k], fill=FRUCHT)
    # Hantel
    pille(CX, CY, 232, 36)
    pille(CX-62, CY, 44, 140)
    pille(CX+62, CY, 44, 140)
    return img.resize((sz, sz), Image.LANCZOS)

for sz in (180, 512):
    buf = io.BytesIO()
    icon(sz).quantize(64, dither=Image.Dither.NONE).save(buf, "PNG", optimize=True)
    b64 = base64.b64encode(buf.getvalue()).decode()
    src, n = re.subn(r"(const ICON%d='data:image/png;base64,)[^']*'" % sz, lambda m: m.group(1) + b64 + "'", src)
    assert n == 1, "ICON%d nicht gefunden" % sz
    open(os.path.join(TOOLS, "icon%d.txt" % sz), "w", newline="").write(b64)
    print("icon", sz, len(b64), "Zeichen")
open(APP, "w", encoding="utf-8", newline="").write(src)
