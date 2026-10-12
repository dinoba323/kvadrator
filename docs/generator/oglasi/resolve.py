# -*- coding: utf-8 -*-
"""Spaja atribute iz tabela s vrijednostima primjera i daje model oglasa po tipu i vrsti."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from values import COMMON, LISTINGS, P

HERE = os.path.dirname(__file__)
ATTRS = json.load(open(os.path.join(HERE, "atributi.json"), encoding="utf-8"))
ORDER = ["stanovi", "kuce", "zemljista", "odmor", "poslovni", "turisticki", "investicione", "luksuzne", "garaze", "sobe", "ostalo"]

VRSTA_LABEL = {"prodaja": "Prodaja", "najam": "Najam"}


def derived(cat, L, key, vrsta):
    price = L["price"].prodaja if vrsta == "prodaja" else L["price"].najam
    if key == "oglas_id":
        return L["code"]
    if key == "naslov":
        return L["title"]
    if key == "vrsta_oglasa":
        return vrsta_label(L, vrsta)
    if key == "cijena":
        return price[0]
    if key == "cijena_prethodna":
        return L["oldPrice"][0] if (L.get("oldPrice") and vrsta == "prodaja") else "Nema promjene cijene"
    if key == "regija":
        return L["region"]
    if key == "grad_opcina":
        return L["city"]
    if key == "naselje_kvart":
        return L["hood"]
    if key == "ulica":
        return L["street"]
    if key == "latitude":
        return L["lat"] + "° N"
    if key == "longitude":
        return L["lng"] + "° E"
    if key == "fotografije":
        return f'{L["photoCount"]} fotografija'
    if key == "blizina_sadrzaja":
        return " · ".join(f"{a} {b}" for a, b in L["nearby"][:4])
    if key == "povijest_cijene" and L.get("oldPrice"):
        return f'02.10.2026.: {L["oldPrice"][0]} → {L["price"].prodaja[0]}'
    return None


def vrsta_label(L, vrsta):
    if vrsta == "najam":
        return L.get("vrstaNajamLabel", "Najam")
    return "Prodaja"


def applies(attr, vrsta):
    a = attr["appliesTo"]
    return a == "Oba" or a.lower() == vrsta


def value_for(cat, key, vrsta):
    L = LISTINGS[cat]
    v = L["values"].get(key, "__missing__")
    if v is None or v == "__missing__":
        d = derived(cat, L, key, vrsta)
        if d is not None:
            return d
        if v == "__missing__" and key in COMMON:
            v = COMMON[key]
        else:
            return None
    if isinstance(v, P):
        v = v.prodaja if vrsta == "prodaja" else v.najam
    return v


def build(cat, vrsta):
    L = LISTINGS[cat]
    groups = []
    for g in ATTRS[cat]["groups"]:
        rows = []
        for a in ATTRS[cat]["attrs"]:
            if a["group"] != g or not applies(a, vrsta):
                continue
            v = value_for(cat, a["key"], vrsta)
            rows.append(dict(key=a["key"], dt=a["label"], dd=v, phase=a["phase"], required=a["required"]))
        if rows:
            groups.append(dict(title=g, rows=rows))
    return groups


def check():
    bad = 0
    for cat in ORDER:
        L = LISTINGS[cat]
        keys = {a["key"] for a in ATTRS[cat]["attrs"]}
        extra = set(k for k in L["values"] if k not in keys and L["values"][k] is not None)
        if extra:
            print(cat, "VIŠAK (nije u tabeli):", sorted(extra))
        covered = set()
        for vrsta in L["vrste"]:
            for g in build(cat, vrsta):
                for r in g["rows"]:
                    covered.add(r["key"])
                    if r["dd"] is None:
                        bad += 1
                        print(cat, vrsta, "NEDOSTAJE:", r["key"], "|", r["dt"])
        notshown = keys - covered
        print(f"{cat}: {len(covered)}/{len(keys)} prikazano", ("; nije primjenjivo: " + ", ".join(sorted(notshown))) if notshown else "")
    return bad


if __name__ == "__main__":
    sys.exit(1 if check() else 0)
