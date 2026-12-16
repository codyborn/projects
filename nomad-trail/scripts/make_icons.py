#!/usr/bin/env python3
"""App icons for The Nomad Trail, drawn as Game Boy era pixel art on a 64x64 grid (palette colors only, no
anti-aliasing) and nearest-upscaled to every size the PWA/iOS needs.

Key art: the nomad (black swept-up hair, maroon neck gaiter, headphones round the neck, olive top, big pack and
rolled mat) standing on top of a shaded pixel globe with real continent outlines (Africa/Europe face) and dithered
sand deserts, one dashed elliptical orbit (the travel trail) round the globe with a small jet riding its front
arc, all against a banded twilight sky with a sunset halo behind the planet.

Writes (all full-bleed, opaque):
  public/icon-192.png, public/icon-512.png       manifest "any" icons
  public/icon-maskable-512.png                    manifest "maskable" (art inside the central 80% safe zone)
  public/apple-touch-icon.png                     180x180 for iOS home screen
  public/favicon-32.png                           32x32 browser tab icon (simplified, drawn on a 32 grid)
Run: python3 scripts/make_icons.py   (from anywhere)
"""
import math
import os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'public')

# Subset of src/core/palette.ts (keep in sync; use ONLY these colors).
_HEX = dict(night0=0x0b0f1a, night1=0x141a2e, night2=0x1f2a48, night3=0x2e3d66,
            dusk0=0x3b2a5a, dusk1=0x5a2f6e, dusk2=0x8b3a7a, dusk3=0xc4457a,
            sun0=0xe8663d, sun1=0xf29e4c, sun2=0xf7cf6b, sun3=0xfff2b0,
            sky0=0x2b6cb0, sky1=0x4a9bd6, sky2=0x8fd3f4, sky3=0xdff6ff,
            sea0=0x0f4c5c, sea1=0x1b7f8c, sea2=0x35b3a9, sea3=0x9fe7d8,
            grass0=0x2f5d3a, grass1=0x4f8a4b, grass2=0x8cc46b, grass3=0xd6e8a0,
            earth0=0x3d2b1f, earth1=0x6b4a32, earth2=0xa8794e, earth3=0xe0b98a,
            ink=0x0a0a12, gray0=0x3a3f4b, gray1=0x6e7484, gray2=0xb4b9c4, white=0xf4f1ea,
            red=0xd63c3c, neon=0x3ef0c8, pink=0xff6fa8)
PAL = {k: ((v >> 16) & 255, (v >> 8) & 255, v & 255) for k, v in _HEX.items()}
BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def dith(x, y, t):
    """Ordered dither: True with probability t (0..1) in a 4x4 Bayer pattern."""
    return (BAYER[y & 3][x & 3] + 0.5) / 16 < t


