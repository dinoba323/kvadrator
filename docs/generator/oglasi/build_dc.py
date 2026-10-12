# -*- coding: utf-8 -*-
"""Generiše artboarde oglasa (project/Oglas-<tip>.dc.html) po uzoru na Oglas.dc.html."""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from resolve import ATTRS, LISTINGS, ORDER, P, applies, value_for, vrsta_label

SRC = sys.argv[1]          # izvorni Oglas.dc.html (za ikone i mapu)
OUT = sys.argv[2]          # <root>/project

ORIG = open(SRC, encoding="utf-8").read()

BLOB = {
    "hero": "/_blob/03ed2fc6f7da827314687abd7401dcbf",
    "glavna": "/_blob/baef19d89c66362f9005d47c1b904feb",
    "spavaca": "/_blob/8b49a11c7921463f7e5817789a33471d",
    "kuhinja": "/_blob/69e6620cff7190393a17e00fd7c16105",
    "trpez": "/_blob/da8d9785eee65bdb7344c5cb5ea8dd30",
    "vrata": "/_blob/b14ea19612a9626c69d69027cb7083a8",
    "kupaonica": "/_blob/70a560a93fe5ebdc940cc44427c47c71",
    "zemljiste": "/_blob/5b617ca3dbaeb5dba69a0a4007cf7439",
    "poslovni": "/_blob/0dce93fff18dd7de52d2083654ba3123",
    "garaza": "/_blob/4d694d4bd1f5768295ba1a13b09993f5",
}
LOGO = "/_blob/db01becbf9b554025d9cb674cfedd416"

# Ikone ključnih podataka, istim redom kao u originalu: area, rooms, floor, year
facts_sec = re.search(r'<section aria-label="Ključni podaci".*?</section>', ORIG, re.S).group(0)
ICONS = dict(zip(["area", "rooms", "floor", "year"], re.findall(r"<svg.*?</svg>", facts_sec, re.S)))
assert len(ICONS) == 4

# Ilustracija mape (bez natpisa koji se mijenjaju po lokaciji)
map_sec = re.search(r'<section aria-label="Lokacija na mapi".*?</section>', ORIG, re.S).group(0)
MAP_SVG = re.search(r"<svg viewBox=\"0 0 1000 360\".*?</svg>", map_sec, re.S).group(0)
MAP_LABELS = ("Zmaja od Bosne", "Park Hrasno", "Hrasno brdo")
for t in MAP_LABELS:
    assert f">{t}</text>" in MAP_SVG, t
MAP_CTRLS = re.search(r'<div style="position:absolute;right:14px;top:14px.*?</div>\n', map_sec, re.S).group(0)

E = html.escape
H = "font-family:'Century Gothic','CenturyGothic','Montserrat',sans-serif;font-weight:700"
DIAMOND = '<svg viewBox="0 0 64 48" width="{w}" height="{h}" aria-hidden="true" style="flex:none"><polygon fill="{c}" points="64,24 32,48 0,24 32,0"/></svg>'
PILL = "padding:5px 14px;font-size:13px;font-weight:700;border-radius:999px"
CARD = "background:#ffffff;border-radius:20px;box-shadow:0 8px 24px rgba(0,51,102,0.08)"
BTN = f"display:flex;align-items:center;justify-content:center;min-height:52px;text-decoration:none;{H};border-radius:10px"
BADGE = 'margin-left:8px;padding:1px 6px;background:#eaf4fb;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#003366;white-space:nowrap'


def d(w=18, h=13, c="#3399cc"):
    return DIAMOND.format(w=w, h=h, c=c)


def both(L, fn):
    """Vraća markup koji se razlikuje po vrsti oglasa (sc-if po vrsti) ili jedan, ako je isti."""
    vs = L["vrste"]
    outs = {v: fn(v) for v in vs}
    if len(vs) == 1 or outs["prodaja"] == outs["najam"]:
        return outs[vs[0]]
    return (f'<sc-if value="{{{{isProdaja}}}}" hint-placeholder-val="{{{{true}}}}">{outs["prodaja"]}</sc-if>'
            f'<sc-if value="{{{{isNajam}}}}" hint-placeholder-val="{{{{false}}}}">{outs["najam"]}</sc-if>')


