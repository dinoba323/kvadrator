// Generisano skriptom docs/generator/oglasi/build_ts.py iz docs/atributi/*.xlsx — ne uređivati ručno.
// Primjer oglasa za svaki tip nekretnine i vrstu oglasa, sa svim atributima iz kataloga.
import type { Oglas } from "./oglasi";

export const OGLASI_PO_TIPU: Oglas[] = [
  {
    "slug": "kv-2026-004817",
    "code": "KV-2026-004817",
    "cat": "stanovi",
    "catLabel": "Stanovi",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Trosoban stan s balkonom i garažnim mjestom",
    "location": "Hrasno, Novo Sarajevo, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Sniženo −5%",
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "spavaca",
        "alt": "Spavaća soba"
      },
      {
        "k": "kuhinja",
        "alt": "Kuhinja"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      },
      {
        "k": "vrata",
        "alt": "Dnevni boravak s izlazom na balkon"
      }
    ],
    "photoCount": 14,
    "keyFacts": [
      {
        "icon": "area",
        "value": "78 m²",
        "sub": "Stambena površina"
      },
      {
        "icon": "rooms",
        "value": "3 sobe",
        "sub": "2 kupatila"
      },
      {
        "icon": "floor",
        "value": "4. sprat",
        "sub": "od 6, s liftom"
      },
      {
        "icon": "year",
        "value": "2008.",
        "sub": "adaptirano 2022."
      }
    ],
    "description": [
      "Svijetao trosoban stan na četvrtom spratu zgrade s liftom, orijentiran prema jugu i istoku. Adaptiran 2022. godine: nova stolarija, podno grijanje u dnevnom boravku i obnovljene kupatila.",
      "Uz stan idu balkon, garažno mjesto i podrumsko spremište. U blizini su tramvajsko stajalište, trgovine, škola i vrtić. Stan je djelomično namješten, useljiv odmah."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-004817"
          },
          {
            "dt": "Naslov",
            "dd": "Trosoban stan s balkonom i garažnim mjestom"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Tip nekretnine",
            "dd": "Stan"
          },
          {
            "dt": "Tip stana",
            "dd": "Trosobni"
          },
          {
            "dt": "Cijena",
            "dd": "289.000 KM"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "305.000 KM"
          },
          {
            "dt": "Cijena pregovarljiva (nije fiksna)",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "PDV / povrat PDV-a",
            "dd": "Nije primjenjivo"
          },
          {
            "dt": "Cijena po m²",
            "dd": "3.705 KM/m²"
          },
          {
            "dt": "Površina (m²)",
            "dd": "78 m²"
          },
          {
            "dt": "Broj soba",
            "dd": "3"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "2"
          },
          {
            "dt": "Moguća zamjena",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Hitna prodaja",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "2"
          },
          {
            "dt": "Ukupna / bruto površina (m²)",
            "dd": "86 m²"
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Što provizija uključuje",
            "dd": "Pravna provjera dokumentacije i prisustvo kod notara",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Novo Sarajevo"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Hrasno"
          },
          {
            "dt": "Ulica",
            "dd": "Oglašivač nije prikazao",
            "phase2": true
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8492° N",
            "phase2": true
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3920° E",
            "phase2": true
          },
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Sprat",
            "dd": "4"
          },
          {
            "dt": "Oznaka sprata",
            "dd": "Sprat"
          },
          {
            "dt": "Ukupno spratova zgrade",
            "dd": "6"
          },
          {
            "dt": "Broj etaža stana",
            "dd": "1",
            "phase2": true
          },
          {
            "dt": "Godina izgradnje",
            "dd": "2008."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "2022.",
            "phase2": true
          },
          {
            "dt": "Lift",
            "dd": "Da"
          },
          {
            "dt": "Etažirano",
            "dd": "Da"
          },
          {
            "dt": "Nije posljednji sprat",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Tip objekta (starogradnja / novogradnja)",
            "dd": "Starogradnja",
            "phase2": true
          },
          {
            "dt": "Vrsta stana (raspored)",
            "dd": "Standardni",
            "phase2": true
          },
          {
            "dt": "Vrsta gradnje",
            "dd": "Armirani beton",
            "phase2": true
          },
          {
            "dt": "Pristupačno osobama s invaliditetom",
            "dd": "Djelomično (lift, bez rampe)",
            "phase2": true
          },
          {
            "dt": "Investitor (novogradnja)",
            "dd": "Nije novogradnja",
            "phase2": true
          },
          {
            "dt": "Planirani rok useljenja",
            "dd": "Nije novogradnja",
            "phase2": true
          },
          {
            "dt": "Faza gradnje",
            "dd": "Useljivo",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Stanje nekretnine",
            "dd": "Renovirano"
          },
          {
            "dt": "Namještenost",
            "dd": "Djelomično namješteno"
          },
          {
            "dt": "Energetski razred",
            "dd": "B"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Centralno (gradsko)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Orijentacija",
            "dd": "Jug, istok",
            "phase2": true
          },
          {
            "dt": "Pogled",
            "dd": "Grad, zelenilo",
            "phase2": true
          },
          {
            "dt": "Stolarija / prozori",
            "dd": "PVC",
            "phase2": true
          },
          {
            "dt": "Vrsta poda",
            "dd": "Parket, keramika",
            "phase2": true
          },
          {
            "dt": "Ugrađena kuhinja",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Kamin",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Potrošnja energije (kWh/m²god.)",
            "dd": "68 kWh/m² god.",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Balkon",
            "dd": "Da"
          },
          {
            "dt": "Lođa",
            "dd": "Ne"
          },
          {
            "dt": "Terasa",
            "dd": "Ne"
          },
          {
            "dt": "Bašta",
            "dd": "Ne"
          },
          {
            "dt": "Parking / garaža",
            "dd": "Garažno mjesto"
          },
          {
            "dt": "Podrum / spremište",
            "dd": "Da"
          },
          {
            "dt": "Francuski balkon",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Broj balkona",
            "dd": "1",
            "phase2": true
          },
          {
            "dt": "Površina balkona / lođe (m²)",
            "dd": "6 m²"
          },
          {
            "dt": "Površina terase (m²)",
            "dd": "—",
            "phase2": true
          },
          {
            "dt": "Površina bašte (m²)",
            "dd": "—",
            "phase2": true
          },
          {
            "dt": "Površina spremišta / garaže (m²)",
            "dd": "13 m² (garaža), 4 m² (podrum)",
            "phase2": true
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "1",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Priključci i komunalije",
            "dd": "Vodovod, kanalizacija, topla voda, kablovska TV",
            "phase2": true
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Protuprovalna vrata, interfon",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Tramvajsko stajalište 150 m · Supermarket 200 m · Osnovna škola 350 m · Vrtić 400 m",
            "phase2": true
          },
          {
            "dt": "Linije javnog prevoza u blizini",
            "dd": "Tramvaj 3, autobus 31E",
            "phase2": true
          },
          {
            "dt": "Razina buke / mirna ulica",
            "dd": "Umjereno",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Upotrebna dozvola",
            "dd": "Da"
          },
          {
            "dt": "Održavanje zgrade (mjesečno)",
            "dd": "45 KM mjesečno",
            "phase2": true
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Prosječni mjesečni troškovi (struja, grijanje)",
            "dd": "Oko 120 KM (struja, grijanje)",
            "phase2": true
          },
          {
            "dt": "Pogodno za kupovinu kreditom",
            "dd": "Da",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa",
            "phase2": true
          },
          {
            "dt": "Fotografije",
            "dd": "14 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak"
          },
          {
            "dt": "Tlocrt",
            "dd": "Tlocrt (PDF)"
          },
          {
            "dt": "360° / virtualna šetnja / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Historija promjene cijene",
            "dd": "02.10.2026.: 305.000 KM → 289.000 KM",
            "phase2": true
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi",
            "phase2": true
          },
          {
            "dt": "Kalkulator kredita",
            "dd": "Rata od oko 1.350 KM (20 god., 80% kredita)",
            "phase2": true
          }
        ],
        "open": true
      }
    ],
    "attrCount": 111,
    "price": {
      "main": "289.000 KM",
      "sub": "3.705 KM/m²",
      "pin": "289.000 KM",
      "old": "305.000 KM",
      "discount": "−5%"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me ovaj stan. Je li još dostupan?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Tramvajsko stajalište",
        "distance": "150 m"
      },
      {
        "label": "Supermarket",
        "distance": "200 m"
      },
      {
        "label": "Osnovna škola",
        "distance": "350 m"
      },
      {
        "label": "Vrtić",
        "distance": "400 m"
      },
      {
        "label": "Park",
        "distance": "600 m"
      }
    ],
    "mapArea": "Hrasno, Novo Sarajevo",
    "mapLabels": [
      "Zmaja od Bosne",
      "Park Hrasno",
      "Hrasno brdo"
    ],
    "directions": "Upute do stana"
  },
  {
    "slug": "kv-2026-004818",
    "code": "KV-2026-004818",
    "cat": "stanovi",
    "catLabel": "Stanovi",
    "vrsta": "najam",
    "vrstaLabel": "Najam",
    "title": "Trosoban stan s balkonom i garažnim mjestom",
    "location": "Hrasno, Novo Sarajevo, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "spavaca",
        "alt": "Spavaća soba"
      },
      {
        "k": "kuhinja",
        "alt": "Kuhinja"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      },
      {
        "k": "vrata",
        "alt": "Dnevni boravak s izlazom na balkon"
      }
    ],
    "photoCount": 14,
    "keyFacts": [
      {
        "icon": "area",
        "value": "78 m²",
        "sub": "Stambena površina"
      },
      {
        "icon": "rooms",
        "value": "3 sobe",
        "sub": "2 kupatila"
      },
      {
        "icon": "floor",
        "value": "4. sprat",
        "sub": "od 6, s liftom"
      },
      {
        "icon": "year",
        "value": "2008.",
        "sub": "adaptirano 2022."
      }
    ],
    "description": [
      "Svijetao trosoban stan na četvrtom spratu zgrade s liftom, orijentiran prema jugu i istoku. Adaptiran 2022. godine: nova stolarija, podno grijanje u dnevnom boravku i obnovljene kupatila.",
      "Uz stan idu balkon, garažno mjesto i podrumsko spremište. U blizini su tramvajsko stajalište, trgovine, škola i vrtić. Stan je djelomično namješten, useljiv odmah."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-004817"
          },
          {
            "dt": "Naslov",
            "dd": "Trosoban stan s balkonom i garažnim mjestom"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Najam"
          },
          {
            "dt": "Tip nekretnine",
            "dd": "Stan"
          },
          {
            "dt": "Tip stana",
            "dd": "Trosobni"
          },
          {
            "dt": "Cijena",
            "dd": "900 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene"
          },
          {
            "dt": "Površina (m²)",
            "dd": "78 m²"
          },
          {
            "dt": "Broj soba",
            "dd": "3"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "2"
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "2"
          },
          {
            "dt": "Ukupna / bruto površina (m²)",
            "dd": "86 m²"
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          },
          {
            "dt": "Što provizija uključuje",
            "dd": "Priprema ugovora o najmu",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Novo Sarajevo"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Hrasno"
          },
          {
            "dt": "Ulica",
            "dd": "Oglašivač nije prikazao",
            "phase2": true
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8492° N",
            "phase2": true
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3920° E",
            "phase2": true
          },
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Sprat",
            "dd": "4"
          },
          {
            "dt": "Oznaka sprata",
            "dd": "Sprat"
          },
          {
            "dt": "Ukupno spratova zgrade",
            "dd": "6"
          },
          {
            "dt": "Broj etaža stana",
            "dd": "1",
            "phase2": true
          },
          {
            "dt": "Godina izgradnje",
            "dd": "2008."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "2022.",
            "phase2": true
          },
          {
            "dt": "Lift",
            "dd": "Da"
          },
          {
            "dt": "Nije posljednji sprat",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Tip objekta (starogradnja / novogradnja)",
            "dd": "Starogradnja",
            "phase2": true
          },
          {
            "dt": "Vrsta stana (raspored)",
            "dd": "Standardni",
            "phase2": true
          },
          {
            "dt": "Vrsta gradnje",
            "dd": "Armirani beton",
            "phase2": true
          },
          {
            "dt": "Pristupačno osobama s invaliditetom",
            "dd": "Djelomično (lift, bez rampe)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Stanje nekretnine",
            "dd": "Renovirano"
          },
          {
            "dt": "Namještenost",
            "dd": "Djelomično namješteno"
          },
          {
            "dt": "Energetski razred",
            "dd": "B"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Centralno (gradsko)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Orijentacija",
            "dd": "Jug, istok",
            "phase2": true
          },
          {
            "dt": "Pogled",
            "dd": "Grad, zelenilo",
            "phase2": true
          },
          {
            "dt": "Stolarija / prozori",
            "dd": "PVC",
            "phase2": true
          },
          {
            "dt": "Vrsta poda",
            "dd": "Parket, keramika",
            "phase2": true
          },
          {
            "dt": "Ugrađena kuhinja",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Kamin",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Uređaji u stanu",
            "dd": "Veš-mašina, mašina za suđe, frižider, štednjak"
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Potrošnja energije (kWh/m²god.)",
            "dd": "68 kWh/m² god.",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Balkon",
            "dd": "Da"
          },
          {
            "dt": "Lođa",
            "dd": "Ne"
          },
          {
            "dt": "Terasa",
            "dd": "Ne"
          },
          {
            "dt": "Bašta",
            "dd": "Ne"
          },
          {
            "dt": "Parking / garaža",
            "dd": "Garažno mjesto"
          },
          {
            "dt": "Podrum / spremište",
            "dd": "Da"
          },
          {
            "dt": "Francuski balkon",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Broj balkona",
            "dd": "1",
            "phase2": true
          },
          {
            "dt": "Površina balkona / lođe (m²)",
            "dd": "6 m²"
          },
          {
            "dt": "Površina terase (m²)",
            "dd": "—",
            "phase2": true
          },
          {
            "dt": "Površina bašte (m²)",
            "dd": "—",
            "phase2": true
          },
          {
            "dt": "Površina spremišta / garaže (m²)",
            "dd": "13 m² (garaža), 4 m² (podrum)",
            "phase2": true
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "1",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Priključci i komunalije",
            "dd": "Vodovod, kanalizacija, topla voda, kablovska TV",
            "phase2": true
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Protuprovalna vrata, interfon",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Tramvajsko stajalište 150 m · Supermarket 200 m · Osnovna škola 350 m · Vrtić 400 m",
            "phase2": true
          },
          {
            "dt": "Linije javnog prevoza u blizini",
            "dd": "Tramvaj 3, autobus 31E",
            "phase2": true
          },
          {
            "dt": "Razina buke / mirna ulica",
            "dd": "Umjereno",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Održavanje zgrade (mjesečno)",
            "dd": "45 KM mjesečno",
            "phase2": true
          },
          {
            "dt": "Prosječni mjesečni troškovi (struja, grijanje)",
            "dd": "Oko 120 KM (struja, grijanje)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Režije (mjesečno)",
            "dd": "Oko 120 KM mjesečno",
            "phase2": true
          },
          {
            "dt": "Režije uključene",
            "dd": "Ne"
          },
          {
            "dt": "Kaucija / polog",
            "dd": "900 KM",
            "phase2": true
          },
          {
            "dt": "Kućni ljubimci dopušteni",
            "dd": "Dopušteni"
          },
          {
            "dt": "Min. trajanje najma (mj.)",
            "dd": "12 mjeseci",
            "phase2": true
          },
          {
            "dt": "Pušenje dopušteno",
            "dd": "Ne"
          },
          {
            "dt": "Prijava prebivališta moguća",
            "dd": "Moguća"
          },
          {
            "dt": "Pogodno za (studenti / porodice / parovi)",
            "dd": "Porodice, parovi",
            "phase2": true
          },
          {
            "dt": "Kratkoročni / turistički najam",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          },
          {
            "dt": "Kalendar raspoloživosti",
            "dd": "Slobodno od 01.11.2026."
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa",
            "phase2": true
          },
          {
            "dt": "Fotografije",
            "dd": "14 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak"
          },
          {
            "dt": "Tlocrt",
            "dd": "Tlocrt (PDF)"
          },
          {
            "dt": "360° / virtualna šetnja / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Historija promjene cijene",
            "dd": "02.10.2026.: 305.000 KM → 289.000 KM",
            "phase2": true
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi",
            "phase2": true
          }
        ],
        "open": true
      }
    ],
    "attrCount": 106,
    "price": {
      "main": "900 KM/mj.",
      "sub": "Režije oko 120 KM mjesečno · kaucija 900 KM",
      "pin": "900 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me ovaj stan. Je li još dostupan?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Tramvajsko stajalište",
        "distance": "150 m"
      },
      {
        "label": "Supermarket",
        "distance": "200 m"
      },
      {
        "label": "Osnovna škola",
        "distance": "350 m"
      },
      {
        "label": "Vrtić",
        "distance": "400 m"
      },
      {
        "label": "Park",
        "distance": "600 m"
      }
    ],
    "mapArea": "Hrasno, Novo Sarajevo",
    "mapLabels": [
      "Zmaja od Bosne",
      "Park Hrasno",
      "Hrasno brdo"
    ],
    "directions": "Upute do stana"
  },
  {
    "slug": "kv-2026-005132",
    "code": "KV-2026-005132",
    "cat": "kuce",
    "catLabel": "Kuće",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Samostojeća kuća s okućnicom i garažom",
    "location": "Butmir, Ilidža",
    "crumbCity": "Ilidža",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "hero",
        "alt": "Dnevni boravak s izlazom na terasu"
      },
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "kuhinja",
        "alt": "Kuhinja"
      },
      {
        "k": "spavaca",
        "alt": "Spavaća soba"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      }
    ],
    "photoCount": 22,
    "keyFacts": [
      {
        "icon": "area",
        "value": "185 m²",
        "sub": "parcela 620 m²"
      },
      {
        "icon": "rooms",
        "value": "5 soba",
        "sub": "3 kupatila"
      },
      {
        "icon": "floor",
        "value": "2 etaže",
        "sub": "prizemlje i sprat"
      },
      {
        "icon": "year",
        "value": "2015.",
        "sub": "adaptirano 2023."
      }
    ],
    "description": [
      "Samostojeća kuća na dvije etaže s uređenom okućnicom od 620 m², izgrađena 2015. Prizemlje čine dnevni boravak s kaminom, kuhinja s blagovaonicom i izlaz na natkrivenu terasu; na spratu su četiri spavaće sobe i dvije kupatila.",
      "Grijanje toplinskom pumpom i podno grijanje, solarni paneli na krovu i garaža za dva automobila. Mirna ulica, asfaltni pristup, 10 minuta vožnje do centra Ilidže."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-005132"
          },
          {
            "dt": "Naslov",
            "dd": "Samostojeća kuća s okućnicom i garažom"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "495.000 KM"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Tip kuće",
            "dd": "Samostojeća"
          },
          {
            "dt": "Broj soba",
            "dd": "5"
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "4"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "3"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Ilidža"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Butmir"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Butmirska cesta"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8231° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3105° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Stambena površina (m²)",
            "dd": "185 m²"
          },
          {
            "dt": "Broj etaža",
            "dd": "2"
          },
          {
            "dt": "Etaže koje kuća ima",
            "dd": "Prizemlje, sprat",
            "phase2": true
          },
          {
            "dt": "Ima dvije odvojene stambene jedinice",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2015."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "2023.",
            "phase2": true
          },
          {
            "dt": "Vrsta gradnje",
            "dd": "Zidana",
            "phase2": true
          },
          {
            "dt": "Krov",
            "dd": "Kosi",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "620 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Namještenost",
            "dd": "Nenamješteno"
          },
          {
            "dt": "Stolarija / prozori",
            "dd": "PVC",
            "phase2": true
          },
          {
            "dt": "Energetski razred",
            "dd": "A"
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Potrošnja energije (kWh/m²god.)",
            "dd": "38 kWh/m² god.",
            "phase2": true
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Toplinska pumpa (podno grijanje)"
          },
          {
            "dt": "Solarni paneli / fotonaponski sustav",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Kamin",
            "dd": "Da"
          },
          {
            "dt": "Vrsta poda",
            "dd": "Parket, keramika",
            "phase2": true
          },
          {
            "dt": "Ugrađena kuhinja",
            "dd": "Da"
          },
          {
            "dt": "Orijentacija",
            "dd": "Jug, zapad",
            "phase2": true
          },
          {
            "dt": "Pogled",
            "dd": "Zelenilo, planina",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Bazen",
            "dd": "Nema"
          },
          {
            "dt": "Garaža / nadstrešnica",
            "dd": "Garaža"
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "2 u garaži, 2 u dvorištu"
          },
          {
            "dt": "Uređena bašta / okućnica",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Ograđeno",
            "dd": "Potpuno",
            "phase2": true
          },
          {
            "dt": "Pomoćni objekti",
            "dd": "Spremište, ljetna kuhinja",
            "phase2": true
          },
          {
            "dt": "Natkrivena terasa / roštilj",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Terasa",
            "dd": "Da"
          },
          {
            "dt": "Podrum / spremište",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Priključci",
            "dd": "Struja, gradski vodovod, kanalizacija, plin, optika"
          },
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Alarm, videofon"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Pristupni put",
            "dd": "Asfalt",
            "phase2": true
          },
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more",
            "phase2": true
          },
          {
            "dt": "Udaljenost od centra (km)",
            "dd": "5,5 km (Ilidža)",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Autobusno stajalište 300 m · Supermarket 650 m · Osnovna škola 900 m · Vrelo Bosne 4,5 km"
          },
          {
            "dt": "Razina buke / mirna ulica",
            "dd": "Mirno"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt, energetski certifikat (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Namjena",
            "dd": "Stalno stanovanje",
            "phase2": true
          },
          {
            "dt": "Status legalizacije objekta",
            "dd": "Legalan"
          },
          {
            "dt": "Pogodno za kupovinu kreditom",
            "dd": "Da"
          },
          {
            "dt": "Prosječni mjesečni troškovi (struja, grijanje)",
            "dd": "Oko 180 KM (struja, voda)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "22 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 95,
    "price": {
      "main": "495.000 KM",
      "sub": "2.676 KM/m²",
      "pin": "495.000 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me ova kuća. Može li se dogovoriti razgledanje?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Autobusno stajalište",
        "distance": "300 m"
      },
      {
        "label": "Supermarket",
        "distance": "650 m"
      },
      {
        "label": "Osnovna škola",
        "distance": "900 m"
      },
      {
        "label": "Vrelo Bosne",
        "distance": "4,5 km"
      },
      {
        "label": "Aerodrom Sarajevo",
        "distance": "3 km"
      }
    ],
    "mapArea": "Butmir, Ilidža",
    "mapLabels": [
      "Butmirska cesta",
      "Vrelo Bosne",
      "Butmir"
    ],
    "directions": "Upute do kuće"
  },
  {
    "slug": "kv-2026-005133",
    "code": "KV-2026-005133",
    "cat": "kuce",
    "catLabel": "Kuće",
    "vrsta": "najam",
    "vrstaLabel": "Najam",
    "title": "Samostojeća kuća s okućnicom i garažom",
    "location": "Butmir, Ilidža",
    "crumbCity": "Ilidža",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "hero",
        "alt": "Dnevni boravak s izlazom na terasu"
      },
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "kuhinja",
        "alt": "Kuhinja"
      },
      {
        "k": "spavaca",
        "alt": "Spavaća soba"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      }
    ],
    "photoCount": 22,
    "keyFacts": [
      {
        "icon": "area",
        "value": "185 m²",
        "sub": "parcela 620 m²"
      },
      {
        "icon": "rooms",
        "value": "5 soba",
        "sub": "3 kupatila"
      },
      {
        "icon": "floor",
        "value": "2 etaže",
        "sub": "prizemlje i sprat"
      },
      {
        "icon": "year",
        "value": "2015.",
        "sub": "adaptirano 2023."
      }
    ],
    "description": [
      "Samostojeća kuća na dvije etaže s uređenom okućnicom od 620 m², izgrađena 2015. Prizemlje čine dnevni boravak s kaminom, kuhinja s blagovaonicom i izlaz na natkrivenu terasu; na spratu su četiri spavaće sobe i dvije kupatila.",
      "Grijanje toplinskom pumpom i podno grijanje, solarni paneli na krovu i garaža za dva automobila. Mirna ulica, asfaltni pristup, 10 minuta vožnje do centra Ilidže."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-005132"
          },
          {
            "dt": "Naslov",
            "dd": "Samostojeća kuća s okućnicom i garažom"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Najam"
          },
          {
            "dt": "Cijena",
            "dd": "2.200 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Tip kuće",
            "dd": "Samostojeća"
          },
          {
            "dt": "Broj soba",
            "dd": "5"
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "4"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "3"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Ilidža"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Butmir"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Butmirska cesta"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8231° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3105° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Stambena površina (m²)",
            "dd": "185 m²"
          },
          {
            "dt": "Broj etaža",
            "dd": "2"
          },
          {
            "dt": "Etaže koje kuća ima",
            "dd": "Prizemlje, sprat",
            "phase2": true
          },
          {
            "dt": "Ima dvije odvojene stambene jedinice",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2015."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "2023.",
            "phase2": true
          },
          {
            "dt": "Vrsta gradnje",
            "dd": "Zidana",
            "phase2": true
          },
          {
            "dt": "Krov",
            "dd": "Kosi",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "620 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Namještenost",
            "dd": "Namješteno"
          },
          {
            "dt": "Stolarija / prozori",
            "dd": "PVC",
            "phase2": true
          },
          {
            "dt": "Energetski razred",
            "dd": "A"
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Potrošnja energije (kWh/m²god.)",
            "dd": "38 kWh/m² god.",
            "phase2": true
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Toplinska pumpa (podno grijanje)"
          },
          {
            "dt": "Solarni paneli / fotonaponski sustav",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Kamin",
            "dd": "Da"
          },
          {
            "dt": "Vrsta poda",
            "dd": "Parket, keramika",
            "phase2": true
          },
          {
            "dt": "Ugrađena kuhinja",
            "dd": "Da"
          },
          {
            "dt": "Orijentacija",
            "dd": "Jug, zapad",
            "phase2": true
          },
          {
            "dt": "Pogled",
            "dd": "Zelenilo, planina",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Bazen",
            "dd": "Nema"
          },
          {
            "dt": "Garaža / nadstrešnica",
            "dd": "Garaža"
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "2 u garaži, 2 u dvorištu"
          },
          {
            "dt": "Uređena bašta / okućnica",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Ograđeno",
            "dd": "Potpuno",
            "phase2": true
          },
          {
            "dt": "Pomoćni objekti",
            "dd": "Spremište, ljetna kuhinja",
            "phase2": true
          },
          {
            "dt": "Natkrivena terasa / roštilj",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Terasa",
            "dd": "Da"
          },
          {
            "dt": "Podrum / spremište",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Priključci",
            "dd": "Struja, gradski vodovod, kanalizacija, plin, optika"
          },
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Alarm, videofon"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Pristupni put",
            "dd": "Asfalt",
            "phase2": true
          },
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more",
            "phase2": true
          },
          {
            "dt": "Udaljenost od centra (km)",
            "dd": "5,5 km (Ilidža)",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Autobusno stajalište 300 m · Supermarket 650 m · Osnovna škola 900 m · Vrelo Bosne 4,5 km"
          },
          {
            "dt": "Razina buke / mirna ulica",
            "dd": "Mirno"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt, energetski certifikat (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          },
          {
            "dt": "Namjena",
            "dd": "Stalno stanovanje",
            "phase2": true
          },
          {
            "dt": "Prosječni mjesečni troškovi (struja, grijanje)",
            "dd": "Oko 180 KM (struja, voda)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Režije (mjesečno)",
            "dd": "Oko 250 KM mjesečno",
            "phase2": true
          },
          {
            "dt": "Režije uključene",
            "dd": "Ne"
          },
          {
            "dt": "Kaucija / polog",
            "dd": "2.200 KM",
            "phase2": true
          },
          {
            "dt": "Kućni ljubimci dopušteni",
            "dd": "Po dogovoru"
          },
          {
            "dt": "Min. trajanje najma (mj.)",
            "dd": "12 mjeseci",
            "phase2": true
          },
          {
            "dt": "Pušenje dopušteno",
            "dd": "Ne"
          },
          {
            "dt": "Prijava prebivališta moguća",
            "dd": "Moguća"
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "22 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 95,
    "price": {
      "main": "2.200 KM/mj.",
      "sub": "Režije oko 250 KM mjesečno · kaucija 2.200 KM",
      "pin": "2.200 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me ova kuća. Može li se dogovoriti razgledanje?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Autobusno stajalište",
        "distance": "300 m"
      },
      {
        "label": "Supermarket",
        "distance": "650 m"
      },
      {
        "label": "Osnovna škola",
        "distance": "900 m"
      },
      {
        "label": "Vrelo Bosne",
        "distance": "4,5 km"
      },
      {
        "label": "Aerodrom Sarajevo",
        "distance": "3 km"
      }
    ],
    "mapArea": "Butmir, Ilidža",
    "mapLabels": [
      "Butmirska cesta",
      "Vrelo Bosne",
      "Butmir"
    ],
    "directions": "Upute do kuće"
  },
  {
    "slug": "kv-2026-003390",
    "code": "KV-2026-003390",
    "cat": "zemljista",
    "catLabel": "Zemljišta",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Građevinsko zemljište s građevinskom dozvolom, 1.250 m²",
    "location": "Ugorsko, Vogošća",
    "crumbCity": "Vogošća",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "zemljiste",
        "alt": "Parcela s označenim granicama"
      }
    ],
    "photoCount": 8,
    "keyFacts": [
      {
        "icon": "area",
        "value": "1.250 m²",
        "sub": "pravilan oblik, 28 m fronta"
      },
      {
        "icon": "rooms",
        "value": "Građevinsko",
        "sub": "stambena namjena"
      },
      {
        "icon": "floor",
        "value": "Blagi nagib",
        "sub": "pogled na dolinu"
      },
      {
        "icon": "year",
        "value": "Dozvola",
        "sub": "za kuću do 300 m²"
      }
    ],
    "description": [
      "Građevinsko zemljište pravilnog oblika s izdanom građevinskom dozvolom za samostojeću kuću bruto površine do 300 m². Parcela je blagog nagiba prema jugu, s otvorenim pogledom na dolinu.",
      "Struja i gradski vodovod su na rubu parcele, asfaltni pristup do same međe. Vlasništvo 1/1, bez tereta, pravo prolaza uknjiženo."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-003390"
          },
          {
            "dt": "Naslov",
            "dd": "Građevinsko zemljište s građevinskom dozvolom, 1.250 m²"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "187.500 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "150 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Vogošća"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Ugorsko"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Uz lokalni asfaltni put"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.9122° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3561° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Vrsta zemljišta",
            "dd": "Građevinsko"
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "1.250 m²"
          },
          {
            "dt": "Broj katastarskih čestica",
            "dd": "1",
            "phase2": true
          },
          {
            "dt": "Katastarska čestica / ZK uložak",
            "dd": "k.č. [broj], ZK uložak [broj]"
          },
          {
            "dt": "Namjena prema prostornom planu",
            "dd": "Stambena"
          },
          {
            "dt": "Urbanistička / lokacijska dozvola",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Građevinska dozvola",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Moguća gradnja (BRP u m²)",
            "dd": "Do 300 m² BRP",
            "phase2": true
          },
          {
            "dt": "Koeficijent izgrađenosti (kig)",
            "dd": "0,30",
            "phase2": true
          },
          {
            "dt": "Koeficijent iskorištenosti (kis)",
            "dd": "0,80",
            "phase2": true
          },
          {
            "dt": "Maksimalna visina / broj etaža",
            "dd": "Prizemlje + sprat + potkrovlje",
            "phase2": true
          },
          {
            "dt": "Oblik parcele",
            "dd": "Pravilan",
            "phase2": true
          },
          {
            "dt": "Širina fronta (m)",
            "dd": "28 m",
            "phase2": true
          },
          {
            "dt": "Konfiguracija terena",
            "dd": "Blagi nagib"
          },
          {
            "dt": "Nagib terena (%)",
            "dd": "8%",
            "phase2": true
          },
          {
            "dt": "Kvaliteta tla (poljoprivredno)",
            "dd": "Nepoznato",
            "phase2": true
          },
          {
            "dt": "Poplavno / klizišno područje",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Zaštićeno područje / spomenik kulture",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Objekti na parceli",
            "dd": "Nema",
            "phase2": true
          },
          {
            "dt": "Ograđeno",
            "dd": "Nije ograđeno",
            "phase2": true
          },
          {
            "dt": "Nasadi / kulture",
            "dd": "Livada",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Pogled",
            "dd": "Zelenilo, planina",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Priključci (na parceli ili uz rub)",
            "dd": "Struja, gradski vodovod (na rubu parcele)"
          },
          {
            "dt": "Izvor vode / bunar",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Pristupni put",
            "dd": "Asfalt"
          },
          {
            "dt": "Pravo prolaza uknjiženo",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more",
            "phase2": true
          },
          {
            "dt": "Udaljenost od glavne ceste (m)",
            "dd": "350 m",
            "phase2": true
          },
          {
            "dt": "Udaljenost od centra (km)",
            "dd": "3,5 km",
            "phase2": true
          },
          {
            "dt": "Pogodno za",
            "dd": "Stambenu gradnju, vikendicu",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, posjedovni list, građevinska dozvola (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Način prodaje",
            "dd": "Izravna prodaja",
            "phase2": true
          },
          {
            "dt": "PDV na prodaju zemljišta",
            "dd": "Porez na promet",
            "phase2": true
          },
          {
            "dt": "Pogodno za kupovinu kreditom",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "8 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 79,
    "price": {
      "main": "187.500 KM",
      "sub": "150 KM/m²",
      "pin": "187.500 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me ovo zemljište. Mogu li dobiti kopiju građevinske dozvole?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Glavna cesta",
        "distance": "350 m"
      },
      {
        "label": "Autobusno stajalište",
        "distance": "600 m"
      },
      {
        "label": "Osnovna škola",
        "distance": "1,2 km"
      },
      {
        "label": "Centar Vogošće",
        "distance": "3,5 km"
      }
    ],
    "mapArea": "Ugorsko, Vogošća",
    "mapLabels": [
      "Lokalni put",
      "Šumarak",
      "Ugorsko"
    ],
    "directions": "Upute do parcele"
  },
  {
    "slug": "kv-2026-003391",
    "code": "KV-2026-003391",
    "cat": "zemljista",
    "catLabel": "Zemljišta",
    "vrsta": "najam",
    "vrstaLabel": "Zakup",
    "title": "Građevinsko zemljište s građevinskom dozvolom, 1.250 m²",
    "location": "Ugorsko, Vogošća",
    "crumbCity": "Vogošća",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "zemljiste",
        "alt": "Parcela s označenim granicama"
      }
    ],
    "photoCount": 8,
    "keyFacts": [
      {
        "icon": "area",
        "value": "1.250 m²",
        "sub": "pravilan oblik, 28 m fronta"
      },
      {
        "icon": "rooms",
        "value": "Građevinsko",
        "sub": "stambena namjena"
      },
      {
        "icon": "floor",
        "value": "Blagi nagib",
        "sub": "pogled na dolinu"
      },
      {
        "icon": "year",
        "value": "Dozvola",
        "sub": "za kuću do 300 m²"
      }
    ],
    "description": [
      "Građevinsko zemljište pravilnog oblika s izdanom građevinskom dozvolom za samostojeću kuću bruto površine do 300 m². Parcela je blagog nagiba prema jugu, s otvorenim pogledom na dolinu.",
      "Struja i gradski vodovod su na rubu parcele, asfaltni pristup do same međe. Vlasništvo 1/1, bez tereta, pravo prolaza uknjiženo."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-003390"
          },
          {
            "dt": "Naslov",
            "dd": "Građevinsko zemljište s građevinskom dozvolom, 1.250 m²"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Zakup"
          },
          {
            "dt": "Cijena",
            "dd": "400 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Vogošća"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Ugorsko"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Uz lokalni asfaltni put"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.9122° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3561° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Vrsta zemljišta",
            "dd": "Građevinsko"
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "1.250 m²"
          },
          {
            "dt": "Broj katastarskih čestica",
            "dd": "1",
            "phase2": true
          },
          {
            "dt": "Oblik parcele",
            "dd": "Pravilan",
            "phase2": true
          },
          {
            "dt": "Širina fronta (m)",
            "dd": "28 m",
            "phase2": true
          },
          {
            "dt": "Konfiguracija terena",
            "dd": "Blagi nagib"
          },
          {
            "dt": "Nagib terena (%)",
            "dd": "8%",
            "phase2": true
          },
          {
            "dt": "Kvaliteta tla (poljoprivredno)",
            "dd": "Nepoznato",
            "phase2": true
          },
          {
            "dt": "Objekti na parceli",
            "dd": "Nema",
            "phase2": true
          },
          {
            "dt": "Ograđeno",
            "dd": "Nije ograđeno",
            "phase2": true
          },
          {
            "dt": "Nasadi / kulture",
            "dd": "Livada",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Pogled",
            "dd": "Zelenilo, planina",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Priključci (na parceli ili uz rub)",
            "dd": "Struja, gradski vodovod (na rubu parcele)"
          },
          {
            "dt": "Izvor vode / bunar",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Pristupni put",
            "dd": "Asfalt"
          },
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more",
            "phase2": true
          },
          {
            "dt": "Udaljenost od glavne ceste (m)",
            "dd": "350 m",
            "phase2": true
          },
          {
            "dt": "Udaljenost od centra (km)",
            "dd": "3,5 km",
            "phase2": true
          },
          {
            "dt": "Pogodno za",
            "dd": "Stambenu gradnju, vikendicu",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, posjedovni list, građevinska dozvola (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          },
          {
            "dt": "Trajanje zakupa (god.)",
            "dd": "Najmanje 5 godina",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "8 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 60,
    "price": {
      "main": "400 KM/mj.",
      "sub": "Zakup najmanje 5 godina",
      "pin": "400 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me ovo zemljište. Mogu li dobiti kopiju građevinske dozvole?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Glavna cesta",
        "distance": "350 m"
      },
      {
        "label": "Autobusno stajalište",
        "distance": "600 m"
      },
      {
        "label": "Osnovna škola",
        "distance": "1,2 km"
      },
      {
        "label": "Centar Vogošće",
        "distance": "3,5 km"
      }
    ],
    "mapArea": "Ugorsko, Vogošća",
    "mapLabels": [
      "Lokalni put",
      "Šumarak",
      "Ugorsko"
    ],
    "directions": "Upute do parcele"
  },
  {
    "slug": "kv-2026-006021",
    "code": "KV-2026-006021",
    "cat": "odmor",
    "catLabel": "Apartmani i kuće za odmor",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Brvnara s jacuzzijem 300 m od ski-staze",
    "location": "Jahorina – Poljice, Pale",
    "crumbCity": "Jahorina",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "vrata",
        "alt": "Dnevni boravak s izlazom na terasu"
      },
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "spavaca",
        "alt": "Spavaća soba"
      },
      {
        "k": "kuhinja",
        "alt": "Kuhinja"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      }
    ],
    "photoCount": 18,
    "keyFacts": [
      {
        "icon": "area",
        "value": "85 m²",
        "sub": "parcela 400 m²"
      },
      {
        "icon": "rooms",
        "value": "2 spavaće",
        "sub": "do 6 gostiju"
      },
      {
        "icon": "floor",
        "value": "2 etaže",
        "sub": "prizemlje i galerija"
      },
      {
        "icon": "year",
        "value": "2019.",
        "sub": "ljeto i zima"
      }
    ],
    "description": [
      "Brvnara na dvije etaže, 300 metara od ski-staze Poljice. U prizemlju su dnevni boravak s kaminom, kuhinja i kupatilo, a na galeriji dvije spavaće sobe. Na natkrivenoj terasi je jacuzzi za šest osoba.",
      "Objekt je registriran za turističko iznajmljivanje i prodaje se namješten. Prošle sezone ostvaren je prihod od oko 38.000 KM uz popunjenost od 64%."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-006021"
          },
          {
            "dt": "Naslov",
            "dd": "Brvnara s jacuzzijem 300 m od ski-staze"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "330.000 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "3.882 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Tip objekta",
            "dd": "Brvnara"
          },
          {
            "dt": "Jedinica cijene",
            "dd": "Ukupno"
          },
          {
            "dt": "Broj soba",
            "dd": "3"
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "2"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "1"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Republika Srpska"
          },
          {
            "dt": "Grad / općina",
            "dd": "Pale"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Jahorina – Poljice"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.7385° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.5701° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Površina (m²)",
            "dd": "85 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2019."
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina okućnice / parcele (m²)",
            "dd": "400 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Pogled",
            "dd": "Planina, zelenilo",
            "phase2": true
          },
          {
            "dt": "Namještenost",
            "dd": "Namješteno"
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Struja i kamin na drva"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Kamin",
            "dd": "Da"
          },
          {
            "dt": "Ugrađena kuhinja",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Bazen",
            "dd": "Nema"
          },
          {
            "dt": "Sauna / jacuzzi / hot tub",
            "dd": "Jacuzzi (hot tub)",
            "phase2": true
          },
          {
            "dt": "Roštilj / ljetna kuhinja",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Balkon",
            "dd": "Ne"
          },
          {
            "dt": "Terasa",
            "dd": "Da"
          },
          {
            "dt": "Bašta",
            "dd": "Ne"
          },
          {
            "dt": "Parking / garaža",
            "dd": "Parkirno mjesto"
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "2"
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Kabel"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Videofon"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more"
          },
          {
            "dt": "Udaljenost od skijališta / žičare (m)",
            "dd": "300 m"
          },
          {
            "dt": "Ski-in / ski-out",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Udaljenost od jezera / rijeke (m)",
            "dd": "Nema u blizini",
            "phase2": true
          },
          {
            "dt": "Pristupni put",
            "dd": "Asfalt (zimi potrebna zimska oprema)",
            "phase2": true
          },
          {
            "dt": "Prvi red do mora / plaže",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Ski-staza Poljice 300 m · Restoran 250 m · Market 1,2 km · Hotel Termag 2,5 km"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano",
            "dd": "Da"
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt, energetski certifikat (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          }
        ],
        "open": true
      },
      {
        "title": "Smještaj i poslovanje",
        "rows": [
          {
            "dt": "Kapacitet (broj gostiju)",
            "dd": "6"
          },
          {
            "dt": "Broj kreveta",
            "dd": "4 (2 bračna, 2 pomoćna)",
            "phase2": true
          },
          {
            "dt": "Sezona korištenja",
            "dd": "Ljeto i zima"
          },
          {
            "dt": "Dozvola / registracija za turističko iznajmljivanje",
            "dd": "Da"
          },
          {
            "dt": "Kategorizacija (zvjezdice)",
            "dd": "4",
            "phase2": true
          },
          {
            "dt": "Godišnji prihod od najma",
            "dd": "Oko 38.000 KM",
            "phase2": true
          },
          {
            "dt": "Prosječna popunjenost (%)",
            "dd": "64%",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "18 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 84,
    "price": {
      "main": "330.000 KM",
      "sub": "3.882 KM/m²",
      "pin": "330.000 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me brvnara. Je li slobodna u terminu koji sam naveo?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Ski-staza Poljice",
        "distance": "300 m"
      },
      {
        "label": "Restoran",
        "distance": "250 m"
      },
      {
        "label": "Market",
        "distance": "1,2 km"
      },
      {
        "label": "Hotel Termag",
        "distance": "2,5 km"
      }
    ],
    "mapArea": "Poljice, Jahorina",
    "mapLabels": [
      "Put za Poljice",
      "Šuma",
      "Ski-staza Poljice"
    ],
    "directions": "Upute do brvnare"
  },
  {
    "slug": "kv-2026-006022",
    "code": "KV-2026-006022",
    "cat": "odmor",
    "catLabel": "Apartmani i kuće za odmor",
    "vrsta": "najam",
    "vrstaLabel": "Najam po noći",
    "title": "Brvnara s jacuzzijem 300 m od ski-staze",
    "location": "Jahorina – Poljice, Pale",
    "crumbCity": "Jahorina",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "vrata",
        "alt": "Dnevni boravak s izlazom na terasu"
      },
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "spavaca",
        "alt": "Spavaća soba"
      },
      {
        "k": "kuhinja",
        "alt": "Kuhinja"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      }
    ],
    "photoCount": 18,
    "keyFacts": [
      {
        "icon": "area",
        "value": "85 m²",
        "sub": "parcela 400 m²"
      },
      {
        "icon": "rooms",
        "value": "2 spavaće",
        "sub": "do 6 gostiju"
      },
      {
        "icon": "floor",
        "value": "2 etaže",
        "sub": "prizemlje i galerija"
      },
      {
        "icon": "year",
        "value": "2019.",
        "sub": "ljeto i zima"
      }
    ],
    "description": [
      "Brvnara na dvije etaže za do šest gostiju, 300 metara od ski-staze Poljice. U prizemlju su dnevni boravak s kaminom, kuhinja i kupatilo, a na galeriji dvije spavaće sobe. Na natkrivenoj terasi je jacuzzi.",
      "Posteljina, peškiri i drva za kamin su uključeni. Najmanji boravak je tri noći; prijava od 15:00, odjava do 10:00. Parking za dva automobila uz brvnaru."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-006021"
          },
          {
            "dt": "Naslov",
            "dd": "Brvnara s jacuzzijem 300 m od ski-staze"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Najam po noći"
          },
          {
            "dt": "Cijena",
            "dd": "240 KM/noć"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Tip objekta",
            "dd": "Brvnara"
          },
          {
            "dt": "Jedinica cijene",
            "dd": "Po noći"
          },
          {
            "dt": "Broj soba",
            "dd": "3"
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "2"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "1"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Republika Srpska"
          },
          {
            "dt": "Grad / općina",
            "dd": "Pale"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Jahorina – Poljice"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.7385° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.5701° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Površina (m²)",
            "dd": "85 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2019."
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina okućnice / parcele (m²)",
            "dd": "400 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Pogled",
            "dd": "Planina, zelenilo",
            "phase2": true
          },
          {
            "dt": "Namještenost",
            "dd": "Namješteno"
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Struja i kamin na drva"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Kamin",
            "dd": "Da"
          },
          {
            "dt": "Uređaji u stanu",
            "dd": "Veš-mašina, mašina za suđe, frižider, TV, štednjak"
          },
          {
            "dt": "Ugrađena kuhinja",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Bazen",
            "dd": "Nema"
          },
          {
            "dt": "Sauna / jacuzzi / hot tub",
            "dd": "Jacuzzi (hot tub)",
            "phase2": true
          },
          {
            "dt": "Roštilj / ljetna kuhinja",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Balkon",
            "dd": "Ne"
          },
          {
            "dt": "Terasa",
            "dd": "Da"
          },
          {
            "dt": "Bašta",
            "dd": "Ne"
          },
          {
            "dt": "Parking / garaža",
            "dd": "Parkirno mjesto"
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "2"
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Kabel"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Videofon"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more"
          },
          {
            "dt": "Udaljenost od skijališta / žičare (m)",
            "dd": "300 m"
          },
          {
            "dt": "Ski-in / ski-out",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Udaljenost od jezera / rijeke (m)",
            "dd": "Nema u blizini",
            "phase2": true
          },
          {
            "dt": "Pristupni put",
            "dd": "Asfalt (zimi potrebna zimska oprema)",
            "phase2": true
          },
          {
            "dt": "Prvi red do mora / plaže",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Ski-staza Poljice 300 m · Restoran 250 m · Market 1,2 km · Hotel Termag 2,5 km"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt, energetski certifikat (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Bez provizije"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "—"
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Kućni ljubimci dopušteni",
            "dd": "Ne"
          },
          {
            "dt": "Pušenje dopušteno",
            "dd": "Ne"
          },
          {
            "dt": "Minimalan boravak (noći)",
            "dd": "3 noći",
            "phase2": true
          },
          {
            "dt": "Cijena po noći po sezoni",
            "dd": "Zima 240 KM · ljeto 150 KM",
            "phase2": true
          },
          {
            "dt": "Check-in / check-out vrijeme",
            "dd": "15:00 – 10:00",
            "phase2": true
          },
          {
            "dt": "Depozit za goste",
            "dd": "300 KM",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Smještaj i poslovanje",
        "rows": [
          {
            "dt": "Kapacitet (broj gostiju)",
            "dd": "6"
          },
          {
            "dt": "Broj kreveta",
            "dd": "4 (2 bračna, 2 pomoćna)",
            "phase2": true
          },
          {
            "dt": "Sezona korištenja",
            "dd": "Ljeto i zima"
          },
          {
            "dt": "Dozvola / registracija za turističko iznajmljivanje",
            "dd": "Da"
          },
          {
            "dt": "Kategorizacija (zvjezdice)",
            "dd": "4",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Kalendar raspoloživosti",
            "dd": "Slobodno 05.–12.01.2027., 20.–27.02.2027."
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "18 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 84,
    "price": {
      "main": "240 KM/noć",
      "sub": "Minimalno 3 noći · depozit 300 KM",
      "pin": "240 KM/noć"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me brvnara. Je li slobodna u terminu koji sam naveo?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Ski-staza Poljice",
        "distance": "300 m"
      },
      {
        "label": "Restoran",
        "distance": "250 m"
      },
      {
        "label": "Market",
        "distance": "1,2 km"
      },
      {
        "label": "Hotel Termag",
        "distance": "2,5 km"
      }
    ],
    "mapArea": "Poljice, Jahorina",
    "mapLabels": [
      "Put za Poljice",
      "Šuma",
      "Ski-staza Poljice"
    ],
    "directions": "Upute do brvnare"
  },
  {
    "slug": "kv-2026-002741",
    "code": "KV-2026-002741",
    "cat": "poslovni",
    "catLabel": "Poslovni prostori i objekti",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Uredski prostor u poslovnoj zgradi, Marijin Dvor",
    "location": "Marijin Dvor, Centar, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "poslovni",
        "alt": "Poslovna zgrada"
      }
    ],
    "photoCount": 12,
    "keyFacts": [
      {
        "icon": "area",
        "value": "145 m²",
        "sub": "5 prostorija"
      },
      {
        "icon": "rooms",
        "value": "Klasa A",
        "sub": "poslovna zgrada"
      },
      {
        "icon": "floor",
        "value": "6. sprat",
        "sub": "od 12, dva lifta"
      },
      {
        "icon": "year",
        "value": "2012.",
        "sub": "uređeno, spremno za useljenje"
      }
    ],
    "description": [
      "Uredski prostor na šestom spratu poslovne zgrade klase A, uređen kao open space s tri zasebna ureda i salom za sastanke. Spušteni strop, podni kanali za instalacije i centralna klimatizacija.",
      "Zgrada ima recepciju, video nadzor i podzemnu garažu; uz prostor idu dva parking mjesta. Tramvajsko stajalište je ispred zgrade."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-002741"
          },
          {
            "dt": "Naslov",
            "dd": "Uredski prostor u poslovnoj zgradi, Marijin Dvor"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "580.000 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "4.000 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Vrsta prostora",
            "dd": "Ured"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Centar"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Marijin Dvor"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Zmaja od Bosne"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8562° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.4031° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Korisna površina (m²)",
            "dd": "145 m²"
          },
          {
            "dt": "Broj prostorija / radnih mjesta",
            "dd": "5 (do 14 radnih mjesta)",
            "phase2": true
          },
          {
            "dt": "Svijetla visina (m)",
            "dd": "2,8 m",
            "phase2": true
          },
          {
            "dt": "Širina izloga (m)",
            "dd": "Nema izloga",
            "phase2": true
          },
          {
            "dt": "Broj sanitarnih čvorova",
            "dd": "2",
            "phase2": true
          },
          {
            "dt": "Nosivost poda (kg/m²)",
            "dd": "300 kg/m²",
            "phase2": true
          },
          {
            "dt": "Rampa / teretna vrata",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Stanje uređenja",
            "dd": "Uređeno"
          },
          {
            "dt": "Dozvoljena namjena / djelatnost",
            "dd": "Uredska, usluge"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Klasa poslovnog prostora",
            "dd": "A",
            "phase2": true
          },
          {
            "dt": "Sprat",
            "dd": "6"
          },
          {
            "dt": "Ukupno spratova zgrade",
            "dd": "12"
          },
          {
            "dt": "Godina izgradnje",
            "dd": "2012."
          },
          {
            "dt": "Lift",
            "dd": "Da (2)"
          },
          {
            "dt": "Teretni lift",
            "dd": "Da",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Energetski razred",
            "dd": "B"
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Centralno (gradsko)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Snaga električnog priključka (kW)",
            "dd": "17,3 kW",
            "phase2": true
          },
          {
            "dt": "Ventilacija / odsis (ugostiteljstvo)",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Oprema i namještaj u cijeni",
            "dd": "Alarm, server soba",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da (u garaži)"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Parking",
            "dd": "Garaža"
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "2"
          },
          {
            "dt": "Pristup kamionom / dostava",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Terasa / vanjska ugostiteljska površina",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Video nadzor, portir 24h"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Frekvencija prolaznika",
            "dd": "Visoka",
            "phase2": true
          },
          {
            "dt": "U pješačkoj zoni / centru",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Javni prevoz u blizini (m)",
            "dd": "80 m",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt, upotrebna dozvola (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "PDV na kupovinu",
            "dd": "PDV uključen",
            "phase2": true
          },
          {
            "dt": "Trenutno izdan (sa zakupcem)",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Moguća promjena namjene",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Troškovi održavanja / održavanje zgrade (mjesečno)",
            "dd": "290 KM mjesečno",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "01.11.2026."
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "12 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 85,
    "price": {
      "main": "580.000 KM",
      "sub": "4.000 KM/m²",
      "pin": "580.000 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me uredski prostor. Kada je moguće razgledanje?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Tramvajsko stajalište",
        "distance": "80 m"
      },
      {
        "label": "Banka",
        "distance": "100 m"
      },
      {
        "label": "Restorani",
        "distance": "150 m"
      },
      {
        "label": "Javna garaža",
        "distance": "200 m"
      }
    ],
    "mapArea": "Marijin Dvor, Centar",
    "mapLabels": [
      "Zmaja od Bosne",
      "Park Hastahana",
      "Marijin Dvor"
    ],
    "directions": "Upute do prostora"
  },
  {
    "slug": "kv-2026-002742",
    "code": "KV-2026-002742",
    "cat": "poslovni",
    "catLabel": "Poslovni prostori i objekti",
    "vrsta": "najam",
    "vrstaLabel": "Zakup",
    "title": "Uredski prostor u poslovnoj zgradi, Marijin Dvor",
    "location": "Marijin Dvor, Centar, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "poslovni",
        "alt": "Poslovna zgrada"
      }
    ],
    "photoCount": 12,
    "keyFacts": [
      {
        "icon": "area",
        "value": "145 m²",
        "sub": "5 prostorija"
      },
      {
        "icon": "rooms",
        "value": "Klasa A",
        "sub": "poslovna zgrada"
      },
      {
        "icon": "floor",
        "value": "6. sprat",
        "sub": "od 12, dva lifta"
      },
      {
        "icon": "year",
        "value": "2012.",
        "sub": "uređeno, spremno za useljenje"
      }
    ],
    "description": [
      "Uredski prostor na šestom spratu poslovne zgrade klase A, uređen kao open space s tri zasebna ureda i salom za sastanke. Spušteni strop, podni kanali za instalacije i centralna klimatizacija.",
      "Zgrada ima recepciju, video nadzor i podzemnu garažu; uz prostor idu dva parking mjesta. Tramvajsko stajalište je ispred zgrade."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-002741"
          },
          {
            "dt": "Naslov",
            "dd": "Uredski prostor u poslovnoj zgradi, Marijin Dvor"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Zakup"
          },
          {
            "dt": "Cijena",
            "dd": "3.200 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Vrsta prostora",
            "dd": "Ured"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Centar"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Marijin Dvor"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Zmaja od Bosne"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8562° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.4031° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Korisna površina (m²)",
            "dd": "145 m²"
          },
          {
            "dt": "Broj prostorija / radnih mjesta",
            "dd": "5 (do 14 radnih mjesta)",
            "phase2": true
          },
          {
            "dt": "Svijetla visina (m)",
            "dd": "2,8 m",
            "phase2": true
          },
          {
            "dt": "Širina izloga (m)",
            "dd": "Nema izloga",
            "phase2": true
          },
          {
            "dt": "Broj sanitarnih čvorova",
            "dd": "2",
            "phase2": true
          },
          {
            "dt": "Nosivost poda (kg/m²)",
            "dd": "300 kg/m²",
            "phase2": true
          },
          {
            "dt": "Rampa / teretna vrata",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Stanje uređenja",
            "dd": "Uređeno"
          },
          {
            "dt": "Dozvoljena namjena / djelatnost",
            "dd": "Uredska, usluge"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Klasa poslovnog prostora",
            "dd": "A",
            "phase2": true
          },
          {
            "dt": "Sprat",
            "dd": "6"
          },
          {
            "dt": "Ukupno spratova zgrade",
            "dd": "12"
          },
          {
            "dt": "Godina izgradnje",
            "dd": "2012."
          },
          {
            "dt": "Lift",
            "dd": "Da (2)"
          },
          {
            "dt": "Teretni lift",
            "dd": "Da",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Energetski razred",
            "dd": "B"
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Centralno (gradsko)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Snaga električnog priključka (kW)",
            "dd": "17,3 kW",
            "phase2": true
          },
          {
            "dt": "Ventilacija / odsis (ugostiteljstvo)",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Oprema i namještaj u cijeni",
            "dd": "Alarm, server soba",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da (u garaži)"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Parking",
            "dd": "Garaža"
          },
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "2"
          },
          {
            "dt": "Pristup kamionom / dostava",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Terasa / vanjska ugostiteljska površina",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Video nadzor, portir 24h"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Frekvencija prolaznika",
            "dd": "Visoka",
            "phase2": true
          },
          {
            "dt": "U pješačkoj zoni / centru",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Javni prevoz u blizini (m)",
            "dd": "80 m",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt, upotrebna dozvola (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Zakupnina po m²",
            "dd": "22 KM/m²"
          },
          {
            "dt": "Ugovor o zakupu: min. trajanje (god.)",
            "dd": "3 godine",
            "phase2": true
          },
          {
            "dt": "PDV na zakupninu",
            "dd": "Nije uključen",
            "phase2": true
          },
          {
            "dt": "Troškovi održavanja / održavanje zgrade (mjesečno)",
            "dd": "290 KM mjesečno",
            "phase2": true
          },
          {
            "dt": "Kaucija / polog",
            "dd": "Dvije mjesečne zakupnine",
            "phase2": true
          },
          {
            "dt": "Režije (mjesečno)",
            "dd": "Oko 350 KM mjesečno",
            "phase2": true
          },
          {
            "dt": "Režije uključene",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "01.11.2026."
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "12 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 82,
    "price": {
      "main": "3.200 KM/mj.",
      "sub": "22 KM/m² · održavanje 290 KM mjesečno",
      "pin": "3.200 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me uredski prostor. Kada je moguće razgledanje?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Tramvajsko stajalište",
        "distance": "80 m"
      },
      {
        "label": "Banka",
        "distance": "100 m"
      },
      {
        "label": "Restorani",
        "distance": "150 m"
      },
      {
        "label": "Javna garaža",
        "distance": "200 m"
      }
    ],
    "mapArea": "Marijin Dvor, Centar",
    "mapLabels": [
      "Zmaja od Bosne",
      "Park Hastahana",
      "Marijin Dvor"
    ],
    "directions": "Upute do prostora"
  },
  {
    "slug": "kv-2026-001508",
    "code": "KV-2026-001508",
    "cat": "turisticki",
    "catLabel": "Turistički smještaj",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Mali porodični hotel s 12 soba u blizini Starog mosta",
    "location": "Stari grad, Mostar",
    "crumbCity": "Mostar",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "hero",
        "alt": "Lobi s izlazom na terasu"
      },
      {
        "k": "spavaca",
        "alt": "Dvokrevetna soba"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo u sobi"
      },
      {
        "k": "trpez",
        "alt": "Restoran za doručak"
      },
      {
        "k": "glavna",
        "alt": "Salon za goste"
      }
    ],
    "photoCount": 36,
    "keyFacts": [
      {
        "icon": "area",
        "value": "620 m²",
        "sub": "parcela 900 m²"
      },
      {
        "icon": "rooms",
        "value": "12 jedinica",
        "sub": "28 kreveta"
      },
      {
        "icon": "floor",
        "value": "3 zvjezdice",
        "sub": "rješenje o kategorizaciji"
      },
      {
        "icon": "year",
        "value": "2006.",
        "sub": "obnovljen 2021."
      }
    ],
    "description": [
      "Porodični hotel s 12 smještajnih jedinica na četiri etaže, 400 metara od Starog mosta. Uz sobe tu su recepcija, restoran za doručak sa 30 mjesta, terasa s pogledom na Neretvu i parking za goste.",
      "Hotel radi tijekom cijele godine i aktivan je na platformama Booking i Airbnb. Prodaje se zajedno s poslovanjem, opremom i namještajem; prošle godine popunjenost je bila 71%."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-001508"
          },
          {
            "dt": "Naslov",
            "dd": "Mali porodični hotel s 12 soba u blizini Starog mosta"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "2.350.000 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "3.790 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Vrsta objekta",
            "dd": "Mali porodični hotel"
          },
          {
            "dt": "Što se prodaje",
            "dd": "Nekretnina i poslovanje"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Hercegovačko-neretvanski kanton"
          },
          {
            "dt": "Grad / općina",
            "dd": "Mostar"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Stari grad"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.3373° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "17.8150° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Površina objekta (m²)",
            "dd": "620 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2006."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "2021.",
            "phase2": true
          },
          {
            "dt": "Lift",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "900 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Pogled",
            "dd": "Rijeka, grad",
            "phase2": true
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Energetski razred",
            "dd": "C"
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Centralno (kotlovnica na plin)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "10"
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Video nadzor, alarm, recepcija 24h"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more"
          },
          {
            "dt": "Udaljenost od skijališta (m)",
            "dd": "Nema u blizini",
            "phase2": true
          },
          {
            "dt": "Udaljenost od aerodroma (km)",
            "dd": "7 km",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Stari most 400 m · Autobusna stanica 1,5 km · Aerodrom Mostar 7 km · Bolnica 1,8 km"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, rješenje o kategorizaciji, upotrebna dozvola (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Moguća promjena namjene",
            "dd": "Da",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Smještaj i poslovanje",
        "rows": [
          {
            "dt": "Broj smještajnih jedinica",
            "dd": "12"
          },
          {
            "dt": "Broj kreveta (kapacitet)",
            "dd": "28"
          },
          {
            "dt": "Kategorizacija (zvjezdice)",
            "dd": "3"
          },
          {
            "dt": "Licenca / rješenje o kategorizaciji",
            "dd": "Da"
          },
          {
            "dt": "Godina početka poslovanja",
            "dd": "2007.",
            "phase2": true
          },
          {
            "dt": "Sezona poslovanja",
            "dd": "Cijela godina",
            "phase2": true
          },
          {
            "dt": "Prosječna popunjenost (%)",
            "dd": "71%",
            "phase2": true
          },
          {
            "dt": "Godišnji prihod",
            "dd": "Oko 610.000 KM (2025.)",
            "phase2": true
          },
          {
            "dt": "Broj zaposlenih",
            "dd": "9",
            "phase2": true
          },
          {
            "dt": "Prodaja s opremom i namještajem",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Aktivan na platformama (Booking, Airbnb)",
            "dd": "Da (Booking, Airbnb)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Luksuz i sadržaji",
        "rows": [
          {
            "dt": "Sadržaji",
            "dd": "Restoran, bar, parking, prevoz s aerodroma"
          },
          {
            "dt": "Struktura jedinica",
            "dd": "8 dvokrevetnih, 2 trokrevetne, 2 apartmana",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Dostupno odmah",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "36 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 80,
    "price": {
      "main": "2.350.000 KM",
      "sub": "3.790 KM/m²",
      "pin": "2.350.000 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me hotel. Mogu li dobiti financijske pokazatelje za posljednje dvije godine?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Stari most",
        "distance": "400 m"
      },
      {
        "label": "Autobusna stanica",
        "distance": "1,5 km"
      },
      {
        "label": "Aerodrom Mostar",
        "distance": "7 km"
      },
      {
        "label": "Bolnica",
        "distance": "1,8 km"
      }
    ],
    "mapArea": "Stari grad, Mostar",
    "mapLabels": [
      "Ulica Maršala Tita",
      "Neretva",
      "Stari grad"
    ],
    "directions": "Upute do hotela"
  },
  {
    "slug": "kv-2026-001509",
    "code": "KV-2026-001509",
    "cat": "turisticki",
    "catLabel": "Turistički smještaj",
    "vrsta": "najam",
    "vrstaLabel": "Zakup",
    "title": "Mali porodični hotel s 12 soba u blizini Starog mosta",
    "location": "Stari grad, Mostar",
    "crumbCity": "Mostar",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "hero",
        "alt": "Lobi s izlazom na terasu"
      },
      {
        "k": "spavaca",
        "alt": "Dvokrevetna soba"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo u sobi"
      },
      {
        "k": "trpez",
        "alt": "Restoran za doručak"
      },
      {
        "k": "glavna",
        "alt": "Salon za goste"
      }
    ],
    "photoCount": 36,
    "keyFacts": [
      {
        "icon": "area",
        "value": "620 m²",
        "sub": "parcela 900 m²"
      },
      {
        "icon": "rooms",
        "value": "12 jedinica",
        "sub": "28 kreveta"
      },
      {
        "icon": "floor",
        "value": "3 zvjezdice",
        "sub": "rješenje o kategorizaciji"
      },
      {
        "icon": "year",
        "value": "2006.",
        "sub": "obnovljen 2021."
      }
    ],
    "description": [
      "Porodični hotel s 12 smještajnih jedinica na četiri etaže, 400 metara od Starog mosta. Uz sobe tu su recepcija, restoran za doručak sa 30 mjesta, terasa s pogledom na Neretvu i parking za goste.",
      "Hotel se daje u zakup zajedno s opremom, namještajem i rješenjem o kategorizaciji, na najmanje pet godina. Prošle godine popunjenost je bila 71%."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-001508"
          },
          {
            "dt": "Naslov",
            "dd": "Mali porodični hotel s 12 soba u blizini Starog mosta"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Zakup"
          },
          {
            "dt": "Cijena",
            "dd": "9.500 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Vrsta objekta",
            "dd": "Mali porodični hotel"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Hercegovačko-neretvanski kanton"
          },
          {
            "dt": "Grad / općina",
            "dd": "Mostar"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Stari grad"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.3373° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "17.8150° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Površina objekta (m²)",
            "dd": "620 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2006."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "2021.",
            "phase2": true
          },
          {
            "dt": "Lift",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "900 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Pogled",
            "dd": "Rijeka, grad",
            "phase2": true
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          },
          {
            "dt": "Energetski razred",
            "dd": "C"
          },
          {
            "dt": "Energetski certifikat (status)",
            "dd": "Ima"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Centralno (kotlovnica na plin)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Broj parkirnih / garažnih mjesta",
            "dd": "10"
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Optika"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Video nadzor, alarm, recepcija 24h"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "Nije uz more"
          },
          {
            "dt": "Udaljenost od skijališta (m)",
            "dd": "Nema u blizini",
            "phase2": true
          },
          {
            "dt": "Udaljenost od aerodroma (km)",
            "dd": "7 km",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Stari most 400 m · Autobusna stanica 1,5 km · Aerodrom Mostar 7 km · Bolnica 1,8 km"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, rješenje o kategorizaciji, upotrebna dozvola (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          },
          {
            "dt": "Trajanje zakupa (god.)",
            "dd": "Najmanje 5 godina",
            "phase2": true
          },
          {
            "dt": "Zakupnina (mjesečno)",
            "dd": "9.500 KM",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Smještaj i poslovanje",
        "rows": [
          {
            "dt": "Broj smještajnih jedinica",
            "dd": "12"
          },
          {
            "dt": "Broj kreveta (kapacitet)",
            "dd": "28"
          },
          {
            "dt": "Kategorizacija (zvjezdice)",
            "dd": "3"
          },
          {
            "dt": "Licenca / rješenje o kategorizaciji",
            "dd": "Da"
          },
          {
            "dt": "Sezona poslovanja",
            "dd": "Cijela godina",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Luksuz i sadržaji",
        "rows": [
          {
            "dt": "Sadržaji",
            "dd": "Restoran, bar, parking, prevoz s aerodroma"
          },
          {
            "dt": "Struktura jedinica",
            "dd": "8 dvokrevetnih, 2 trokrevetne, 2 apartmana",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Dostupno odmah",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "36 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 68,
    "price": {
      "main": "9.500 KM/mj.",
      "sub": "Zakup poslovanja na najmanje 5 godina",
      "pin": "9.500 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me hotel. Mogu li dobiti financijske pokazatelje za posljednje dvije godine?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Stari most",
        "distance": "400 m"
      },
      {
        "label": "Autobusna stanica",
        "distance": "1,5 km"
      },
      {
        "label": "Aerodrom Mostar",
        "distance": "7 km"
      },
      {
        "label": "Bolnica",
        "distance": "1,8 km"
      }
    ],
    "mapArea": "Stari grad, Mostar",
    "mapLabels": [
      "Ulica Maršala Tita",
      "Neretva",
      "Stari grad"
    ],
    "directions": "Upute do hotela"
  },
  {
    "slug": "kv-2026-007344",
    "code": "KV-2026-007344",
    "cat": "investicione",
    "catLabel": "Investicione nekretnine",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Izdani dvosoban stan s ugovorom o najmu do 2028.",
    "location": "Koševsko brdo, Centar, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "trpez",
        "alt": "Dnevni boravak s blagovaonicom"
      },
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "kuhinja",
        "alt": "Kuhinja"
      },
      {
        "k": "spavaca",
        "alt": "Spavaća soba"
      }
    ],
    "photoCount": 10,
    "keyFacts": [
      {
        "icon": "area",
        "value": "54 m²",
        "sub": "dvosoban stan"
      },
      {
        "icon": "rooms",
        "value": "5,8%",
        "sub": "bruto prinos godišnje"
      },
      {
        "icon": "floor",
        "value": "S zakupcem",
        "sub": "ugovor do 06/2028."
      },
      {
        "icon": "year",
        "value": "1984.",
        "sub": "adaptirano 2020."
      }
    ],
    "description": [
      "Dvosoban stan na Koševskom brdu iznajmljen na dugoročni najam s ugovorom do juna 2028. Zakupac uredno plaća 960 KM mjesečno, što daje bruto prinos od 5,8% godišnje.",
      "Stan je adaptiran 2020. i namješten. Lokacija u blizini Kliničkog centra i fakulteta osigurava stabilnu potražnju za najmom."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-007344"
          },
          {
            "dt": "Naslov",
            "dd": "Izdani dvosoban stan s ugovorom o najmu do 2028."
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "198.000 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "3.667 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Vrsta investicije",
            "dd": "Izdani stan"
          },
          {
            "dt": "Osnovna vrsta nekretnine",
            "dd": "Stan"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Centar"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Koševsko brdo"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8705° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.4080° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Ukupna površina (m²)",
            "dd": "54 m²"
          },
          {
            "dt": "Broj jedinica u ponudi",
            "dd": "1"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "1984."
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Stanje nekretnine",
            "dd": "Renovirano"
          },
          {
            "dt": "Energetski razred",
            "dd": "D"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Klinički centar Koševo 700 m · Fakulteti 900 m · Autobusno stajalište 150 m · Supermarket 250 m"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, ugovor o najmu, tlocrt (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Način prodaje",
            "dd": "Izravna prodaja",
            "phase2": true
          },
          {
            "dt": "PDV na kupovinu",
            "dd": "Nije primjenjivo",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Investicija",
        "rows": [
          {
            "dt": "Očekivani bruto prinos (% godišnje)",
            "dd": "5,8%"
          },
          {
            "dt": "Godišnji prihod od najma",
            "dd": "11.520 KM"
          },
          {
            "dt": "Neto prinos nakon troškova (%)",
            "dd": "4,9%",
            "phase2": true
          },
          {
            "dt": "Godišnji troškovi (održavanje, porez, održavanje zgrade)",
            "dd": "1.790 KM",
            "phase2": true
          },
          {
            "dt": "Postojeći zakupac / najmoprimac",
            "dd": "Da"
          },
          {
            "dt": "Ugovor o zakupu traje do",
            "dd": "30.06.2028.",
            "phase2": true
          },
          {
            "dt": "Popunjenost / iskorištenost (%)",
            "dd": "100%",
            "phase2": true
          },
          {
            "dt": "Potrebno dodatno ulaganje",
            "dd": "Nije potrebno",
            "phase2": true
          },
          {
            "dt": "Minimalan iznos ulaganja",
            "dd": "198.000 KM (cijeli stan)",
            "phase2": true
          },
          {
            "dt": "Faza projekta",
            "dd": "Useljivo"
          },
          {
            "dt": "Investitor / razvojni partner",
            "dd": "Nije projekt u izgradnji",
            "phase2": true
          },
          {
            "dt": "Planirani završetak",
            "dd": "Završeno",
            "phase2": true
          },
          {
            "dt": "Potencijal razvoja / promjene namjene",
            "dd": "Nizak",
            "phase2": true
          },
          {
            "dt": "Napomena o rizicima",
            "dd": "Prijevremeni raskid ugovora o najmu; promjena tržišne najamnine nakon 2028.",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "10 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 69,
    "price": {
      "main": "198.000 KM",
      "sub": "3.667 KM/m²",
      "pin": "198.000 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me ova investicija. Mogu li vidjeti ugovor o najmu?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Klinički centar Koševo",
        "distance": "700 m"
      },
      {
        "label": "Fakulteti",
        "distance": "900 m"
      },
      {
        "label": "Autobusno stajalište",
        "distance": "150 m"
      },
      {
        "label": "Supermarket",
        "distance": "250 m"
      }
    ],
    "mapArea": "Koševsko brdo, Centar",
    "mapLabels": [
      "Koševo",
      "Park Betanija",
      "Koševsko brdo"
    ],
    "directions": "Upute do nekretnine"
  },
  {
    "slug": "kv-2026-000912",
    "code": "KV-2026-000912",
    "cat": "luksuzne",
    "catLabel": "Luksuzne nekretnine",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Vila s infinity bazenom i privatnim pristupom moru",
    "location": "Moluni, Neum",
    "crumbCity": "Neum",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "hero",
        "alt": "Dnevni boravak s pogledom na more"
      },
      {
        "k": "vrata",
        "alt": "Salon s izlazom na terasu"
      },
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "spavaca",
        "alt": "Glavna spavaća soba"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      }
    ],
    "photoCount": 48,
    "keyFacts": [
      {
        "icon": "area",
        "value": "420 m²",
        "sub": "parcela 1.800 m²"
      },
      {
        "icon": "rooms",
        "value": "5 spavaćih",
        "sub": "5 kupatilo"
      },
      {
        "icon": "floor",
        "value": "3 etaže",
        "sub": "lift u kući"
      },
      {
        "icon": "year",
        "value": "2021.",
        "sub": "arhitekt: [ime ureda]"
      }
    ],
    "description": [
      "Vila na tri etaže u prvom redu do mora, s infinity bazenom, privatnim pristupom plaži i vezom za brod. Dnevni prostor otvara se na terasu od 120 m² s pogledom na Pelješac.",
      "Pet spavaćih soba s kupatilima, wellness s saunom, vinski podrum i zasebna kuća za osoblje. Sustav pametne kuće upravlja rasvjetom, klimom i sigurnošću. Razgledanje isključivo uz najavu, preko ekskluzivnog zastupnika."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-000912"
          },
          {
            "dt": "Naslov",
            "dd": "Vila s infinity bazenom i privatnim pristupom moru"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "2.900.000 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "6.905 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Vrsta nekretnine",
            "dd": "Vila"
          },
          {
            "dt": "Osnovna kategorija (stan / kuća / ostalo)",
            "dd": "Kuća"
          },
          {
            "dt": "Diskretna prodaja – cijena samo na upit",
            "dd": "Ne"
          },
          {
            "dt": "Ekskluzivno zastupanje",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "5"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "5"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Hercegovačko-neretvanski kanton"
          },
          {
            "dt": "Grad / općina",
            "dd": "Neum"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Moluni"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "42.9255° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "17.6187° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Stambena površina (m²)",
            "dd": "420 m²"
          },
          {
            "dt": "Arhitekt / dizajner / enterijer",
            "dd": "[Arhitektonski ured]",
            "phase2": true
          },
          {
            "dt": "Broj etaža",
            "dd": "3",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2021."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "—",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "1.800 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da"
          },
          {
            "dt": "Energetski razred",
            "dd": "A+"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Toplinska pumpa"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "20 m",
            "phase2": true
          },
          {
            "dt": "Udaljenost od aerodroma (km)",
            "dd": "75 km (Dubrovnik)",
            "phase2": true
          },
          {
            "dt": "Razina privatnosti",
            "dd": "Ograđeno imanje",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, upotrebna dozvola, energetski certifikat (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Pogodno za kupovinu kreditom",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Luksuz i sadržaji",
        "rows": [
          {
            "dt": "Luksuzni sadržaji",
            "dd": "Infinity bazen, privatna plaža, vez za jahtu, spa i wellness, vinski podrum, lift u kući"
          },
          {
            "dt": "Pametna kuća (automatizacija)",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Sigurnosni paket",
            "dd": "Video nadzor, alarm, sef, ograda s kontrolom ulaza",
            "phase2": true
          },
          {
            "dt": "Prostor za osoblje / gostinjska kuća",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Usluge u kompleksu",
            "dd": "Čišćenje, marina servis",
            "phase2": true
          },
          {
            "dt": "Pogled",
            "dd": "More, otoci"
          },
          {
            "dt": "Namještenost",
            "dd": "Namješteno (dizajnerski)",
            "phase2": true
          },
          {
            "dt": "Garaža (broj vozila)",
            "dd": "3",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "48 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 73,
    "price": {
      "main": "2.900.000 KM",
      "sub": "6.905 KM/m²",
      "pin": "2.900.000 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me vila. Molim termin za privatno razgledanje.",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Plaža",
        "distance": "20 m"
      },
      {
        "label": "Centar Neuma",
        "distance": "2,5 km"
      },
      {
        "label": "Marina",
        "distance": "3 km"
      },
      {
        "label": "Aerodrom Dubrovnik",
        "distance": "75 km"
      }
    ],
    "mapArea": "Moluni, Neum",
    "mapLabels": [
      "Jadranska magistrala",
      "Privatna plaža",
      "Moluni"
    ],
    "directions": "Upute do vile"
  },
  {
    "slug": "kv-2026-000913",
    "code": "KV-2026-000913",
    "cat": "luksuzne",
    "catLabel": "Luksuzne nekretnine",
    "vrsta": "najam",
    "vrstaLabel": "Najam",
    "title": "Vila s infinity bazenom i privatnim pristupom moru",
    "location": "Moluni, Neum",
    "crumbCity": "Neum",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "hero",
        "alt": "Dnevni boravak s pogledom na more"
      },
      {
        "k": "vrata",
        "alt": "Salon s izlazom na terasu"
      },
      {
        "k": "glavna",
        "alt": "Dnevni boravak"
      },
      {
        "k": "spavaca",
        "alt": "Glavna spavaća soba"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      }
    ],
    "photoCount": 48,
    "keyFacts": [
      {
        "icon": "area",
        "value": "420 m²",
        "sub": "parcela 1.800 m²"
      },
      {
        "icon": "rooms",
        "value": "5 spavaćih",
        "sub": "5 kupatilo"
      },
      {
        "icon": "floor",
        "value": "3 etaže",
        "sub": "lift u kući"
      },
      {
        "icon": "year",
        "value": "2021.",
        "sub": "arhitekt: [ime ureda]"
      }
    ],
    "description": [
      "Vila na tri etaže u prvom redu do mora, s infinity bazenom, privatnim pristupom plaži i vezom za brod. Dnevni prostor otvara se na terasu od 120 m² s pogledom na Pelješac.",
      "Pet spavaćih soba s kupatilima, wellness s saunom, vinski podrum i zasebna kuća za osoblje. Sustav pametne kuće upravlja rasvjetom, klimom i sigurnošću. Razgledanje isključivo uz najavu, preko ekskluzivnog zastupnika."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-000912"
          },
          {
            "dt": "Naslov",
            "dd": "Vila s infinity bazenom i privatnim pristupom moru"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Najam"
          },
          {
            "dt": "Cijena",
            "dd": "12.000 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Vrsta nekretnine",
            "dd": "Vila"
          },
          {
            "dt": "Osnovna kategorija (stan / kuća / ostalo)",
            "dd": "Kuća"
          },
          {
            "dt": "Diskretna prodaja – cijena samo na upit",
            "dd": "Ne"
          },
          {
            "dt": "Ekskluzivno zastupanje",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj spavaćih soba",
            "dd": "5"
          },
          {
            "dt": "Broj kupatilo / WC",
            "dd": "5"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Hercegovačko-neretvanski kanton"
          },
          {
            "dt": "Grad / općina",
            "dd": "Neum"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Moluni"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "42.9255° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "17.6187° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Stambena površina (m²)",
            "dd": "420 m²"
          },
          {
            "dt": "Arhitekt / dizajner / enterijer",
            "dd": "[Arhitektonski ured]",
            "phase2": true
          },
          {
            "dt": "Broj etaža",
            "dd": "3",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Godina izgradnje",
            "dd": "2021."
          },
          {
            "dt": "Godina zadnje adaptacije",
            "dd": "—",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "1.800 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da"
          },
          {
            "dt": "Energetski razred",
            "dd": "A+"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Toplinska pumpa"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od mora (m)",
            "dd": "20 m",
            "phase2": true
          },
          {
            "dt": "Udaljenost od aerodroma (km)",
            "dd": "75 km (Dubrovnik)",
            "phase2": true
          },
          {
            "dt": "Razina privatnosti",
            "dd": "Ograđeno imanje",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, upotrebna dozvola, energetski certifikat (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Namjena najma",
            "dd": "Sezonski",
            "phase2": true
          },
          {
            "dt": "Min. trajanje najma (mj.)",
            "dd": "3 mjeseca",
            "phase2": true
          },
          {
            "dt": "Režije uključene",
            "dd": "Ne"
          }
        ],
        "open": true
      },
      {
        "title": "Luksuz i sadržaji",
        "rows": [
          {
            "dt": "Luksuzni sadržaji",
            "dd": "Infinity bazen, privatna plaža, vez za jahtu, spa i wellness, vinski podrum, lift u kući"
          },
          {
            "dt": "Pametna kuća (automatizacija)",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Sigurnosni paket",
            "dd": "Video nadzor, alarm, sef, ograda s kontrolom ulaza",
            "phase2": true
          },
          {
            "dt": "Prostor za osoblje / gostinjska kuća",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Usluge u kompleksu",
            "dd": "Čišćenje, marina servis",
            "phase2": true
          },
          {
            "dt": "Pogled",
            "dd": "More, otoci"
          },
          {
            "dt": "Namještenost",
            "dd": "Namješteno (dizajnerski)",
            "phase2": true
          },
          {
            "dt": "Garaža (broj vozila)",
            "dd": "3",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "48 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 69,
    "price": {
      "main": "12.000 KM/mj.",
      "sub": "Sezonski ili godišnji najam",
      "pin": "12.000 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me vila. Molim termin za privatno razgledanje.",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Plaža",
        "distance": "20 m"
      },
      {
        "label": "Centar Neuma",
        "distance": "2,5 km"
      },
      {
        "label": "Marina",
        "distance": "3 km"
      },
      {
        "label": "Aerodrom Dubrovnik",
        "distance": "75 km"
      }
    ],
    "mapArea": "Moluni, Neum",
    "mapLabels": [
      "Jadranska magistrala",
      "Privatna plaža",
      "Moluni"
    ],
    "directions": "Upute do vile"
  },
  {
    "slug": "kv-2026-008106",
    "code": "KV-2026-008106",
    "cat": "garaze",
    "catLabel": "Garaže",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Garažno mjesto u podzemnoj garaži, Grbavica",
    "location": "Grbavica, Novo Sarajevo, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "garaza",
        "alt": "Podzemna garaža"
      }
    ],
    "photoCount": 4,
    "keyFacts": [
      {
        "icon": "area",
        "value": "14 m²",
        "sub": "5,5 × 2,6 m"
      },
      {
        "icon": "rooms",
        "value": "1 vozilo",
        "sub": "garažno mjesto"
      },
      {
        "icon": "floor",
        "value": "Razina −2",
        "sub": "ulaz rampom"
      },
      {
        "icon": "year",
        "value": "2017.",
        "sub": "video nadzor, daljinski ulaz"
      }
    ],
    "description": [
      "Garažno mjesto u podzemnoj garaži stambeno-poslovne zgrade izgrađene 2017. Ulaz rampom uz daljinsko otvaranje vrata, video nadzor i rasvjeta sa senzorom pokreta.",
      "Mjesto je etažirano sa zasebnim vlasničkim listom. Na razini je punionica za električna vozila."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-008106"
          },
          {
            "dt": "Naslov",
            "dd": "Garažno mjesto u podzemnoj garaži, Grbavica"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "32.000 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "2.286 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Vrsta",
            "dd": "Garažno mjesto u podzemnoj garaži"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Novo Sarajevo"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Grbavica"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Grbavička"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8526° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3989° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Površina (m²)",
            "dd": "14 m²"
          },
          {
            "dt": "Broj vozila / mjesta",
            "dd": "1"
          },
          {
            "dt": "Dimenzije (dužina x širina, m)",
            "dd": "5,5 × 2,6 m",
            "phase2": true
          },
          {
            "dt": "Visina ulaza (m)",
            "dd": "2,2 m",
            "phase2": true
          },
          {
            "dt": "Širina ulaza (m)",
            "dd": "3,0 m",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Razina / etaža",
            "dd": "−2",
            "phase2": true
          },
          {
            "dt": "Način pristupa",
            "dd": "Rampa",
            "phase2": true
          },
          {
            "dt": "Godina izgradnje",
            "dd": "2017."
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Daljinski / automatski ulaz",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Video nadzor",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da (zajednička na razini)"
          },
          {
            "dt": "Struja / voda u garaži",
            "dd": "Rasvjeta",
            "phase2": true
          },
          {
            "dt": "Prostor za radionicu / skladištenje",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Pristup 24/7",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od centra / ulaza u zgradu (m)",
            "dd": "15 m do ulaza u zgradu",
            "phase2": true
          },
          {
            "dt": "Zona / blizina javnog prevoza",
            "dd": "Zona 1, tramvaj 200 m",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt garaže (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Zaseban vlasnički list / etažirano",
            "dd": "Da"
          },
          {
            "dt": "Održavanje zgrade (mjesečno)",
            "dd": "8 KM mjesečno",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "4 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 67,
    "price": {
      "main": "32.000 KM",
      "sub": "2.286 KM/m²",
      "pin": "32.000 KM"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me garažno mjesto. Je li još dostupno?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Tramvajsko stajalište",
        "distance": "200 m"
      },
      {
        "label": "Ulaz u zgradu",
        "distance": "15 m"
      },
      {
        "label": "Trgovački centar",
        "distance": "600 m"
      }
    ],
    "mapArea": "Grbavica, Novo Sarajevo",
    "mapLabels": [
      "Grbavička",
      "Miljacka",
      "Grbavica"
    ],
    "directions": "Upute do garaže"
  },
  {
    "slug": "kv-2026-008107",
    "code": "KV-2026-008107",
    "cat": "garaze",
    "catLabel": "Garaže",
    "vrsta": "najam",
    "vrstaLabel": "Najam",
    "title": "Garažno mjesto u podzemnoj garaži, Grbavica",
    "location": "Grbavica, Novo Sarajevo, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "garaza",
        "alt": "Podzemna garaža"
      }
    ],
    "photoCount": 4,
    "keyFacts": [
      {
        "icon": "area",
        "value": "14 m²",
        "sub": "5,5 × 2,6 m"
      },
      {
        "icon": "rooms",
        "value": "1 vozilo",
        "sub": "garažno mjesto"
      },
      {
        "icon": "floor",
        "value": "Razina −2",
        "sub": "ulaz rampom"
      },
      {
        "icon": "year",
        "value": "2017.",
        "sub": "video nadzor, daljinski ulaz"
      }
    ],
    "description": [
      "Garažno mjesto u podzemnoj garaži stambeno-poslovne zgrade izgrađene 2017. Ulaz rampom uz daljinsko otvaranje vrata, video nadzor i rasvjeta sa senzorom pokreta.",
      "Mjesto je etažirano sa zasebnim vlasničkim listom. Na razini je punionica za električna vozila."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-008106"
          },
          {
            "dt": "Naslov",
            "dd": "Garažno mjesto u podzemnoj garaži, Grbavica"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Najam"
          },
          {
            "dt": "Cijena",
            "dd": "120 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Vrsta",
            "dd": "Garažno mjesto u podzemnoj garaži"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Novo Sarajevo"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Grbavica"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Grbavička"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8526° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.3989° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Površina (m²)",
            "dd": "14 m²"
          },
          {
            "dt": "Broj vozila / mjesta",
            "dd": "1"
          },
          {
            "dt": "Dimenzije (dužina x širina, m)",
            "dd": "5,5 × 2,6 m",
            "phase2": true
          },
          {
            "dt": "Visina ulaza (m)",
            "dd": "2,2 m",
            "phase2": true
          },
          {
            "dt": "Širina ulaza (m)",
            "dd": "3,0 m",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Razina / etaža",
            "dd": "−2",
            "phase2": true
          },
          {
            "dt": "Način pristupa",
            "dd": "Rampa",
            "phase2": true
          },
          {
            "dt": "Godina izgradnje",
            "dd": "2017."
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Daljinski / automatski ulaz",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Video nadzor",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Punionica za električna vozila",
            "dd": "Da (zajednička na razini)"
          },
          {
            "dt": "Struja / voda u garaži",
            "dd": "Rasvjeta",
            "phase2": true
          },
          {
            "dt": "Prostor za radionicu / skladištenje",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Pristup 24/7",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Stanje nekretnine",
            "dd": "Dobro stanje"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od centra / ulaza u zgradu (m)",
            "dd": "15 m do ulaza u zgradu",
            "phase2": true
          },
          {
            "dt": "Zona / blizina javnog prevoza",
            "dd": "Zona 1, tramvaj 200 m",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, tlocrt garaže (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          },
          {
            "dt": "Održavanje zgrade (mjesečno)",
            "dd": "8 KM mjesečno",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Mjesečni najam",
            "dd": "120 KM"
          },
          {
            "dt": "Kaucija / polog",
            "dd": "120 KM",
            "phase2": true
          },
          {
            "dt": "Min. trajanje najma (mj.)",
            "dd": "6 mjeseci",
            "phase2": true
          },
          {
            "dt": "Dnevni / sezonski najam",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "4 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 64,
    "price": {
      "main": "120 KM/mj.",
      "sub": "Kaucija 120 KM · najmanje 6 mjeseci",
      "pin": "120 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me garažno mjesto. Je li još dostupno?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Tramvajsko stajalište",
        "distance": "200 m"
      },
      {
        "label": "Ulaz u zgradu",
        "distance": "15 m"
      },
      {
        "label": "Trgovački centar",
        "distance": "600 m"
      }
    ],
    "mapArea": "Grbavica, Novo Sarajevo",
    "mapLabels": [
      "Grbavička",
      "Miljacka",
      "Grbavica"
    ],
    "directions": "Upute do garaže"
  },
  {
    "slug": "kv-2026-009457",
    "code": "KV-2026-009457",
    "cat": "sobe",
    "catLabel": "Sobe",
    "vrsta": "najam",
    "vrstaLabel": "Najam",
    "title": "Namještena soba u trosobnom stanu, 10 minuta od Kampusa",
    "location": "Marijin Dvor, Centar, Sarajevo",
    "crumbCity": "Sarajevo",
    "badges": [
      "Privatna osoba"
    ],
    "photos": [
      {
        "k": "spavaca",
        "alt": "Soba"
      },
      {
        "k": "kuhinja",
        "alt": "Zajednička kuhinja"
      },
      {
        "k": "kupaonica",
        "alt": "Kupatilo"
      },
      {
        "k": "glavna",
        "alt": "Zajednički dnevni boravak"
      }
    ],
    "photoCount": 9,
    "keyFacts": [
      {
        "icon": "area",
        "value": "14 m²",
        "sub": "jednokrevetna soba"
      },
      {
        "icon": "rooms",
        "value": "2 cimera",
        "sub": "mješovito"
      },
      {
        "icon": "floor",
        "value": "3. sprat",
        "sub": "s liftom"
      },
      {
        "icon": "year",
        "value": "380 KM",
        "sub": "režije uključene"
      }
    ],
    "description": [
      "Namještena jednokrevetna soba u trosobnom stanu koji dijele tri studenta. Soba ima krevet, ormar, radni stol i balkon; kuhinja, kupatilo i dnevni boravak su zajednički.",
      "Režije i internet su uključeni u cijenu, a zajedničke prostorije čiste se jednom sedmično. Kampus Univerziteta je 10 minuta pješice."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-009457"
          },
          {
            "dt": "Naslov",
            "dd": "Namještena soba u trosobnom stanu, 10 minuta od Kampusa"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Najam"
          },
          {
            "dt": "Cijena",
            "dd": "380 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Vrsta sobe",
            "dd": "Jednokrevetna"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Sarajevo – Centar"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Marijin Dvor"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Oglašivač nije prikazao"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8573° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.4005° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Površina sobe (m²)",
            "dd": "14 m²"
          },
          {
            "dt": "Broj kreveta u sobi",
            "dd": "1"
          },
          {
            "dt": "Kupatilo",
            "dd": "Zajednička"
          },
          {
            "dt": "Pristup kuhinji",
            "dd": "Da"
          },
          {
            "dt": "Broj ostalih stanara",
            "dd": "2"
          },
          {
            "dt": "Stanari u stanu",
            "dd": "Mješovito"
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Smještaj u",
            "dd": "Stan",
            "phase2": true
          },
          {
            "dt": "Sprat",
            "dd": "3"
          },
          {
            "dt": "Lift",
            "dd": "Da"
          },
          {
            "dt": "Godina izgradnje",
            "dd": "1979."
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Oprema sobe",
            "dd": "Krevet, ormar, radni stol, balkon"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Ne"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Centralno (gradsko)"
          },
          {
            "dt": "Veš-mašina / uređaji u zajedničkom korištenju",
            "dd": "Veš-mašina, mašina za suđe, mikrovalna",
            "phase2": true
          },
          {
            "dt": "Čišćenje zajedničkih prostorija uključeno",
            "dd": "Da",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Dodatni prostori",
        "rows": [
          {
            "dt": "Balkon",
            "dd": "Da"
          },
          {
            "dt": "Parking / garaža",
            "dd": "Nema"
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Internet",
            "dd": "Optika"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Udaljenost od fakulteta (m)",
            "dd": "800 m"
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Kampus Univerziteta 800 m · Tramvajsko stajalište 200 m · Supermarket 150 m · Teretana 400 m"
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "Ugovor o najmu sobe (predložak, PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Bez provizije"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "—"
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Mjesečna najamnina",
            "dd": "380 KM"
          },
          {
            "dt": "Režije uključene",
            "dd": "Da"
          },
          {
            "dt": "Kaucija / polog",
            "dd": "380 KM",
            "phase2": true
          },
          {
            "dt": "Min. trajanje najma (mj.)",
            "dd": "5 mjeseci (semestar)",
            "phase2": true
          },
          {
            "dt": "Prijava prebivališta moguća",
            "dd": "Moguća"
          },
          {
            "dt": "Kućni ljubimci dopušteni",
            "dd": "Ne"
          },
          {
            "dt": "Pušenje dopušteno",
            "dd": "Ne"
          },
          {
            "dt": "Posjete dopuštene",
            "dd": "Da, uz dogovor s cimerima",
            "phase2": true
          },
          {
            "dt": "Namijenjeno",
            "dd": "Studenti, zaposleni"
          },
          {
            "dt": "Preferirani stanar",
            "dd": "Svejedno",
            "phase2": true
          },
          {
            "dt": "Najranije useljenje",
            "dd": "01.11.2026."
          },
          {
            "dt": "Kratkoročni najam (do 3 mj.)",
            "dd": "Ne",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "9 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Privatna osoba"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Ime vlasnika]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "Nema (privatni oglas)"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 61 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail vlasnika]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "412 pregleda · 17 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 72,
    "price": {
      "main": "380 KM/mj.",
      "sub": "Režije i internet uključeni · kaucija 380 KM",
      "pin": "380 KM/mj."
    },
    "advertiser": {
      "name": "[Ime vlasnika]",
      "role": "Privatna osoba",
      "phone": "+387 61 000 000",
      "private": true
    },
    "inquiry": "Poštovani, zanima me soba. Je li još slobodna od 1. 11.?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Kampus Univerziteta",
        "distance": "800 m"
      },
      {
        "label": "Tramvajsko stajalište",
        "distance": "200 m"
      },
      {
        "label": "Supermarket",
        "distance": "150 m"
      },
      {
        "label": "Teretana",
        "distance": "400 m"
      }
    ],
    "mapArea": "Marijin Dvor, Centar",
    "mapLabels": [
      "Zmaja od Bosne",
      "Kampus Univerziteta",
      "Marijin Dvor"
    ],
    "directions": "Upute do stana"
  },
  {
    "slug": "kv-2026-004102",
    "code": "KV-2026-004102",
    "cat": "ostalo",
    "catLabel": "Ostalo",
    "vrsta": "prodaja",
    "vrstaLabel": "Prodaja",
    "title": "Bivša seoska škola na parceli od 2.400 m²",
    "location": "Rakovica, Ilidža",
    "crumbCity": "Ilidža",
    "badges": [
      "Sniženo −12%",
      "Agencija",
      "Cijena pregovarljiva"
    ],
    "photos": [
      {
        "k": "poslovni",
        "alt": "Zgrada škole"
      }
    ],
    "photoCount": 11,
    "keyFacts": [
      {
        "icon": "area",
        "value": "260 m²",
        "sub": "parcela 2.400 m²"
      },
      {
        "icon": "rooms",
        "value": "Škola",
        "sub": "moguća promjena namjene"
      },
      {
        "icon": "floor",
        "value": "2 objekta",
        "sub": "škola i pomoćni objekt"
      },
      {
        "icon": "year",
        "value": "1958.",
        "sub": "krov obnovljen 2018."
      }
    ],
    "description": [
      "Zgrada bivše seoske škole iz 1958. godine s četiri učionice i zbornicom, na ravnoj parceli od 2.400 m². Uz školu je pomoćni objekt od 40 m². Krov je obnovljen 2018., ostatak objekta treba renovaciju.",
      "Prostornim planom moguća je promjena namjene u stambeni, turistički ili poslovni objekt. Struja i vodovod su priključeni, a regionalna cesta prolazi uz parcelu."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-004102"
          },
          {
            "dt": "Naslov",
            "dd": "Bivša seoska škola na parceli od 2.400 m²"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Prodaja"
          },
          {
            "dt": "Cijena",
            "dd": "145.000 KM"
          },
          {
            "dt": "Cijena po m²",
            "dd": "558 KM/m²"
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "165.000 KM",
            "phase2": true
          },
          {
            "dt": "Cijena pregovarljiva",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Vrsta nekretnine",
            "dd": "Stara škola / crkva"
          },
          {
            "dt": "Opis vrste (ako je \"ostalo\")",
            "dd": "Bivša područna osnovna škola"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Ilidža"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Rakovica"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Uz regionalnu cestu"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8008° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.2475° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Korisna površina (m²)",
            "dd": "260 m²"
          },
          {
            "dt": "Broj objekata na čestici",
            "dd": "2",
            "phase2": true
          },
          {
            "dt": "Trenutna namjena",
            "dd": "Neiskorišten (bivša škola)",
            "phase2": true
          },
          {
            "dt": "Moguća namjena",
            "dd": "Stanovanje, turizam, poslovni",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Sprat",
            "dd": "Prizemlje i sprat"
          },
          {
            "dt": "Godina izgradnje",
            "dd": "1958."
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "2.400 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Stanje nekretnine",
            "dd": "Za renoviranje"
          },
          {
            "dt": "Konstrukcija",
            "dd": "Zidana",
            "phase2": true
          },
          {
            "dt": "Stanje krova",
            "dd": "Novo (2018.)",
            "phase2": true
          },
          {
            "dt": "Energetski razred",
            "dd": "G"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Nema (bilo na drva)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Ne"
          },
          {
            "dt": "Pogled",
            "dd": "Zelenilo, planina",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Priključci",
            "dd": "Struja, gradski vodovod, septička jama"
          },
          {
            "dt": "Internet",
            "dd": "Nema"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Nema"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Pristupni put",
            "dd": "Asfalt",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Regionalna cesta 20 m · Autobusno stajalište 250 m · Trgovina 1,1 km · Centar Ilidže 9 km"
          },
          {
            "dt": "Udaljenost od centra (km)",
            "dd": "9 km",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Uknjiženost (vlasnički list)",
            "dd": "Uknjiženo"
          },
          {
            "dt": "Teret na nekretnini (hipoteka)",
            "dd": "Bez tereta",
            "phase2": true
          },
          {
            "dt": "Vrsta vlasništva",
            "dd": "Cjelokupno vlasništvo (1/1)",
            "phase2": true
          },
          {
            "dt": "Legalizirano / ima dozvole",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, posjedovni list, izvod iz prostornog plana (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Postotak od cijene"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "3% cijene"
          },
          {
            "dt": "Zaštićeno kulturno dobro",
            "dd": "Ne",
            "phase2": true
          },
          {
            "dt": "Način prodaje",
            "dd": "Javni natječaj",
            "phase2": true
          },
          {
            "dt": "Pogodno za kupovinu kreditom",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "11 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 72,
    "price": {
      "main": "145.000 KM",
      "sub": "558 KM/m²",
      "pin": "145.000 KM",
      "old": "165.000 KM",
      "discount": "−12%"
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me objekt škole. Mogu li dobiti informaciju o promjeni namjene?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Regionalna cesta",
        "distance": "20 m"
      },
      {
        "label": "Autobusno stajalište",
        "distance": "250 m"
      },
      {
        "label": "Trgovina",
        "distance": "1,1 km"
      },
      {
        "label": "Centar Ilidže",
        "distance": "9 km"
      }
    ],
    "mapArea": "Rakovica, Ilidža",
    "mapLabels": [
      "Regionalna cesta",
      "Livada",
      "Rakovica"
    ],
    "directions": "Upute do objekta"
  },
  {
    "slug": "kv-2026-004103",
    "code": "KV-2026-004103",
    "cat": "ostalo",
    "catLabel": "Ostalo",
    "vrsta": "najam",
    "vrstaLabel": "Najam",
    "title": "Bivša seoska škola na parceli od 2.400 m²",
    "location": "Rakovica, Ilidža",
    "crumbCity": "Ilidža",
    "badges": [
      "Agencija"
    ],
    "photos": [
      {
        "k": "poslovni",
        "alt": "Zgrada škole"
      }
    ],
    "photoCount": 11,
    "keyFacts": [
      {
        "icon": "area",
        "value": "260 m²",
        "sub": "parcela 2.400 m²"
      },
      {
        "icon": "rooms",
        "value": "Škola",
        "sub": "moguća promjena namjene"
      },
      {
        "icon": "floor",
        "value": "2 objekta",
        "sub": "škola i pomoćni objekt"
      },
      {
        "icon": "year",
        "value": "1958.",
        "sub": "krov obnovljen 2018."
      }
    ],
    "description": [
      "Zgrada bivše seoske škole iz 1958. godine s četiri učionice i zbornicom, na ravnoj parceli od 2.400 m². Uz školu je pomoćni objekt od 40 m². Krov je obnovljen 2018., ostatak objekta treba renovaciju.",
      "Prostornim planom moguća je promjena namjene u stambeni, turistički ili poslovni objekt. Struja i vodovod su priključeni, a regionalna cesta prolazi uz parcelu."
    ],
    "groups": [
      {
        "title": "Osnovno",
        "rows": [
          {
            "dt": "Šifra oglasa",
            "dd": "KV-2026-004102"
          },
          {
            "dt": "Naslov",
            "dd": "Bivša seoska škola na parceli od 2.400 m²"
          },
          {
            "dt": "Vrsta oglasa",
            "dd": "Najam"
          },
          {
            "dt": "Cijena",
            "dd": "600 KM/mj."
          },
          {
            "dt": "Valuta",
            "dd": "KM (BAM)"
          },
          {
            "dt": "Cijena na upit / po dogovoru",
            "dd": "Ne"
          },
          {
            "dt": "Prethodna cijena (prije sniženja)",
            "dd": "Nema promjene cijene",
            "phase2": true
          },
          {
            "dt": "Vrsta nekretnine",
            "dd": "Stara škola / crkva"
          },
          {
            "dt": "Opis vrste (ako je \"ostalo\")",
            "dd": "Bivša područna osnovna škola"
          }
        ],
        "open": true
      },
      {
        "title": "Lokacija",
        "rows": [
          {
            "dt": "Država",
            "dd": "Bosna i Hercegovina"
          },
          {
            "dt": "Županija / Kanton / Entitet",
            "dd": "Kanton Sarajevo"
          },
          {
            "dt": "Grad / općina",
            "dd": "Ilidža"
          },
          {
            "dt": "Naselje / kvart",
            "dd": "Rakovica"
          },
          {
            "dt": "Ulica i broj",
            "dd": "Uz regionalnu cestu"
          },
          {
            "dt": "Geografska širina",
            "dd": "43.8008° N"
          },
          {
            "dt": "Geografska dužina",
            "dd": "18.2475° E"
          },
          {
            "dt": "Prikaz lokacije na mapi",
            "dd": "Približna"
          }
        ],
        "open": true
      },
      {
        "title": "Objekt i prostor",
        "rows": [
          {
            "dt": "Korisna površina (m²)",
            "dd": "260 m²"
          },
          {
            "dt": "Broj objekata na čestici",
            "dd": "2",
            "phase2": true
          },
          {
            "dt": "Trenutna namjena",
            "dd": "Neiskorišten (bivša škola)",
            "phase2": true
          },
          {
            "dt": "Moguća namjena",
            "dd": "Stanovanje, turizam, poslovni",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Zgrada",
        "rows": [
          {
            "dt": "Sprat",
            "dd": "Prizemlje i sprat"
          },
          {
            "dt": "Godina izgradnje",
            "dd": "1958."
          }
        ],
        "open": true
      },
      {
        "title": "Parcela i zemljište",
        "rows": [
          {
            "dt": "Površina parcele (m²)",
            "dd": "2.400 m²"
          }
        ],
        "open": true
      },
      {
        "title": "Stanje i oprema",
        "rows": [
          {
            "dt": "Stanje nekretnine",
            "dd": "Za renoviranje"
          },
          {
            "dt": "Konstrukcija",
            "dd": "Zidana",
            "phase2": true
          },
          {
            "dt": "Stanje krova",
            "dd": "Novo (2018.)",
            "phase2": true
          },
          {
            "dt": "Energetski razred",
            "dd": "G"
          },
          {
            "dt": "Vrsta grijanja",
            "dd": "Nema (bilo na drva)"
          },
          {
            "dt": "Klima uređaj",
            "dd": "Ne"
          },
          {
            "dt": "Pogled",
            "dd": "Zelenilo, planina",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Priključci i sigurnost",
        "rows": [
          {
            "dt": "Priključci",
            "dd": "Struja, gradski vodovod, septička jama"
          },
          {
            "dt": "Internet",
            "dd": "Nema"
          },
          {
            "dt": "Sigurnosne značajke",
            "dd": "Nema"
          }
        ],
        "open": true
      },
      {
        "title": "Okolina",
        "rows": [
          {
            "dt": "Pristupni put",
            "dd": "Asfalt",
            "phase2": true
          },
          {
            "dt": "Blizina sadržaja (udaljenost u m)",
            "dd": "Regionalna cesta 20 m · Autobusno stajalište 250 m · Trgovina 1,1 km · Centar Ilidže 9 km"
          },
          {
            "dt": "Udaljenost od centra (km)",
            "dd": "9 km",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Pravno i financijsko",
        "rows": [
          {
            "dt": "Dokumenti (PDF)",
            "dd": "ZK izvadak, posjedovni list, izvod iz prostornog plana (PDF)",
            "phase2": true
          },
          {
            "dt": "Provizija agencije",
            "dd": "Fiksni iznos"
          },
          {
            "dt": "Iznos provizije (% cijene ili iznos)",
            "dd": "50% mjesečne najamnine"
          }
        ],
        "open": true
      },
      {
        "title": "Najam",
        "rows": [
          {
            "dt": "Režije (mjesečno)",
            "dd": "Oko 40 KM mjesečno",
            "phase2": true
          },
          {
            "dt": "Režije uključene",
            "dd": "Ne"
          },
          {
            "dt": "Kaucija / polog",
            "dd": "1.200 KM",
            "phase2": true
          },
          {
            "dt": "Kućni ljubimci dopušteni",
            "dd": "Dopušteni"
          },
          {
            "dt": "Min. trajanje najma (mj.)",
            "dd": "36 mjeseci",
            "phase2": true
          },
          {
            "dt": "Pušenje dopušteno",
            "dd": "Ne"
          },
          {
            "dt": "Prijava prebivališta moguća",
            "dd": "Moguća"
          }
        ],
        "open": true
      },
      {
        "title": "Dostupnost",
        "rows": [
          {
            "dt": "Useljivo od",
            "dd": "Odmah"
          },
          {
            "dt": "Dostupno odmah",
            "dd": "Da"
          }
        ],
        "open": true
      },
      {
        "title": "Opis i mediji",
        "rows": [
          {
            "dt": "Opis",
            "dd": "Vidi opis oglasa"
          },
          {
            "dt": "Fotografije",
            "dd": "11 fotografija"
          },
          {
            "dt": "Video / virtualna šetnja",
            "dd": "Video obilazak",
            "phase2": true
          },
          {
            "dt": "360° / dron",
            "dd": "Virtualna šetnja 360°",
            "phase2": true
          },
          {
            "dt": "Tlocrt / skica",
            "dd": "Tlocrt (PDF)",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Oglašivač",
        "rows": [
          {
            "dt": "Tip oglašivača",
            "dd": "Agencija"
          },
          {
            "dt": "Naziv oglašivača / agencije",
            "dd": "[Naziv agencije]"
          },
          {
            "dt": "Agent (ime i profil)",
            "dd": "[Ime i prezime agenta]"
          },
          {
            "dt": "Kontakt telefon",
            "dd": "+387 33 000 000"
          },
          {
            "dt": "WhatsApp / Viber",
            "dd": "+387 61 000 000",
            "phase2": true
          },
          {
            "dt": "Kontakt e-mail",
            "dd": "[e-mail agencije]"
          }
        ],
        "open": true
      },
      {
        "title": "Status i meta",
        "rows": [
          {
            "dt": "Datum objave",
            "dd": "02.10.2026."
          },
          {
            "dt": "Datum ažuriranja",
            "dd": "09.10.2026."
          },
          {
            "dt": "Status oglasa",
            "dd": "Aktivan"
          },
          {
            "dt": "Izdvojeni / premium oglas",
            "dd": "Ne"
          },
          {
            "dt": "Verificiran oglašivač / oglas",
            "dd": "Da",
            "phase2": true
          },
          {
            "dt": "Broj pregleda i upita",
            "dd": "1.284 pregleda · 23 upita",
            "phase2": true
          },
          {
            "dt": "Jezik oglasa",
            "dd": "Bosanski",
            "phase2": true
          },
          {
            "dt": "Šifra oglasa u sustavu agencije",
            "dd": "[Šifra u sustavu agencije]",
            "phase2": true
          }
        ],
        "open": true
      },
      {
        "title": "Funkcije platforme",
        "rows": [
          {
            "dt": "Spremi pretragu i obavijesti",
            "dd": "Obavijesti e-mailom za slične oglase"
          },
          {
            "dt": "Spremi oglas / usporedi oglase",
            "dd": "Spremi u favorite i usporedi"
          }
        ],
        "open": true
      }
    ],
    "attrCount": 70,
    "price": {
      "main": "600 KM/mj.",
      "sub": "Zakup najmanje 3 godine",
      "pin": "600 KM/mj."
    },
    "advertiser": {
      "name": "[Naziv agencije]",
      "role": "Agencija · verificiran oglašivač",
      "phone": "+387 33 000 000",
      "private": false
    },
    "inquiry": "Poštovani, zanima me objekt škole. Mogu li dobiti informaciju o promjeni namjene?",
    "published": "02.10.2026.",
    "updated": "09.10.2026.",
    "nearby": [
      {
        "label": "Regionalna cesta",
        "distance": "20 m"
      },
      {
        "label": "Autobusno stajalište",
        "distance": "250 m"
      },
      {
        "label": "Trgovina",
        "distance": "1,1 km"
      },
      {
        "label": "Centar Ilidže",
        "distance": "9 km"
      }
    ],
    "mapArea": "Rakovica, Ilidža",
    "mapLabels": [
      "Regionalna cesta",
      "Livada",
      "Rakovica"
    ],
    "directions": "Upute do objekta"
  }
];
