import type { PhotoKey } from "./photos";
import { DEMO_OGLAS_ID, DEMO_OGLAS_NAJAM_ID, type Transaction } from "./listings";

export type AttrRow = { dt: string; dd: string; proposal?: boolean };

/** Grupa atributa (accordion "Podaci o oglasu"). */
export type AttrGroup = { title: string; rows: AttrRow[]; open?: boolean; proposal?: boolean };

export type Oglas = {
  slug: string;
  code: string;
  vrsta: Transaction;
  title: string;
  location: string;
  photos: { k: PhotoKey; alt: string }[];
  photoCount: number;
  keyFacts: { icon: "area" | "rooms" | "floor" | "year"; value: string; sub: string }[];
  description: string[];
  groups: AttrGroup[];
  price: { main: string; sub: string; old?: string; discount?: string; pin: string };
  advertiser: { name: string; role: string; phone: string };
  inquiry: string;
  published: string;
  updated: string;
  nearby: { label: string; distance: string }[];
  mapArea: string;
};

const BASE_GROUPS = (vrsta: Transaction, code: string): AttrGroup[] => [
  {
    title: "Osnovno",
    open: true,
    rows: [
      { dt: "Šifra oglasa", dd: code },
      { dt: "Vrsta oglasa", dd: vrsta === "najam" ? "Najam" : "Prodaja" },
      { dt: "Tip nekretnine", dd: "Stan" },
      { dt: "Tip stana", dd: "Trosobni" },
      { dt: "Površina", dd: "78 m²" },
      { dt: "Broj soba", dd: "3" },
      { dt: "Broj kupaonica", dd: "2" },
    ],
  },
  {
    title: "Lokacija",
    rows: [
      { dt: "Država", dd: "Bosna i Hercegovina" },
      { dt: "Kanton / županija", dd: "Kanton Sarajevo" },
      { dt: "Grad / općina", dd: "Sarajevo – Novo Sarajevo" },
      { dt: "Naselje / kvart", dd: "Hrasno" },
      { dt: "Ulica", dd: "Oglašivač nije prikazao" },
    ],
  },
  {
    title: "Zgrada",
    rows: [
      { dt: "Kat", dd: "4" },
      { dt: "Ukupno katova", dd: "6" },
      { dt: "Broj etaža stana", dd: "1" },
      { dt: "Godina izgradnje", dd: "2008." },
      { dt: "Godina adaptacije", dd: "2022." },
      { dt: "Lift", dd: "Da" },
    ],
  },
  {
    title: "Stanje i oprema",
    rows: [
      { dt: "Stanje", dd: "Renovirano" },
      { dt: "Namještenost", dd: "Djelomično" },
      { dt: "Energetski razred", dd: "B" },
      { dt: "Grijanje", dd: "Centralno (gradsko)" },
      { dt: "Klima uređaj", dd: "Da" },
      { dt: "Orijentacija", dd: "Jug, istok" },
      { dt: "Pogled", dd: "Grad, zelenilo" },
    ],
  },
  {
    title: "Dodatni prostori",
    rows: [
      { dt: "Balkon", dd: "Da, 6 m²" },
      { dt: "Lođa / terasa", dd: "Ne" },
      { dt: "Vrt", dd: "Ne" },
      { dt: "Parking", dd: "Garažno mjesto" },
      { dt: "Podrum / spremište", dd: "Da" },
    ],
  },
  vrsta === "prodaja"
    ? {
        title: "Pravno i financijsko",
        rows: [
          { dt: "Vlasnički list", dd: "Uknjiženo" },
          { dt: "Uporabna dozvola", dd: "Da" },
          { dt: "Etažirano", dd: "Da" },
          { dt: "Pričuva", dd: "45 KM mjesečno" },
          { dt: "Teret na nekretnini", dd: "Bez tereta", proposal: true },
          { dt: "Useljivo od", dd: "Odmah" },
        ],
      }
    : {
        title: "Uvjeti najma",
        rows: [
          { dt: "Režije", dd: "120 KM mjesečno" },
          { dt: "Režije uključene", dd: "Ne" },
          { dt: "Kaucija", dd: "900 KM" },
          { dt: "Kućni ljubimci", dd: "Dopušteni" },
          { dt: "Minimalno trajanje", dd: "12 mjeseci" },
          { dt: "Prijava prebivališta", dd: "Moguća", proposal: true },
          { dt: "Pušenje", dd: "Nije dopušteno", proposal: true },
        ],
      },
  {
    title: "Blizina sadržaja",
    proposal: true,
    rows: [
      { dt: "Tramvajsko stajalište", dd: "150 m" },
      { dt: "Trgovina", dd: "200 m" },
      { dt: "Škola", dd: "350 m" },
      { dt: "Vrtić", dd: "400 m" },
      { dt: "Park", dd: "600 m" },
    ],
  },
];

function stan(vrsta: Transaction, slug: string): Oglas {
  const code = slug.toUpperCase();
  const najam = vrsta === "najam";
  return {
    slug,
    code,
    vrsta,
    title: "Trosoban stan s balkonom i garažnim mjestom",
    location: "Hrasno, Novo Sarajevo, Sarajevo",
    photos: [
      { k: "glavna", alt: "Dnevni boravak" },
      { k: "spavaca", alt: "Spavaća soba" },
      { k: "kuhinja", alt: "Kuhinja" },
      { k: "kupaonica", alt: "Kupaonica" },
      { k: "hero", alt: "Dnevni boravak s izlazom na balkon" },
    ],
    photoCount: 14,
    keyFacts: [
      { icon: "area", value: "78 m²", sub: "Stambena površina" },
      { icon: "rooms", value: "3 sobe", sub: "2 kupaonice" },
      { icon: "floor", value: "4. kat", sub: "od 6, s liftom" },
      { icon: "year", value: "2008.", sub: "adaptirano 2022." },
    ],
    description: [
      "Svijetao trosoban stan na četvrtom katu zgrade s liftom, orijentiran prema jugu i istoku. Adaptiran 2022. godine: nova stolarija, podno grijanje u dnevnom boravku i obnovljene kupaonice.",
      "Uz stan idu balkon, garažno mjesto i podrumsko spremište. U blizini su tramvajsko stajalište, trgovine, škola i vrtić. Stan se prodaje djelomično namješten, useljiv odmah.",
    ],
    groups: BASE_GROUPS(vrsta, code),
    price: najam
      ? { main: "900 KM/mj.", sub: "Režije 120 KM mjesečno · kaucija 900 KM", pin: "900 KM/mj." }
      : { main: "289.000 KM", sub: "3.705 KM/m²", old: "305.000 KM", discount: "−5%", pin: "289.000 KM" },
    advertiser: { name: "[Naziv agencije]", role: "Agencija · verificiran oglašivač", phone: "+387 33 000 000" },
    inquiry: "Poštovani, zanima me ovaj stan. Je li još dostupan?",
    published: "02.10.2026.",
    updated: "09.10.2026.",
    nearby: [
      { label: "Tramvajsko stajalište", distance: "150 m" },
      { label: "Trgovina", distance: "200 m" },
      { label: "Škola", distance: "350 m" },
      { label: "Park", distance: "600 m" },
    ],
    mapArea: "Hrasno, Novo Sarajevo",
  };
}

export const OGLASI: Oglas[] = [stan("prodaja", DEMO_OGLAS_ID), stan("najam", DEMO_OGLAS_NAJAM_ID)];

export const getOglas = (slug: string) => OGLASI.find((o) => o.slug === slug.toLowerCase());