def row(dt, dd, faza2, last):
    border = "" if last else ";border-bottom:1px solid #efe7d9"
    badge = (f'<sc-if value="{{{{showFaza}}}}" hint-placeholder-val="{{{{false}}}}"><span style="{BADGE}">faza 2</span></sc-if>'
             if faza2 else "")
    return (f'<div style="display:flex;justify-content:space-between;gap:16px;padding:10px 0{border}">'
            f'<dt style="color:#4a5f75">{E(dt)}{badge}</dt>'
            f'<dd style="margin:0;font-weight:700;text-align:right">{E(dd)}</dd></div>')


def groups_markup(cat, L):
    attrs = ATTRS[cat]["attrs"]
    vs = L["vrste"]
    out = []
    for g in ATTRS[cat]["groups"]:
        ga = [a for a in attrs if a["group"] == g and any(applies(a, v) for v in vs)]
        if not ga:
            continue
        lines = []
        for i, a in enumerate(ga):
            last = i == len(ga) - 1
            vals = {v: value_for(cat, a["key"], v) for v in vs if applies(a, v)}
            f2 = a["phase"] != "MVP"
            if len(vals) == len(vs) and len(set(vals.values())) == 1:
                lines.append(row(a["label"], next(iter(vals.values())), f2, last))
            else:
                for v, val in vals.items():
                    flag = "isProdaja" if v == "prodaja" else "isNajam"
                    hint = "true" if v == vs[0] else "false"
                    lines.append(f'<sc-if value="{{{{{flag}}}}}" hint-placeholder-val="{{{{{hint}}}}}">{row(a["label"], val, f2, last)}</sc-if>')
        counts = {v: sum(1 for a in ga if applies(a, v)) for v in vs}
        cnt = both(L, lambda v: f'<span style="margin-left:auto;font-size:14px;font-weight:400;color:#4a5f75">{counts[v]}</span>')
        out.append(
            f'<details class="acc" open style="display:block;break-inside:avoid;margin:0 0 20px;{CARD};padding:0 24px">\n'
            f'<summary style="list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:64px;{H};font-size:18px">'
            f'{d(16, 12)}{E(g)}{cnt}<svg class="chev" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="margin-left:12px;flex:none"><path d="M6 9l6 6 6-6" fill="none" stroke="#003366" stroke-width="2.5" stroke-linejoin="round"/></svg></summary>\n'
            f'<dl style="margin:0">\n' + "\n".join(lines) + '\n</dl>\n<div style="height:12px"></div>\n</details>')
    return "\n".join(out)


def count_rows(cat, v):
    return sum(1 for a in ATTRS[cat]["attrs"] if applies(a, v))


def photos_markup(L):
    ph = L["photos"]
    k, alt = ph[0]
    tools = ('<div style="position:absolute;right:16px;bottom:16px;display:flex;gap:8px">'
             + "".join(f'<span style="padding:7px 14px;background:#ffffff;color:#003366;font-size:14px;font-weight:700;border-radius:999px">{t}</span>' for t in ("Tlocrt", "Video", "360°"))
             + "</div>")
    main = (f'<div style="position:relative;height:480px;background:#d3e8f5;border-radius:24px;overflow:hidden">\n'
            f'<img src="{BLOB[k]}" alt="{E(alt)}" style="width:100%;height:100%;object-fit:cover;display:block">\n'
            f'<span style="position:absolute;left:16px;bottom:16px;padding:7px 14px;background:#ffffff;color:#003366;font-size:14px;font-weight:700;border-radius:999px">1 / {L["photoCount"]}</span>\n'
            f'{tools}\n</div>')
    thumbs = ""
    if len(ph) > 1:
        cells = "".join(
            f'<div style="flex:1 1 100px;height:88px;background:#eaf4fb;border-radius:14px;overflow:hidden"><img src="{BLOB[tk]}" alt="{E(ta)}" style="width:100%;height:100%;object-fit:cover;display:block"></div>\n'
            for tk, ta in ph[1:5])
        more = L["photoCount"] - min(len(ph), 5)
        cells += f'<div style="flex:1 1 100px;height:88px;background:#003366;color:#ffffff;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px">+{more}</div>\n'
        thumbs = f'<div style="display:flex;flex-wrap:wrap;gap:12px">\n{cells}</div>'
    return f'<section aria-label="Fotografije" style="display:flex;flex-direction:column;gap:12px">\n{main}\n{thumbs}\n</section>'


