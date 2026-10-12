# -*- coding: utf-8 -*-
H="font-family:'Century Gothic','CenturyGothic','Montserrat',sans-serif;font-weight:700"
PH={ # photo blobs
 'hero':'03ed2fc6f7da827314687abd7401dcbf','glavna':'baef19d89c66362f9005d47c1b904feb','spavaca':'8b49a11c7921463f7e5817789a33471d',
 'kuhinja':'69e6620cff7190393a17e00fd7c16105','trpez':'da8d9785eee65bdb7344c5cb5ea8dd30','vrata':'b14ea19612a9626c69d69027cb7083a8','kupaonica':'70a560a93fe5ebdc940cc44427c47c71'}
LOGO='db01becbf9b554025d9cb674cfedd416'
dia='<svg viewBox="0 0 64 48" width="{w}" height="{h}" aria-hidden="true" style="flex:none"><polygon fill="#3399cc" points="64,24 32,48 0,24 32,0"/></svg>'
def d(w=16,h=12): return dia.format(w=w,h=h)
heart='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#003366" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>'
chat='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#003366" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>'
def h2(t,sub=None,extra=''):
    s=f'<h2 style="margin:0 0 6px;{H};font-size:34px;line-height:1.15">{t}</h2>'
    if sub: s+=f'<p style="margin:0;color:#4a5f75;font-size:17px">{sub}</p>'
    return s
def img(k,alt,style="width:100%;height:100%;object-fit:cover;display:block"): return f'<img src="/_blob/{PH[k]}" alt="{alt}" style="{style}">'

