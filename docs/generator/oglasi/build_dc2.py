# -*- coding: utf-8 -*-
"""Jednostavne stranice oglasa za dizajn-platno (13.10.2026.): zamjenjuju Oglas-<tip>.dc.html.

Na vrhu fotografije, cijena, četiri glavna podatka i kontakt jednim klikom; svi ostali atributi
su pod "Ako vas zanima još" u zatvorenim grupama. Boje i ikone su iz nove početne.

Pokretanje: python3 build_dc2.py <izlazni folder>
"""
import html, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "home2"))
from resolve import ATTRS, LISTINGS, ORDER, P, applies, value_for, vrsta_label  # noqa: E402
from content import CAT_COLORS, LOGO, PHOTOS, featured, featured_rows  # noqa: E402
import re  # noqa: E402
from ikone import svg as icon  # noqa: E402
sys.path.insert(0, os.path.join(HERE, ".."))
from jezik import bs  # noqa: E402

E = lambda s: html.escape(bs(s))  # osnovni jezik je bosanski
NAVY, MUTED, INK, SKY, ICE, LINE, SUN = "#003366", "#4a5f75", "#1d3a57", "#d3e8f5", "#eaf4fb", "#efe7d9", "#FFC93C"
H = "font-family:'Montserrat','Century Gothic','CenturyGothic',sans-serif;font-weight:700"
BODY = "'Questrial','Century Gothic','CenturyGothic','Montserrat',sans-serif"
HIDDEN = {"Opis i mediji", "Oglašivač", "Status i meta", "Funkcije platforme"}
PH = dict(PHOTOS, zemljiste="/_blob/5b617ca3dbaeb5dba69a0a4007cf7439")
LEAD = {(f["cat"], f["tx"]): f["photo"] for f in featured()}
QUESTIONS = ["Je li još dostupno?", "Mogu li pogledati ovu sedmicu?", "Može li cijena malo niže?", "Pošaljite mi više fotografija."]
WRAP = "max-width:1320px;padding:0 32px;box-sizing:border-box"
ROOT = os.path.join(HERE, "..", "..", "..")
# istaknute prednosti i ikone dijele se s kodom sajta
HL = json.load(open(os.path.join(ROOT, "lib", "oglasHighlights.json"), encoding="utf-8"))
HL_PATHS = dict(re.findall(r'^\s+(\w+): "([^"]+)",$', open(os.path.join(ROOT, "components", "oglas2", "HlIcon.tsx"), encoding="utf-8").read(), re.M))