# ---------------------------------------------------------------- land mask (simplified real coastlines)
# (lon, lat) polygons, coarse but true to the real continent silhouettes at globe-icon resolution.
CONTINENTS = {
    'africa': [(-6, 36), (10, 37), (11, 33), (20, 31), (32, 31), (34, 28), (38, 20), (43, 12), (51, 12), (48, 5),
               (44, 0), (40, -10), (40, -16), (35, -24), (32, -29), (27, -34), (20, -35), (18, -32), (12, -18),
               (13, -6), (9, -1), (9, 4), (5, 6), (-8, 4), (-13, 8), (-17, 14), (-17, 21), (-13, 27), (-9, 32)],
    'madagascar': [(44, -25), (47, -25), (50, -15), (49, -12), (44, -17)],
    'eurasia': [(-9, 37), (-9, 43), (-2, 43), (-4, 48), (2, 51), (8, 54), (14, 54), (21, 57), (24, 59), (29, 60),
                (23, 61), (25, 65), (30, 70), (40, 67), (45, 68), (60, 69), (70, 73), (80, 73), (100, 77),
                (110, 74), (130, 72), (140, 72), (160, 70), (180, 68), (180, 65), (170, 60), (163, 58), (156, 51),
                (140, 54), (135, 43), (129, 35), (122, 40), (121, 31), (117, 24), (109, 21), (106, 10), (103, 1),
                (100, 6), (98, 16), (94, 17), (92, 22), (88, 22), (80, 15), (77, 8), (73, 17), (67, 25), (57, 25),
                (56, 23), (52, 17), (45, 13), (43, 13), (39, 22), (35, 28), (34, 31), (36, 36), (28, 37), (26, 40),
                (23, 37), (20, 40), (19, 42), (14, 45), (12, 44), (16, 40), (16, 38), (12, 38), (10, 44), (3, 43),
                (-1, 37), (-6, 36)],
    'scandinavia': [(5, 58), (10, 59), (12, 56), (16, 56), (19, 60), (17, 63), (22, 66), (25, 69), (15, 69), (5, 62)],
    'britain': [(-5, 50), (1, 51), (2, 53), (-2, 56), (-3, 58), (-6, 58), (-5, 55), (-3, 54), (-5, 52)],
    'ireland': [(-10, 52), (-6, 52), (-6, 55), (-8, 55)],
    'iceland': [(-24, 64), (-14, 64), (-14, 66), (-22, 66)],
    'n_america': [(-168, 66), (-162, 70), (-140, 70), (-125, 70), (-110, 68), (-95, 72), (-85, 70), (-80, 63),
                  (-94, 60), (-92, 57), (-82, 55), (-79, 52), (-77, 60), (-70, 59), (-65, 60), (-60, 55), (-56, 52),
                  (-60, 47), (-66, 44), (-70, 42), (-74, 40), (-76, 35), (-81, 31), (-80, 25), (-82, 27), (-84, 30),
                  (-90, 29), (-97, 28), (-97, 22), (-95, 18), (-91, 19), (-87, 21), (-88, 16), (-83, 15), (-83, 10),
                  (-77, 8), (-80, 7), (-85, 10), (-92, 15), (-105, 20), (-110, 24), (-113, 31), (-115, 30),
                  (-110, 23), (-118, 33), (-124, 40), (-124, 48), (-130, 55), (-140, 60), (-150, 60), (-160, 58),
                  (-165, 62)],
    'greenland': [(-55, 60), (-45, 60), (-40, 65), (-20, 70), (-20, 80), (-40, 83), (-60, 82), (-70, 78), (-58, 75),
                  (-53, 68)],
    's_america': [(-77, 8), (-72, 12), (-62, 11), (-52, 5), (-50, 0), (-35, -5), (-38, -13), (-40, -22), (-48, -26),
                  (-53, -34), (-58, -35), (-62, -39), (-65, -45), (-68, -50), (-69, -55), (-73, -53), (-75, -45),
                  (-73, -37), (-71, -30), (-70, -18), (-76, -14), (-81, -6), (-80, 0), (-78, 2)],
    'australia': [(114, -22), (114, -34), (118, -35), (130, -32), (138, -35), (141, -38), (147, -38), (150, -37),
                  (153, -30), (153, -25), (146, -19), (142, -11), (136, -12), (131, -11), (126, -14), (122, -18)],
    'japan': [(130, 31), (135, 34), (140, 35), (142, 40), (141, 45), (139, 42), (136, 36), (131, 34)],
}
LAKES = {  # inland seas cut back out of Eurasia
    'black': [(28, 42), (29, 45), (33, 46), (38, 47), (41, 42), (36, 41)],
    'caspian': [(47, 37), (54, 37), (53, 42), (51, 47), (47, 45)],
}
_MW, _MH = 720, 360  # half-degree equirectangular mask


def _xy(lon, lat):
    return ((lon + 180) / 360 * _MW, (90 - lat) / 180 * _MH)