html=f'''<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<title>Kvadrator – početna (redizajn)</title>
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
.cat{{transition:transform .2s,background .2s}}
.cat:hover{{transform:translateY(-3px);background:#d3e8f5 !important}}
a.card{{transition:transform .2s,box-shadow .2s}}
a.card:hover{{transform:translateY(-4px);box-shadow:0 18px 40px rgba(0,51,102,0.18);text-decoration:none}}
.proj{{transition:transform .25s}}
.proj:hover{{transform:translateY(-4px);text-decoration:none}}
</style>
</helmet>
<div style="background:#ffffff;color:#003366;font-family:'Century Gothic','CenturyGothic','Questrial','Montserrat',sans-serif;font-size:16px;line-height:1.5">

<header style="background:#ffffff;border-bottom:1px solid #d3e8f5">
<div style="max-width:1280px;margin:0 auto;padding:12px 24px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 28px">
<a href="#" aria-label="Kvadrator – početna" style="display:flex"><img src="/_blob/{LOGO}" alt="Kvadrator" style="height:42px;width:auto;display:block"></a>
<label style="display:flex;align-items:center;gap:8px;padding:0 6px 0 14px;height:42px;background:#eaf4fb;border-radius:999px;font-size:14px;font-weight:700"><span class="sr" style="position:absolute;left:-9999px">Regija</span>
<svg viewBox="0 0 64 48" width="14" height="10" aria-hidden="true"><polygon fill="#003366" points="64,24 32,48 0,24 32,0"/></svg>
<select aria-label="Regija" style="border:0;background:transparent;font-family:inherit;font-weight:700;font-size:14px;color:#003366;height:40px;padding-right:6px">
<option>Sve regije</option><option>Bosna i Hercegovina</option><option>Hrvatska</option><option>Crna Gora</option><option>Srbija</option>
</select></label>
<nav aria-label="Glavna navigacija" style="display:flex;flex-wrap:wrap;gap:0 24px;flex-grow:1;font-size:15px">
<a href="#ponuda" style="padding:12px 0;text-decoration:none">Prodaja</a>
<a href="#ponuda" style="padding:12px 0;text-decoration:none">Najam</a>
<a href="#projekti" style="padding:12px 0;text-decoration:none">Novogradnja</a>
<a href="#projekti" style="padding:12px 0;text-decoration:none">Aukcije</a>
<a href="#tv" style="padding:12px 0;text-decoration:none">Kvadrator TV</a>
</nav>
<a href="#" aria-label="Poruke, 1 nova" style="position:relative;display:flex;align-items:center;justify-content:center;width:42px;height:42px;background:#eaf4fb;border-radius:999px">{chat}<span style="position:absolute;right:-2px;top:-2px;min-width:18px;height:18px;border-radius:999px;background:#003366;color:#ffffff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center">1</span></a>
<a href="#" aria-label="Spremljene nekretnine, 3" style="position:relative;display:flex;align-items:center;justify-content:center;width:42px;height:42px;background:#eaf4fb;border-radius:999px">{heart}<span style="position:absolute;right:-2px;top:-2px;min-width:18px;height:18px;border-radius:999px;background:#003366;color:#ffffff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center">3</span></a>
<a href="#koraci" style="display:inline-flex;align-items:center;min-height:44px;padding:0 22px;background:#003366;color:#ffffff;text-decoration:none;{H};border-radius:10px;box-sizing:border-box">Objavi oglas</a>
<a href="#" style="display:inline-flex;align-items:center;min-height:44px;padding:0 6px;text-decoration:none;font-weight:700">Prijava</a>
</div>
</header>

<section id="kategorije" style="position:relative;overflow:hidden;background:#ffffff">
<svg viewBox="-72 -10 144 162" width="300" height="338" aria-hidden="true" style="position:absolute;right:-60px;top:-70px"><polygon fill="#eaf4fb" points="-5.8,0.0 -5.8,66.0 -63.1,99.1 -63.1,33.0"/><polygon fill="#eaf4fb" points="5.8,0.0 5.8,66.0 63.1,99.1 63.1,33.0"/><polygon fill="#f6f1e9" points="57.2,109.2 0.0,142.2 -57.2,109.2 0.0,76.1"/></svg>
<div style="position:relative;max-width:1280px;margin:0 auto;padding:36px 24px 40px">
<div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 24px;margin-bottom:20px"><h2 style="margin:0;{H};font-size:26px;line-height:1.2">Što tražite?</h2><span style="color:#4a5f75;font-size:15px">Odaberite kategoriju – pretraga se prilagodi vrsti nekretnine.</span></div>
<div role="tablist" aria-label="Kategorije nekretnina" style="display:flex;flex-wrap:wrap;gap:12px">
<sc-for list="{{cats}}" as="c" hint-placeholder-count="11">
<button role="tab" aria-selected="{{c.selected}}" onClick="{{c.pick}}" class="cat" style="cursor:pointer;flex:1 1 104px;max-width:140px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 6px 12px;border:0;border-radius:18px;color:#003366;{{c.style}}">
<img src="{{c.icon}}" alt="" style="height:52px;width:auto;display:block">
<span style="{H};font-size:13px;line-height:1.2;text-align:center">{{c.label}}</span>
</button>
</sc-for>
</div>
</div>
</section>

<section id="pretraga" style="position:relative;overflow:hidden;background:#003366">
{img('hero','Dnevni boravak sa izlazom na balkon','position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block')}
<div aria-hidden="true" style="position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(90deg,rgba(0,51,102,0.86) 0%,rgba(0,51,102,0.52) 50%,rgba(0,51,102,0.1) 100%)"></div>
<div style="position:relative;max-width:1280px;margin:0 auto;padding:80px 24px 88px">
<p style="margin:0 0 14px;font-size:14px;letter-spacing:0.14em;text-transform:uppercase;color:#d3e8f5">Oglasnik nekretnina u regiji</p>
<h1 style="margin:0 0 14px;max-width:700px;{H};font-size:54px;line-height:1.08;color:#ffffff">Pronađite svoj <span style="color:#3399cc">kvadrat</span>.</h1>
<p style="margin:0 0 32px;max-width:560px;font-size:19px;line-height:1.5;color:#ffffff">{{{{heroLine}}}}</p>
<!--AIBAR-->
<p style="margin:0 0 12px;font-size:14px;color:#d3e8f5">ili pretražite filterima:</p>
<div aria-label="Pretraga nekretnina" style="background:#ffffff;border-radius:20px;box-shadow:0 24px 56px rgba(0,30,60,0.35);overflow:hidden">
<div role="tablist" aria-label="Vrsta oglasa" style="display:flex;flex-wrap:wrap;background:#eaf4fb">
<sc-for list="{{{{tabs}}}}" as="t" hint-placeholder-count="3">
<button role="tab" aria-selected="{{{{t.selected}}}}" onClick="{{{{t.pick}}}}" style="appearance:none;cursor:pointer;min-height:56px;padding:0 28px;border:0;{H};font-size:16px;color:#003366;{{{{t.style}}}}">{{{{t.label}}}}</button>
</sc-for>
<span style="margin-left:auto;display:flex;align-items:center;padding:0 22px;font-size:14px;color:#4a5f75">Kategorija: <b style="margin-left:6px;color:#003366">{{{{catLabel}}}}</b></span>
</div>
<div style="padding:26px 26px 14px;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end">
<div style="flex:2 1 240px;display:flex;flex-direction:column;gap:6px"><label for="f-lok" style="font-size:14px;font-weight:700">Lokacija</label>
<input id="f-lok" type="text" placeholder="Grad, općina, kvart ili agencija" style="height:52px;box-sizing:border-box;padding:0 14px;border:1px solid #5f7f9f;border-radius:10px;font-size:16px;font-family:inherit;color:#003366;background:#ffffff;width:100%"></div>
<div style="flex:1.4 1 190px;display:flex;flex-direction:column;gap:6px"><label for="f-tip" style="font-size:14px;font-weight:700">{{{{typeLabel}}}}</label>
<select id="f-tip" style="height:52px;box-sizing:border-box;padding:0 10px;border:1px solid #5f7f9f;border-radius:10px;font-size:16px;font-family:inherit;color:#003366;background:#ffffff;width:100%"><sc-for list="{{{{typeOptions}}}}" as="o" hint-placeholder-count="4"><option>{{{{o}}}}</option></sc-for></select></div>
<div style="flex:1 1 150px;display:flex;flex-direction:column;gap:6px"><label for="f-cij" style="font-size:14px;font-weight:700">{{{{priceLabel}}}}</label>
<input id="f-cij" type="text" inputmode="numeric" placeholder="€" style="height:52px;box-sizing:border-box;padding:0 14px;border:1px solid #5f7f9f;border-radius:10px;font-size:16px;font-family:inherit;color:#003366;background:#ffffff;width:100%"></div>
<div style="flex:1 1 150px;display:flex;flex-direction:column;gap:6px"><label for="f-pov" style="font-size:14px;font-weight:700">{{{{areaLabel}}}}</label>
<input id="f-pov" type="text" inputmode="numeric" placeholder="m²" style="height:52px;box-sizing:border-box;padding:0 14px;border:1px solid #5f7f9f;border-radius:10px;font-size:16px;font-family:inherit;color:#003366;background:#ffffff;width:100%"></div>
<button type="button" style="flex:1 1 180px;height:52px;padding:0 24px;background:#003366;color:#ffffff;border:0;border-radius:10px;cursor:pointer;{H};font-size:16px">{{{{ctaLabel}}}}</button>
</div>
<div style="padding:0 26px 22px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;font-size:14px;color:#4a5f75">
<span>Brzi filteri:</span>
<sc-for list="{{{{chips}}}}" as="ch" hint-placeholder-count="4"><a href="#" style="padding:6px 14px;background:#eaf4fb;border-radius:999px;text-decoration:none">{{{{ch}}}}</a></sc-for>
<a href="#" style="margin-left:auto;font-weight:700">Napredna pretraga ›</a>
</div>
</div>
</div>
</section>

<!--AIRES-->
<section id="projekti" style="background:#ffffff;padding:80px 24px 48px">
<div style="max-width:1280px;margin:0 auto">
<div style="margin-bottom:32px">{h2('Projekti i posebne ponude','Novogradnja, montažne kuće i javne prodaje – odvojeno od klasičnih oglasa.')}</div>
<div style="display:flex;flex-wrap:wrap;gap:24px">
<a class="proj" href="#" style="flex:1 1 300px;position:relative;height:340px;border-radius:24px;overflow:hidden;background:#003366;color:#ffffff;text-decoration:none;display:flex;flex-direction:column;justify-content:flex-end">
{img('vrata','Novogradnja','position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover')}
<div aria-hidden="true" style="position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(0deg,rgba(0,51,102,0.92) 0%,rgba(0,51,102,0.15) 70%)"></div>
<div style="position:relative;padding:24px"><span style="display:inline-block;padding:4px 12px;background:#3399cc;color:#003366;border-radius:999px;font-size:13px;font-weight:700;margin-bottom:10px">Novogradnja</span><div style="{H};font-size:24px;line-height:1.2;margin-bottom:6px">Stanovi u izgradnji</div><div style="font-size:15px;color:#d3e8f5">Investitori, faze gradnje i planirani rokovi useljenja.</div></div></a>
<a class="proj" href="#" style="flex:1 1 300px;position:relative;height:340px;border-radius:24px;overflow:hidden;background:#003366;color:#ffffff;text-decoration:none;display:flex;flex-direction:column;justify-content:flex-end">
{img('trpez','Montažne kuće','position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover')}
<div aria-hidden="true" style="position:absolute;left:0;top:0;width:100%;height:100%;background:linear-gradient(0deg,rgba(0,51,102,0.92) 0%,rgba(0,51,102,0.15) 70%)"></div>
<div style="position:relative;padding:24px"><span style="display:inline-block;padding:4px 12px;background:#3399cc;color:#003366;border-radius:999px;font-size:13px;font-weight:700;margin-bottom:10px">Montažne kuće</span><div style="{H};font-size:24px;line-height:1.2;margin-bottom:6px">Brza i energetski učinkovita gradnja</div><div style="font-size:15px;color:#d3e8f5">Cijena po m², rok isporuke i vrsta konstrukcije.</div></div></a>
<a class="proj" href="#" style="flex:1 1 300px;position:relative;height:340px;border-radius:24px;overflow:hidden;background:#003366;color:#ffffff;text-decoration:none;display:flex;flex-direction:column;justify-content:flex-end">
<svg viewBox="-72 -10 144 162" width="330" height="372" aria-hidden="true" style="position:absolute;right:-40px;top:-30px;opacity:.35"><polygon fill="#3399cc" points="-5.8,0.0 -5.8,66.0 -63.1,99.1 -63.1,33.0"/><polygon fill="#3399cc" points="5.8,0.0 5.8,66.0 63.1,99.1 63.1,33.0"/><polygon fill="#d3e8f5" points="57.2,109.2 0.0,142.2 -57.2,109.2 0.0,76.1"/></svg>
<div style="position:relative;padding:24px"><span style="display:inline-block;padding:4px 12px;background:#3399cc;color:#003366;border-radius:999px;font-size:13px;font-weight:700;margin-bottom:10px">Javne prodaje i aukcije</span><div style="{H};font-size:24px;line-height:1.2;margin-bottom:6px">Sudske i javne prodaje</div><div style="font-size:15px;color:#d3e8f5">Početna cijena, datum aukcije i dokumentacija na jednom mjestu.</div></div></a>
</div>
</div>
</section>

<section id="ponuda" style="background:#f6f1e9;padding:80px 24px">
<div style="max-width:1280px;margin:0 auto">
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 24px;margin-bottom:28px">
<div>{h2('Izdvojeni oglasi','Primjeri po kategorijama – svaka kartica prikazuje ono što je važno za tu vrstu nekretnine.')}</div>
<a href="#" style="font-weight:700">Svi oglasi ›</a>
</div>
<div role="tablist" aria-label="Filter izdvojenih oglasa" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px">
<sc-for list="{{{{listTabs}}}}" as="lt" hint-placeholder-count="6">
<button role="tab" aria-selected="{{{{lt.selected}}}}" onClick="{{{{lt.pick}}}}" style="cursor:pointer;min-height:42px;padding:0 20px;border:0;border-radius:999px;{H};font-size:14px;color:#003366;{{{{lt.style}}}}">{{{{lt.label}}}}</button>
</sc-for>
</div>
<div style="display:flex;flex-wrap:wrap;gap:24px">
<sc-for list="{{{{listings}}}}" as="l" hint-placeholder-count="4">
<a class="card" href="#" style="flex:1 1 270px;max-width:calc(25% - 18px);min-width:250px;display:flex;flex-direction:column;background:#ffffff;border-radius:20px;overflow:hidden;color:#003366;text-decoration:none;box-shadow:0 8px 24px rgba(0,51,102,0.10)">
<div style="position:relative;height:210px;background:#d3e8f5;display:flex;align-items:center;justify-content:center;overflow:hidden">
<img src="{{{{l.img}}}}" alt="{{{{l.alt}}}}" style="{{{{l.imgStyle}}}}">
<span style="position:absolute;left:14px;top:14px;padding:5px 12px;background:#003366;color:#ffffff;font-size:13px;font-weight:700;border-radius:8px">{{{{l.badge}}}}</span>
<span style="position:absolute;right:14px;top:14px;width:40px;height:40px;background:#ffffff;border-radius:999px;display:flex;align-items:center;justify-content:center" aria-label="Spremi oglas">{heart}</span>
</div>
<div style="padding:18px 20px 22px;display:flex;flex-direction:column;gap:6px">
<div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap"><span style="{H};font-size:25px">{{{{l.price}}}}</span><span style="font-size:13px;color:#4a5f75">{{{{l.priceAlt}}}}</span></div>
<span style="font-weight:700;font-size:16px;line-height:1.3">{{{{l.title}}}}</span>
<span style="display:flex;align-items:center;gap:8px;font-size:14px;color:#4a5f75">{d(14,10)}{{{{l.loc}}}}</span>
<div style="margin-top:8px;padding-top:12px;border-top:1px solid #e8dfd0;font-size:14px;color:#1d3a57;font-weight:700">{{{{l.facts}}}}</div>
</div>
</a>
</sc-for>
</div>
<p style="margin:28px 0 0;font-size:14px;color:#4a5f75">Primjeri oglasa, cijene i fotografije su ilustrativni. Cijene su u eurima, uz približnu protuvrijednost u KM (kurs 1 EUR = 1,95583 KM).</p>
</div>
</section>

<section id="koraci" style="max-width:1280px;margin:0 auto;padding:88px 24px 40px;display:flex;flex-wrap:wrap;gap:48px;align-items:center">
<div style="flex:1 1 380px;height:460px;border-radius:28px;overflow:hidden;background:#d3e8f5">{img('glavna','Svijetao dnevni boravak')}</div>
<div style="flex:1 1 420px;display:flex;flex-direction:column;gap:26px">
<div>{h2('Objavite oglas u tri koraka','Obrazac se prilagođava kategoriji – prikazuju se samo polja koja vrijede za vašu nekretninu.')}</div>
'''
def step(n,t,dsc):
    return f'<div style="display:flex;gap:20px;align-items:flex-start"><svg viewBox="0 0 64 48" width="60" height="45" role="img" aria-label="Korak {n}" style="flex:none"><polygon fill="#003366" points="64,24 32,48 0,24 32,0"/><text x="32" y="31" text-anchor="middle" font-size="20" font-weight="700" fill="#ffffff" font-family="\'Century Gothic\',\'Montserrat\',sans-serif">{n}</text></svg><div><h3 style="margin:0 0 4px;{H};font-size:21px">{t}</h3><p style="margin:0;color:#4a5f75">{dsc}</p></div></div>\n'
