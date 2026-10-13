# -*- coding: utf-8 -*-
"""Šarene izometrijske ikone kategorija: ista geometrija kao znak Kvadratora, tri tona po kategoriji.

Lijevi zid dobija svijetli ton, desni zid srednji, a pod, krov i prozori tamni ton boje kategorije.
"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
GEO = json.load(open(os.path.join(HERE, "ikone_geometrija.json"), encoding="utf-8"))
POLY = re.compile(r'<polygon fill="([^"]+)" points="([^"]+)"\s*/>')


def _face(points):
    pts = [tuple(map(float, p.split(","))) for p in points.split()]
    xs = sorted(set(round(x, 1) for x, _ in pts))
    if len(pts) != 4 or len(xs) != 2:
        return "top"  # romb (krov / pod / ploča)
    left = min(y for x, y in pts if round(x, 1) == xs[0])
    right = min(y for x, y in pts if round(x, 1) == xs[1])
    return "left" if left > right else "right"


def _center_x(points):
    xs = [float(p.split(",")[0]) for p in points.split()]
    return sum(xs) / len(xs)


def polygons(cat_icon, colors):
    """Lista (fill, points) za ikonu `cat_icon` obojenu paletom `colors` (l, r, d).

    Zid je "lijevi" ako mu je središte lijevo od najbližeg susjednog zida, pa svjetlo
    uvijek pada s lijeva, i za unutrašnji ugao (znak) i za vanjske stubiće.
    """
    polys = POLY.findall(GEO[cat_icon]["svg"])
    walls = [i for i, (f, p) in enumerate(polys) if f.lower() == "#3399cc" and _face(p) != "top"]
    side = {}
    for i in walls:
        cx = _center_x(polys[i][1])
        others = [j for j in walls if j != i]
        if not others:
            side[i] = "left"
            continue
        j = min(others, key=lambda j: abs(_center_x(polys[j][1]) - cx))
        side[i] = "left" if cx < _center_x(polys[j][1]) else "right"
    out = []
    for i, (fill, pts) in enumerate(polys):
        f = fill.lower()
        if f == "#ffffff":
            c = "#ffffff"
        elif f == "#3399cc":
            c = colors["r"] if side.get(i, "right") == "right" else colors["l"]
        else:
            c = colors["d"]
        out.append((c, pts))
    return out


def viewbox(cat_icon):
    return GEO[cat_icon]["vb"]


def svg(cat_icon, colors, height, label=None, shadow=True):
    vb = [float(v) for v in viewbox(cat_icon).split()]
    x, y, w, h = vb
    pad = h * 0.10 if shadow else 0
    vbs = f"{x:g} {y:g} {w:g} {h + pad:g}"
    width = round(height * w / (h + pad))
    sh = (f'<ellipse cx="{x + w / 2:g}" cy="{y + h + pad * 0.35:g}" rx="{w * 0.36:g}" ry="{pad * 0.42:g}" fill="{colors["d"]}" opacity=".16"/>'
          if shadow else "")
    a11y = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    body = "".join(f'<polygon fill="{c}" points="{p}"/>' for c, p in polygons(cat_icon, colors))
    return f'<svg viewBox="{vbs}" width="{width}" height="{height}" {a11y} style="display:block;flex:none">{sh}{body}</svg>'
