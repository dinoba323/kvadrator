# -*- coding: utf-8 -*-
"""Piše lib/home2.ts (sadržaj nove početne) i kopira fotografije za sajt.

Pokretanje iz korijena repozitorija: python3 docs/generator/home2/build_ts.py
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from content import CAT_COLORS, CATS, as_json  # noqa: E402
from ikone import polygons, viewbox  # noqa: E402
sys.path.insert(0, os.path.join(HERE, ".."))
from jezik import bs_deep, export_ts  # noqa: E402

ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))

data = bs_deep(as_json())  # osnovni jezik sajta je bosanski
data["icons"] = {c: dict(vb=viewbox(c), polys=[dict(fill=f, points=p) for f, p in polygons(c, CAT_COLORS[c])]) for c, _, _ in CATS}
# ikone za montažne kuće i znanje koriste iste ključeve kategorija

src = f"""// Generisano skriptom docs/generator/home2/build_ts.py — ne uređivati ručno.
// Sadržaj nove početne stranice: kategorije s bojama i ikonama, izdvojeni oglasi, rubrike.
import type {{ CategoryId }} from "./categories";
import type {{ PhotoKey }} from "./photos";

export type CatColors = {{ l: string; r: string; d: string; t: string }};
export type Home2Cat = {{ id: CategoryId; label: string; sub: string; colors: CatColors; slug: string }};
export type Home2Featured = {{ cat: CategoryId; catLabel: string; vrsta: string; tx: "prodaja" | "najam"; title: string; loc: string; price: string; facts: string; photo: PhotoKey; slug: string }};
export type Home2Icon = {{ vb: string; polys: {{ fill: string; points: string }}[] }};

type Home2Data = {{
  cats: Home2Cat[];
  featured: Home2Featured[];
  rows: {{ cat: CategoryId; label: string; cards: {{ photo: PhotoKey; title: string; loc: string; price: string; facts: string; vrsta: string; slug: string }}[] }}[];
  tv: {{ photo: PhotoKey; dur: string; tag: string; title: string }}[];
  novogradnja: {{ photo: PhotoKey; title: string; facts: string; status: string; date: string }}[];
  montazne: {{ icon: CategoryId; name: string; facts: string; price: string; note: string }}[];
  aukcije: {{ photo: PhotoKey; kind: string; title: string; start: string; date: string }}[];
  znanje: {{ cat: CategoryId; kicker: string; title: string; text: string }}[];
  regije: {{ country: string; cities: string[] }}[];
  examples: string[];
  icons: Record<CategoryId, Home2Icon>;
}};

export const HOME2: Home2Data = {json.dumps(data, ensure_ascii=False, indent=1)};
"""
open(os.path.join(ROOT, "lib", "home2.ts"), "w", encoding="utf-8").write(src)
export_ts(os.path.join(ROOT, "lib", "jezikRjecnik.ts"))
print("lib/home2.ts", len(src))