html+=step(1,'Odaberite kategoriju i osnovne podatke','Vrsta oglasa, cijena, površina i lokacija s pinom na mapi.')
html+=step(2,'Dodajte detalje i dokumente','Atributi za vašu kategoriju, fotografije, tlocrt i dokumenti (ZK izvadak, energetski certifikat, dozvole).')
html+=step(3,'Objavite i primajte upite','Poruke stižu preko platforme, a status oglasa mijenjate u rezerviran ili prodan.')
html+='''</div>
</section>

<section id="regije" style="max-width:1280px;margin:0 auto;padding:40px 24px 72px">
<div style="margin-bottom:28px">'''+h2('Pretraga po regijama','Isti oglasnik za cijelu regiju – odaberite državu i grad.')+'''</div>
<div style="display:flex;flex-wrap:wrap;gap:20px">
'''
regs=[('Bosna i Hercegovina',['Sarajevo','Banja Luka','Mostar','Tuzla','Zenica','Bijeljina'],'#eaf4fb'),
 ('Hrvatska',['Zagreb','Split','Rijeka','Dubrovnik','Istra','Zadar'],'#f6f1e9'),
 ('Crna Gora',['Budva','Tivat','Kotor','Podgorica','Herceg Novi'],'#eaf4fb'),
 ('Srbija',['Beograd','Novi Sad','Niš','Zlatibor','Kopaonik'],'#f6f1e9')]
