# -*- coding: utf-8 -*-
"""Generiše lib/oglasiPoTipu.ts: primjer oglasa za svaki tip i vrstu, sa svim atributima iz tabela."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from jezik import bs_deep, export_ts  # noqa: E402
from resolve import ATTRS, LISTINGS, ORDER, P, applies, value_for, vrsta_label

OUT = sys.argv[1]


def slug_for(code, i):
    head, num = code.rsplit("-", 1)
    return f"{head}-{int(num) + i:0{len(num)}d}".lower()


def location(L):
    return ", ".join([L["hood"]] + L["city"].split(" – ")[::-1])


def build(cat, i_vrsta, vrsta):
    L = LISTINGS[cat]
    groups = []
    for gi, g in enumerate(ATTRS[cat]["groups"]):
        rows = [dict(dt=a["label"], dd=value_for(cat, a["key"], vrsta), **({"phase2": True} if a["phase"] != "MVP" else {}))
                for a in ATTRS[cat]["attrs"] if a["group"] == g and applies(a, vrsta)]
        if rows:
            groups.append(dict(title=g, rows=rows, open=True))
    price = L["price"].prodaja if vrsta == "prodaja" else L["price"].najam
    tip = value_for(cat, "oglasivac_tip", vrsta)
    private = tip.lower().startswith("privat")
    badges = [tip]
    p = {"main": price[0], "sub": price[1], "pin": price[0]}
    if L.get("oldPrice") and vrsta == "prodaja":
        p["old"], p["discount"] = L["oldPrice"]
        badges.insert(0, f"Sniženo {L['oldPrice'][1]}")
    if value_for(cat, "cijena_pregovarljiva", vrsta) == "Da" and vrsta == "prodaja":
        badges.append("Cijena pregovarljiva")
    return dict(
        slug=slug_for(L["code"], i_vrsta),
        code=L["code"] if i_vrsta == 0 else slug_for(L["code"], i_vrsta).upper(),
        cat=cat, catLabel=L["catLabel"], vrsta=vrsta, vrstaLabel=vrsta_label(L, vrsta),
        title=L["title"], location=location(L), crumbCity=L["crumbCity"], badges=badges,
        photos=[dict(k=k, alt=a) for k, a in L["photos"]], photoCount=L["photoCount"],
        keyFacts=[dict(icon=ic, value=v, sub=s) for ic, v, s in L["facts"]],
        description=(L["description"].prodaja if vrsta == "prodaja" else L["description"].najam) if isinstance(L["description"], P) else L["description"], groups=groups, attrCount=sum(len(g["rows"]) for g in groups),
        price=p,
        advertiser=dict(name=value_for(cat, "oglasivac_naziv", vrsta),
                        role="Privatna osoba" if private else "Agencija · verificiran oglašivač",
                        phone=value_for(cat, "kontakt_telefon", vrsta), private=private),
        inquiry=L["inquiry"], published=value_for(cat, "datum_objave", vrsta), updated=value_for(cat, "datum_azuriranja", vrsta),
        nearby=[dict(label=a, distance=b) for a, b in L["nearby"]],
        mapArea=L["mapArea"], mapLabels=list(L["mapLabels"]), directions=L["directions"],
    )


items = []
for cat in ORDER:
    for i, v in enumerate(LISTINGS[cat]["vrste"]):
        items.append(build(cat, i, v))

items = bs_deep(items)  # osnovni jezik sajta je bosanski
body = json.dumps(items, ensure_ascii=False, indent=2)
src = f"""// Generisano skriptom docs/generator/oglasi/build_ts.py iz docs/atributi/*.xlsx — ne uređivati ručno.
// Primjer oglasa za svaki tip nekretnine i vrstu oglasa, sa svim atributima iz kataloga.
import type {{ Oglas }} from "./oglasi";

export const OGLASI_PO_TIPU: Oglas[] = {body};
"""
open(OUT, "w", encoding="utf-8").write(src)

# Mala mapa kategorija -> prva stranica oglasa (za klijentske komponente, bez cijelih podataka)
first = {}
for o in items:
    first.setdefault(o["cat"], o["slug"])
lines = "\n".join(f'  {c}: "/oglas/{s}",' for c, s in first.items())
open(os.path.join(os.path.dirname(OUT), "oglasPoKategoriji.ts"), "w", encoding="utf-8").write(
    f"""// Generisano skriptom docs/generator/oglasi/build_ts.py — ne uređivati ručno.
import type {{ CategoryId }} from "./categories";

/** Stranica primjera oglasa koja se otvara klikom na kategoriju. */
export const OGLAS_PO_KATEGORIJI: Record<CategoryId, string> = {{
{lines}
}};
""")
print(len(items), "oglasa:", ", ".join(f'{o["slug"]} ({o["cat"]}/{o["vrsta"]}, {o["attrCount"]})' for o in items))