LAND = Image.new('L', (_MW, _MH), 0)
_d = ImageDraw.Draw(LAND)
for poly in CONTINENTS.values():
    _d.polygon([_xy(*p) for p in poly], fill=255)
for poly in LAKES.values():
    _d.polygon([_xy(*p) for p in poly], fill=0)
_d.rectangle([0, _xy(0, -66)[1], _MW, _MH], fill=255)  # Antarctica


def is_land(lat, lon):
    x, y = _xy(((lon + 180) % 360) - 180, lat)
    return LAND.getpixel((min(_MW - 1, int(x)), min(_MH - 1, int(y)))) > 127


DESERTS = [  # (lat, lon, lat radius, lon radius): Sahara, Arabia, Rub' al Khali core, Australian outback
    (23, 8, 9, 21), (24, 45, 7, 8), (20, 50, 4, 5), (-25, 132, 6, 11)]


def desert(lat, lon):
    """Sand weight 0..1: 1 in the heart of a desert, fading to 0 at its edge (dithered into the green)."""
    best = 0.0
    for la, lo, rla, rlo in DESERTS:
        d = math.hypot((lat - la) / rla, (lon - lo) / rlo)
        best = max(best, min(1.0, max(0.0, (1 - d) / 0.4)))
    return best


# ---------------------------------------------------------------- sprites
NOMAD = [  # 20 x 25, facing the viewer: black hair swept up and back with a side part (no hat), short faded
    # sides, dark brows, slight closed-mouth smile, maroon neck gaiter, black headphones round the neck, olive
    # long-sleeve top with pack straps. Drawn over PACK (big trekking pack + rolled mat behind him).
    '....kkkk............',
    '...krrmmkkkk........',
    '...krmmrrmmmkkk.....',
    '...kmmmmmrHmmmmkk...',
    '....khmmmmmmrkhk....',
    '....kfhhhhssssfk....',
    '....kfssssssssfk....',
    '....ksbbbssbbbsk....',
    '...kSssssssssssSk...',
    '...kSssessssessSk...',
    '....kssessssessk....',
    '....kssswsswsssk....',
    '....kSssswwsssSk....',
    '.....kSssssssSk.....',
    '....ppkgGggGkpp.....',
    '..kpqppggggggpqppk..',
    '..kpppQGGGGGGQpppk..',
    '..kOppooooooooppOk..',
    '..kOtloooooooootOk..',
    '..kstooooooooootsk..',
    '..ksOOOOOOOOOOOOsk..',
    '....kdddddddddDk....',
    '....kddDk..kddDk....',
    '...kBBBBk..kBBBBk...',
    '...kkkkkk..kkkkkk...',
]
PACK = [  # 20 wide, drawn first at the same origin (rows counted from the top of NOMAD)
    *([''] * 8),
    '.kkk................',
    'kyYyk...............',
    'kyYyk...............',
    'kyYyk...............',
    'kyYykkkkkkkkkkkkkk..',
    'kyYyaaaaaaaaaaaaaak.',
    'kyYyaaaaaaaaaaaaaaak',
    'kkkkAAAAAAAAAAAAAAAk',
    'kaAAAAAAAAAAAAAAAAAk',
    'kaAAAAAAAAAAAAAAAAAk',
    'kaAAAAAAAAAAAAAAAAAk',
    'kaAAAAAAAAAAAAAAAAAk',
    'kAAAAAAAAAAAAAAAAAAk',
    '.kkkkkkkkkkkkkkkkkk.',
]
NOMAD_COL = dict(k='ink', h='night0', m='night1', r='night3', H='gray0', f='gray0',  # black hair: ramp, rim, sheen, faded sides
                 s='earth3', S='earth2', e='ink', b='ink', w='earth1',  # face: dark brows, slight smile
                 g='dusk2', G='dusk1',  # maroon neck gaiter
                 p='gray0', q='gray1', Q='ink',  # black over-ear headphones (gray0 body so they read against the ink outline) round the neck
                 o='grass1', O='grass0', l='grass2', t='earth0',  # olive long-sleeve top, pack straps
                 d='night3', D='night2', B='earth0',  # trousers, boots
                 y='sun2', Y='sun1', a='earth2', A='earth1')  # rolled mat, pack
