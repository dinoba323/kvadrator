// Generisano skriptom docs/generator/home2/build_ts.py — ne uređivati ručno.
// Sadržaj nove početne stranice: kategorije s bojama i ikonama, izdvojeni oglasi, rubrike.
import type { CategoryId } from "./categories";
import type { PhotoKey } from "./photos";

export type CatColors = { l: string; r: string; d: string; t: string };
export type Home2Cat = { id: CategoryId; label: string; sub: string; colors: CatColors; slug: string };
export type Home2Featured = { cat: CategoryId; catLabel: string; vrsta: string; tx: "prodaja" | "najam"; title: string; loc: string; price: string; facts: string; photo: PhotoKey; slug: string };
export type Home2Icon = { vb: string; polys: { fill: string; points: string }[] };

type Home2Data = {
  cats: Home2Cat[];
  featured: Home2Featured[];
  rows: { cat: CategoryId; label: string; cards: { photo: PhotoKey; title: string; loc: string; price: string; facts: string; vrsta: string; slug: string }[] }[];
  tv: { photo: PhotoKey; dur: string; tag: string; title: string }[];
  novogradnja: { photo: PhotoKey; title: string; facts: string; status: string; date: string }[];
  montazne: { icon: CategoryId; name: string; facts: string; price: string; note: string }[];
  aukcije: { photo: PhotoKey; kind: string; title: string; start: string; date: string }[];
  znanje: { cat: CategoryId; kicker: string; title: string; text: string }[];
  regije: { country: string; cities: string[] }[];
  examples: string[];
  icons: Record<CategoryId, Home2Icon>;
};

