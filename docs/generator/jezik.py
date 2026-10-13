# -*- coding: utf-8 -*-
"""Rječnik hrvatski -> bosanski za tekstove sajta (osnovni jezik sajta je bosanski).

Katalozi atributa su pisani po uzoru na Njuškalo, pa ih generatori propuštaju kroz `bs()`.
Obrnuti rječnik (bosanski -> hrvatski) za posjetioce iz Hrvatske piše `export_ts()` u lib/jezikRjecnik.ts.
Fraze idu prije pojedinačnih riječi; velika početna slova se čuvaju.
"""
import json, re

# (hrvatski, bosanski)
PAIRS = [
    # fraze
    ("perilica rublja", "veš-mašina"), ("perilice rublja", "veš-mašine"), ("perilica posuđa", "mašina za suđe"),
    ("perilice posuđa", "mašine za suđe"), ("uređen vrt", "uređena bašta"), ("uporabna dozvola", "upotrebna dozvola"),
    ("pričuva / održavanje", "održavanje zgrade"), ("javni prijevoz", "javni prevoz"),
    ("obnovljene kupaonice", "obnovljena kupatila"), ("dvije kupaonice", "dva kupatila"), ("5 kupaonica", "5 kupatila"),
    ("tijekom", "tokom"), ("sustav", "sistem"),
    # sprat
    ("kat", "sprat"), ("kata", "sprata"), ("katu", "spratu"), ("katom", "spratom"), ("katova", "spratova"), ("katovi", "spratovi"),
    # kupatilo
    ("kupaonica", "kupatilo"), ("kupaonice", "kupatila"), ("kupaonicu", "kupatilo"), ("kupaonici", "kupatilu"),
    ("kupaonicom", "kupatilom"), ("kupaonicama", "kupatilima"),
    # sedmica
    ("tjedan", "sedmica"), ("tjedna", "sedmice"), ("tjednu", "sedmici"), ("tjedno", "sedmično"),
    # ostalo
    ("pričuva", "održavanje zgrade"), ("pričuve", "održavanja zgrade"),
    ("uporabna", "upotrebna"), ("uporabne", "upotrebne"), ("uporabnu", "upotrebnu"),
    ("perilica", "mašina"), ("hladnjak", "frižider"), ("hladnjaka", "frižidera"),
    ("vrt", "bašta"), ("vrta", "bašte"), ("vrtom", "baštom"), ("vrtu", "bašti"),
    ("prijevoz", "prevoz"), ("prijevoza", "prevoza"), ("prijevozu", "prevozu"),
    ("kupnja", "kupovina"), ("kupnju", "kupovinu"), ("kupnje", "kupovine"),
    ("povijest", "historija"), ("povijesti", "historije"),
    ("obitelj", "porodica"), ("obitelji", "porodice"), ("obiteljski", "porodični"), ("obiteljska", "porodična"),
    ("obiteljske", "porodične"), ("obiteljsku", "porodičnu"),
    ("lipnja", "juna"), ("lipanj", "juni"), ("točno", "tačno"), ("tko", "ko"),
    ("uvjet", "uslov"), ("uvjeti", "uslovi"), ("uvjeta", "uslova"), ("tisuća", "hiljada"),
    ("ručnici", "peškiri"), ("kava", "kafa"),
]
# riječi koje postoje samo u smjeru bosanski -> hrvatski (moji tekstovi na bosanskom)
EXTRA_BS_HR = [("svake sedmice", "svaki tjedan"), ("ovu sedmicu", "ovaj tjedan"), ("šta", "što"), ("historija", "povijest"), ("porodica", "obitelj"), ("sedmice", "tjedna")]


def _cap(src, dst):
    return dst[:1].upper() + dst[1:] if src[:1].isupper() else dst


def _compile(pairs):
    pairs = sorted(pairs, key=lambda p: -len(p[0]))
    rx = re.compile(r"(?<![\wčćžšđČĆŽŠĐ])(" + "|".join(re.escape(a) for a, _ in pairs) + r")(?![\wčćžšđČĆŽŠĐ])", re.IGNORECASE)
    table = {a.lower(): b for a, b in pairs}
    return rx, table


_RX, _TABLE = _compile(PAIRS)


def bs(text):
    """Hrvatski -> bosanski."""
    if not isinstance(text, str):
        return text
    return _RX.sub(lambda m: _cap(m.group(0), _TABLE[m.group(0).lower()]), text)


def bs_deep(obj, skip=("slug", "photo", "k", "cat", "id", "icon", "href", "fill", "points", "vb", "key", "tx", "code")):
    if isinstance(obj, str):
        return bs(obj)
    if isinstance(obj, list):
        return [bs_deep(x, skip) for x in obj]
    if isinstance(obj, dict):
        return {k: (v if k in skip else bs_deep(v, skip)) for k, v in obj.items()}
    return obj


def bs_to_hr_pairs():
    m = {}
    for h, b in PAIRS:  # za isti bosanski izraz bira se najkraći hrvatski
        k = b.lower()
        if k not in m or len(h) < len(m[k][1]):
            m[k] = (b, h)
    for b, h in EXTRA_BS_HR:
        m.setdefault(b.lower(), (b, h))
    return [[b, h] for b, h in m.values()]


def export_ts(path):
    src = ("// Generisano iz docs/generator/jezik.py — ne uređivati ručno.\n"
           "// Bosanski -> hrvatski, za posjetioce iz Hrvatske. Fraze prije pojedinačnih riječi.\n"
           f"export const BS_HR: [string, string][] = {json.dumps(sorted(bs_to_hr_pairs(), key=lambda p: -len(p[0])), ensure_ascii=False, indent=1)};\n")
    open(path, "w", encoding="utf-8").write(src)


if __name__ == "__main__":
    for t in ["4. kat, od 6, s liftom", "Ukupno katova zgrade", "2 kupaonice", "Perilica rublja, perilica posuđa, hladnjak", "Uređen vrt / okućnica", "Nove epizode svakog tjedna", "Mali obiteljski hotel"]:
        print(t, "->", bs(t))