assert all(len(r) == 20 for r in NOMAD + PACK if r)

PLANE = [  # top-down jet, nose right (its direction of travel along the orbit): swept wings, tail fins.
    # The ink outline is added by outlined().
    '...ww....',
    '....ww...',
    'w...wgw..',
    'wwwwwwwww',
    'g...wgg..',
    '....gg...',
    '...gg....',
]


def outlined(rows):
    """Pad a sprite by 1 and add a 1px ink outline (8-neighbour) around every opaque cell."""
    h, w = len(rows), len(rows[0])
    grid = [['.'] * (w + 2) for _ in range(h + 2)]
    for j, row in enumerate(rows):
        for i, ch in enumerate(row):
            if ch != '.':
                grid[j + 1][i + 1] = ch
    for j in range(h + 2):
        for i in range(w + 2):
            if grid[j][i] == '.' and any(0 <= j + dj < h + 2 and 0 <= i + di < w + 2 and grid[j + dj][i + di] not in '.k'
                                         for dj in (-1, 0, 1) for di in (-1, 0, 1)):
                grid[j][i] = 'k'
    return [''.join(r) for r in grid]


def blit(px, rows, ox, oy, cmap):
    for j, row in enumerate(rows):
        for i, ch in enumerate(row):
            if ch != '.':
                c = cmap[ch]
                if isinstance(c, tuple):  # 50% checker of two palette colors (GB-style mixed tone)
                    c = c[(ox + i + oy + j) & 1]
                px[ox + i, oy + j] = PAL[c]


# ---------------------------------------------------------------- scene
SKY_BANDS = [  # (start row on the 64 grid, color): banded twilight, dark at the top, sunset at the horizon
    (0, 'night2'), (8, 'night3'), (15, 'dusk0'), (22, 'dusk1'), (30, 'dusk2'), (38, 'dusk3'), (47, 'sun0'),
]
STARS = [(5, 5, 1), (14, 11, 0), (53, 4, 0), (59, 13, 1), (44, 7, 0), (8, 18, 0), (56, 22, 0), (3, 27, 0),
         (22, 3, 0), (41, 1, 0), (49, 15, 0)]


def ring(d, x, y, edges):
    """Pick a color from concentric bands with 1px checker seams. edges: [(radius, color_inside), ...]."""
    for r, col in edges:
        if d < r - 0.5:
            return col
    return None


