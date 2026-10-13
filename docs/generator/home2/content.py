# -*- coding: utf-8 -*-
"""Sadržaj nove početne stranice (redizajn 13.10.2026.), zajednički za dizajn-platno i Next.js.

Fotografije: ključ -> datoteka u public/photos (sajt) i /_blob/<id> na platnu.
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "oglasi"))
from values import LISTINGS  # noqa: E402

# Fotografije iz Dropboxa autora (CHALK Studio, Svastara/Haris web) i iz prvog dizajna
PHOTOS = {
    # nove (Dropbox)
    "stan-boravak": "/_blob/d37a9a97e40d163539e935f792236de4",
    "stan-blagovaonica": "/_blob/aac93181a9557a4c732104f553af8985",
    "stan-ulaz": "/_blob/8de25e34a2afe0d0c39821b686c0c646",
    "soba": "/_blob/ca613e7e3cd4275df6c3db76ba093215",
    "kupaonica2": "/_blob/c9898784010a14e66a71751855d6e464",
    "brezuljci": "/_blob/0b896e4724c177db7e84e9e86c1e9710",
    "dolina": "/_blob/8e86bf62b5b08d7d1fbe52cdebf623de",
    "vinograd": "/_blob/dba215a33a1252b207289ebe12c78f00",
    "izlozi": "/_blob/f7b44bf291c32aa5305ba6df5de25f81",
    "fico": "/_blob/7ab872d4dd39dbfcfbeec70040557505",
    "stepenice": "/_blob/aa2439bc68d011c9e49781e5c162e8dd",
    "komsije": "/_blob/eac7d3d061f96269f1168fde3ae6ebb9",
    "bijele-kuce": "/_blob/c4a6db5b5eab256ee096bddcb844730c",
    "dvoriste": "/_blob/a90fb1ae032d780a5b27db22f3356ab3",
    "plaza": "/_blob/9f12197115ba9c311f05916a1da7c1bc",
    # iz prvog dizajna
    "hero": "/_blob/03ed2fc6f7da827314687abd7401dcbf",
    "glavna": "/_blob/baef19d89c66362f9005d47c1b904feb",
    "spavaca": "/_blob/8b49a11c7921463f7e5817789a33471d",
    "kuhinja": "/_blob/69e6620cff7190393a17e00fd7c16105",
    "trpez": "/_blob/da8d9785eee65bdb7344c5cb5ea8dd30",
    "vrata": "/_blob/b14ea19612a9626c69d69027cb7083a8",
    "kupaonica": "/_blob/70a560a93fe5ebdc940cc44427c47c71",
    # Dropbox, druga tura (izdvojene nekretnine u četiri niza)
    "polje": "/_blob/e4c9603c65bf3e4a05f69a0dbe4fe26d",
    "brezuljci2": "/_blob/0f11bb80bb5ba0144dc0fd1d2551a7d5",
    "ulaz-kuca": "/_blob/1a3eca7e5435f5cf41aa560c9bf49507",
    "stari-grad": "/_blob/1f8c7214952d8cdc7b2ec2c2958b4fb0",
    "trg": "/_blob/6435f9a5d4c9fdf0bf498dbc63faf062",
    "zemljiste": "/_blob/5b617ca3dbaeb5dba69a0a4007cf7439",
    "stan-trpezarija": "/_blob/c96463cc89baf39812c16f7b5b8c875d",
    "stan-police": "/_blob/9692a164b3a9028400b8c4ed75d85a5f",
    "stan-dnevni": "/_blob/8ebaf5b295e3380b3edadd9e978639b2",
    "stan-balkon": "/_blob/b4cbbe9f68783b86a879da1b33d2a66d",
    "kupatilo": "/_blob/0a82404dc523aba2ffcd1ad924ccbe92",
    # SVG ilustracije iz dizajna
    "garaza": "/_blob/4d694d4bd1f5768295ba1a13b09993f5",
    "poslovni": "/_blob/0dce93fff18dd7de52d2083654ba3123",
}
LOGO = "/_blob/db01becbf9b554025d9cb674cfedd416"

# Boje kategorija: lijevi zid (svijetli), desni zid, pod/krov (tamni), podloga pločice
CAT_COLORS = {
    "stanovi":      {"l": "#7CC4EA", "r": "#3399CC", "d": "#1D5F8C", "t": "#E4F2FA"},
    "kuce":         {"l": "#FFC07A", "r": "#F28C38", "d": "#A8521A", "t": "#FEF0E2"},
    "zemljista":    {"l": "#B7DB95", "r": "#7BB062", "d": "#3F7A3A", "t": "#EDF6E5"},
    "odmor":        {"l": "#8EDDD3", "r": "#2FB3A6", "d": "#13756C", "t": "#E0F5F2"},
    "poslovni":     {"l": "#A9B5F2", "r": "#5B6FD8", "d": "#2E3C8F", "t": "#E9ECFC"},
    "turisticki":   {"l": "#FBA99C", "r": "#EF6F5E", "d": "#A23A2C", "t": "#FDE8E4"},
    "investicione": {"l": "#CDB1EA", "r": "#9B6BC9", "d": "#5B3485", "t": "#F2EAFA"},
    "luksuzne":     {"l": "#F2D57A", "r": "#D4A72C", "d": "#7D5E0A", "t": "#FAF2D9"},
    "garaze":       {"l": "#AFC0CD", "r": "#6E8597", "d": "#36495A", "t": "#EBF0F4"},
    "sobe":         {"l": "#F6A9C7", "r": "#E46F9C", "d": "#9A2E5B", "t": "#FCE8F0"},
    "ostalo":       {"l": "#8FB7D6", "r": "#3D6E99", "d": "#003366", "t": "#E6EEF6"},
}

CATS = [
    ("stanovi", "Stanovi", "Od garsonijere do penthousea"),
    ("kuce", "Kuće", "Samostojeće, u nizu, montažne"),
    ("zemljista", "Zemljišta", "Građevinska i poljoprivredna"),
    ("odmor", "Za odmor", "Vikendice, brvnare, apartmani"),
    ("poslovni", "Poslovni prostori", "Uredi, lokali, hale"),
    ("turisticki", "Turistički smještaj", "Hoteli, pansioni, kampovi"),
    ("investicione", "Investicije", "S najmom i projekti"),
    ("luksuzne", "Luksuzne", "Vile i penthousei"),
    ("garaze", "Garaže", "Garaže i parking mjesta"),
    ("sobe", "Sobe", "Za studente i cimere"),
    ("ostalo", "Ostalo", "Sve što ne staje u kalup"),
]

# Izdvojeni oglasi: kategorija -> fotografija (primjeri oglasa iz kataloga atributa)
FEATURED_PHOTO = {
    "stanovi": "stan-boravak", "kuce": "bijele-kuce", "zemljista": "brezuljci", "odmor": "dolina",
    "poslovni": "izlozi", "turisticki": "dvoriste", "investicione": "stan-blagovaonica",
    "luksuzne": "plaza", "garaze": "fico", "sobe": "soba", "ostalo": "stepenice",
}
FEATURED_ORDER = ["stanovi", "luksuzne", "odmor", "kuce", "zemljista", "sobe", "turisticki", "garaze", "investicione", "poslovni", "ostalo"]
SLUG = {  # prva stranica oglasa po kategoriji (lib/oglasPoKategoriji.ts)
    "stanovi": "kv-2026-004817", "kuce": "kv-2026-005132", "zemljista": "kv-2026-003390", "odmor": "kv-2026-006021",
    "poslovni": "kv-2026-002741", "turisticki": "kv-2026-001508", "investicione": "kv-2026-007344",
    "luksuzne": "kv-2026-000912", "garaze": "kv-2026-008106", "sobe": "kv-2026-009457", "ostalo": "kv-2026-004102",
}
CAT_LABEL = {c: l for c, l, _ in CATS}


# Druga fotografija za oglas za najam (zakup) istog tipa
FEATURED_PHOTO_NAJAM = {
    "stanovi": "glavna", "kuce": "hero", "zemljista": "vinograd", "odmor": "spavaca", "poslovni": "stan-ulaz",
    "turisticki": "kupaonica2", "luksuzne": "trpez", "garaze": "garaza", "ostalo": "poslovni",
}
# Redoslijed u dva reda: traka se puni po kolonama (gore, dolje), pa susjedne kartice imaju različite boje
FEATURED_SEQ = [
    ("stanovi", "prodaja"), ("odmor", "najam"), ("luksuzne", "prodaja"), ("sobe", "najam"),
    ("odmor", "prodaja"), ("stanovi", "najam"), ("kuce", "prodaja"), ("poslovni", "najam"),
    ("zemljista", "prodaja"), ("luksuzne", "najam"), ("turisticki", "prodaja"), ("kuce", "najam"),
    ("garaze", "prodaja"), ("zemljista", "najam"), ("investicione", "prodaja"), ("garaze", "najam"),
    ("poslovni", "prodaja"), ("turisticki", "najam"), ("ostalo", "prodaja"), ("ostalo", "najam"),
]


def _slug(c, v):
    head, num = SLUG[c].rsplit("-", 1)
    i = LISTINGS[c]["vrste"].index(v)
    return f"{head}-{int(num) + i:0{len(num)}d}"


def featured():
    out = []
    for c, v in FEATURED_SEQ:
        L = LISTINGS[c]
        price = L["price"].prodaja if v == "prodaja" else L["price"].najam
        city = L["city"].split(" – ")
        loc = ", ".join([L["hood"], city[-1] if len(city) > 1 else city[0]])
        facts = ", ".join(f[1] for f in L["facts"][:3])
        label = "Prodaja" if v == "prodaja" else L.get("vrstaNajamLabel", "Najam")
        photo = FEATURED_PHOTO[c] if v == L["vrste"][0] else FEATURED_PHOTO_NAJAM[c]
        out.append(dict(cat=c, catLabel=CAT_LABEL[c], vrsta=label, tx=v, title=L["title"], loc=loc,
                        price=price[0], facts=facts, photo=photo, slug=_slug(c, v)))
    return out


# Izdvojene nekretnine: četiri niza (stanovi, kuće, poslovni prostori, zemljišta), svaki se prevlači zasebno.
# Prva dva oglasa u nizu su stranice iz kataloga atributa; ostali su ilustrativni primjeri i vode na stranicu tog tipa.
def _c(photo, title, loc, price, facts, vrsta="Prodaja", slug=None):
    return dict(photo=photo, title=title, loc=loc, price=price, facts=facts, vrsta=vrsta, slug=slug)


FEATURED_ROWS = [
    ("stanovi", "Stanovi", [
        _c("stan-boravak", "Trosoban stan s balkonom i garažnim mjestom", "Hrasno, Novo Sarajevo", "289.000 KM", "78 m², 3 sobe, 4. kat", slug="kv-2026-004817"),
        _c("glavna", "Trosoban stan s balkonom, za najam", "Hrasno, Novo Sarajevo", "900 KM/mj.", "78 m², namješten, lift", "Najam", "kv-2026-004818"),
        _c("stan-blagovaonica", "Dvosoban stan u novogradnji", "Stup, Ilidža", "238.500 KM", "62 m², 2 sobe, 3. kat"),
        _c("kuhinja", "Namještena garsonijera blizu Vijećnice", "Baščaršija, Stari Grad", "650 KM/mj.", "32 m², 2. kat", "Najam"),
        _c("vrata", "Četverosoban stan s pogledom na grad", "Koševo, Centar", "365.000 KM", "104 m², 4 sobe, 6. kat"),
        _c("spavaca", "Jednoiposoban stan, useljiv odmah", "Grbavica, Novo Sarajevo", "168.000 KM", "41 m², 1,5 soba, 1. kat"),
        _c("stan-trpezarija", "Trosoban stan s velikom trpezarijom", "Ciglane, Centar", "312.000 KM", "88 m², 3 sobe, 3. sprat"),
        _c("stan-police", "Dvosoban stan s ugradbenim policama", "Otoka, Novi Grad", "1.050 KM/mj.", "64 m², namješten", "Najam"),
        _c("stan-dnevni", "Svijetao stan blizu tramvaja", "Čengić Vila, Novo Sarajevo", "205.000 KM", "59 m², 2 sobe, 5. sprat"),
        _c("stan-balkon", "Stan s balkonom prema parku", "Velešići, Novo Sarajevo", "1.200 KM/mj.", "82 m², 3 sobe", "Najam"),
        _c("kupaonica", "Renoviran stan u Starom Gradu", "Bistrik, Stari Grad", "254.000 KM", "67 m², 2 sobe"),
        _c("trpez", "Porodični stan blizu škole", "Mojmilo, Novi Grad", "226.000 KM", "73 m², 3 sobe, 2. sprat"),
    ]),
    ("kuce", "Kuće", [
        _c("bijele-kuce", "Samostojeća kuća s okućnicom i garažom", "Butmir, Ilidža", "495.000 KM", "185 m², 5 soba, 2 etaže", slug="kv-2026-005132"),
        _c("hero", "Kuća s vrtom, za najam", "Butmir, Ilidža", "2.200 KM/mj.", "185 m², namještena", "Najam", "kv-2026-005133"),
        _c("ulaz-kuca", "Kamena kuća s dvorištem", "Počitelj, Čapljina", "210.000 KM", "120 m², parcela 400 m²"),
        _c("trpez", "Kuća u nizu, tri etaže", "Dobrinja, Novi Grad", "298.000 KM", "140 m², 4 sobe"),
        _c("dolina", "Montažna kuća na velikoj parceli", "Pazarić, Hadžići", "179.000 KM", "96 m², parcela 900 m²"),
        _c("stari-grad", "Kuća s pogledom na stari grad", "Bjelave, Centar", "420.000 KM", "160 m², terasa"),
        _c("brezuljci2", "Kuća na selu s velikom okućnicom", "Kiseljak", "185.000 KM", "130 m², parcela 2.000 m²"),
        _c("stan-dnevni", "Kuća s uređenim prizemljem", "Vogošća", "1.600 KM/mj.", "150 m², 4 sobe", "Najam"),
        _c("stepenice", "Stara kamena kuća za renoviranje", "Blagaj, Mostar", "98.000 KM", "90 m², dvorište"),
        _c("stan-balkon", "Kuća s terasom i pogledom", "Sedrenik, Stari Grad", "315.000 KM", "170 m², 3 etaže"),
        _c("polje", "Kuća uz rijeku s voćnjakom", "Visoko", "235.000 KM", "145 m², parcela 1.500 m²"),
        _c("kupatilo", "Novogradnja, kuća u nizu", "Stup, Ilidža", "349.000 KM", "155 m², 2 kupatila"),
    ]),
    ("poslovni", "Poslovni prostori", [
        _c("stan-ulaz", "Uredski prostor u poslovnoj zgradi", "Marijin Dvor, Centar", "580.000 KM", "145 m², klasa A, 6. kat", slug="kv-2026-002741"),
        _c("izlozi", "Lokal s izlogom u pješačkoj zoni", "Ferhadija, Centar", "3.200 KM/mj.", "70 m², prizemlje", "Zakup", "kv-2026-002742"),
        _c("dvoriste", "Restoran s baštom u starom gradu", "Stari grad, Mostar", "690.000 KM", "210 m², bašta 60 m²"),
        _c("trg", "Kafić na trgu, spreman za rad", "Centar, Banja Luka", "2.800 KM/mj.", "95 m², terasa", "Zakup"),
        _c("stepenice", "Mali lokal u starom gradu", "Kovači, Stari Grad", "1.900 KM/mj.", "48 m², izlog", "Zakup"),
        _c("poslovni", "Skladište s rampom za kamione", "Rajlovac, Novi Grad", "1.200.000 KM", "1.400 m², 8 m visine"),
        _c("komsije", "Prodavnica u starom dijelu grada", "Baščaršija, Stari Grad", "2.400 KM/mj.", "40 m², izlog", "Zakup"),
        _c("stan-police", "Kancelarija s dvije prostorije", "Skenderija, Centar", "1.400 KM/mj.", "55 m², 2. sprat", "Zakup"),
        _c("stan-trpezarija", "Prostor za sastanke i radionice", "Grbavica, Novo Sarajevo", "198.000 KM", "68 m², prizemlje"),
        _c("kuhinja", "Prostor za kafić ili pekaru", "Čengić Vila, Novo Sarajevo", "2.100 KM/mj.", "80 m², kuhinja", "Zakup"),
        _c("stari-grad", "Hostel u starom gradu", "Bjelave, Centar", "540.000 KM", "260 m², 9 soba"),
        _c("vrata", "Prostor za ordinaciju ili salon", "Koševo, Centar", "245.000 KM", "72 m², 1. sprat"),
    ]),
    ("zemljista", "Zemljišta", [
        _c("brezuljci", "Građevinsko zemljište s dozvolom", "Ugorsko, Vogošća", "187.500 KM", "1.250 m², blagi nagib", slug="kv-2026-003390"),
        _c("vinograd", "Zemljište u zakup", "Ugorsko, Vogošća", "400 KM/mj.", "1.250 m², najmanje 5 godina", "Zakup", "kv-2026-003391"),
        _c("polje", "Poljoprivredno zemljište u polju", "Livanjsko polje, Livno", "61.000 KM", "2,4 ha, ravan teren"),
        _c("brezuljci2", "Vikend parcela s pogledom", "Bjelašnica, Trnovo", "48.000 KM", "900 m², struja uz rub"),
        _c("plaza", "Plac blizu mora", "Klek, Neum", "156.000 KM", "600 m², 300 m do plaže"),
        _c("zemljiste", "Parcela za kuću, sve komunalije", "Butmir, Ilidža", "132.000 KM", "700 m², asfaltni put"),
        _c("dolina", "Parcela uz šumu, za vikendicu", "Pale", "39.000 KM", "1.100 m², blagi nagib"),
        _c("bijele-kuce", "Građevinska parcela u naselju", "Mostar", "118.000 KM", "650 m², struja i voda"),
    ]),
]


def featured_rows():
    out = []
    for cat, label, cards in FEATURED_ROWS:
        for c in cards:
            c.setdefault("slug", None)
            if not c["slug"]:
                c["slug"] = SLUG[cat]
        out.append(dict(cat=cat, label=label, cards=cards))
    return out


SEARCH_EXAMPLES = [
    "Dvosoban stan na Grbavici, do 200.000 KM",
    "Vikendica blizu Jahorine",
    "Soba blizu Kampusa, režije uključene",
]

FILTER_FIELDS = {
    "stanovi": ("Tip stana", ["Svi tipovi", "Garsonijera", "Jednosoban", "Dvosoban", "Trosoban", "Četverosoban i veći"]),
}

# Kvadrator TV: emisije i video ture
TV = [
    dict(photo="dolina", dur="14:20", tag="Video tura", title="Brvnara na Jahorini: obilazak od podruma do galerije"),
    dict(photo="stepenice", dur="09:05", tag="Znanje", title="Kako pročitati ZK izvadak u pet minuta"),
    dict(photo="brezuljci", dur="18:40", tag="Montažne kuće", title="Montažna kuća od narudžbe do useljenja"),
    dict(photo="stan-blagovaonica", dur="11:12", tag="Novogradnja", title="Šta pitati investitora prije kapare"),
    dict(photo="plaza", dur="07:58", tag="Video tura", title="Vila uz more: šta sve ulazi u cijenu"),
    dict(photo="fico", dur="06:30", tag="Kvartovi", title="Grbavica: parking, škole i tramvaj"),
]

# Konkretne rubrike u donjem dijelu
NOVOGRADNJA = [
    dict(photo="stan-ulaz", title="Zgrada uz Miljacku, Grbavica", facts="38 stanova od 42 do 118 m²", status="Završni radovi", date="Useljenje XII/2027."),
    dict(photo="stan-boravak", title="Stambeni niz na Stupu, Ilidža", facts="64 stana, garaža u podrumu", status="Grubi radovi", date="Useljenje VI/2028."),
    dict(photo="kupaonica2", title="Vile na Bjelavama, Centar", facts="12 stanova s terasom", status="Useljivo", date="Odmah"),
    dict(photo="stan-blagovaonica", title="Kvart uz park, Bistrik", facts="24 stana, lift i ostave", status="Dozvole", date="Početak gradnje 2027."),
]

MONTAZNE = [
    dict(icon="kuce", name="Prizemnica 86 m²", facts="2 spavaće, 1 kupaonica", price="od 1.390 KM/m²", note="Ključ u ruke za oko 5 mjeseci"),
    dict(icon="odmor", name="A-frame vikendica 54 m²", facts="Galerija, velika staklena stijena", price="od 1.650 KM/m²", note="Pogodna za vikend parcelu"),
    dict(icon="stanovi", name="Kuća na sprat 142 m²", facts="4 spavaće, 2 kupaonice", price="od 1.290 KM/m²", note="Niskoenergetski zidovi"),
    dict(icon="luksuzne", name="Moderna kocka 120 m²", facts="Ravni krov, terasa na krovu", price="od 1.890 KM/m²", note="Spremno za solarne panele"),
    dict(icon="ostalo", name="Kuća s garažom 104 m²", facts="3 spavaće, garaža za 1 auto", price="od 1.350 KM/m²", note="Temeljna ploča po dogovoru"),
]

AUKCIJE = [
    dict(photo="stepenice", kind="Sudska prodaja", title="Poslovni prostor u Starom gradu, 96 m²", start="Početna cijena 168.000 KM", date="Licitacija 28.10.2026."),
    dict(photo="vinograd", kind="Javni natječaj", title="Poljoprivredno zemljište, 2,4 ha", start="Početna cijena 61.000 KM", date="Ponude do 05.11.2026."),
    dict(photo="izlozi", kind="Javna prodaja", title="Lokal s izlogom u pješačkoj zoni", start="Početna cijena 214.000 KM", date="Licitacija 12.11.2026."),
    dict(photo="bijele-kuce", kind="Stečajna prodaja", title="Kuća s okućnicom na brdu, 160 m²", start="Početna cijena 132.000 KM", date="Licitacija 19.11.2026."),
]

# Zanimljivosti i znanje: provjerljive, opće činjenice o nekretninama (bez izmišljenih brojki)
ZNANJE = [
    dict(cat="stanovi", kicker="Dokumenti", title="ZK izvadak ima tri lista",
         text="A list opisuje nekretninu, B list kaže ko je vlasnik, a C list pokazuje terete poput hipoteke. Prije kapare pogledajte sva tri."),
    dict(cat="zemljista", kicker="Parcela", title="Šta su kig i kis",
         text="Koeficijent izgrađenosti (kig) kaže koliki dio parcele smije biti pod objektom. Koeficijent iskorištenosti (kis) kaže koliko ukupno kvadrata smijete izgraditi u odnosu na parcelu."),
    dict(cat="kuce", kicker="Kvadratura", title="Neto ili bruto?",
         text="Bruto površina uključuje zidove, a neto je ono po čemu hodate. Kod poređenja dva stana uvijek pitajte koja je kvadratura navedena."),
    dict(cat="investicione", kicker="Zgrada", title="Šta znači etažirano",
         text="Etažiran stan ima svoj zaseban upis u zemljišnim knjigama kao posebni dio zgrade. Bez toga se teže dobija kredit i sporije prodaje."),
    dict(cat="odmor", kicker="Energija", title="Energetski razred od A+ do G",
         text="Razred pokazuje koliko energije zgrada troši na grijanje po kvadratu. Što je slovo bliže A, to su manji računi zimi."),
    dict(cat="poslovni", kicker="Troškovi", title="Pričuva nije režija",
         text="Pričuva je mjesečni doprinos za održavanje zajedničkih dijelova zgrade, poput krova, fasade i lifta. Režije (struja, voda, grijanje) plaćate odvojeno."),
    dict(cat="sobe", kicker="Katastar", title="Posjedovni list nije vlasnički",
         text="Posjedovni list iz katastra pokazuje ko koristi parcelu, a ZK izvadak ko je vlasnik. Kad se ne slažu, prvo ih treba uskladiti."),
]

REGIJE = [
    ("Bosna i Hercegovina", ["Sarajevo", "Banja Luka", "Mostar", "Tuzla", "Zenica", "Bihać", "Neum"]),
    ("Hrvatska", ["Zagreb", "Split", "Rijeka", "Dubrovnik", "Zadar", "Istra"]),
    ("Crna Gora", ["Podgorica", "Budva", "Kotor", "Tivat", "Herceg Novi"]),
    ("Srbija", ["Beograd", "Novi Sad", "Niš", "Zlatibor"]),
]


def as_json():
    return dict(cats=[dict(id=c, label=l, sub=s, colors=CAT_COLORS[c], slug=SLUG[c]) for c, l, s in CATS],
                featured=featured(), rows=featured_rows(), tv=TV, novogradnja=NOVOGRADNJA, montazne=MONTAZNE, aukcije=AUKCIJE,
                znanje=ZNANJE, regije=[dict(country=a, cities=b) for a, b in REGIJE], examples=SEARCH_EXAMPLES)


if __name__ == "__main__":
    print(json.dumps(as_json(), ensure_ascii=False, indent=1)[:2000])