def hl_icon(name, color):
    return (f'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="{HL_PATHS.get(name, HL_PATHS["star"])}" fill="none" '
            f'stroke="{color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def body(cat, v):
    L = LISTINGS[cat]
    col = CAT_COLORS[cat]
    price = L["price"].prodaja if v == "prodaja" else L["price"].najam
    lead = LEAD.get((cat, v))
    photos = ([(lead, L["title"])] if lead else []) + [(k, a) for k, a in L["photos"] if k != lead]
    extra = [c["photo"] for r in featured_rows() if r["cat"] == cat for c in r["cards"]] + [f["photo"] for f in featured() if f["cat"] == cat]
    for k in extra:
        if k in PH and k not in [x for x, _ in photos]:
            photos.append((k, L["title"]))
    photos = photos[:5]
    desc = L["description"]
    if isinstance(desc, P):
        desc = desc.prodaja if v == "prodaja" else desc.najam
    old = L.get("oldPrice") if v == "prodaja" else None

    def ph(k, alt):
        return f'<img src="{PH[k]}" alt="{E(alt)}" style="width:100%;height:100%;object-fit:cover;display:block">'

    thumbs = photos[1:5] if len(photos) >= 5 else photos[1:3]
    cols = "2fr 1fr 1fr" if len(thumbs) == 4 else ("2fr 1fr" if thumbs else "1fr")
    cells = "".join(
        f'<div style="position:relative;overflow:hidden;background:{col["l"]}">{ph(k, a)}'
        + (f'<span style="position:absolute;right:12px;bottom:12px;padding:8px 12px;border-radius:12px;background:#ffffff;font-size:14px;font-weight:700;box-shadow:0 6px 16px rgba(0,0,0,0.18)">Sve fotografije ({max(L["photoCount"], len(photos))})</span>' if i == len(thumbs) - 1 else "")
        + '</div>' for i, (k, a) in enumerate(thumbs))
    gallery = (f'<section aria-label="Fotografije" style="{WRAP};padding-top:8px">'
               f'<div style="display:grid;grid-template-columns:{cols};grid-template-rows:1fr 1fr;gap:8px;height:460px;border-radius:24px;overflow:hidden">'
               f'<div style="grid-row:span 2;position:relative;overflow:hidden;background:{col["l"]}">{ph(*photos[0])}</div>'
               + (f'<div style="grid-row:span 2;display:grid;grid-template-columns:{"1fr 1fr" if len(thumbs) == 4 else "1fr"};grid-template-rows:1fr 1fr;gap:8px">{cells}</div>' if thumbs else "")
               + '</div></section>')

    sale = f'<span style="padding:4px 12px;border-radius:999px;background:{SUN};font-size:13px;font-weight:700">Sniženo {old[1]}</span>' if old else ""
    head = (f'<section aria-label="Naslov oglasa" style="display:flex;flex-direction:column;gap:10px">'
            f'<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">'
            f'<span style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px 4px 6px;border-radius:999px;background:{col["t"]};font-size:13px;font-weight:700">{icon(cat, col, 22, shadow=False)}{E(L["catLabel"])}</span>'
            f'<span style="padding:4px 12px;border-radius:999px;background:{NAVY};color:#ffffff;font-size:13px;font-weight:700">{E(vrsta_label(L, v))}</span>{sale}</div>'
            f'<h1 style="margin:0;{H};font-size:32px;line-height:1.2">{E(L["title"])}</h1>'
            f'<p style="margin:0;font-size:18px;color:{MUTED}">{E(", ".join([L["hood"]] + L["city"].split(" – ")[::-1]))}</p>'
            f'<p style="margin:4px 0 0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px"><span style="{H};font-size:32px;line-height:1;background:{SUN};padding:8px 16px">{E(price[0])}</span>'
            f'<span style="font-size:15px;color:{MUTED}">{E(price[1])}</span>'
            + (f'<span style="font-size:15px;color:{MUTED};text-decoration:line-through">{old[0]}</span>' if old else "") + '</p></section>')

    BAND, BAND_LINE, SKYC = "#e4f0fa", "#8fb8dc", "#3399cc"
    hl = "".join(
        f'<div style="display:flex;align-items:flex-start;gap:14px;background:#ffffff;padding:14px"><span style="width:44px;height:44px;background:{col["d"]};display:flex;align-items:center;justify-content:center;flex:none">{hl_icon(h["icon"], "#ffffff")}</span>'
        f'<div style="padding-top:2px"><div style="{H};font-size:16px;line-height:1.35">{E(h["title"])}</div><div style="font-size:14px;line-height:1.35;color:{MUTED}">{E(h["text"])}</div></div></div>'
        for h in HL.get(cat, []))
    hl = (f'<section aria-label="Zašto baš ova nekretnina" style="background:{col["t"]};padding:24px">'
          f'<h2 style="margin:0 0 16px;{H};font-size:20px;display:flex;align-items:center;gap:10px"><span aria-hidden="true" style="width:12px;height:12px;background:{col["d"]};flex:none"></span>Zašto baš ova nekretnina</h2>'
          f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">{hl}</div></section>') if hl else ""
    stripes = [NAVY, SKYC, SUN, col["r"]]
    facts = "".join(f'<div style="display:flex;flex-direction:column;gap:2px;padding:12px 16px;background:{ICE};border-top:4px solid {stripes[i % 4]}">'
                    f'<span style="{H};font-size:18px;line-height:1.2">{E(val)}</span><span style="font-size:13px;color:{INK}">{E(sub)}</span></div>'
                    for i, (_, val, sub) in enumerate(L["facts"]))
    facts = hl + f'<section aria-label="Osnovni podaci" style="display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:12px">{facts}</section>'
    text = "".join(f'<p style="margin:0;font-size:17px;line-height:1.65;color:{INK}">{E(p)}</p>' for p in desc)

    groups, shown = [], 0
    gcols = [CAT_COLORS[c]["r"] for c in CAT_COLORS]
    for g in ATTRS[cat]["groups"]:
        if g in HIDDEN:
            continue
        rows = [a for a in ATTRS[cat]["attrs"] if a["group"] == g and applies(a, v)]
        if not rows:
            continue
        shown += len(rows)
        dl = "".join(
            f'<div style="display:flex;justify-content:space-between;gap:16px;padding:10px 0{";border-bottom:1px solid " + LINE if i < len(rows) - 1 else ""}">'
            f'<dt style="color:{MUTED}">{E(a["label"])}</dt><dd style="margin:0;font-weight:700;text-align:right">{E(value_for(cat, a["key"], v))}</dd></div>'
            for i, a in enumerate(rows))
        groups.append(f'<details class="acc" style="border-left:4px solid {gcols[len(groups) % len(gcols)]};background:#ffffff;padding:0 20px">'
                      f'<summary style="list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;min-height:56px;font-size:17px;font-weight:700">'
                      f'{E(g)}'
                      f'<span style="font-size:14px;font-weight:400;color:{MUTED}">{len(rows)}</span>'
                      f'<svg class="chev" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="margin-left:auto;flex:none"><path d="M6 9l6 6 6-6" fill="none" stroke="{NAVY}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>'
                      f'<dl style="margin:0;padding-bottom:12px">{dl}</dl></details>')
    more = (f'<section aria-label="Ako vas zanima još" style="display:flex;flex-direction:column;gap:12px;background:{BAND};border-top:1px solid {BAND_LINE};padding:24px">'
            f'<div><h2 style="margin:0;{H};font-size:26px;display:flex;align-items:center;gap:10px"><span aria-hidden="true" style="width:14px;height:14px;background:{NAVY};flex:none"></span>Ako vas zanima još</h2>'
            f'<p style="margin:4px 0 0;font-size:15px;color:{MUTED}">Svi podaci o nekretnini ({shown}), složeni po temama. Otvorite samo ono što vas zanima.</p></div>'
            f'<div style="display:flex;flex-direction:column;gap:8px">{"".join(groups)}</div></section>')

    adv_private = value_for(cat, "oglasivac_tip", v).lower().startswith("privat")
    phone = value_for(cat, "kontakt_telefon", v)
    chips = "".join(
        '<button type="button" aria-pressed="{{q%d.pressed}}" onClick="{{q%d.pick}}" style="padding:8px 12px;border-radius:999px;font-size:14px;text-align:left;cursor:pointer;font-family:inherit;{{q%d.style}}">%s</button>' % (i, i, i, E(q))
        for i, q in enumerate(QUESTIONS))
    contact = (f'<aside aria-label="Kontakt" style="flex:1 1 340px;min-width:0;display:flex;flex-direction:column;gap:20px;align-self:flex-start">'
               f'<div style="display:flex;flex-direction:column;gap:16px;padding:24px;border-top:6px solid {NAVY};background:#ffffff;box-shadow:0 18px 44px rgba(0,51,102,0.14)">'
               f'<div style="display:flex;align-items:center;gap:12px"><span style="width:48px;height:48px;border-radius:999px;background:{col["d"]};color:#ffffff;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;flex:none">{"V" if adv_private else "A"}</span>'
               f'<div><div style="font-weight:700">{E(value_for(cat, "oglasivac_naziv", v))}</div><div style="font-size:14px;color:{MUTED}">{"Privatna osoba" if adv_private else "Agencija, provjeren oglašivač"}</div></div></div>'
               f'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'
               f'<a href="#" style="display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:12px;background:{NAVY};color:#ffffff;text-decoration:none;{H};font-size:16px">Pozovi</a>'
               f'<a href="#" style="display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:12px;background:#1f8f4e;color:#ffffff;text-decoration:none;{H};font-size:16px">WhatsApp</a></div>'
               f'<p style="margin:0;text-align:center;font-size:14px;color:{MUTED}">{E(phone)}</p>'
               f'<div style="display:flex;flex-direction:column;gap:8px;border-top:1px solid {LINE};padding-top:16px">'
               f'<span style="{H};font-size:16px">Ili pošaljite poruku</span>'
               f'<div role="group" aria-label="Odaberite pitanje" style="display:flex;flex-wrap:wrap;gap:6px">{chips}</div>'
               f'<label for="qc-{cat}-{v}" style="margin-top:4px;font-size:14px;font-weight:700">Vaš broj telefona ili e-mail</label>'
               f'<input id="qc-{cat}-{v}" type="text" placeholder="npr. 061 123 456" style="height:50px;box-sizing:border-box;padding:0 12px;border:1px solid #9fb6cc;border-radius:12px;font-size:16px;font-family:inherit;color:{NAVY}">'
               f'<button type="button" style="height:50px;border:0;border-radius:12px;background:{NAVY};color:#ffffff;{H};font-size:16px;cursor:pointer">Pošalji poruku</button></div>'
               f'<p style="margin:0;font-size:13px;color:{MUTED}">Šifra {L["code"]}, objavljeno {value_for(cat, "datum_objave", v)}</p></div>'
               f'<div style="padding:20px 24px;border-radius:24px;background:{ICE}"><h2 style="margin:0 0 6px;{H};font-size:18px">U blizini</h2>'
               + "".join(f'<div style="display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid {SKY}"><span style="color:{INK}">{E(a)}</span><span style="{H}">{E(b)}</span></div>' for a, b in L["nearby"])
               + '</div></aside>')

    return (f'{gallery}<div style="{WRAP};display:flex;flex-wrap:wrap;align-items:flex-start;gap:24px 40px;padding-top:32px;padding-bottom:56px">'
            f'<div style="flex:999 1 560px;min-width:0;display:flex;flex-direction:column;gap:32px">{head}{facts}'
            f'<section aria-label="Opis" style="display:flex;flex-direction:column;gap:10px">{text}</section>{more}</div>{contact}</div>')


def page(cat):
    L = LISTINGS[cat]
    vs = L["vrste"]
    if len(vs) == 2:
        main = (f'<sc-if value="{{{{isProdaja}}}}" hint-placeholder-val="{{{{true}}}}">{body(cat, "prodaja")}</sc-if>'
                f'<sc-if value="{{{{isNajam}}}}" hint-placeholder-val="{{{{false}}}}">{body(cat, "najam")}</sc-if>')
        props = {"vrsta": {"editor": "enum", "options": vs, "default": vs[0], "section": "Oglas"}}
        js_v = f"(this.props.vrsta ?? '{vs[0]}') === 'najam'"
    else:
        main = body(cat, vs[0])
        props = {}
        js_v = "true" if vs[0] == "najam" else "false"
    props["$preview"] = {"width": 1440, "height": 2500}
    nav = "".join(f'<a href="#" style="padding:12px 0;text-decoration:none">{t}</a>' for t in ["Prodaja", "Najam", "Novogradnja", "Montažne kuće", "Aukcije", "Kvadrator TV"])
    qjs = ",\n      ".join(
        f"q{i}: {{ pressed: q === {i} ? 'true' : 'false', style: q === {i} ? 'border:1px solid #003366;background:#003366;color:#ffffff;' : 'border:1px solid #d3e8f5;background:#ffffff;color:#003366;', pick: () => this.setState({{ q: {i} }}) }}"
        for i in range(len(QUESTIONS)))
    return f'''<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<title>Kvadrator – oglas: {E(L["label"].lower())}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Questrial&display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#003366}}
a:hover{{text-decoration:underline}}
details.acc>summary::-webkit-details-marker{{display:none}}
details.acc>summary:hover{{color:#3399cc}}
details.acc[open] .chev{{transform:rotate(180deg)}}
details.acc[open]>summary{{border-bottom:1px solid #efe7d9;margin-bottom:4px}}
:focus-visible{{outline:3px solid #3399cc;outline-offset:2px}}
</style>
</helmet>
<div style="background:#ffffff;color:{NAVY};font-family:{BODY};font-size:16px;line-height:1.5">
<header style="background:#ffffff;border-bottom:1px solid {SKY}">
<div style="{WRAP};display:flex;flex-wrap:wrap;align-items:center;gap:8px 32px;padding-top:14px;padding-bottom:14px">
<a href="Home2.dc.html" aria-label="Kvadrator – početna" style="display:flex"><img src="{LOGO}" alt="Kvadrator" style="height:42px;width:auto;display:block"></a>
<nav aria-label="Glavna navigacija" style="display:flex;flex-wrap:wrap;gap:0 24px;flex-grow:1;font-size:15px">{nav}</nav>
<a href="#" style="display:inline-flex;align-items:center;min-height:46px;padding:0 22px;background:{NAVY};color:#ffffff;text-decoration:none;{H};font-size:15px;border-radius:12px">Objavi oglas</a>
</div></header>
<nav aria-label="Putanja" style="{WRAP};padding-top:16px;font-size:14px;color:{MUTED};display:flex;flex-wrap:wrap;gap:4px 8px">
<a href="Home2.dc.html" style="color:{NAVY}">Početna</a><span aria-hidden="true">›</span><a href="Home2.dc.html" style="color:{NAVY}">{E(L["catLabel"])}</a><span aria-hidden="true">›</span><span>{E(L["crumbCity"])}</span>
</nav>
<main>{main}</main>
<footer style="background:#ffffff;border-top:1px solid {LINE}">
<div style="{WRAP};display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding-top:28px;padding-bottom:28px">
<img src="{LOGO}" alt="Kvadrator" style="height:34px;width:auto;display:block">
<span style="font-size:13px;color:{MUTED}">© 2026 Kvadrator. Primjeri oglasa i cijene su ilustrativni.</span>
</div></footer>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{json.dumps(props, ensure_ascii=False)}'>
class Component extends DCLogic {{
  state = {{ q: 0 }};
  renderVals() {{
    const najam = {js_v};
    const q = this.state.q;
    return {{
      isNajam: najam,
      isProdaja: !najam,
      {qjs}
    }};
  }}
}}
</script>
</body>
</html>
'''


if __name__ == "__main__":
    out = sys.argv[1]
    for cat in ORDER:
        p = page(cat)
        p = re.sub(r"border-radius:[^;\"']+", "border-radius:0", p)  # Kvadrator: samo pravi uglovi
        open(os.path.join(out, f"Oglas-{cat}.dc.html"), "w", encoding="utf-8").write(p)
        print(cat, len(p))