def draw_scene(N=64, off=0, favicon=False):
    """Render the key art. N = canvas size in art pixels; the 64-grid art is placed at (off, off).
    favicon=True draws a simplified 32-grid version (globe + halo, no figure)."""
    im = Image.new('RGB', (N, N), PAL['night1'])
    px = im.load()
    sc = 0.5 if favicon else 1.0
    # sky bands (extended past the 64 grid for the maskable canvas), checker seam on each band edge
    for y in range(N):
        gy = (y - off) / sc
        idx = max(k for k, (st, _) in enumerate(SKY_BANDS) if gy >= st or k == 0)
        for x in range(N):
            col = SKY_BANDS[idx][1]
            if idx + 1 < len(SKY_BANDS) and SKY_BANDS[idx + 1][0] - gy <= sc and dith(x, y, 0.5):
                col = SKY_BANDS[idx + 1][1]
            px[x, y] = PAL[col]
    if not favicon:
        stars = list(STARS)
        if off:  # a few extra stars in the maskable bleed
            stars += [(-5, 3, 0), (68, 6, 0), (-6, 16, 1), (70, 20, 0), (30, -5, 0)]
        for sx, sy, big in stars:
            x, y = sx + off, sy + off
            if not (1 <= x < N - 1 and 1 <= y < N - 1):
                continue
            px[x, y] = PAL['sun3'] if big else PAL['white']
            if big:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    px[x + dx, y + dy] = PAL['sky2']

    if favicon:
        cx, cy, R = 16, 16, 13
    else:
        cx, cy, R = 32 + off, 42 + off, 17
    # sunset halo behind the planet: clean concentric bands
    halo = [(R + 3, 'sun3'), (R + 5.5, 'sun2'), (R + 8, 'sun1')] if not favicon else [(R + 2, 'sun3'), (R + 3.5, 'sun2')]
    for y in range(N):
        for x in range(N):
            c = ring(math.hypot(x + 0.5 - cx, y + 0.5 - cy), x, y, halo)
            if c:
                px[x, y] = PAL[c]

    # orbit trail (the "trail"): one tilted ellipse traced as a pixel-perfect 1px line (no L-corners) and
    # dashed by pixel count so the dashes are even all the way round. Front arc: white dashes with an ink
    # underside; back arc (behind the globe): thinner, darker dusk0 dashes.
    ra, rb, tilt = (R + 10, 9.0, -0.2) if not favicon else (R + 3, 3.0, -0.2)
    tcy = cy + (3 if not favicon else 1)

    def tpt(a):
        x0, y0 = ra * math.cos(a), rb * math.sin(a)
        return cx + x0 * math.cos(tilt) - y0 * math.sin(tilt), tcy + x0 * math.sin(tilt) + y0 * math.cos(tilt)

    path = []  # [(x, y, is_front)] in order round the ellipse
    for k in range(4000):
        a = k / 4000 * 2 * math.pi
        fx, fy = tpt(a)
        q = (int(math.floor(fx)), int(math.floor(fy)), math.sin(a) > 0)
        if not path or q[:2] != path[-1][:2]:
            path.append(q)
    if path[0][:2] == path[-1][:2]:
        path.pop()
    i = 1
    while i < len(path) - 1:  # drop the corner pixel of any L so the line stays 1px thin
        (x0, y0, _), (x2, y2, _) = path[i - 1], path[i + 1]
        if abs(x2 - x0) == 1 and abs(y2 - y0) == 1:
            path.pop(i)
        else:
            i += 1

    onpath = {(x, y) for x, y, _ in path}

    def draw_trail(front):
        for n, (x, y, f) in enumerate(path):
            if f != front or n % 7 >= 5 or not (0 <= x < N and 0 <= y < N):  # 5 on, 2 off
                continue
            if front:  # white dash with an ink underside: reads on the globe, the halo and the sky alike
                px[x, y] = PAL['white']
                if y + 1 < N and (x, y + 1) not in onpath:
                    px[x, y + 1] = PAL['ink']
            else:
                px[x, y] = PAL['dusk0']

    if not favicon:
        draw_trail(False)
    # globe: orthographic projection centered on Africa/Europe, lit from the upper left, banded shading
    lat0, lon0 = math.radians(14), math.radians(16)
    L = (-0.42, -0.5, 0.76)
    Ln = math.sqrt(sum(v * v for v in L))
    L = tuple(v / Ln for v in L)
    TH = (-0.1, 0.3, 0.7, 0.93)  # thresholds: night | shade | mid | lit | highlight
    for y in range(N):
        for x in range(N):
            nx, ny = (x + 0.5 - cx) / R, (y + 0.5 - cy) / R
            r2 = nx * nx + ny * ny
            if r2 >= 1:
                continue
            nz = math.sqrt(1 - r2)
            yy = -ny
            lat = math.asin(max(-1, min(1, yy * math.cos(lat0) + nz * math.sin(lat0))))
            lon = lon0 + math.atan2(nx, nz * math.cos(lat0) - yy * math.sin(lat0))
            la, lo = math.degrees(lat), math.degrees(lon)
            lit = nx * L[0] + ny * L[1] + nz * L[2]
            land = is_land(la, lo)
            if land and (la > 62 and lo < -15 or la < -66):  # Greenland / Antarctica ice
                ramp = ('gray0', 'gray1', 'gray2', 'white', 'white')
            elif land and dith(x, y, desert(la, lo)):  # sand, stepped into the green with a Bayer dither
                ramp = ('earth1', 'earth2', 'earth3', 'earth3', 'sun3')
            elif land:
                ramp = ('grass0', 'grass1', 'grass1', 'grass2', 'grass3')
            elif la > 78:
                ramp = ('night3', 'gray1', 'gray2', 'sky3', 'white')
            else:
                ramp = ('night2', 'night3', 'sky0', 'sky1', 'sky2')
            lvl = 0
            for k, t in enumerate(TH):
                if lit > t:  # hard bands, no dither: keeps the coastlines readable
                    lvl = k + 1
            px[x, y] = PAL[ramp[lvl]]
    # ocean glint, upper left
    if not favicon:
        for hx, hy in ((-10, -9), (-9, -10), (-8, -11), (-11, -8), (-11, -7)):
            x, y = cx + hx, cy + hy
            if px[x, y] in (PAL['sky0'], PAL['sky1']):
                px[x, y] = PAL['sky3']
    # 1px ink outline + rim light on the lit edge
    for y in range(N):
        for x in range(N):
            dx, dy = x + 0.5 - cx, y + 0.5 - cy
            d = math.hypot(dx, dy)
            if R <= d < R + 1.2:
                px[x, y] = PAL['ink']
            elif R - 1 <= d < R and (dx + dy) < -R * 0.7:
                px[x, y] = PAL['sky3'] if px[x, y] not in (PAL['grass2'], PAL['grass3'], PAL['earth3']) else PAL['grass3']

    if favicon:
        return im

    draw_trail(True)
    # the jet rides the front of the orbit at its lowest point, where the path runs level, nose along the path
    ap = math.atan2(rb * math.cos(tilt), ra * math.sin(tilt))  # dy/da = 0 on the front arc
    fx, fy = tpt(ap)
    plane = outlined(PLANE)
    blit(px, plane, int(round(fx)) - len(plane[0]) // 2, int(round(fy)) - len(plane) // 2,
         dict(k='ink', w='white', g='gray2'))
    # the nomad standing on the north pole, big pack + rolled mat behind him
    ox, oy = cx - 10, cy - R - len(NOMAD) + 1
    blit(px, PACK, ox, oy, NOMAD_COL)
    blit(px, NOMAD, ox, oy, NOMAD_COL)
    return im


