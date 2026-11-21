"""Render the Apple logo into app/favicon.ico + app/icon.svg (browser tab icon).

Run: python scripts/make-favicon.py
No third-party SVG rasteriser needed: the glyph path is flattened here and
filled with PIL at 4x supersampling, then downsampled for crisp edges.
"""

import os
import re
from PIL import Image, ImageDraw

# Apple logo glyph (Simple Icons path, 24x24 viewBox).
APPLE_PATH = (
    "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 "
    "3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 "
    "3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 "
    "2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 "
    "2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 "
    "1.09-4.61 1.09z"
    "M15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 "
    "1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
)

TOKEN_RE = re.compile(r"[MmLlHhVvCcSsZz]|-?\d*\.?\d+(?:e[-+]?\d+)?")
STEPS = 24  # segments per curve


def tokens(path):
    return TOKEN_RE.findall(path)


def cubic(p0, p1, p2, p3, n=STEPS):
    out = []
    for i in range(1, n + 1):
        t = i / n
        u = 1 - t
        x = u**3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t**3 * p3[0]
        y = u**3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t**3 * p3[1]
        out.append((x, y))
    return out


def reflect(ctrl, around):
    return (2 * around[0] - ctrl[0], 2 * around[1] - ctrl[1])


def flatten(path):
    """Return a list of subpaths (lists of points) from an SVG path string."""
    t = tokens(path)
    i = 0
    subs, cur = [], []
    x = y = 0.0
    start = (0.0, 0.0)
    prev_ctrl = None
    cmd = None

    def num():
        nonlocal i
        v = float(t[i])
        i += 1
        return v

    while i < len(t):
        if re.fullmatch(r"[A-Za-z]", t[i]):
            cmd = t[i]
            i += 1
            if cmd in "Zz":
                if cur:
                    cur.append(start)
                    subs.append(cur)
                    cur = []
                x, y = start
                prev_ctrl = None
                continue
        rel = cmd.islower()
        c = cmd.upper()

        if c == "M":
            nx, ny = num(), num()
            x, y = (x + nx, y + ny) if rel else (nx, ny)
            if cur:
                subs.append(cur)
            cur = [(x, y)]
            start = (x, y)
            prev_ctrl = None
        elif c == "L":
            nx, ny = num(), num()
            x, y = (x + nx, y + ny) if rel else (nx, ny)
            cur.append((x, y))
            prev_ctrl = None
        elif c == "H":
            nx = num()
            x = x + nx if rel else nx
            cur.append((x, y))
            prev_ctrl = None
        elif c == "V":
            ny = num()
            y = y + ny if rel else ny
            cur.append((x, y))
            prev_ctrl = None
        elif c == "C":
            p1 = (num(), num())
            p2 = (num(), num())
            p3 = (num(), num())
            if rel:
                p1 = (x + p1[0], y + p1[1])
                p2 = (x + p2[0], y + p2[1])
                p3 = (x + p3[0], y + p3[1])
            cur += cubic((x, y), p1, p2, p3)
            prev_ctrl = p2
            x, y = p3
        elif c == "S":
            p2 = (num(), num())
            p3 = (num(), num())
            if rel:
                p2 = (x + p2[0], y + p2[1])
                p3 = (x + p3[0], y + p3[1])
            p1 = reflect(prev_ctrl, (x, y)) if prev_ctrl else (x, y)
            cur += cubic((x, y), p1, p2, p3)
            prev_ctrl = p2
            x, y = p3
        else:
            raise ValueError("unsupported command: " + str(cmd))

    if cur:
        subs.append(cur)
    return subs


def build_svg(size=64, pad_ratio=0.15, bg="#000000", fg="#ffffff", radius_ratio=0.2237):
    """Standalone SVG string: apple glyph centred on a rounded square."""
    scale = size * (1 - 2 * pad_ratio) / 24
    ox = size * pad_ratio
    oy = size * pad_ratio
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}" role="img" aria-label="Apple logo">
  <rect width="{size}" height="{size}" rx="{size * radius_ratio:.2f}" fill="{bg}"/>
  <g transform="translate({ox:.3f} {oy:.3f}) scale({scale:.4f})">
    <path d="{APPLE_PATH}" fill="{fg}"/>
  </g>
</svg>
"""


def render(size=512, pad_ratio=0.15, bg=(0, 0, 0, 255), fg=(255, 255, 255, 255), radius_ratio=0.2237):
    ss = 4
    big = size * ss
    img = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, big - 1, big - 1], radius=big * radius_ratio, fill=bg)

    scale = big * (1 - 2 * pad_ratio) / 24
    ox = oy = big * pad_ratio
    for sub in flatten(APPLE_PATH):
        pts = [(ox + px * scale, oy + py * scale) for px, py in sub]
        if len(pts) >= 3:
            d.polygon(pts, fill=fg)
    return img.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    app_dir = os.path.join(here, "app")

    icon = render(512)
    # .ico with the sizes browsers ask for
    icon.save(
        os.path.join(app_dir, "favicon.ico"),
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
    )
    icon.resize((180, 180), Image.LANCZOS).save(os.path.join(app_dir, "apple-icon.png"), format="PNG")
    with open(os.path.join(app_dir, "icon.svg"), "w", encoding="utf-8") as f:
        f.write(build_svg())
    print("wrote app/favicon.ico, app/apple-icon.png, app/icon.svg")
