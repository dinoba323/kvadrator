# -*- coding: utf-8 -*-
"""Generiše nove početne stranice za dizajn-platno: Home2.dc.html (desktop) i Home2-mobil.dc.html.

Redoslijed: zaglavlje, traka pametne pretrage, izdvojeni oglasi (vodoravno), šarene kategorije,
pretraga s filterima, Kvadrator TV (žuta traka), novogradnja, montažne kuće, javne prodaje,
zanimljivosti i znanje, regije, kontakt, podnožje.

Pokretanje: python3 build_dc.py <izlazni folder project/>
"""
import html, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from content import (AUKCIJE, CAT_COLORS, CATS, LOGO, MONTAZNE, NOVOGRADNJA, PHOTOS, REGIJE,  # noqa: E402
                     SEARCH_EXAMPLES, TV, ZNANJE, featured)
from ikone import svg as icon  # noqa: E402
sys.path.insert(0, os.path.join(HERE, ".."))
from jezik import bs, bs_deep  # noqa: E402

E = lambda s: html.escape(bs(s))  # osnovni jezik je bosanski
NAVY, BLUE, MUTED, INK = "#003366", "#3399cc", "#4a5f75", "#1d3a57"
SAND, SKY, ICE, LINE = "#f6f1e9", "#d3e8f5", "#eaf4fb", "#efe7d9"
YELLOW = "#FFC93C"
H = "font-family:'Montserrat','Century Gothic','CenturyGothic',sans-serif;font-weight:700"
BODY = "'Questrial','Century Gothic','CenturyGothic','Montserrat',sans-serif"


