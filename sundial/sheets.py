# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "openexr", "pillow>=11.3"]
# ///
"""Packs the frames of sundial.blood into the sheets for src/components/Sundial.astro.

Every sheet is one day between the solstices, with 6 x 6 cells: 35 hour angles
and, last, the wall without sun, which also stands in for hours before sunrise.
The shadows become black with alpha, so they fall on any colour of the band.

    uv run sundial/sheets.py <folder with the EXR files>
"""

import sys
from pathlib import Path

import numpy as np
import OpenEXR
from PIL import Image

frames = Path(sys.argv[1])
out = Path(__file__).parent.parent / "src/images/sundial"
out.mkdir(parents=True, exist_ok=True)


def shadow(path):
    channels = OpenEXR.File(str(path)).channels()
    light = channels["RGB" if "RGB" in channels else "RGBA"].pixels[..., :3].mean(-1)
    # Relative to the bare wall, which takes on the colour of the band.
    alpha = 1 - np.clip(light / np.median(light), 0, 1) ** (1 / 2.2)
    alpha = np.clip((alpha - 0.03) / 0.97, 0, 1)
    # Long shadows fade out instead of ending at the edge.
    height, width = alpha.shape
    x = np.minimum(np.arange(width), np.arange(width)[::-1]) / 40
    y = np.arange(height)[::-1] / 60
    alpha *= np.clip(x, 0, 1) * np.clip(y, 0, 1)[:, None]
    return np.round(alpha * 255).astype("uint8")


none = shadow(frames / "f259.exr")
height, width = none.shape
for day in range(7):
    sheet = np.zeros((6 * height, 6 * width, 4), "uint8")
    for cell in range(36):
        path = frames / f"f{day * 37 + cell + 1}.exr"
        lit = cell < 35 and path.exists()
        y, x = cell // 6 * height, cell % 6 * width
        sheet[y : y + height, x : x + width, 3] = shadow(path) if lit else none
    Image.fromarray(sheet).save(out / f"{day}.avif", quality=65, speed=4)