def facts_markup(L):
    cells = "".join(
        f'<div style="flex:1 1 200px;display:flex;align-items:center;gap:14px;padding:16px 20px;background:#eaf4fb;border-radius:18px">\n'
        f'{ICONS[ic]}\n<div><div style="{H};font-size:20px;line-height:1.2">{E(v)}</div><div style="font-size:14px;color:#4a5f75">{E(s)}</div></div>\n</div>\n'
        for ic, v, s in L["facts"])
    return f'<section aria-label="Ključni podaci" style="display:flex;flex-wrap:wrap;gap:16px">\n{cells}</section>'


def adv(cat, L):
    v0 = L["vrste"][0]
    tip = value_for(cat, "oglasivac_tip", v0)
    name = value_for(cat, "oglasivac_naziv", v0)
    phone = value_for(cat, "kontakt_telefon", v0)
    private = tip.lower().startswith("privat")
    role = "Privatna osoba" if private else "Agencija · verificiran oglašivač"
    letter = "V" if private else "A"
    return tip, name, phone, role, letter


def build(cat):
    L = LISTINGS[cat]
    vs = L["vrste"]
    two = len(vs) == 2
    tip, name, phone, role, letter = adv(cat, L)
    v0 = vs[0]
    negot = value_for(cat, "cijena_pregovarljiva", v0) == "Da"
    old = L.get("oldPrice")
    labels = L["mapLabels"]
    mp = MAP_SVG
    for a, b in zip(MAP_LABELS, labels):
        mp = mp.replace(f">{a}</text>", f">{E(b)}</text>")

    pills = [f'<span style="{PILL};background:#003366;color:#ffffff">{{{{vrstaLabel}}}}</span>']
    if old:
        pills.append(f'<sc-if value="{{{{isProdaja}}}}" hint-placeholder-val="{{{{true}}}}"><span style="{PILL};background:#d3e8f5;color:#003366">Sniženo {old[1]}</span></sc-if>')
    pills.append(f'<span style="{PILL};background:#d3e8f5;color:#003366">{E(tip)}</span>')
    if negot:
        pills.append(f'<sc-if value="{{{{isProdaja}}}}" hint-placeholder-val="{{{{{"true" if v0 == "prodaja" else "false"}}}}}"><span style="{PILL};background:#d3e8f5;color:#003366">Cijena pregovarljiva</span></sc-if>')

    nrows = {v: count_rows(cat, v) for v in vs}
    ngroups = len(ATTRS[cat]["groups"])
    summary = both(L, lambda v: f'<p style="margin:0;color:#4a5f75;font-size:16px">{nrows[v]} atributa u {ngroups} grupa, prema katalogu atributa za kategoriju {E(L["catLabel"])}.</p>')

    oldmark = ""
    if old:
        oldmark = (f'<sc-if value="{{{{isProdaja}}}}" hint-placeholder-val="{{{{true}}}}">\n'
                   f'<span style="display:flex;align-items:center;gap:10px;font-size:15px;color:#4a5f75"><span style="text-decoration:line-through">{old[0]}</span>'
                   f'<span style="padding:2px 10px;background:#003366;color:#ffffff;font-size:13px;font-weight:700;border-radius:999px">{old[1]}</span></span>\n</sc-if>')

    nearby = "".join(
        f'<div style="display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid #efe7d9">{d(14, 10)}'
        f'<span style="flex:1;color:#4a5f75">{E(a)}</span><span style="{H}">{E(b)}</span></div>'
        for a, b in L["nearby"])

    pr = L["price"]
    price_js = {v: (pr.prodaja if v == "prodaja" else pr.najam) for v in vs}
    vl = {v: vrsta_label(L, v) for v in vs}

    if two:
        props = {"vrsta": {"editor": "enum", "options": vs, "default": v0, "section": "Oglas"},
                 "oznaciFazu2": {"editor": "boolean", "default": False, "section": "Atributi"}}
        js_vrsta = f"const najam = (this.props.vrsta ?? '{v0}') === 'najam';"
    else:
        props = {"oznaciFazu2": {"editor": "boolean", "default": False, "section": "Atributi"}}
        js_vrsta = f"const najam = {str(v0 == 'najam').lower()};"
    groups_html = groups_markup(cat, L)
    h_est = estimate_height(cat, L)
    props["$preview"] = {"width": 1440, "height": h_est}
    jp = lambda v: json.dumps(v, ensure_ascii=False)
    pm = lambda i: f"najam ? {jp(price_js.get('najam', ('',''))[i])} : {jp(price_js.get('prodaja', ('',''))[i])}"

    def desc_for(v):
        ds = L["description"]
        if isinstance(ds, P):
            ds = ds.prodaja if v == "prodaja" else ds.najam
        return "\n".join(f'<p style="margin:0;font-size:17px;color:#1d3a57">{E(p)}</p>' for p in ds)
    desc = both(L, desc_for)

    page = f'''<!doctype html>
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
a.btn{{transition:transform .2s}}
a.btn:hover{{transform:translateY(-2px);text-decoration:none}}
</style>
</helmet>
<div style="background:#f6f1e9;color:#003366;font-family:'Century Gothic','CenturyGothic','Questrial','Montserrat',sans-serif;font-size:16px;line-height:1.5">

<header style="background:#ffffff;border-bottom:1px solid #d3e8f5">
<div style="max-width:1200px;margin:0 auto;padding:14px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 40px">
<a href="Main.dc.html" aria-label="Kvadrator – početna" style="display:flex"><img src="{LOGO}" alt="Kvadrator" style="height:44px;width:auto;display:block"></a>
<nav aria-label="Glavna navigacija" style="display:flex;flex-wrap:wrap;gap:0 28px;flex-grow:1;font-size:15px">
<a href="Main.dc.html" style="padding:12px 0;text-decoration:none">Prodaja</a>
<a href="Main.dc.html" style="padding:12px 0;text-decoration:none">Najam</a>
<a href="Main.dc.html" style="padding:12px 0;text-decoration:none">Novogradnja</a>
<a href="Main.dc.html" style="padding:12px 0;text-decoration:none">Tražim nekretninu</a>
</nav>
<a href="Main.dc.html" style="display:inline-flex;align-items:center;min-height:44px;padding:0 22px;background:#003366;color:#ffffff;text-decoration:none;{H};border-radius:10px;box-sizing:border-box">Objavi oglas</a>
</div>
</header>

<nav aria-label="Putanja" style="max-width:1200px;margin:0 auto;padding:20px 24px 4px;font-size:14px;color:#4a5f75;display:flex;flex-wrap:wrap;gap:4px 8px">
<a href="Main.dc.html" style="color:#003366">Početna</a><span aria-hidden="true">›</span>
<a href="Main.dc.html" style="color:#003366">Nekretnine</a><span aria-hidden="true">›</span>
<a href="Main.dc.html" style="color:#003366">{E(L["catLabel"])}</a><span aria-hidden="true">›</span>
<a href="Main.dc.html" style="color:#003366">{{{{vrstaLabel}}}}</a><span aria-hidden="true">›</span>
<span>{E(L["crumbCity"])}</span>
</nav>

<main style="max-width:1200px;margin:0 auto;padding:16px 24px 72px;display:flex;flex-wrap:wrap;gap:40px;align-items:flex-start">

<div style="flex:999 1 600px;min-width:0;display:flex;flex-direction:column;gap:40px">

<section aria-label="Naslov oglasa" style="display:flex;flex-direction:column;gap:12px">
<div style="display:flex;flex-wrap:wrap;gap:8px">
{chr(10).join(pills)}
</div>
<h1 style="margin:0;{H};font-size:44px;line-height:1.1">{E(L["title"])}</h1>
<p style="margin:0;display:flex;align-items:center;gap:10px;color:#4a5f75;font-size:17px">
{d(18, 13, "#003366")}
{E(", ".join([L["hood"]] + L["city"].split(" – ")[::-1]))}
</p>
</section>

{photos_markup(L)}

{facts_markup(L)}

<section aria-label="Opis" style="display:flex;flex-direction:column;gap:12px;padding:28px 32px;{CARD}">
<h2 style="margin:0;display:flex;align-items:center;gap:12px;{H};font-size:28px;line-height:1.2">{d()}Opis</h2>
{desc}
</section>

<section aria-label="Podaci o oglasu" style="display:flex;flex-direction:column;gap:12px">
<h2 style="margin:0;display:flex;align-items:center;gap:12px;{H};font-size:28px;line-height:1.2">{d()}Podaci o oglasu</h2>
{summary}
<div style="columns:2 320px;column-gap:20px;margin-top:8px">
{groups_html}
</div>
</section>
</div>

<div style="flex:1 1 340px;display:flex;flex-direction:column;gap:24px;align-self:flex-start">
<aside aria-label="Cijena i kontakt" style="display:flex;flex-direction:column;border-radius:24px;box-shadow:0 18px 44px rgba(0,51,102,0.16);background:#ffffff;overflow:hidden">
<div style="padding:24px;display:flex;flex-direction:column;gap:6px;border-bottom:1px solid #efe7d9;background:#eaf4fb">
<span style="font-size:14px;color:#4a5f75">{{{{vrstaLabel}}}}</span>
<span style="{H};font-size:40px;line-height:1.1">{{{{priceMain}}}}</span>
<span style="font-size:16px;color:#4a5f75">{{{{priceSub}}}}</span>
{oldmark}
</div>
<div style="padding:24px;display:flex;flex-direction:column;gap:16px;border-bottom:1px solid #efe7d9">
<div style="display:flex;align-items:center;gap:14px">
<svg viewBox="0 0 64 48" width="48" height="36" role="img" aria-label="{E(tip)}" style="flex:none"><polygon fill="#003366" points="64,24 32,48 0,24 32,0"/><text x="32" y="31" text-anchor="middle" font-size="20" font-weight="700" fill="#ffffff" font-family="'Century Gothic','Montserrat',sans-serif">{letter}</text></svg>
<div><div style="font-weight:700">{E(name)}</div><div style="font-size:14px;color:#4a5f75">{E(role)}</div></div>
</div>
<a class="btn" href="#" style="{BTN};background:#003366;color:#ffffff">Pozovi {E(phone)}</a>
<a class="btn" href="#" style="{BTN};background:#ffffff;color:#003366;border:2px solid #003366;box-sizing:border-box">Spremi oglas</a>
</div>
<form style="padding:24px;display:flex;flex-direction:column;gap:12px;border-bottom:1px solid #efe7d9" onSubmit="{{{{noSubmit}}}}">
<span style="{H};font-size:18px">Pošaljite upit</span>
<div style="display:flex;flex-direction:column;gap:6px">
<label for="u-ime-{cat}" style="font-size:14px;font-weight:700">Ime</label>
<input id="u-ime-{cat}" type="text" style="height:52px;box-sizing:border-box;padding:0 12px;border:1px solid #5f7f9f;border-radius:10px;font-size:16px;font-family:inherit;color:#003366;background:#ffffff;width:100%">
</div>
<div style="display:flex;flex-direction:column;gap:6px">
<label for="u-mail-{cat}" style="font-size:14px;font-weight:700">E-mail</label>
<input id="u-mail-{cat}" type="email" style="height:52px;box-sizing:border-box;padding:0 12px;border:1px solid #5f7f9f;border-radius:10px;font-size:16px;font-family:inherit;color:#003366;background:#ffffff;width:100%">
</div>
<div style="display:flex;flex-direction:column;gap:6px">
<label for="u-por-{cat}" style="font-size:14px;font-weight:700">Poruka</label>
<textarea id="u-por-{cat}" rows="4" style="box-sizing:border-box;padding:10px 12px;border:1px solid #5f7f9f;border-radius:10px;font-size:16px;font-family:inherit;color:#003366;background:#ffffff;width:100%;resize:vertical">{E(L["inquiry"])}</textarea>
</div>
<button type="submit" style="height:52px;background:#003366;color:#ffffff;border:0;border-radius:10px;cursor:pointer;{H};font-size:16px">Pošalji upit</button>
</form>
<div style="padding:16px 24px 20px;display:flex;flex-direction:column;gap:2px;font-size:14px;color:#4a5f75">
<span>Šifra oglasa: {L["code"]}</span>
<span>Objavljeno: {value_for(cat, "datum_objave", v0)}</span>
<span>Ažurirano: {value_for(cat, "datum_azuriranja", v0)}</span>
<a href="#" style="margin-top:8px;color:#003366">Prijavi oglas</a>
</div>
</aside>
<section aria-label="Lokacija na mapi" style="background:#ffffff;border-radius:24px;box-shadow:0 18px 44px rgba(0,51,102,0.12);overflow:hidden">
<div style="position:relative;height:320px;background:#f6f1e9">
{mp}
<div style="position:absolute;left:14px;top:14px;padding:7px 14px;background:#ffffff;border-radius:999px;font-size:14px;font-weight:700;box-shadow:0 4px 12px rgba(0,51,102,0.15)">{E(L["mapArea"])}</div>
{MAP_CTRLS}<div style="position:absolute;left:14px;bottom:14px;padding:5px 12px;background:#ffffff;color:#4a5f75;font-size:12px;border-radius:999px">Približna lokacija</div>
</div>
<div style="padding:18px 24px 22px">
<h2 style="margin:0 0 6px;display:flex;align-items:center;gap:10px;{H};font-size:20px">{d(16, 12)}Lokacija i okolina</h2>
{nearby}
<a class="btn" href="#" style="margin-top:16px;display:flex;align-items:center;justify-content:center;min-height:48px;background:#003366;color:#ffffff;text-decoration:none;{H};border-radius:10px">Otvori veću mapu</a>
<a href="#" style="display:block;margin-top:12px;text-align:center;font-weight:700">{E(L["directions"])} ›</a>
</div>
</section>
</div>
</main>
<footer style="background:#ffffff;border-top:1px solid #efe7d9">
<div style="max-width:1200px;margin:0 auto;padding:32px 24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px">
<img src="{LOGO}" alt="Kvadrator" style="height:36px;width:auto;display:block">
<span style="font-size:14px;color:#4a5f75">© 2026 Kvadrator. Sva prava zadržana.</span>
</div>
</footer>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{json.dumps(props, ensure_ascii=False).replace("&", "&amp;").replace(chr(39), "&#39;")}'>
class Component extends DCLogic {{
  renderVals() {{
    {js_vrsta}
    return {{
      isNajam: najam,
      isProdaja: !najam,
      showFaza: !!this.props.oznaciFazu2,
      vrstaLabel: najam ? {jp(vl.get("najam", ""))} : {jp(vl.get("prodaja", ""))},
      priceMain: {pm(0)},
      priceSub: {pm(1)},
      noSubmit: (e) => {{ if (e && e.preventDefault) e.preventDefault(); }}
    }};
  }}
}}
</script>
</body>
</html>
'''
    return page, h_est


def estimate_height(cat, L):
    # glavna kolona: zaglavlje 180 + naslov 200 + fotografije 600 + ključni podaci 120 + opis 330 + naslov podataka 120
    v = L["vrste"][0]
    left = 0
    rows = 0
    for g in ATTRS[cat]["groups"]:
        n = sum(1 for a in ATTRS[cat]["attrs"] if a["group"] == g and applies(a, v))
        if n:
            rows += n
            left += 1
    attrs_h = (rows * 47 + left * 96) / 2 + 200
    return int(180 + 200 + 600 + 120 + 330 + 120 + attrs_h + 72 + 110)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    meta = {}
    for cat in ORDER:
        page, h = build(cat)
        fn = f"Oglas-{cat}.dc.html"
        open(os.path.join(OUT, fn), "w", encoding="utf-8").write(page)
        meta[fn] = h
        print(fn, len(page), "h≈", h)
    print(json.dumps(meta))