def save(img, size, name, top=None):
    """Integer nearest upscale (crisp, uniform pixels), then crop the few extra bleed pixels to `size`
    (centered horizontally; `top` overrides how many pixels are cut from the top, default centered)."""
    w = img.size[0]
    k = -(-size // w)
    out = img.resize((w * k, w * k), Image.NEAREST)
    m = (out.size[0] - size) // 2
    t = m if top is None else top
    out.crop((m, t, m + size, t + size)).save(os.path.join(OUT, name))


def main():
    os.makedirs(OUT, exist_ok=True)
    art = draw_scene(64)
    save(art, 512, 'icon-512.png')
    save(art, 192, 'icon-192.png')
    # 3x = 192: crop 1 sky art row at the top (keeps the hair outline), 3 halo rows at the bottom, 2 per side
    save(art, 180, 'apple-touch-icon.png', top=3)
    # maskable: the 64-grid art at 6x (384px = 75% of 512, inside the 80% safe zone) on an 86-grid canvas
    # with the sky extended into the bleed; 86*6 = 516 is center-cropped to 512
    save(draw_scene(86, off=11), 512, 'icon-maskable-512.png')
    save(draw_scene(32, favicon=True), 32, 'favicon-32.png')
    print('icons written to', os.path.normpath(OUT))


if __name__ == '__main__':
    main()