for n,cs,bg in regs:
    html+=f'<div style="flex:1 1 260px;display:flex;flex-direction:column;gap:14px;padding:26px;background:{bg};border-radius:20px"><h3 style="margin:0;display:flex;align-items:center;gap:10px;{H};font-size:20px">{d(18,13)}{n}</h3><div style="display:flex;flex-wrap:wrap;gap:8px">'
    for c in cs: html+=f'<a href="#" style="padding:7px 14px;background:#ffffff;border-radius:999px;font-size:14px;text-decoration:none;font-weight:700">{c}</a>'
    html+='</div></div>\n'
html+='''</div>
</section>

<section id="tv" style="background:#003366;color:#ffffff;padding:80px 24px">
<div style="max-width:1280px;margin:0 auto">
<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px 24px;margin-bottom:28px">
<div><h2 style="margin:0 0 6px;'''+H+''';font-size:34px;line-height:1.15;color:#ffffff">Kvadrator TV</h2><p style="margin:0;color:#d3e8f5;font-size:17px">Video ture, analize tržišta i pravni savjeti.</p></div>
<a href="#" style="font-weight:700;color:#ffffff">Svi videi ›</a>
</div>
<div style="display:flex;flex-wrap:wrap;gap:24px">
'''
vids=[('kuhinja','Vodič kroz kupovinu stana u novogradnji 2026','12:45','Vodič'),('hero','Luksuzna vila – ekskluzivni video obilazak','08:20','Video tura'),('vrata','Pravni savjeti: kako sigurno provjeriti ZK izvadak','14:30','Pravni savjeti')]
for k,t,dur,tag in vids:
    html+=f'<a href="#" class="proj" style="flex:1 1 300px;display:flex;flex-direction:column;gap:12px;color:#ffffff;text-decoration:none"><div style="position:relative;height:210px;border-radius:20px;overflow:hidden;background:#1d3a57">{img(k,t)}<div aria-hidden="true" style="position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(0,51,102,0.28)"></div><span style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:60px;height:60px;border-radius:999px;background:#ffffff;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><polygon fill="#003366" points="8,5 19,12 8,19"/></svg></span><span style="position:absolute;right:12px;bottom:12px;padding:3px 10px;background:#003366;border-radius:8px;font-size:13px;font-weight:700">{dur}</span></div><span style="font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#d3e8f5">{tag}</span><span style="{H};font-size:19px;line-height:1.3">{t}</span></a>\n'
