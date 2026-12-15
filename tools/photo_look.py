"""Final look: film-led with a touch of teal, applied at partial strength so original colours stay. Row 0 natural, row 1 final."""
import numpy as np
from PIL import Image
import grade as g
import grade2 as g2

TW, TH = 900, 675
PHOTOS = g.PHOTOS + [("eaa6c54b-image.jpg", (210, 967, 1328, 1805))]  # toast loaf on its tin
STRENGTH = 0.6  # share of the graded image; the rest stays natural


def look(a):
    nat = g.natural(a)
    graded = 0.1 + g2.tone(g.saturate(g2.warm(nat, 1.06, 0.88), 0.86), [-0.02, 0.006, 0.02], [0.015, 0.0, -0.015]) * 0.86
    graded = g2.grain(graded, 0.02)
    return nat * (1 - STRENGTH) + graded * STRENGTH


sheet = np.zeros((TH * 2, TW * len(PHOTOS), 3), np.float32)
for c, (f, box) in enumerate(PHOTOS):
    base = g.fit(Image.open(g.UP + f).convert("RGB"), box)
    sheet[:TH, c * TW:(c + 1) * TW] = np.clip(g.natural(base), 0, 1)
    sheet[TH:, c * TW:(c + 1) * TW] = np.clip(look(base), 0, 1)
img = Image.fromarray((sheet * 255).astype(np.uint8))
img.save("grade-final.jpg", quality=86)
img.resize((1500, 450)).save("preview-final.jpg", quality=80)