export const HOME2: Home2Data = {
 "cats": [
  {
   "id": "stanovi",
   "label": "Stanovi",
   "sub": "Od garsonijere do penthousea",
   "colors": {
    "l": "#7CC4EA",
    "r": "#3399CC",
    "d": "#1D5F8C",
    "t": "#E4F2FA"
   },
   "slug": "kv-2026-004817"
  },
  {
   "id": "kuce",
   "label": "Kuće",
   "sub": "Samostojeće, u nizu, montažne",
   "colors": {
    "l": "#FFC07A",
    "r": "#F28C38",
    "d": "#A8521A",
    "t": "#FEF0E2"
   },
   "slug": "kv-2026-005132"
  },
  {
   "id": "zemljista",
   "label": "Zemljišta",
   "sub": "Građevinska i poljoprivredna",
   "colors": {
    "l": "#B7DB95",
    "r": "#7BB062",
    "d": "#3F7A3A",
    "t": "#EDF6E5"
   },
   "slug": "kv-2026-003390"
  },
  {
   "id": "odmor",
   "label": "Za odmor",
   "sub": "Vikendice, brvnare, apartmani",
   "colors": {
    "l": "#8EDDD3",
    "r": "#2FB3A6",
    "d": "#13756C",
    "t": "#E0F5F2"
   },
   "slug": "kv-2026-006021"
  },
  {
   "id": "poslovni",
   "label": "Poslovni prostori",
   "sub": "Uredi, lokali, hale",
   "colors": {
    "l": "#A9B5F2",
    "r": "#5B6FD8",
    "d": "#2E3C8F",
    "t": "#E9ECFC"
   },
   "slug": "kv-2026-002741"
  },
  {
   "id": "turisticki",
   "label": "Turistički smještaj",
   "sub": "Hoteli, pansioni, kampovi",
   "colors": {
    "l": "#FBA99C",
    "r": "#EF6F5E",
    "d": "#A23A2C",
    "t": "#FDE8E4"
   },
   "slug": "kv-2026-001508"
  },
  {
   "id": "investicione",
   "label": "Investicije i projekti",
   "sub": "S najmom i projekti",
   "colors": {
    "l": "#CDB1EA",
    "r": "#9B6BC9",
    "d": "#5B3485",
    "t": "#F2EAFA"
   },
   "slug": "kv-2026-007344"
  },
  {
   "id": "luksuzne",
   "label": "Luksuzne nekretnine",
   "sub": "Vile i penthousei",
   "colors": {
    "l": "#F2D57A",
    "r": "#D4A72C",
    "d": "#7D5E0A",
    "t": "#FAF2D9"
   },
   "slug": "kv-2026-000912"
  },
  {
   "id": "garaze",
   "label": "Garaže",
   "sub": "Garaže i parking mjesta",
   "colors": {
    "l": "#AFC0CD",
    "r": "#6E8597",
    "d": "#36495A",
    "t": "#EBF0F4"
   },
   "slug": "kv-2026-008106"
  },
  {
   "id": "sobe",
   "label": "Sobe",
   "sub": "Za studente i cimere",
   "colors": {
    "l": "#F6A9C7",
    "r": "#E46F9C",
    "d": "#9A2E5B",
    "t": "#FCE8F0"
   },
   "slug": "kv-2026-009457"
  },
  {
   "id": "ostalo",
   "label": "Ostalo",
   "sub": "Sve što ne staje u kalup",
   "colors": {
    "l": "#8FB7D6",
    "r": "#3D6E99",
    "d": "#003366",
    "t": "#E6EEF6"
   },
   "slug": "kv-2026-004102"
  }
 ],
 "featured": [
  {
   "cat": "stanovi",
   "catLabel": "Stanovi",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Trosoban stan s balkonom i garažnim mjestom",
   "loc": "Hrasno, Novo Sarajevo",
   "price": "289.000 KM",
   "facts": "78 m², 3 sobe, 4. sprat",
   "photo": "stan-boravak",
   "slug": "kv-2026-004817"
  },
  {
   "cat": "odmor",
   "catLabel": "Za odmor",
   "vrsta": "Najam po noći",
   "tx": "najam",
   "title": "Brvnara s jacuzzijem 300 m od ski-staze",
   "loc": "Jahorina – Poljice, Pale",
   "price": "240 KM/noć",
   "facts": "85 m², 2 spavaće, 2 etaže",
   "photo": "spavaca",
   "slug": "kv-2026-006022"
  },
  {
   "cat": "luksuzne",
   "catLabel": "Luksuzne",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Vila s infinity bazenom i privatnim pristupom moru",
   "loc": "Moluni, Neum",
   "price": "2.900.000 KM",
   "facts": "420 m², 5 spavaćih, 3 etaže",
   "photo": "plaza",
   "slug": "kv-2026-000912"
  },
  {
   "cat": "sobe",
   "catLabel": "Sobe",
   "vrsta": "Najam",
   "tx": "najam",
   "title": "Namještena soba u trosobnom stanu, 10 minuta od Kampusa",
   "loc": "Marijin Dvor, Centar",
   "price": "380 KM/mj.",
   "facts": "14 m², 2 cimera, 3. sprat",
   "photo": "soba",
   "slug": "kv-2026-009457"
  },
  {
   "cat": "odmor",
   "catLabel": "Za odmor",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Brvnara s jacuzzijem 300 m od ski-staze",
   "loc": "Jahorina – Poljice, Pale",
   "price": "330.000 KM",
   "facts": "85 m², 2 spavaće, 2 etaže",
   "photo": "dolina",
   "slug": "kv-2026-006021"
  },
  {
   "cat": "stanovi",
   "catLabel": "Stanovi",
   "vrsta": "Najam",
   "tx": "najam",
   "title": "Trosoban stan s balkonom i garažnim mjestom",
   "loc": "Hrasno, Novo Sarajevo",
   "price": "900 KM/mj.",
   "facts": "78 m², 3 sobe, 4. sprat",
   "photo": "glavna",
   "slug": "kv-2026-004818"
  },
  {
   "cat": "kuce",
   "catLabel": "Kuće",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Samostojeća kuća s okućnicom i garažom",
   "loc": "Butmir, Ilidža",
   "price": "495.000 KM",
   "facts": "185 m², 5 soba, 2 etaže",
   "photo": "bijele-kuce",
   "slug": "kv-2026-005132"
  },
  {
   "cat": "poslovni",
   "catLabel": "Poslovni prostori",
   "vrsta": "Zakup",
   "tx": "najam",
   "title": "Uredski prostor u poslovnoj zgradi, Marijin Dvor",
   "loc": "Marijin Dvor, Centar",
   "price": "3.200 KM/mj.",
   "facts": "145 m², Klasa A, 6. sprat",
   "photo": "stan-ulaz",
   "slug": "kv-2026-002742"
  },
  {
   "cat": "zemljista",
   "catLabel": "Zemljišta",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Građevinsko zemljište s građevinskom dozvolom, 1.250 m²",
   "loc": "Ugorsko, Vogošća",
   "price": "187.500 KM",
   "facts": "1.250 m², Građevinsko, Blagi nagib",
   "photo": "brezuljci",
   "slug": "kv-2026-003390"
  },
  {
   "cat": "luksuzne",
   "catLabel": "Luksuzne",
   "vrsta": "Najam",
   "tx": "najam",
   "title": "Vila s infinity bazenom i privatnim pristupom moru",
   "loc": "Moluni, Neum",
   "price": "12.000 KM/mj.",
   "facts": "420 m², 5 spavaćih, 3 etaže",
   "photo": "trpez",
   "slug": "kv-2026-000913"
  },
  {
   "cat": "turisticki",
   "catLabel": "Turistički smještaj",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Mali porodični hotel s 12 soba u blizini Starog mosta",
   "loc": "Stari grad, Mostar",
   "price": "2.350.000 KM",
   "facts": "620 m², 12 jedinica, 3 zvjezdice",
   "photo": "dvoriste",
   "slug": "kv-2026-001508"
  },
  {
   "cat": "kuce",
   "catLabel": "Kuće",
   "vrsta": "Najam",
   "tx": "najam",
   "title": "Samostojeća kuća s okućnicom i garažom",
   "loc": "Butmir, Ilidža",
   "price": "2.200 KM/mj.",
   "facts": "185 m², 5 soba, 2 etaže",
   "photo": "hero",
   "slug": "kv-2026-005133"
  },
  {
   "cat": "garaze",
   "catLabel": "Garaže",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Garažno mjesto u podzemnoj garaži, Grbavica",
   "loc": "Grbavica, Novo Sarajevo",
   "price": "32.000 KM",
   "facts": "14 m², 1 vozilo, Razina −2",
   "photo": "fico",
   "slug": "kv-2026-008106"
  },
  {
   "cat": "zemljista",
   "catLabel": "Zemljišta",
   "vrsta": "Zakup",
   "tx": "najam",
   "title": "Građevinsko zemljište s građevinskom dozvolom, 1.250 m²",
   "loc": "Ugorsko, Vogošća",
   "price": "400 KM/mj.",
   "facts": "1.250 m², Građevinsko, Blagi nagib",
   "photo": "vinograd",
   "slug": "kv-2026-003391"
  },
  {
   "cat": "investicione",
   "catLabel": "Investicije",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Izdani dvosoban stan s ugovorom o najmu do 2028.",
   "loc": "Koševsko brdo, Centar",
   "price": "198.000 KM",
   "facts": "54 m², 5,8%, S zakupcem",
   "photo": "stan-blagovaonica",
   "slug": "kv-2026-007344"
  },
  {
   "cat": "garaze",
   "catLabel": "Garaže",
   "vrsta": "Najam",
   "tx": "najam",
   "title": "Garažno mjesto u podzemnoj garaži, Grbavica",
   "loc": "Grbavica, Novo Sarajevo",
   "price": "120 KM/mj.",
   "facts": "14 m², 1 vozilo, Razina −2",
   "photo": "garaza",
   "slug": "kv-2026-008107"
  },
  {
   "cat": "poslovni",
   "catLabel": "Poslovni prostori",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Uredski prostor u poslovnoj zgradi, Marijin Dvor",
   "loc": "Marijin Dvor, Centar",
   "price": "580.000 KM",
   "facts": "145 m², Klasa A, 6. sprat",
   "photo": "izlozi",
   "slug": "kv-2026-002741"
  },
  {
   "cat": "turisticki",
   "catLabel": "Turistički smještaj",
   "vrsta": "Zakup",
   "tx": "najam",
   "title": "Mali porodični hotel s 12 soba u blizini Starog mosta",
   "loc": "Stari grad, Mostar",
   "price": "9.500 KM/mj.",
   "facts": "620 m², 12 jedinica, 3 zvjezdice",
   "photo": "kupaonica2",
   "slug": "kv-2026-001509"
  },
  {
   "cat": "ostalo",
   "catLabel": "Ostalo",
   "vrsta": "Prodaja",
   "tx": "prodaja",
   "title": "Bivša seoska škola na parceli od 2.400 m²",
   "loc": "Rakovica, Ilidža",
   "price": "145.000 KM",
   "facts": "260 m², Škola, 2 objekta",
   "photo": "stepenice",
   "slug": "kv-2026-004102"
  },
  {
   "cat": "ostalo",
   "catLabel": "Ostalo",
   "vrsta": "Najam",
   "tx": "najam",
   "title": "Bivša seoska škola na parceli od 2.400 m²",
   "loc": "Rakovica, Ilidža",
   "price": "600 KM/mj.",
   "facts": "260 m², Škola, 2 objekta",
   "photo": "poslovni",
   "slug": "kv-2026-004103"
  }
 ],
 "rows": [
  {
   "cat": "stanovi",
   "label": "Stanovi",
   "cards": [
    {
     "photo": "stan-boravak",
     "title": "Trosoban stan s balkonom i garažnim mjestom",
     "loc": "Hrasno, Novo Sarajevo",
     "price": "289.000 KM",
     "facts": "78 m², 3 sobe, 4. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "glavna",
     "title": "Trosoban stan s balkonom, za najam",
     "loc": "Hrasno, Novo Sarajevo",
     "price": "900 KM/mj.",
     "facts": "78 m², namješten, lift",
     "vrsta": "Najam",
     "slug": "kv-2026-004818"
    },
    {
     "photo": "stan-blagovaonica",
     "title": "Dvosoban stan u novogradnji",
     "loc": "Stup, Ilidža",
     "price": "238.500 KM",
     "facts": "62 m², 2 sobe, 3. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "kuhinja",
     "title": "Namještena garsonijera blizu Vijećnice",
     "loc": "Baščaršija, Stari Grad",
     "price": "650 KM/mj.",
     "facts": "32 m², 2. sprat",
     "vrsta": "Najam",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "vrata",
     "title": "Četverosoban stan s pogledom na grad",
     "loc": "Koševo, Centar",
     "price": "365.000 KM",
     "facts": "104 m², 4 sobe, 6. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "spavaca",
     "title": "Jednoiposoban stan, useljiv odmah",
     "loc": "Grbavica, Novo Sarajevo",
     "price": "168.000 KM",
     "facts": "41 m², 1,5 soba, 1. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "stan-trpezarija",
     "title": "Trosoban stan s velikom trpezarijom",
     "loc": "Ciglane, Centar",
     "price": "312.000 KM",
     "facts": "88 m², 3 sobe, 3. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "stan-police",
     "title": "Dvosoban stan s ugradbenim policama",
     "loc": "Otoka, Novi Grad",
     "price": "1.050 KM/mj.",
     "facts": "64 m², namješten",
     "vrsta": "Najam",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "stan-dnevni",
     "title": "Svijetao stan blizu tramvaja",
     "loc": "Čengić Vila, Novo Sarajevo",
     "price": "205.000 KM",
     "facts": "59 m², 2 sobe, 5. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "stan-balkon",
     "title": "Stan s balkonom prema parku",
     "loc": "Velešići, Novo Sarajevo",
     "price": "1.200 KM/mj.",
     "facts": "82 m², 3 sobe",
     "vrsta": "Najam",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "kupaonica",
     "title": "Renoviran stan u Starom Gradu",
     "loc": "Bistrik, Stari Grad",
     "price": "254.000 KM",
     "facts": "67 m², 2 sobe",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    },
    {
     "photo": "trpez",
     "title": "Porodični stan blizu škole",
     "loc": "Mojmilo, Novi Grad",
     "price": "226.000 KM",
     "facts": "73 m², 3 sobe, 2. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-004817"
    }
   ]
  },
  {
   "cat": "kuce",
   "label": "Kuće",
   "cards": [
    {
     "photo": "bijele-kuce",
     "title": "Samostojeća kuća s okućnicom i garažom",
     "loc": "Butmir, Ilidža",
     "price": "495.000 KM",
     "facts": "185 m², 5 soba, 2 etaže",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "hero",
     "title": "Kuća s baštom, za najam",
     "loc": "Butmir, Ilidža",
     "price": "2.200 KM/mj.",
     "facts": "185 m², namještena",
     "vrsta": "Najam",
     "slug": "kv-2026-005133"
    },
    {
     "photo": "ulaz-kuca",
     "title": "Kamena kuća s dvorištem",
     "loc": "Počitelj, Čapljina",
     "price": "210.000 KM",
     "facts": "120 m², parcela 400 m²",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "trpez",
     "title": "Kuća u nizu, tri etaže",
     "loc": "Dobrinja, Novi Grad",
     "price": "298.000 KM",
     "facts": "140 m², 4 sobe",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "dolina",
     "title": "Montažna kuća na velikoj parceli",
     "loc": "Pazarić, Hadžići",
     "price": "179.000 KM",
     "facts": "96 m², parcela 900 m²",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "stari-grad",
     "title": "Kuća s pogledom na stari grad",
     "loc": "Bjelave, Centar",
     "price": "420.000 KM",
     "facts": "160 m², terasa",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "brezuljci2",
     "title": "Kuća na selu s velikom okućnicom",
     "loc": "Kiseljak",
     "price": "185.000 KM",
     "facts": "130 m², parcela 2.000 m²",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "stan-dnevni",
     "title": "Kuća s uređenim prizemljem",
     "loc": "Vogošća",
     "price": "1.600 KM/mj.",
     "facts": "150 m², 4 sobe",
     "vrsta": "Najam",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "stepenice",
     "title": "Stara kamena kuća za renoviranje",
     "loc": "Blagaj, Mostar",
     "price": "98.000 KM",
     "facts": "90 m², dvorište",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "stan-balkon",
     "title": "Kuća s terasom i pogledom",
     "loc": "Sedrenik, Stari Grad",
     "price": "315.000 KM",
     "facts": "170 m², 3 etaže",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "polje",
     "title": "Kuća uz rijeku s voćnjakom",
     "loc": "Visoko",
     "price": "235.000 KM",
     "facts": "145 m², parcela 1.500 m²",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    },
    {
     "photo": "kupatilo",
     "title": "Novogradnja, kuća u nizu",
     "loc": "Stup, Ilidža",
     "price": "349.000 KM",
     "facts": "155 m², 2 kupatila",
     "vrsta": "Prodaja",
     "slug": "kv-2026-005132"
    }
   ]
  },
  {
   "cat": "poslovni",
   "label": "Poslovni prostori",
   "cards": [
    {
     "photo": "stan-ulaz",
     "title": "Uredski prostor u poslovnoj zgradi",
     "loc": "Marijin Dvor, Centar",
     "price": "580.000 KM",
     "facts": "145 m², klasa A, 6. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "izlozi",
     "title": "Lokal s izlogom u pješačkoj zoni",
     "loc": "Ferhadija, Centar",
     "price": "3.200 KM/mj.",
     "facts": "70 m², prizemlje",
     "vrsta": "Zakup",
     "slug": "kv-2026-002742"
    },
    {
     "photo": "dvoriste",
     "title": "Restoran s baštom u starom gradu",
     "loc": "Stari grad, Mostar",
     "price": "690.000 KM",
     "facts": "210 m², bašta 60 m²",
     "vrsta": "Prodaja",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "trg",
     "title": "Kafić na trgu, spreman za rad",
     "loc": "Centar, Banja Luka",
     "price": "2.800 KM/mj.",
     "facts": "95 m², terasa",
     "vrsta": "Zakup",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "stepenice",
     "title": "Mali lokal u starom gradu",
     "loc": "Kovači, Stari Grad",
     "price": "1.900 KM/mj.",
     "facts": "48 m², izlog",
     "vrsta": "Zakup",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "poslovni",
     "title": "Skladište s rampom za kamione",
     "loc": "Rajlovac, Novi Grad",
     "price": "1.200.000 KM",
     "facts": "1.400 m², 8 m visine",
     "vrsta": "Prodaja",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "komsije",
     "title": "Prodavnica u starom dijelu grada",
     "loc": "Baščaršija, Stari Grad",
     "price": "2.400 KM/mj.",
     "facts": "40 m², izlog",
     "vrsta": "Zakup",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "stan-police",
     "title": "Kancelarija s dvije prostorije",
     "loc": "Skenderija, Centar",
     "price": "1.400 KM/mj.",
     "facts": "55 m², 2. sprat",
     "vrsta": "Zakup",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "stan-trpezarija",
     "title": "Prostor za sastanke i radionice",
     "loc": "Grbavica, Novo Sarajevo",
     "price": "198.000 KM",
     "facts": "68 m², prizemlje",
     "vrsta": "Prodaja",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "kuhinja",
     "title": "Prostor za kafić ili pekaru",
     "loc": "Čengić Vila, Novo Sarajevo",
     "price": "2.100 KM/mj.",
     "facts": "80 m², kuhinja",
     "vrsta": "Zakup",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "stari-grad",
     "title": "Hostel u starom gradu",
     "loc": "Bjelave, Centar",
     "price": "540.000 KM",
     "facts": "260 m², 9 soba",
     "vrsta": "Prodaja",
     "slug": "kv-2026-002741"
    },
    {
     "photo": "vrata",
     "title": "Prostor za ordinaciju ili salon",
     "loc": "Koševo, Centar",
     "price": "245.000 KM",
     "facts": "72 m², 1. sprat",
     "vrsta": "Prodaja",
     "slug": "kv-2026-002741"
    }
   ]
  },
  {
   "cat": "zemljista",
   "label": "Zemljišta",
   "cards": [
    {
     "photo": "brezuljci",
     "title": "Građevinsko zemljište s dozvolom",
     "loc": "Ugorsko, Vogošća",
     "price": "187.500 KM",
     "facts": "1.250 m², blagi nagib",
     "vrsta": "Prodaja",
     "slug": "kv-2026-003390"
    },
    {
     "photo": "vinograd",
     "title": "Zemljište u zakup",
     "loc": "Ugorsko, Vogošća",
     "price": "400 KM/mj.",
     "facts": "1.250 m², najmanje 5 godina",
     "vrsta": "Zakup",
     "slug": "kv-2026-003391"
    },
    {
     "photo": "polje",
     "title": "Poljoprivredno zemljište u polju",
     "loc": "Livanjsko polje, Livno",
     "price": "61.000 KM",
     "facts": "2,4 ha, ravan teren",
     "vrsta": "Prodaja",
     "slug": "kv-2026-003390"
    },
    {
     "photo": "brezuljci2",
     "title": "Vikend parcela s pogledom",
     "loc": "Bjelašnica, Trnovo",
     "price": "48.000 KM",
     "facts": "900 m², struja uz rub",
     "vrsta": "Prodaja",
     "slug": "kv-2026-003390"
    },
    {
     "photo": "plaza",
     "title": "Plac blizu mora",
     "loc": "Klek, Neum",
     "price": "156.000 KM",
     "facts": "600 m², 300 m do plaže",
     "vrsta": "Prodaja",
     "slug": "kv-2026-003390"
    },
    {
     "photo": "zemljiste",
     "title": "Parcela za kuću, sve komunalije",
     "loc": "Butmir, Ilidža",
     "price": "132.000 KM",
     "facts": "700 m², asfaltni put",
     "vrsta": "Prodaja",
     "slug": "kv-2026-003390"
    },
    {
     "photo": "dolina",
     "title": "Parcela uz šumu, za vikendicu",
     "loc": "Pale",
     "price": "39.000 KM",
     "facts": "1.100 m², blagi nagib",
     "vrsta": "Prodaja",
     "slug": "kv-2026-003390"
    },
    {
     "photo": "bijele-kuce",
     "title": "Građevinska parcela u naselju",
     "loc": "Mostar",
     "price": "118.000 KM",
     "facts": "650 m², struja i voda",
     "vrsta": "Prodaja",
     "slug": "kv-2026-003390"
    }
   ]
  }
 ],
 "tv": [
  {
   "photo": "dolina",
   "dur": "14:20",
   "tag": "Video tura",
   "title": "Brvnara na Jahorini: obilazak od podruma do galerije"
  },
  {
   "photo": "stepenice",
   "dur": "09:05",
   "tag": "Znanje",
   "title": "Kako pročitati ZK izvadak u pet minuta"
  },
  {
   "photo": "brezuljci",
   "dur": "18:40",
   "tag": "Montažne kuće",
   "title": "Montažna kuća od narudžbe do useljenja"
  },
  {
   "photo": "stan-blagovaonica",
   "dur": "11:12",
   "tag": "Novogradnja",
   "title": "Šta pitati investitora prije kapare"
  },
  {
   "photo": "plaza",
   "dur": "07:58",
   "tag": "Video tura",
   "title": "Vila uz more: šta sve ulazi u cijenu"
  },
  {
   "photo": "fico",
   "dur": "06:30",
   "tag": "Kvartovi",
   "title": "Grbavica: parking, škole i tramvaj"
  }
 ],
 "novogradnja": [
  {
   "photo": "stan-ulaz",
   "title": "Zgrada uz Miljacku, Grbavica",
   "facts": "38 stanova od 42 do 118 m²",
   "status": "Završni radovi",
   "date": "Useljenje XII/2027."
  },
  {
   "photo": "stan-boravak",
   "title": "Stambeni niz na Stupu, Ilidža",
   "facts": "64 stana, garaža u podrumu",
   "status": "Grubi radovi",
   "date": "Useljenje VI/2028."
  },
  {
   "photo": "kupaonica2",
   "title": "Vile na Bjelavama, Centar",
   "facts": "12 stanova s terasom",
   "status": "Useljivo",
   "date": "Odmah"
  },
  {
   "photo": "stan-blagovaonica",
   "title": "Kvart uz park, Bistrik",
   "facts": "24 stana, lift i ostave",
   "status": "Dozvole",
   "date": "Početak gradnje 2027."
  }
 ],
 "montazne": [
  {
   "icon": "kuce",
   "name": "Prizemnica 86 m²",
   "facts": "2 spavaće, 1 kupatilo",
   "price": "od 1.390 KM/m²",
   "note": "Ključ u ruke za oko 5 mjeseci"
  },
  {
   "icon": "odmor",
   "name": "A-frame vikendica 54 m²",
   "facts": "Galerija, velika staklena stijena",
   "price": "od 1.650 KM/m²",
   "note": "Pogodna za vikend parcelu"
  },
  {
   "icon": "stanovi",
   "name": "Kuća na sprat 142 m²",
   "facts": "4 spavaće, 2 kupatila",
   "price": "od 1.290 KM/m²",
   "note": "Niskoenergetski zidovi"
  },
  {
   "icon": "luksuzne",
   "name": "Moderna kocka 120 m²",
   "facts": "Ravni krov, terasa na krovu",
   "price": "od 1.890 KM/m²",
   "note": "Spremno za solarne panele"
  },
  {
   "icon": "ostalo",
   "name": "Kuća s garažom 104 m²",
   "facts": "3 spavaće, garaža za 1 auto",
   "price": "od 1.350 KM/m²",
   "note": "Temeljna ploča po dogovoru"
  }
 ],
 "aukcije": [
  {
   "photo": "stepenice",
   "kind": "Sudska prodaja",
   "title": "Poslovni prostor u Starom gradu, 96 m²",
   "start": "Početna cijena 168.000 KM",
   "date": "Licitacija 28.10.2026."
  },
  {
   "photo": "vinograd",
   "kind": "Javni natječaj",
   "title": "Poljoprivredno zemljište, 2,4 ha",
   "start": "Početna cijena 61.000 KM",
   "date": "Ponude do 05.11.2026."
  },
  {
   "photo": "izlozi",
   "kind": "Javna prodaja",
   "title": "Lokal s izlogom u pješačkoj zoni",
   "start": "Početna cijena 214.000 KM",
   "date": "Licitacija 12.11.2026."
  },
  {
   "photo": "bijele-kuce",
   "kind": "Stečajna prodaja",
   "title": "Kuća s okućnicom na brdu, 160 m²",
   "start": "Početna cijena 132.000 KM",
   "date": "Licitacija 19.11.2026."
  }
 ],
 "znanje": [
  {
   "cat": "stanovi",
   "kicker": "Dokumenti",
   "title": "ZK izvadak ima tri lista",
   "text": "A list opisuje nekretninu, B list kaže ko je vlasnik, a C list pokazuje terete poput hipoteke. Prije kapare pogledajte sva tri."
  },
  {
   "cat": "zemljista",
   "kicker": "Parcela",
   "title": "Šta su kig i kis",
   "text": "Koeficijent izgrađenosti (kig) kaže koliki dio parcele smije biti pod objektom. Koeficijent iskorištenosti (kis) kaže koliko ukupno kvadrata smijete izgraditi u odnosu na parcelu."
  },
  {
   "cat": "kuce",
   "kicker": "Kvadratura",
   "title": "Neto ili bruto?",
   "text": "Bruto površina uključuje zidove, a neto je ono po čemu hodate. Kod poređenja dva stana uvijek pitajte koja je kvadratura navedena."
  },
  {
   "cat": "investicione",
   "kicker": "Zgrada",
   "title": "Šta znači etažirano",
   "text": "Etažiran stan ima svoj zaseban upis u zemljišnim knjigama kao posebni dio zgrade. Bez toga se teže dobija kredit i sporije prodaje."
  },
  {
   "cat": "odmor",
   "kicker": "Energija",
   "title": "Energetski razred od A+ do G",
   "text": "Razred pokazuje koliko energije zgrada troši na grijanje po kvadratu. Što je slovo bliže A, to su manji računi zimi."
  },
  {
   "cat": "poslovni",
   "kicker": "Troškovi",
   "title": "Održavanje zgrade nije režija",
   "text": "Održavanje zgrade je mjesečni doprinos za održavanje zajedničkih dijelova zgrade, poput krova, fasade i lifta. Režije (struja, voda, grijanje) plaćate odvojeno."
  },
  {
   "cat": "sobe",
   "kicker": "Katastar",
   "title": "Posjedovni list nije vlasnički",
   "text": "Posjedovni list iz katastra pokazuje ko koristi parcelu, a ZK izvadak ko je vlasnik. Kad se ne slažu, prvo ih treba uskladiti."
  }
 ],
 "regije": [
  {
   "country": "Bosna i Hercegovina",
   "cities": [
    "Sarajevo",
    "Banja Luka",
    "Mostar",
    "Tuzla",
    "Zenica",
    "Bihać",
    "Neum"
   ]
  },
  {
   "country": "Hrvatska",
   "cities": [
    "Zagreb",
    "Split",
    "Rijeka",
    "Dubrovnik",
    "Zadar",
    "Istra"
   ]
  },
  {
   "country": "Crna Gora",
   "cities": [
    "Podgorica",
    "Budva",
    "Kotor",
    "Tivat",
    "Herceg Novi"
   ]
  },
  {
   "country": "Srbija",
   "cities": [
    "Beograd",
    "Novi Sad",
    "Niš",
    "Zlatibor"
   ]
  }
 ],
 "examples": [
  "Dvosoban stan na Grbavici, do 200.000 KM",
  "Vikendica blizu Jahorine",
  "Soba blizu Kampusa, režije uključene"
 ],
 "icons": {
  "stanovi": {
   "vb": "-72 -8 144 158",
   "polys": [
    {
     "fill": "#7CC4EA",
     "points": "-5.8,0.0 -5.8,66.0 -63.1,99.1 -63.1,33.0"
    },
    {
     "fill": "#3399CC",
     "points": "5.8,0.0 5.8,66.0 63.1,99.1 63.1,33.0"
    },
    {
     "fill": "#1D5F8C",
     "points": "57.2,109.2 0.0,142.2 -57.2,109.2 0.0,76.1"
    },
    {
     "fill": "#1D5F8C",
     "points": "-50.0,41.5 -50.0,67.5 -24.0,52.5 -24.0,26.5"
    },
    {
     "fill": "#1D5F8C",
     "points": "24.0,26.5 24.0,52.5 50.0,67.5 50.0,41.5"
    }
   ]
  },
  "kuce": {
   "vb": "-72 -12 144 182",
   "polys": [
    {
     "fill": "#FFC07A",
     "points": "-5.8,36.0 -5.8,88.0 -63.1,121.0 -63.1,69.0"
    },
    {
     "fill": "#F28C38",
     "points": "5.8,36.0 5.8,88.0 63.1,121.0 63.1,69.0"
    },
    {
     "fill": "#A8521A",
     "points": "57.2,131.1 0.0,164.1 -57.2,131.1 0.0,98.1"
    },
    {
     "fill": "#A8521A",
     "points": "-66.1,32.8 0.0,-5.4 66.1,32.8 66.1,58.8 0.0,20.6 -66.1,58.8"
    },
    {
     "fill": "#A8521A",
     "points": "-46.0,71.2 -46.0,95.2 -24.0,82.5 -24.0,58.5"
    },
    {
     "fill": "#A8521A",
     "points": "24.0,58.5 24.0,82.5 46.0,95.2 46.0,71.2"
    }
   ]
  },
  "zemljista": {
   "vb": "-72 40 144 112",
   "polys": [
    {
     "fill": "#B7DB95",
     "points": "-5.8,52.0 -5.8,78.0 -63.1,111.0 -63.1,85.0"
    },
    {
     "fill": "#7BB062",
     "points": "5.8,52.0 5.8,78.0 63.1,111.0 63.1,85.0"
    },
    {
     "fill": "#3F7A3A",
     "points": "63.0,109.2 0.0,145.6 -63.0,109.2 0.0,72.8"
    },
    {
     "fill": "#7BB062",
     "points": "32.0,109.2 0.0,127.7 -32.0,109.2 0.0,90.7"
    }
   ]
  },
  "odmor": {
   "vb": "-72 -20 144 190",
   "polys": [
    {
     "fill": "#8EDDD3",
     "points": "-5.8,36.0 -5.8,88.0 -63.1,121.0 -63.1,69.0"
    },
    {
     "fill": "#2FB3A6",
     "points": "5.8,36.0 5.8,88.0 63.1,121.0 63.1,69.0"
    },
    {
     "fill": "#13756C",
     "points": "57.2,131.1 0.0,164.1 -57.2,131.1 0.0,98.1"
    },
    {
     "fill": "#13756C",
     "points": "-66.1,32.8 0.0,-5.4 66.1,32.8 66.1,58.8 0.0,20.6 -66.1,58.8"
    },
    {
     "fill": "#2FB3A6",
     "points": "52,-16 64,-9 52,-2 40,-9"
    }
   ]
  },
  "poslovni": {
   "vb": "-72 -16 144 202",
   "polys": [
    {
     "fill": "#A9B5F2",
     "points": "-5.8,-10.0 -5.8,102.0 -63.1,135.0 -63.1,23.0"
    },
    {
     "fill": "#5B6FD8",
     "points": "5.8,-10.0 5.8,102.0 63.1,135.0 63.1,23.0"
    },
    {
     "fill": "#2E3C8F",
     "points": "57.2,145.1 0.0,178.1 -57.2,145.1 0.0,112.1"
    },
    {
     "fill": "#ffffff",
     "points": "-52.0,30.6 -52.0,50.6 -36.0,41.4 -36.0,21.4"
    },
    {
     "fill": "#ffffff",
     "points": "-28.0,16.8 -28.0,36.8 -12.0,27.6 -12.0,7.6"
    },
    {
     "fill": "#ffffff",
     "points": "12.0,7.6 12.0,27.6 28.0,36.8 28.0,16.8"
    },
    {
     "fill": "#ffffff",
     "points": "36.0,21.4 36.0,41.4 52.0,50.6 52.0,30.6"
    },
    {
     "fill": "#ffffff",
     "points": "-52.0,64.6 -52.0,84.6 -36.0,75.4 -36.0,55.4"
    },
    {
     "fill": "#ffffff",
     "points": "-28.0,50.8 -28.0,70.8 -12.0,61.6 -12.0,41.6"
    },
    {
     "fill": "#ffffff",
     "points": "12.0,41.6 12.0,61.6 28.0,70.8 28.0,50.8"
    },
    {
     "fill": "#ffffff",
     "points": "36.0,55.4 36.0,75.4 52.0,84.6 52.0,64.6"
    },
    {
     "fill": "#ffffff",
     "points": "-52.0,98.6 -52.0,118.6 -36.0,109.4 -36.0,89.4"
    },
    {
     "fill": "#ffffff",
     "points": "-28.0,84.8 -28.0,104.8 -12.0,95.6 -12.0,75.6"
    },
    {
     "fill": "#ffffff",
     "points": "12.0,75.6 12.0,95.6 28.0,104.8 28.0,84.8"
    },
    {
     "fill": "#ffffff",
     "points": "36.0,89.4 36.0,109.4 52.0,118.6 52.0,98.6"
    }
   ]
  },
  "turisticki": {
   "vb": "-60 -4 120 132",
   "polys": [
    {
     "fill": "#A23A2C",
     "points": "52.0,30.0 0.0,60.0 -52.0,30.0 0.0,0.0"
    },
    {
     "fill": "#EF6F5E",
     "points": "52.0,62.0 0.0,92.0 -52.0,62.0 0.0,32.0"
    },
    {
     "fill": "#A23A2C",
     "points": "52.0,94.0 0.0,124.0 -52.0,94.0 0.0,64.0"
    }
   ]
  },
  "investicione": {
   "vb": "-34 -62 68 84",
   "polys": [
    {
     "fill": "#CDB1EA",
     "points": "-32.0,8.2 -22.0,14.0 -22.0,0.0 -32.0,-5.8"
    },
    {
     "fill": "#9B6BC9",
     "points": "-12.0,8.2 -22.0,14.0 -22.0,0.0 -12.0,-5.8"
    },
    {
     "fill": "#5B3485",
     "points": "-22.0,-11.5 -12.0,-5.8 -22.0,0.0 -32.0,-5.8"
    },
    {
     "fill": "#CDB1EA",
     "points": "-10.0,8.2 0.0,14.0 0.0,-20.0 -10.0,-25.8"
    },
    {
     "fill": "#9B6BC9",
     "points": "10.0,8.2 0.0,14.0 0.0,-20.0 10.0,-25.8"
    },
    {
     "fill": "#5B3485",
     "points": "0.0,-31.5 10.0,-25.8 0.0,-20.0 -10.0,-25.8"
    },
    {
     "fill": "#CDB1EA",
     "points": "12.0,8.2 22.0,14.0 22.0,-40.0 12.0,-45.8"
    },
    {
     "fill": "#9B6BC9",
     "points": "32.0,8.2 22.0,14.0 22.0,-40.0 32.0,-45.8"
    },
    {
     "fill": "#5B3485",
     "points": "22.0,-51.5 32.0,-45.8 22.0,-40.0 12.0,-45.8"
    }
   ]
  },
  "luksuzne": {
   "vb": "-72 -32 144 184",
   "polys": [
    {
     "fill": "#F2D57A",
     "points": "-5.8,0.0 -5.8,66.0 -63.1,99.1 -63.1,33.0"
    },
    {
     "fill": "#D4A72C",
     "points": "5.8,0.0 5.8,66.0 63.1,99.1 63.1,33.0"
    },
    {
     "fill": "#7D5E0A",
     "points": "57.2,109.2 0.0,142.2 -57.2,109.2 0.0,76.1"
    },
    {
     "fill": "#7D5E0A",
     "points": "0,-30 14,-22 0,-14 -14,-22"
    }
   ]
  },
  "garaze": {
   "vb": "-72 -8 144 158",
   "polys": [
    {
     "fill": "#AFC0CD",
     "points": "-5.8,0.0 -5.8,66.0 -63.1,99.1 -63.1,33.0"
    },
    {
     "fill": "#6E8597",
     "points": "5.8,0.0 5.8,66.0 63.1,99.1 63.1,33.0"
    },
    {
     "fill": "#36495A",
     "points": "57.2,109.2 0.0,142.2 -57.2,109.2 0.0,76.1"
    },
    {
     "fill": "#36495A",
     "points": "15.0,29.3 15.0,69.3 52.0,90.6 52.0,50.6"
    },
    {
     "fill": "#ffffff",
     "points": "17.0,36.4 17.0,39.6 50.0,58.7 50.0,55.5"
    },
    {
     "fill": "#ffffff",
     "points": "17.0,45.4 17.0,48.6 50.0,67.7 50.0,64.5"
    },
    {
     "fill": "#ffffff",
     "points": "17.0,54.4 17.0,57.6 50.0,76.7 50.0,73.5"
    },
    {
     "fill": "#ffffff",
     "points": "17.0,63.4 17.0,66.6 50.0,85.7 50.0,82.5"
    }
   ]
  },
  "sobe": {
   "vb": "-72 22 144 118",
   "polys": [
    {
     "fill": "#F6A9C7",
     "points": "-5.8,30.0 -5.8,70.0 -63.1,103.0 -63.1,63.0"
    },
    {
     "fill": "#E46F9C",
     "points": "5.8,30.0 5.8,70.0 63.1,103.0 63.1,63.0"
    },
    {
     "fill": "#9A2E5B",
     "points": "57.2,90.1 0.0,123.1 -57.2,90.1 0.0,57.0"
    }
   ]
  },
  "ostalo": {
   "vb": "-40 -32 80 64",
   "polys": [
    {
     "fill": "#3D6E99",
     "points": "0,-26 14,-18 0,-10 -14,-18"
    },
    {
     "fill": "#003366",
     "points": "-18,-8 -4,0 -18,8 -32,0"
    },
    {
     "fill": "#003366",
     "points": "18,-8 32,0 18,8 4,0"
    },
    {
     "fill": "#3D6E99",
     "points": "0,10 14,18 0,26 -14,18"
    }
   ]
  }
 }
};