html+='''</div>
</div>
</section>

<section style="background:#d3e8f5;overflow:hidden">
<div style="max-width:1280px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:stretch">
<div style="flex:1 1 420px;padding:72px 24px;display:flex;flex-direction:column;justify-content:center">
<h2 style="margin:0 0 16px;'''+H+''';font-size:40px;line-height:1.15">Imate nekretninu za prodaju ili najam?</h2>
<p style="margin:0 0 28px;font-size:18px;color:#1d3a57;max-width:520px">Objavite oglas besplatno i dođite do kupaca i zakupaca u cijeloj regiji.</p>
<a href="#koraci" style="align-self:flex-start;display:inline-flex;align-items:center;min-height:52px;padding:0 30px;background:#003366;color:#ffffff;text-decoration:none;'''+H+''';border-radius:10px">Objavi oglas</a>
</div>
<div style="flex:1 1 420px;min-height:320px;position:relative">'''+img('spavaca','Spavaća soba','position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block;clip-path:polygon(16% 0,100% 0,100% 100%,0 100%)')+'''</div>
</div>
</section>

<footer style="background:#ffffff;border-top:1px solid #efe7d9">
<div style="max-width:1280px;margin:0 auto;padding:56px 24px 28px;display:flex;flex-wrap:wrap;gap:32px 56px">
<div style="flex:2 1 280px;display:flex;flex-direction:column;gap:14px"><img src="/_blob/'''+LOGO+'''" alt="Kvadrator" style="height:40px;width:auto;align-self:flex-start;display:block"><p style="margin:0;color:#4a5f75;max-width:340px">Oglasnik nekretnina u regiji: stanovi, kuće, zemljišta, poslovni prostori i turistički smještaj.</p></div>
<div style="flex:1 1 150px;display:flex;flex-direction:column;gap:4px"><span style="font-weight:700;margin-bottom:8px">Kategorije</span><a href="#kategorije" style="padding:5px 0;text-decoration:none">Stanovi</a><a href="#kategorije" style="padding:5px 0;text-decoration:none">Kuće</a><a href="#kategorije" style="padding:5px 0;text-decoration:none">Zemljišta</a><a href="#kategorije" style="padding:5px 0;text-decoration:none">Luksuzne nekretnine</a><a href="#kategorije" style="padding:5px 0;text-decoration:none">Poslovni prostori</a></div>
<div style="flex:1 1 150px;display:flex;flex-direction:column;gap:4px"><span style="font-weight:700;margin-bottom:8px">Pomoć</span><a href="#koraci" style="padding:5px 0;text-decoration:none">Kako objaviti oglas</a><a href="#" style="padding:5px 0;text-decoration:none">Pravila oglašavanja</a><a href="#" style="padding:5px 0;text-decoration:none">Kontakt</a></div>
<div style="flex:1 1 200px;display:flex;flex-direction:column;gap:4px"><span style="font-weight:700;margin-bottom:8px">Korisnička podrška</span><span style="color:#4a5f75">Ponedjeljak – subota, 08:00 – 20:00</span><a href="#" style="padding:5px 0">info@kvadrator.com</a></div>
</div>
<div style="max-width:1280px;margin:0 auto;padding:0 24px 36px;display:flex;flex-wrap:wrap;gap:8px 28px;font-size:14px;color:#4a5f75"><span>© 2026 Kvadrator. Sva prava zadržana.</span><a href="#">Uvjeti korištenja</a><a href="#">Privatnost podataka</a><a href="#">Kolačići</a></div>
</footer>

</div>
</x-dc>
'''
import re
html=html.replace('<!--AIBAR-->',open('/home/claude/x/ai_bar.html',encoding='utf-8').read()).replace('<!--AIRES-->',open('/home/claude/x/ai_results.html',encoding='utf-8').read())
html=re.sub(r'(?<!\{)\{(c\.\w+|cats)\}(?!\})',r'{{\1}}',html)
html+=open('/home/claude/x/home_script.html',encoding='utf-8').read()
open('/home/claude/kvadrator/dc/project/Home.dc.html','w',encoding='utf-8').write(html)
print(len(html), html.count('<div'),html.count('</div>'),html.count('<section'),html.count('</section>'))