def page(mobile):
    M = mobile
    pad = 16 if M else 32
    wrap = f"max-width:1920px;padding-left:{pad}px;padding-right:{pad}px;box-sizing:border-box"
    # vodoravna traka: počinje u ravnini sa sadržajem, a desno ide do ruba ekrana
    track_pad = f"{pad}px"
    TRACK = (f"display:flex;gap:{12 if M else 18}px;overflow-x:auto;scroll-snap-type:x proximity;"
             f"padding:6px {track_pad} 22px;scroll-padding-left:{track_pad};-webkit-overflow-scrolling:touch")

    def h2(text, sub=None, color=NAVY, subcolor=MUTED, extra=""):
        s = f'<p style="margin:6px 0 0;font-size:{15 if M else 17}px;color:{subcolor};max-width:640px">{E(sub)}</p>' if sub else ""
        return (f'<div style="flex:1 1 320px;min-width:0"><h2 style="margin:0;{H};font-size:{24 if M else 34}px;line-height:1.15;color:{color};display:flex;align-items:center;gap:12px"><span aria-hidden="true" style="width:{12 if M else 16}px;height:{12 if M else 16}px;background:currentColor;flex:none"></span>{E(text)}</h2>{s}</div>{extra}')

    def arrows(dark=False):
        if M:
            return ""
        bg, fg, bd = ("#ffffff", NAVY, "transparent") if not dark else (NAVY, "#ffffff", "transparent")
        b = (f"width:44px;height:44px;border-radius:999px;border:0;background:{bg};color:{fg};cursor:pointer;"
             f"display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,51,102,0.14)")
        chev = lambda d: f'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="{d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        return (f'<div style="display:flex;gap:10px;align-self:flex-end">'
                f'<button type="button" aria-label="Prethodni" onClick="{{{{scrollPrev}}}}" style="{b}">{chev("M15 6l-6 6 6 6")}</button>'
                f'<button type="button" aria-label="Sljedeći" onClick="{{{{scrollNext}}}}" style="{b}">{chev("M9 6l6 6-6 6")}</button></div>')

    def head_row(inner):
        return f'<div style="{wrap};display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 24px;margin-bottom:{14 if M else 22}px">{inner}</div>'

    def img(key, alt, style="width:100%;height:100%;object-fit:cover;display:block"):
        return f'<img src="{PHOTOS[key]}" alt="{E(alt)}" style="{style}">'

    # ---------------- zaglavlje ----------------
    if M:
        header = f'''<header style="background:#ffffff;border-bottom:1px solid {SKY};position:sticky;top:0;z-index:5">
<div style="{wrap};display:flex;align-items:center;gap:10px;padding-top:10px;padding-bottom:10px">
<a href="Home2-mobil.dc.html" aria-label="Kvadrator – početna" style="display:flex;margin-right:auto"><img src="{LOGO}" alt="Kvadrator" style="height:30px;width:auto;display:block"></a>
<a href="#" style="display:inline-flex;align-items:center;min-height:44px;padding:0 14px;background:{NAVY};color:#ffffff;text-decoration:none;{H};font-size:14px;border-radius:12px">Objavi oglas</a>
<button type="button" aria-label="Izbornik" style="width:44px;height:44px;border:0;background:{ICE};border-radius:12px;display:flex;align-items:center;justify-content:center;cursor:pointer"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="{NAVY}" stroke-width="2.4" stroke-linecap="round"/></svg></button>
</div></header>'''
    else:
        nav = "".join(f'<a href="#" style="padding:12px 0;text-decoration:none">{t}</a>' for t in ["Prodaja", "Najam", "Novogradnja", "Montažne kuće", "Kvadrator TV"])
        header = f'''<header style="background:#ffffff;border-bottom:1px solid {SKY}">
<div style="{wrap};display:flex;flex-wrap:wrap;align-items:center;gap:8px 36px;padding-top:14px;padding-bottom:14px">
<a href="Home2.dc.html" aria-label="Kvadrator – početna" style="display:flex"><img src="{LOGO}" alt="Kvadrator" style="height:42px;width:auto;display:block"></a>
<nav aria-label="Glavna navigacija" style="display:flex;flex-wrap:wrap;gap:0 26px;flex-grow:1;font-size:15px">{nav}</nav>
<a href="#" style="padding:12px 4px;text-decoration:none;font-size:15px">Prijava</a>
<a href="#" style="display:inline-flex;align-items:center;min-height:46px;padding:0 22px;background:{NAVY};color:#ffffff;text-decoration:none;{H};font-size:15px;border-radius:12px">Objavi oglas</a>
</div></header>'''

    # ---------------- traka pametne pretrage ----------------
    spark = f'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style="flex:none"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" fill="{BLUE}"/><path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="{NAVY}"/></svg>'
    examples = "" if M else (f'<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin-top:10px;font-size:14px;color:{MUTED}"><span>Probajte:</span>'
                             '<sc-for list="{{examples}}" as="ex" hint-placeholder-count="3"><button type="button" onClick="{{ex.pick}}" '
                             f'style="border:1px solid {SKY};background:#ffffff;color:{NAVY};border-radius:999px;padding:5px 12px;font-size:14px;cursor:pointer;font-family:inherit">{{{{ex.label}}}}</button></sc-for></div>')
    searchbar = f'''<section aria-label="Pametna pretraga" style="background:{ICE};padding:{14 if M else 18}px 0 {14 if M else 16}px">
<div style="{wrap}">
<form onSubmit="{{{{submit}}}}" style="margin:0;display:flex;align-items:center;gap:8px;background:#ffffff;border-radius:16px;padding:6px 6px 6px {12 if M else 16}px;box-shadow:0 6px 20px rgba(0,51,102,0.10)">
{spark}
<label for="ai-q" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Pametna pretraga</label>
<input id="ai-q" type="text" value="{{{{q}}}}" onChange="{{{{setQ}}}}" placeholder="{'Opišite šta tražite' if M else 'Opišite šta tražite, npr. dvosoban stan na Grbavici do 200.000 KM, s balkonom'}" style="flex:1 1 auto;min-width:0;height:{44 if M else 46}px;border:0;outline:none;font-size:16px;font-family:inherit;color:{NAVY};background:transparent">
<button type="submit" style="height:{44 if M else 46}px;padding:0 {16 if M else 22}px;border:0;border-radius:12px;background:{NAVY};color:#ffffff;{H};font-size:15px;cursor:pointer;flex:none">Traži</button>
</form>
{examples}
<sc-if value="{{{{hasDone}}}}" hint-placeholder-val="{{{{false}}}}">
<p style="margin:10px 0 0;font-size:15px;color:{INK}">{{{{doneText}}}} <button type="button" onClick="{{{{clear}}}}" style="border:0;background:none;color:{NAVY};text-decoration:underline;cursor:pointer;font-size:15px;font-family:inherit;padding:4px">Poništi</button></p>
</sc-if>
</div></section>'''

    # ---------------- izdvojeni oglasi ----------------
    cw = 146 if M else 200
    ph = cw  # kvadratne fotografije
    feat_cards = (f'<sc-for list="{{{{feat}}}}" as="f" hint-placeholder-count="10">'
                  f'<a class="card" href="{{{{f.href}}}}" style="flex:0 0 {cw}px;scroll-snap-align:start;display:flex;flex-direction:column;gap:8px;padding:8px;border-radius:24px;background:{{{{f.tint}}}};color:{NAVY};text-decoration:none;box-sizing:border-box">'
                  f'<div style="position:relative;height:{ph}px;border-radius:18px;overflow:hidden;background:{{{{f.side}}}}">'
                  f'<img src="{{{{f.img}}}}" alt="{{{{f.title}}}}" style="width:100%;height:100%;object-fit:cover;display:block">'
                  f'<span style="position:absolute;left:10px;top:10px;padding:5px 11px;border-radius:999px;background:{{{{f.dark}}}};color:#ffffff;font-size:13px;font-weight:700">{{{{f.catLabel}}}}</span>'
                  f'<sc-if value="{{{{f.special}}}}" hint-placeholder-val="{{{{false}}}}"><span style="position:absolute;right:10px;top:10px;padding:5px 10px;border-radius:999px;background:rgba(255,255,255,0.92);color:{NAVY};font-size:12px;font-weight:700">{{{{f.vrsta}}}}</span></sc-if>'
                  f'<span style="position:absolute;left:10px;bottom:10px;padding:7px 12px;border-radius:12px;background:#ffffff;color:{NAVY};{H};font-size:{15 if M else 17}px;box-shadow:0 6px 16px rgba(0,0,0,0.14)">{{{{f.price}}}}</span>'
                  f'</div>'
                  f'<div style="padding:0 6px 6px;display:flex;flex-direction:column;gap:4px">'
                  f'<span style="{H};font-size:{14 if M else 15}px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.6em">{{{{f.title}}}}</span>'
                  f'<span style="font-size:14px;color:{INK}">{{{{f.loc}}}}</span>'
                  f'<span style="font-size:13px;color:{MUTED}">{{{{f.facts}}}}</span>'
                  f'</div></a></sc-for>')
    feat_empty = (f'<sc-if value="{{{{noFeat}}}}" hint-placeholder-val="{{{{false}}}}"><div style="{wrap};font-size:16px;color:{INK};padding-bottom:12px">'
                  f'Za ovaj upit nema nekretnina. Probajte drugu riječ ili pretragu ispod.</div></sc-if>')
    from content import featured_rows
    def static_card(cat, f):
        col = CAT_COLORS[cat]
        return (f'<a class="card" href="Oglas-{cat}.dc.html" style="flex:0 0 {cw}px;scroll-snap-align:start;display:flex;flex-direction:column;background:#ffffff;color:{NAVY};text-decoration:none;box-sizing:border-box">'
                f'<div style="position:relative;width:{cw}px;height:{cw}px;overflow:hidden;background:{col["l"]}">{img(f["photo"], f["title"])}'
                f'<span style="position:absolute;left:0;top:0;padding:4px 8px;background:{col["d"]};color:#ffffff;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em">{E(f["vrsta"])}</span>'
                f'<span style="position:absolute;left:0;bottom:0;padding:6px 10px;background:#ffffff;color:{NAVY};{H};font-size:{14 if M else 16}px;line-height:1">{E(f["price"])}</span></div>'
                f'<div style="padding:8px 10px;border-left:4px solid {col["r"]};display:flex;flex-direction:column;gap:2px">'
                f'<span style="{H};font-size:{13 if M else 14}px;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em">{E(f["title"])}</span>'
                f'<span style="font-size:12px;color:{MUTED};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{E(f["loc"])}</span></div></a>')

    def mixed_rows():
        rows = featured_rows()
        mixed = [(r["cat"], r["cards"][i]) for i in range(max(len(r["cards"]) for r in rows)) for r in rows if i < len(r["cards"])]
        per = -(-len(mixed) // 4)
        return [mixed[i * per:(i + 1) * per] for i in range(4)]

    def cat_row(r):
        cat, label = r["cat"], r["label"]
        if M:
            ar = ""
        else:
            bb = (f"width:40px;height:40px;border-radius:999px;border:0;background:#ffffff;color:{NAVY};cursor:pointer;"
                  f"display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,51,102,0.14)")
            chev = lambda d: f'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="{d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            ar = (f'<div style="display:flex;gap:8px"><button type="button" aria-label="{label}: prethodni" onClick="{{{{scrollPrev}}}}" style="{bb}">{chev("M15 6l-6 6 6 6")}</button>'
                  f'<button type="button" aria-label="{label}: sljedeći" onClick="{{{{scrollNext}}}}" style="{bb}">{chev("M9 6l6 6-6 6")}</button></div>')
        cards = "".join(static_card(cat, f) for f in r["cards"])
        return (f'<sc-if value="{{{{show_{cat}}}}}" hint-placeholder-val="{{{{true}}}}"><div data-row role="group" aria-label="{label}" style="margin-top:{8 if M else 12}px">'
                f'<div style="{wrap};display:flex;align-items:center;justify-content:space-between;gap:16px">'
                f'<h3 style="margin:0;display:flex;align-items:center;gap:8px;{H};font-size:{18 if M else 20}px">{icon(cat, CAT_COLORS[cat], 30, shadow=False)}{label}'
                f'<span style="font-family:{BODY};font-weight:400;font-size:14px;color:{MUTED}">{len(r["cards"])} nekretnina</span></h3>{ar}</div>'
                f'<div data-track class="track" style="{TRACK.replace("padding:6px", "padding:12px")}">{cards}</div></div></sc-if>')
    more_f = f'<a href="#" style="{H};font-size:15px;color:{NAVY};align-self:flex-end;padding:10px 0">Svi oglasi ›</a>'
    fpad = 12 if M else 16
    frow = (f'display:flex;gap:{12 if M else 18}px;overflow-x:auto;scroll-snap-type:x proximity;padding:0 12px;scroll-padding-left:12px;'
            f'-webkit-overflow-scrolling:touch;margin-top:{8 if M else 12}px')
    featured_sec = (f'<section aria-label="Izdvojene nekretnine" style="background:#ffffff;padding:{20 if M else 32}px {pad}px 0">'
                    f'<div style="border:2px solid {NAVY};overflow:hidden;padding-bottom:{12 if M else 16}px;box-sizing:border-box">'
                    f'<div style="display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:{fpad}px {fpad}px 0">{h2("{{featTitle}}", "")}{more_f}</div>'
                    f'{feat_empty}'
                    + "".join(f'<div role="group" aria-label="Izdvojene nekretnine, red {i + 1}" class="track" style="{frow}">' + "".join(static_card(c, f) for c, f in row) + '</div>'
                              for i, row in enumerate(mixed_rows()))
                    + '</div></section>')

    # ---------------- sve kategorije u jednom redu ----------------
    chips_c = "".join(
        f'<a class="cat" href="Oglas-{c}.dc.html" style="{"flex:none" if M else "flex:1 1 0;min-width:0;justify-content:center"};scroll-snap-align:start;height:{48 if M else 56}px;display:flex;align-items:center;gap:8px;padding:4px {14 if M else 8}px 4px 6px;background:{CAT_COLORS[c]["t"]};color:{NAVY};text-decoration:none;{"white-space:nowrap;" if M else ""}box-sizing:border-box">'
        f'<span style="width:36px;height:36px;background:#ffffff;display:flex;align-items:center;justify-content:center;flex:none">{icon(c, CAT_COLORS[c], 24, shadow=False)}</span>'
        f'<span style="{H};font-size:{14 if M else 13}px;line-height:1.15">{E(label)}</span></a>'
        for c, label, _ in CATS)
    cats_sec = (f'<section id="kategorije" aria-label="Kategorije" style="background:#ffffff;padding:{8 if M else 12}px 0 {24 if M else 40}px">'
                f'<nav aria-label="Kategorije nekretnina" class="track" style="display:flex;gap:8px;{"overflow-x:auto;" if M else ""}padding:0 {pad}px;box-sizing:border-box">{chips_c}</nav></section>')

    # ---------------- pretraga s filterima ----------------
    lab = f"font-size:14px;font-weight:700;color:{NAVY}"
    fld = (f"height:50px;box-sizing:border-box;padding:0 12px;border:1px solid #9fb6cc;border-radius:12px;font-size:16px;"
           f"font-family:inherit;color:{NAVY};background:#ffffff;width:100%")
    def field(id_, label, inner, basis="200px"):
        return f'<div style="flex:1 1 {basis};display:flex;flex-direction:column;gap:6px;min-width:0"><label for="{id_}" style="{lab}">{label}</label>{inner}</div>'
    seg = ('<div role="group" aria-label="Vrsta oglasa" style="display:flex;gap:6px;flex-wrap:wrap">'
           '<sc-for list="{{vrste}}" as="v" hint-placeholder-count="3"><button type="button" aria-pressed="{{v.pressed}}" onClick="{{v.pick}}" '
           f'style="min-height:44px;padding:0 18px;border-radius:999px;border:0;cursor:pointer;font-family:inherit;font-size:15px;font-weight:700;{{{{v.style}}}}">{{{{v.label}}}}</button></sc-for></div>')
    cat_opts = "".join(f'<option value="{c}">{E(l)}</option>' for c, l, _ in CATS)
    rooms = ('<div role="group" aria-label="Broj soba" style="display:flex;gap:6px;flex-wrap:wrap"><sc-for list="{{sobe}}" as="s" hint-placeholder-count="5">'
             '<button type="button" aria-pressed="{{s.pressed}}" onClick="{{s.pick}}" '
             f'style="min-width:46px;height:44px;border-radius:12px;border:1px solid #9fb6cc;cursor:pointer;font-family:inherit;font-size:15px;font-weight:700;{{{{s.style}}}}">{{{{s.label}}}}</button></sc-for></div>')
    filt_sec = f'''<section id="pretraga" aria-label="Pretraga" style="background:{SAND};padding:{32 if M else 64}px 0">
{head_row(h2("Pretraga", "Vrsta, mjesto, cijena i površina."))}
<div style="{wrap}">
<form onSubmit="{{{{noSubmit}}}}" style="margin:0;background:#ffffff;border-radius:24px;padding:{18 if M else 28}px;display:flex;flex-direction:column;gap:18px;box-shadow:0 10px 30px rgba(0,51,102,0.08)">
{seg}
<div style="display:flex;flex-wrap:wrap;gap:14px">
{field("f-kat", "Kategorija", f'<select id="f-kat" value="{{{{fcat}}}}" onChange="{{{{setFcat}}}}" style="{fld}">{cat_opts}</select>')}
{field("f-lok", "Mjesto", f'<input id="f-lok" type="text" placeholder="Grad, općina ili kvart" style="{fld}">', "240px")}
{field("f-cij", "Cijena do (KM)", f'<input id="f-cij" type="text" inputmode="numeric" placeholder="npr. 250.000" style="{fld}">')}
{field("f-pov", "Površina od (m²)", f'<input id="f-pov" type="text" inputmode="numeric" placeholder="npr. 60" style="{fld}">')}
</div>
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:14px 24px">
<div style="display:flex;flex-direction:column;gap:6px"><span style="{lab}">Sobe</span>{rooms}</div>
<div style="display:flex;flex-direction:column;gap:6px;flex:1 1 280px;min-width:0"><span style="{lab}">Najčešće uz {{{{fcatLabel}}}}</span>
<div style="display:flex;flex-wrap:wrap;gap:6px"><sc-for list="{{{{chips}}}}" as="ch" hint-placeholder-count="4"><span style="padding:7px 12px;border-radius:999px;background:{{{{fcatTint}}}};color:{NAVY};font-size:14px;font-weight:700">{{{{ch}}}}</span></sc-for></div></div>
<button type="submit" style="height:52px;padding:0 26px;border:0;border-radius:12px;background:{NAVY};color:#ffffff;{H};font-size:16px;cursor:pointer;{'width:100%' if M else ''}">Prikaži oglase</button>
</div>
</form></div></section>'''

    # ---------------- Kvadrator TV ----------------
    play = f'<svg viewBox="0 0 48 48" width="{44 if M else 52}" height="{44 if M else 52}" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="{YELLOW}"/><path d="M19 15l15 9-15 9z" fill="{NAVY}"/></svg>'
    tv_cards = "".join(
        f'<a class="card" href="#" style="flex:0 0 {270 if M else 340}px;scroll-snap-align:start;display:flex;flex-direction:column;gap:10px;color:{NAVY};text-decoration:none">'
        f'<div style="position:relative;height:{170 if M else 200}px;border-radius:20px;overflow:hidden;background:{NAVY}">{img(t["photo"], t["title"])}'
        f'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,51,102,0) 45%,rgba(0,51,102,0.55) 100%)"></div>'
        f'<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)">{play}</div>'
        f'<span style="position:absolute;right:10px;bottom:10px;padding:3px 9px;border-radius:8px;background:rgba(0,0,0,0.6);color:#ffffff;font-size:13px;font-weight:700">{t["dur"]}</span>'
        f'<span style="position:absolute;left:10px;top:10px;padding:4px 10px;border-radius:999px;background:#ffffff;color:{NAVY};font-size:12px;font-weight:700">{E(t["tag"])}</span>'
        f'</div><span style="{H};font-size:{15 if M else 17}px;line-height:1.3">{E(t["title"])}</span></a>'
        for t in TV)
    tv_badge = f'<span style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;background:{NAVY};color:{YELLOW};font-size:13px;font-weight:700;margin-bottom:10px"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>Nove epizode svake sedmice</span>'
    tv_head = (f'<div style="flex:1 1 320px;min-width:0">{tv_badge}<h2 style="margin:0;{H};font-size:{30 if M else 46}px;line-height:1.05;color:{NAVY}">Kvadrator TV</h2>'
               f'<p style="margin:8px 0 0;font-size:{15 if M else 18}px;color:{NAVY};max-width:620px">Video obilasci nekretnina i savjeti za kupce.</p></div>')
    tv_sec = f'''<section data-row aria-label="Kvadrator TV" style="background:{YELLOW};padding:{30 if M else 64}px 0 {14 if M else 34}px">
{head_row(tv_head + (arrows(dark=True) if not M else ""))}
<div data-track class="track" style="{TRACK}">{tv_cards}</div>
</section>'''

    # ---------------- rubrike u donjem dijelu ----------------
    def row_section(id_, title, sub, cards, bg="#ffffff", link="Sve"):
        more = f'<a href="#" style="{H};font-size:15px;color:{NAVY};align-self:flex-end;padding:10px 0">{link} ›</a>'
        return (f'<section id="{id_}" data-row aria-label="{E(title)}" style="background:{bg};padding:{28 if M else 56}px 0 {8 if M else 18}px">'
                f'{head_row(h2(title, sub) + (more if M else arrows() + more))}'
                f'<div data-track class="track" style="{TRACK}">{cards}</div></section>')

    pill = lambda t, bg, fg=NAVY: f'<span style="padding:4px 10px;border-radius:999px;background:{bg};color:{fg};font-size:12px;font-weight:700">{E(t)}</span>'
    ng_cards = "".join(
        f'<a class="card" href="#" style="flex:0 0 {270 if M else 330}px;scroll-snap-align:start;display:flex;flex-direction:column;gap:10px;color:{NAVY};text-decoration:none">'
        f'<div style="position:relative;height:{180 if M else 210}px;border-radius:20px;overflow:hidden">{img(n["photo"], n["title"])}'
        f'<div style="position:absolute;left:10px;top:10px">{pill(n["status"], "#ffffff")}</div></div>'
        f'<span style="{H};font-size:16px;line-height:1.3">{E(n["title"])}</span>'
        f'<span style="font-size:14px;color:{INK}">{E(n["facts"])}</span>'
        f'<span style="font-size:14px;color:{MUTED}">{E(n["date"])}</span></a>' for n in NOVOGRADNJA)

    def mont_card(m):
        col = CAT_COLORS[m["icon"]]
        return (f'<a class="card" href="#" style="flex:0 0 {240 if M else 280}px;scroll-snap-align:start;display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:22px;background:{col["t"]};color:{NAVY};text-decoration:none;box-sizing:border-box">'
                f'<div style="height:{110 if M else 130}px;display:flex;align-items:center;justify-content:center">{icon(m["icon"], col, 96 if M else 116)}</div>'
                f'<span style="{H};font-size:16px">{E(m["name"])}</span>'
                f'<span style="font-size:14px;color:{INK}">{E(m["facts"])}</span>'
                f'<span style="{H};font-size:16px;color:{col["d"]}">{E(m["price"])}</span>'
                f'<span style="font-size:13px;color:{MUTED}">{E(m["note"])}</span></a>')
    mont_cards = "".join(mont_card(m) for m in MONTAZNE)

    auk_cards = "".join(
        f'<a class="card" href="#" style="flex:0 0 {270 if M else 330}px;scroll-snap-align:start;display:flex;flex-direction:column;gap:8px;padding:10px 10px 16px;border-radius:22px;background:#ffffff;color:{NAVY};text-decoration:none;box-sizing:border-box">'
        f'<div style="position:relative;height:{160 if M else 180}px;border-radius:16px;overflow:hidden">{img(a["photo"], a["title"])}'
        f'<div style="position:absolute;left:10px;top:10px">{pill(a["kind"], NAVY, "#ffffff")}</div></div>'
        f'<div style="padding:0 6px;display:flex;flex-direction:column;gap:6px"><span style="{H};font-size:16px;line-height:1.3">{E(a["title"])}</span>'
        f'<span style="font-size:14px;color:{INK}">{E(a["start"])}</span>'
        f'<span style="display:inline-flex;align-self:flex-start;padding:5px 10px;border-radius:10px;background:{YELLOW};font-size:13px;font-weight:700">{E(a["date"])}</span></div></a>'
        for a in AUKCIJE)

    def zn_card(z):
        col = CAT_COLORS[z["cat"]]
        return (f'<article style="flex:0 0 {260 if M else 300}px;scroll-snap-align:start;display:flex;flex-direction:column;gap:10px;padding:22px;border-radius:22px;background:{col["t"]};color:{NAVY};box-sizing:border-box">'
                f'<div style="display:flex;align-items:center;gap:10px">{icon(z["cat"], col, 34, shadow=False)}<span style="font-size:13px;font-weight:700;color:{col["d"]}">{E(z["kicker"])}</span></div>'
                f'<h3 style="margin:0;{H};font-size:{18 if M else 20}px;line-height:1.2">{E(z["title"])}</h3>'
                f'<p style="margin:0;font-size:15px;line-height:1.5;color:{INK}">{E(z["text"])}</p></article>')
    zn_cards = "".join(zn_card(z) for z in ZNANJE)

    lower = (row_section("novogradnja", "Novogradnja", "Stanovi u izgradnji, s rokom useljenja.", ng_cards, link="Svi projekti")
             + row_section("montazne", "Montažne kuće", "Modeli kuća s cijenom po kvadratu.", mont_cards, bg=SAND, link="Svi modeli")
             + row_section("aukcije", "Javne prodaje i aukcije", "Sudske i javne prodaje, s datumom licitacije.", auk_cards, bg=ICE, link="Sve prodaje")
             + row_section("znanje", "Zanimljivosti i znanje", "Kratko o dokumentima, kvadraturi i troškovima.", zn_cards, link="Svi tekstovi"))

    # ---------------- regije ----------------
    reg = "".join(
        f'<div style="flex:1 1 240px;min-width:0"><h3 style="margin:0 0 10px;{H};font-size:16px">{E(country)}</h3>'
        f'<div style="display:flex;flex-wrap:wrap;gap:6px">' + "".join(
            f'<a href="#" style="padding:7px 12px;border-radius:999px;background:{ICE};color:{NAVY};text-decoration:none;font-size:14px">{E(c)}</a>' for c in cities) + '</div></div>'
        for country, cities in REGIJE)
    reg_sec = f'''<section aria-label="Pretraga po regijama" style="background:#ffffff;padding:{30 if M else 56}px 0">
{head_row(h2("Gdje tražite?", "BiH, Hrvatska, Crna Gora i Srbija."))}
<div style="{wrap};display:flex;flex-wrap:wrap;gap:22px 32px">{reg}</div></section>'''

    # ---------------- kontakt / objava ----------------
    contact = f'''<section aria-label="Objava oglasa i pomoć" style="background:{NAVY};color:#ffffff;padding:{30 if M else 64}px 0">
<div style="{wrap};display:flex;flex-wrap:wrap;align-items:center;gap:{22 if M else 48}px">
<div style="flex:1 1 360px;height:{220 if M else 320}px;border-radius:24px;overflow:hidden">{img("komsije", "Komšije ispred dućana u starom dijelu grada")}</div>
<div style="flex:1 1 380px;display:flex;flex-direction:column;gap:14px;min-width:0">
<h2 style="margin:0;{H};font-size:{26 if M else 38}px;line-height:1.12">Prodajete ili izdajete?</h2>
<p style="margin:0;font-size:{16 if M else 18}px;line-height:1.55;color:{SKY}">Objava je besplatna. Pitamo samo ono što kupce zanima, a ako zapne, javite nam se.</p>
<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:4px">
<a href="#" style="display:inline-flex;align-items:center;min-height:52px;padding:0 24px;background:{YELLOW};color:{NAVY};text-decoration:none;{H};font-size:16px;border-radius:12px">Objavi oglas</a>
<a href="#" style="display:inline-flex;align-items:center;min-height:52px;padding:0 22px;border:2px solid #ffffff;color:#ffffff;text-decoration:none;{H};font-size:16px;border-radius:12px;box-sizing:border-box">Pozovi +387 33 000 000</a>
</div>
<p style="margin:0;font-size:14px;color:{SKY}">Korisnička podrška: ponedjeljak – subota, 8 – 20 h</p>
</div></div></section>'''

    # ---------------- podnožje ----------------
    cols = [("Kategorije", [l for _, l, _ in CATS[:6]]), ("Rubrike", ["Novogradnja", "Montažne kuće", "Javne prodaje", "Kvadrator TV", "Zanimljivosti i znanje"]),
            ("Pomoć", ["Kako objaviti oglas", "Pravila oglašavanja", "Kontakt"])]
    fcols = "".join(f'<div style="flex:1 1 150px"><h3 style="margin:0 0 10px;{H};font-size:15px">{t}</h3>' + "".join(
        f'<a href="#" style="display:block;padding:5px 0;color:{INK};text-decoration:none;font-size:14px">{E(x)}</a>' for x in xs) + '</div>' for t, xs in cols)
    footer = f'''<footer style="background:#ffffff;border-top:1px solid {LINE}">
<div style="{wrap};display:flex;flex-wrap:wrap;gap:28px 40px;padding-top:{32 if M else 48}px;padding-bottom:24px">
<div style="flex:2 1 260px;display:flex;flex-direction:column;gap:12px"><img src="{LOGO}" alt="Kvadrator" style="height:36px;width:auto;align-self:flex-start;display:block"><p style="margin:0;font-size:14px;color:{MUTED};max-width:320px">Oglasnik nekretnina za Bosnu i Hercegovinu, Hrvatsku, Crnu Goru i Srbiju.</p></div>
{fcols}</div>
<div style="{wrap};padding-top:14px;padding-bottom:24px;border-top:1px solid {LINE};font-size:13px;color:{MUTED}">© 2026 Kvadrator. Primjeri oglasa i cijene na ovoj stranici su ilustrativni.</div>
</footer>'''

    props = {"$preview": {"width": 390 if M else 1440, "height": 6800 if M else 6200}}
    feat = bs_deep(featured())
    feat_js = json.dumps([dict(cat=f["cat"], catLabel=f["catLabel"], vrsta=f["vrsta"], special=f["vrsta"] not in ("Prodaja", "Najam"), tx=f["tx"], title=f["title"], loc=f["loc"], price=f["price"],
                               facts=f["facts"], img=PHOTOS[f["photo"]], href=f"Oglas-{f['cat']}.dc.html",
                               tint=CAT_COLORS[f["cat"]]["t"], dark=CAT_COLORS[f["cat"]]["d"], side=CAT_COLORS[f["cat"]]["l"]) for f in feat],
                         ensure_ascii=False)
    cat_js = json.dumps({c: dict(label=l, tint=CAT_COLORS[c]["t"]) for c, l, _ in CATS}, ensure_ascii=False)
    chips_js = json.dumps({
        "stanovi": ["Balkon", "Lift", "Parking", "Novogradnja", "Namješteno"], "kuce": ["Okućnica", "Garaža", "Bazen", "Montažna"],
        "zemljista": ["Građevinska dozvola", "Struja i voda", "Ravan teren", "Asfaltni put"], "odmor": ["Uz more", "Na planini", "Dozvola za najam", "Kamin"],
        "poslovni": ["Izlog", "Parking", "Pješačka zona", "Klima"], "turisticki": ["S licencom", "Prodaja poslovanja", "Bazen", "Prvi red do mora"],
        "investicione": ["Sa zakupcem", "Prinos od 5%", "Projekt u izgradnji"], "luksuzne": ["Pogled na more", "Bazen", "Pametna kuća", "Privatnost"],
        "garaze": ["Punionica za EV", "Video nadzor", "Daljinski ulaz"], "sobe": ["Režije uključene", "Blizu fakulteta", "Namješteno"],
        "ostalo": ["S parcelom", "Promjena namjene", "Priključci"]}, ensure_ascii=False)
    kw_js = json.dumps({
        "stan": "stanovi", "garsonijer": "stanovi", "dvosob": "stanovi", "trosob": "stanovi", "jednosob": "stanovi", "kuć": "kuce", "kuc": "kuce",
        "zemlj": "zemljista", "parcel": "zemljista", "plac": "zemljista", "vikend": "odmor", "brvnar": "odmor", "apartman": "odmor", "jahorin": "odmor",
        "ured": "poslovni", "lokal": "poslovni", "poslov": "poslovni", "hotel": "turisticki", "pansion": "turisticki", "investic": "investicione",
        "prinos": "investicione", "vil": "luksuzne", "luksuz": "luksuzne", "penthouse": "luksuzne", "mor": "luksuzne", "garaž": "garaze", "garaz": "garaze",
        "parking": "garaze", "sob": "sobe", "cimer": "sobe", "student": "sobe", "kampus": "sobe", "škol": "ostalo"}, ensure_ascii=False)

    script = f'''<script type="text/x-dc" data-dc-script data-props='{json.dumps(props)}'>
const FEAT = {feat_js};
const CATS = {cat_js};
const CHIPS = {chips_js};
const KW = {kw_js};
const EXAMPLES = {json.dumps(SEARCH_EXAMPLES, ensure_ascii=False)};
const VRSTE = [['prodaja', 'Prodaja'], ['najam', 'Najam'], ['trazim', 'Tražim']];
const SOBE = ['1', '2', '3', '4', '5+'];
const plural = (n) => {{ const d = n % 10, h = n % 100; if (d === 1 && h !== 11) return 'nekretnina'; if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return 'nekretnine'; return 'nekretnina'; }};
const findCats = (q) => {{
  const words = q.toLowerCase().split(/[^a-zčćžšđ0-9]+/);
  const out = [];
  Object.keys(KW).forEach((k) => {{ if (words.some((w) => w.indexOf(k) === 0) && out.indexOf(KW[k]) < 0) out.push(KW[k]); }});
  return out;
}};
const scrollBy = (e, dir) => {{
  const row = e && e.currentTarget && e.currentTarget.closest ? e.currentTarget.closest('[data-row]') : null;
  const t = row ? row.querySelector('[data-track]') : null;
  if (t) t.scrollBy({{ left: dir * Math.max(280, t.clientWidth * 0.8), behavior: 'smooth' }});
}};
class Component extends DCLogic {{
  state = {{ q: '', done: '', vrsta: 'prodaja', fcat: 'stanovi', soba: '' }};
  renderVals() {{
    const {{ q, done, vrsta, fcat, soba }} = this.state;
    const wanted = done ? findCats(done) : [];
    const feat = wanted.length ? FEAT.filter((f) => wanted.indexOf(f.cat) >= 0) : (done ? [] : FEAT);
    const ROWCATS = ['stanovi', 'kuce', 'poslovni', 'zemljista'];
    const n = done ? ROWCATS.filter((c) => wanted.indexOf(c) >= 0).length * 6 : 24;
    return {{
      q: q,
      setQ: (e) => this.setState({{ q: e.target.value }}),
      submit: (e) => {{ if (e && e.preventDefault) e.preventDefault(); this.setState({{ done: this.state.q.trim() }}); }},
      clear: () => this.setState({{ q: '', done: '' }}),
      examples: EXAMPLES.map((x) => ({{ label: x, pick: () => this.setState({{ q: x, done: x }}) }})),
      hasDone: !!done,
      doneText: done ? (n ? 'Za „' + done + '“: ' + n + ' ' + plural(n) + '.' : 'Za „' + done + '“ nema nekretnina.') : '',
      featTitle: done ? 'Nekretnine za vaš upit' : 'Izdvojene nekretnine',
      show_stanovi: !done || wanted.indexOf('stanovi') >= 0,
      show_kuce: !done || wanted.indexOf('kuce') >= 0,
      show_poslovni: !done || wanted.indexOf('poslovni') >= 0,
      show_zemljista: !done || wanted.indexOf('zemljista') >= 0,
      feat_prodaja: feat.filter((f) => f.tx === 'prodaja'),
      feat_najam: feat.filter((f) => f.tx === 'najam'),
      has_prodaja: feat.some((f) => f.tx === 'prodaja'),
      has_najam: feat.some((f) => f.tx === 'najam'),
      count_prodaja: (() => {{ const k = feat.filter((f) => f.tx === 'prodaja').length; return k + ' ' + plural(k); }})(),
      count_najam: (() => {{ const k = feat.filter((f) => f.tx === 'najam').length; return k + ' ' + plural(k); }})(),
      noFeat: !!done && n === 0,
      scrollPrev: (e) => scrollBy(e, -1),
      scrollNext: (e) => scrollBy(e, 1),
      vrste: VRSTE.map(([id, label]) => ({{ label: label, pressed: vrsta === id ? 'true' : 'false',
        style: vrsta === id ? 'background:#003366;color:#ffffff;' : 'background:#eaf4fb;color:#003366;',
        pick: () => this.setState({{ vrsta: id }}) }})),
      fcat: fcat,
      setFcat: (e) => this.setState({{ fcat: e.target.value }}),
      fcatLabel: (CATS[fcat] || CATS.stanovi).label.toLowerCase(),
      fcatTint: (CATS[fcat] || CATS.stanovi).tint,
      chips: CHIPS[fcat] || [],
      sobe: SOBE.map((s) => ({{ label: s, pressed: soba === s ? 'true' : 'false',
        style: soba === s ? 'background:#003366;color:#ffffff;border-color:#003366;' : 'background:#ffffff;color:#003366;',
        pick: () => this.setState({{ soba: soba === s ? '' : s }}) }})),
      noSubmit: (e) => {{ if (e && e.preventDefault) e.preventDefault(); }}
    }};
  }}
}}
</script>'''

    return f'''<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<title>Kvadrator – početna{' (mobilni)' if M else ''}</title>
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
button{{font-family:inherit}}
.track{{scrollbar-width:none}}
.track::-webkit-scrollbar{{display:none}}
a.card{{transition:transform .2s}}
a.card:hover{{transform:translateY(-4px);text-decoration:none}}
a.cat{{transition:transform .2s}}
a.cat:hover{{transform:translateY(-4px);text-decoration:none}}
a.cat:hover svg{{transform:scale(1.06)}}
a.cat svg{{transition:transform .25s}}
:focus-visible{{outline:3px solid #3399cc;outline-offset:2px}}
@media (prefers-reduced-motion: reduce){{a.card,a.cat,a.cat svg{{transition:none}}}}
</style>
</helmet>
<div style="background:#ffffff;color:{NAVY};font-family:{BODY};font-size:16px;line-height:1.5">
{header}
<main>
{searchbar}
{featured_sec}
{cats_sec}
{filt_sec}
{tv_sec}
{lower}
{reg_sec}
{contact}
</main>
{footer}
</div>
</x-dc>
{script}
</body>
</html>
'''


if __name__ == "__main__":
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for name, m in (("Home2.dc.html", False), ("Home2-mobil.dc.html", True)):
        p = page(m)
        p = re.sub(r"border-radius:[^;\"']+", "border-radius:0", p)  # Kvadrator: samo pravi uglovi
        open(os.path.join(out, name), "w", encoding="utf-8").write(p)
        print(name, len(p))
