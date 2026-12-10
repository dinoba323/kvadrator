import type { Zemlja } from "./i18n";
import type { Ponuda } from "./kategorije";

/**
 * Stranica /javne-prodaje: primjeri sudskih, javnih, stečajnih i poreznih prodaja (isti oblik kao oglasi na
 * stranicama kategorija) i oglasi iz javnih izvora za modul desno. Lokacije i cijene su za BiH i premještaju se
 * u gradove i valutu odabrane države (kao na stranicama kategorija); javni izvori su posebno za svaku državu.
 */

/** Vrste javnih prodaja (filter „Vrsta prodaje" i oznaka na kartici). */
export const VRSTE_PRODAJE = ["Sudska prodaja", "Javna prodaja", "Javni natječaj", "Stečajna prodaja", "Porezna prodaja"];

export const POGODNOSTI_PRODAJE = ["Uknjiženo", "Slobodno od lica i stvari", "Bez tereta", "Moguće razgledanje"];

type Red = [title: string, loc: string, vrsta: string, m2: number, price: string, datum: string, dana: number, pogodnosti: string[], photos: Ponuda["photos"], extra?: Partial<Ponuda>];

/** Oglasi javnih prodaja: vrsta prodaje je i oznaka na fotografiji, a datum licitacije ili roka za ponude je istaknut. */
export const JAVNE_PRODAJE: Ponuda[] = (
  [
    ["Poslovni prostor u Starom gradu, 96 m²", "Sarajevo, Baščaršija", "Sudska prodaja", 96, "168.000 KM", "Licitacija: 14.01.2027.", 2, ["Uknjiženo", "Moguće razgledanje"], ["stepenice", "stari-grad", "vrata"]],
    ["Dvosoban stan na Grbavici", "Sarajevo, Grbavica", "Sudska prodaja", 58, "112.000 KM", "Licitacija: 21.01.2027.", 4, ["Uknjiženo", "Slobodno od lica i stvari"], ["stan-dnevni", "stan-balkon", "kupatilo"], { sobe: 2 }],
    ["Poljoprivredno zemljište, 2,4 ha", "Kiseljak", "Javni natječaj", 24000, "61.000 KM", "Ponude do: 18.01.2027.", 5, ["Uknjiženo", "Bez tereta"], ["vinograd", "polje", "brezuljci"], { povrsina: "2,4 ha" }],
    ["Lokal s izlogom u pješačkoj zoni", "Mostar, Stari grad", "Javna prodaja", 64, "214.000 KM", "Licitacija: 26.01.2027.", 7, ["Uknjiženo", "Bez tereta", "Moguće razgledanje"], ["izlozi", "trg", "stari-grad"]],
    ["Kuća s okućnicom na brdu, 160 m²", "Ilidža", "Stečajna prodaja", 160, "132.000 KM", "Licitacija: 02.02.2027.", 9, ["Uknjiženo", "Slobodno od lica i stvari"], ["bijele-kuce", "dvoriste", "ulaz-kuca"], { sobe: 4 }],
    ["Garaža u stambenoj zgradi", "Tuzla", "Porezna prodaja", 16, "14.500 KM", "Licitacija: 28.01.2027.", 11, ["Uknjiženo"], ["garaza", "fico", "vrata"]],
    ["Proizvodna hala s upravnom zgradom", "Zenica", "Stečajna prodaja", 2400, "1.350.000 KM", "Ponude do: 09.02.2027.", 13, ["Uknjiženo", "Moguće razgledanje"], ["poslovni", "baner-zgrada", "stepenice"], { povrsina: "2.400 m²" }],
    ["Građevinsko zemljište uz magistralu", "Visoko", "Javni natječaj", 3100, "93.000 KM", "Ponude do: 25.01.2027.", 16, ["Uknjiženo", "Bez tereta"], ["zemljiste", "polje", "dolina"], { povrsina: "3.100 m²" }],
    ["Trosoban stan u centru", "Banja Luka, Centar", "Sudska prodaja", 81, "149.000 KM", "Licitacija: 04.02.2027.", 19, ["Uknjiženo", "Moguće razgledanje"], ["stan-trpezarija", "stan-boravak", "kupaonica"], { sobe: 3 }],
    ["Vikendica uz rijeku", "Konjic", "Porezna prodaja", 72, "58.000 KM", "Licitacija: 11.02.2027.", 23, ["Slobodno od lica i stvari"], ["dolina", "dvoriste", "kuhinja"], { sobe: 2 }],
    ["Uredski prostor na prvom spratu", "Bihać", "Javna prodaja", 120, "176.000 KM", "Licitacija: 16.02.2027.", 27, ["Uknjiženo", "Bez tereta"], ["poslovni", "stan-ulaz", "stepenice"]],
  ] satisfies Red[]
).map(([title, loc, vrsta, m2, price, datum, dana, pogodnosti, photos, extra]) => ({
  slug: `javna-${title.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
  title,
  loc,
  vrsta,
  tip: vrsta,
  m2,
  price,
  datum,
  dana,
  pogodnosti,
  photos,
  href: "/javne-prodaje",
  ...extra,
}));

/** Vrsta javnog izvora (filter u modulu i ikona). */
export type VrstaIzvora = "sud" | "porezna" | "stecaj" | "uprava";
export const VRSTE_IZVORA: { id: VrstaIzvora; naziv: string }[] = [
  { id: "sud", naziv: "Sudovi" },
  { id: "porezna", naziv: "Porezna uprava" },
  { id: "stecaj", naziv: "Stečaj" },
  { id: "uprava", naziv: "Općine i javna preduzeća" },
];

/** Način prodaje u oglasu javne institucije. */
export const TIPOVI_PRODAJE_IZVORA = ["Aukcija", "Elektronička dražba", "Javno nadmetanje", "Prikupljanje ponuda", "Direktna prodaja"];

/**
 * Oglas preuzet s web stranice javne institucije (izvor je naziv institucije); datumi objave i isteka oglasa.
 * Oglasi koje donose konektori su pojedinačne nekretnine izvučene iz PDF-a oglasa: naslov "Kuća u Bugojnu", id,
 * link na originalni oglas (prikazuje se tek na stranici oglasa), površina, opis i ured koji prodaje.
 * Cijena je prazna kad u oglasu nije navedena (npr. direktna prodaja bez najniže cijene).
 */
export type OglasIzvora = {
  id?: string;
  izvor: string;
  vrsta: VrstaIzvora;
  naslov: string;
  mjesto: string;
  cijena: string;
  tip: string;
  objavljeno: string;
  istice: string;
  link?: string;
  povrsina?: string;
  opis?: string;
  /** organizacijska jedinica izvora, npr. Kantonalni porezni ured Mostar */
  ured?: string;
};

/** Stalni id oglasa za adresu stranice oglasa (/javne-prodaje/<id>); primjeri dobijaju id iz sadržaja. */
export const idOglasa = (o: OglasIzvora) =>
  o.id ??
  `primjer-${`${o.izvor} ${o.naslov} ${o.objavljeno}`
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

/** Oglasi javnih izvora po državi: sudovi, porezne uprave, stečajni upravnici, općine i javna preduzeća. */
export const JAVNI_IZVORI: Record<Zemlja, OglasIzvora[]> = {
  ba: [
    { izvor: "Općinski sud u Sarajevu", vrsta: "sud", naslov: "Stan, 54 m²", mjesto: "Sarajevo, Novo Sarajevo", cijena: "98.000 KM", tip: "Javno nadmetanje", objavljeno: "06.12.2026.", istice: "12.01.2027." },
    { izvor: "Porezna uprava FBiH", vrsta: "porezna", naslov: "Poslovni prostor, 42 m²", mjesto: "Zenica", cijena: "36.500 KM", tip: "Aukcija", objavljeno: "05.12.2026.", istice: "15.01.2027." },
    { izvor: "Osnovni sud u Banjoj Luci", vrsta: "sud", naslov: "Kuća s dvorištem, 140 m²", mjesto: "Banja Luka", cijena: "187.000 KM", tip: "Javno nadmetanje", objavljeno: "05.12.2026.", istice: "19.01.2027." },
    { izvor: "Stečajni upravnik, Općinski sud u Tuzli", vrsta: "stecaj", naslov: "Skladište, 860 m²", mjesto: "Lukavac", cijena: "412.000 KM", tip: "Prikupljanje ponuda", objavljeno: "05.12.2026.", istice: "22.01.2027." },
    { izvor: "Općina Centar Sarajevo", vrsta: "uprava", naslov: "Građevinsko zemljište, 1.200 m²", mjesto: "Sarajevo, Centar", cijena: "240.000 KM", tip: "Direktna prodaja", objavljeno: "09.12.2026.", istice: "27.01.2027." },
    { izvor: "Poreska uprava Republike Srpske", vrsta: "porezna", naslov: "Garaža, 18 m²", mjesto: "Bijeljina", cijena: "9.800 KM", tip: "Aukcija", objavljeno: "08.12.2026.", istice: "29.01.2027." },
    { izvor: "Općinski sud u Mostaru", vrsta: "sud", naslov: "Stan, 72 m²", mjesto: "Mostar", cijena: "121.000 KM", tip: "Javno nadmetanje", objavljeno: "07.12.2026.", istice: "03.02.2027." },
  ],
  hr: [
    { izvor: "FINA, e-dražbe", vrsta: "sud", naslov: "Stan, 61 m²", mjesto: "Zagreb, Trešnjevka", cijena: "112.000 €", tip: "Elektronička dražba", objavljeno: "06.12.2026.", istice: "13.01.2027." },
    { izvor: "Porezna uprava", vrsta: "porezna", naslov: "Poslovni prostor, 38 m²", mjesto: "Split", cijena: "64.000 €", tip: "Elektronička dražba", objavljeno: "05.12.2026.", istice: "18.01.2027." },
    { izvor: "Općinski sud u Rijeci", vrsta: "sud", naslov: "Kuća s okućnicom, 150 m²", mjesto: "Opatija", cijena: "238.000 €", tip: "Javno nadmetanje", objavljeno: "09.12.2026.", istice: "21.01.2027." },
    { izvor: "Stečajni upravitelj, Trgovački sud u Osijeku", vrsta: "stecaj", naslov: "Proizvodna hala, 1.400 m²", mjesto: "Osijek", cijena: "520.000 €", tip: "Prikupljanje ponuda", objavljeno: "08.12.2026.", istice: "25.01.2027." },
    { izvor: "Grad Zadar", vrsta: "uprava", naslov: "Građevinsko zemljište, 900 m²", mjesto: "Zadar", cijena: "145.000 €", tip: "Prikupljanje ponuda", objavljeno: "07.12.2026.", istice: "01.02.2027." },
    { izvor: "FINA, e-dražbe", vrsta: "sud", naslov: "Apartman, 45 m²", mjesto: "Poreč", cijena: "96.000 €", tip: "Elektronička dražba", objavljeno: "06.12.2026.", istice: "04.02.2027." },
  ],
  rs: [
    { izvor: "Javni izvršitelj, Beograd", vrsta: "sud", naslov: "Stan, 58 m²", mjesto: "Beograd, Zvezdara", cijena: "84.000 €", tip: "Direktna prodaja", objavljeno: "04.12.2026.", istice: "14.01.2027." },
    { izvor: "Poreska uprava Srbije", vrsta: "porezna", naslov: "Lokal, 34 m²", mjesto: "Novi Sad", cijena: "41.000 €", tip: "Aukcija", objavljeno: "05.12.2026.", istice: "19.01.2027." },
    { izvor: "Agencija za licenciranje stečajnih upravnika", vrsta: "stecaj", naslov: "Poslovna zgrada, 2.100 m²", mjesto: "Kragujevac", cijena: "690.000 €", tip: "Prikupljanje ponuda", objavljeno: "08.12.2026.", istice: "26.01.2027." },
    { izvor: "Osnovni sud u Nišu", vrsta: "sud", naslov: "Kuća, 120 m²", mjesto: "Niš", cijena: "72.000 €", tip: "Javno nadmetanje", objavljeno: "07.12.2026.", istice: "02.02.2027." },
    { izvor: "Grad Subotica", vrsta: "uprava", naslov: "Građevinsko zemljište, 1.500 m²", mjesto: "Subotica", cijena: "58.000 €", tip: "Prikupljanje ponuda", objavljeno: "06.12.2026.", istice: "08.02.2027." },
  ],
  me: [
    { izvor: "Osnovni sud u Podgorici", vrsta: "sud", naslov: "Stan, 64 m²", mjesto: "Podgorica", cijena: "92.000 €", tip: "Javno nadmetanje", objavljeno: "01.12.2026.", istice: "15.01.2027." },
    { izvor: "Uprava prihoda i carina", vrsta: "porezna", naslov: "Poslovni prostor, 48 m²", mjesto: "Nikšić", cijena: "38.000 €", tip: "Aukcija", objavljeno: "09.12.2026.", istice: "20.01.2027." },
    { izvor: "Privredni sud Crne Gore", vrsta: "stecaj", naslov: "Hotel, 1.800 m²", mjesto: "Ulcinj", cijena: "1.150.000 €", tip: "Prikupljanje ponuda", objavljeno: "08.12.2026.", istice: "28.01.2027." },
    { izvor: "Opština Budva", vrsta: "uprava", naslov: "Građevinsko zemljište, 700 m²", mjesto: "Budva", cijena: "210.000 €", tip: "Prikupljanje ponuda", objavljeno: "07.12.2026.", istice: "05.02.2027." },
    { izvor: "Osnovni sud u Kotoru", vrsta: "sud", naslov: "Apartman, 42 m²", mjesto: "Kotor", cijena: "118.000 €", tip: "Javno nadmetanje", objavljeno: "06.12.2026.", istice: "10.02.2027." },
  ],
};

/*
 * Arhiva i prikaz: svaki preuzeti oglas ostaje trajno u arhivi. Na stranici se prikazuje dok traje i još
 * DANA_NAKON_ISTEKA dana nakon isteka (s oznakom da je istekao), a poslije toga je samo u arhivi, gdje se
 * pretražuje interno (kontrolni panel, segment Javne prodaje).
 */
export const DANA_NAKON_ISTEKA = 60;
const DAN = 864e5;

/** "12.01.2027." -> datum (početak dana). */
export const datumIz = (s: string) => {
  const [d, m, y] = s.split(".").map(Number);
  return new Date(y, m - 1, d);
};
const pocetakDana = (t: Date) => new Date(t.getFullYear(), t.getMonth(), t.getDate());
/** Oglas je istekao: datum isteka je prošao. */
export const istekao = (o: OglasIzvora, danas = new Date()) => datumIz(o.istice) < pocetakDana(danas);
/** Oglas se prikazuje na stranici: nije istekao ili je istekao prije najviše DANA_NAKON_ISTEKA dana. */
export const naStranici = (o: OglasIzvora, danas = new Date()) => datumIz(o.istice).getTime() + DANA_NAKON_ISTEKA * DAN >= pocetakDana(danas).getTime();

/** Ranije preuzeti oglasi (istekli): neki se još prikazuju (do 60 dana nakon isteka), ostali su samo u arhivi. */
export const ARHIVA_IZVORA: Record<Zemlja, OglasIzvora[]> = {
  ba: [
    { izvor: "Porezna uprava FBiH", vrsta: "porezna", naslov: "Stan, 47 m²", mjesto: "Tuzla", cijena: "61.000 KM", tip: "Direktna prodaja", objavljeno: "03.11.2026.", istice: "24.11.2026." },
    { izvor: "Općinski sud u Sarajevu", vrsta: "sud", naslov: "Poslovni prostor, 88 m²", mjesto: "Sarajevo, Centar", cijena: "205.000 KM", tip: "Javno nadmetanje", objavljeno: "14.10.2026.", istice: "18.11.2026." },
    { izvor: "Porezna uprava FBiH", vrsta: "porezna", naslov: "Kuća, 110 m²", mjesto: "Travnik", cijena: "74.000 KM", tip: "Aukcija", objavljeno: "02.09.2026.", istice: "30.09.2026." },
    { izvor: "Osnovni sud u Banjoj Luci", vrsta: "sud", naslov: "Stan, 63 m²", mjesto: "Banja Luka", cijena: "118.000 KM", tip: "Javno nadmetanje", objavljeno: "21.08.2026.", istice: "25.09.2026." },
    { izvor: "Stečajni upravnik, Općinski sud u Tuzli", vrsta: "stecaj", naslov: "Proizvodna hala, 1.900 m²", mjesto: "Živinice", cijena: "760.000 KM", tip: "Prikupljanje ponuda", objavljeno: "10.07.2026.", istice: "14.08.2026." },
    { izvor: "Općina Centar Sarajevo", vrsta: "uprava", naslov: "Građevinsko zemljište, 650 m²", mjesto: "Sarajevo, Centar", cijena: "131.000 KM", tip: "Prikupljanje ponuda", objavljeno: "05.06.2026.", istice: "06.07.2026." },
  ],
  hr: [
    { izvor: "FINA, e-dražbe", vrsta: "sud", naslov: "Stan, 52 m²", mjesto: "Zagreb, Dubrava", cijena: "89.000 €", tip: "Elektronička dražba", objavljeno: "20.10.2026.", istice: "25.11.2026." },
    { izvor: "Porezna uprava", vrsta: "porezna", naslov: "Garaža, 15 m²", mjesto: "Rijeka", cijena: "12.000 €", tip: "Elektronička dražba", objavljeno: "01.09.2026.", istice: "29.09.2026." },
    { izvor: "Općinski sud u Rijeci", vrsta: "sud", naslov: "Apartman, 39 m²", mjesto: "Crikvenica", cijena: "84.000 €", tip: "Javno nadmetanje", objavljeno: "15.07.2026.", istice: "20.08.2026." },
  ],
  rs: [
    { izvor: "Javni izvršitelj, Beograd", vrsta: "sud", naslov: "Stan, 44 m²", mjesto: "Beograd, Voždovac", cijena: "67.000 €", tip: "Direktna prodaja", objavljeno: "28.10.2026.", istice: "27.11.2026." },
    { izvor: "Poreska uprava Srbije", vrsta: "porezna", naslov: "Kuća, 95 m²", mjesto: "Čačak", cijena: "38.000 €", tip: "Aukcija", objavljeno: "12.08.2026.", istice: "16.09.2026." },
  ],
  me: [
    { izvor: "Uprava prihoda i carina", vrsta: "porezna", naslov: "Stan, 51 m²", mjesto: "Bar", cijena: "71.000 €", tip: "Aukcija", objavljeno: "22.10.2026.", istice: "26.11.2026." },
    { izvor: "Osnovni sud u Podgorici", vrsta: "sud", naslov: "Poslovni prostor, 70 m²", mjesto: "Podgorica", cijena: "98.000 €", tip: "Javno nadmetanje", objavljeno: "06.08.2026.", istice: "10.09.2026." },
  ],
};

/**
 * Svi preuzeti oglasi države (trenutni i arhiva), najnoviji prvi. Za izvore čiji konektor radi uživo (`uzivo`)
 * primjeri se zamjenjuju stvarnim oglasima iz arhive.
 */
export const oglasiIzvora = (z: Zemlja, uzivo: UzivoIzvor[] = []) => {
  const zamijenjeni = new Set(uzivo.map((u) => KONEKTORI.find((k) => k.id === u.konektor)).filter((k) => k?.zemlja === z).map((k) => k!.naziv));
  const stvarni = uzivo.filter((u) => KONEKTORI.find((k) => k.id === u.konektor)?.zemlja === z).flatMap((u) => u.oglasi);
  return [...JAVNI_IZVORI[z], ...ARHIVA_IZVORA[z]]
    .filter((o) => !zamijenjeni.has(o.izvor))
    .concat(stvarni)
    .sort((a, b) => datumIz(b.objavljeno).getTime() - datumIz(a.objavljeno).getTime());
};

/*
 * Konektori: za svaki javni izvor jedan konektor koji automatski preuzima oglase (API, HTML stranica ili PDF).
 * Konektori se definišu pojedinačno; do tada su statusi i brojevi u kontrolnom panelu demo vrijednosti.
 */
export type StatusKonektora = "aktivan" | "upozorenje" | "greska" | "pauziran";
export const STATUSI_KONEKTORA: Record<StatusKonektora, string> = {
  aktivan: "Aktivan",
  upozorenje: "Upozorenje",
  greska: "Greška",
  pauziran: "Pauziran",
};
export type Konektor = {
  id: string;
  /** naziv izvora, isti kao `izvor` u oglasima */
  naziv: string;
  zemlja: Zemlja;
  vrsta: VrstaIzvora;
  /** stranica s koje se preuzima (kad je poznata) */
  url?: string;
  nacin: "API (JSON)" | "HTML stranica" | "PDF dokumenti";
  /** koliko često se preuzima, u minutama */
  svakih: number;
  status: StatusKonektora;
  /** zadnje preuzimanje i zadnje uspješno preuzimanje ("10.12.2026. 08:00") */
  zadnje: string;
  zadnjeUspjesno: string;
  /** oglasa pročitano u zadnjem preuzimanju, od toga novih */
  procitano: number;
  novih: number;
  /** ukupno pročitano otkad konektor radi */
  ukupno: number;
  /** opis problema (upozorenje, greška) */
  poruka?: string;
};

/** Stanje i oglasi konektora koji radi uživo (s arhivom na serveru), za stranicu i kontrolni panel. */
export type UzivoIzvor = Pick<Konektor, "status" | "zadnje" | "zadnjeUspjesno" | "procitano" | "novih" | "ukupno" | "poruka"> & {
  konektor: string;
  oglasi: OglasIzvora[];
};

/** Konektori sa stvarnim stanjem tamo gdje rade uživo; `uzivo: false` su još demo vrijednosti. */
export const konektoriSaStanjem = (uzivo: UzivoIzvor[] = []) =>
  KONEKTORI.map((k) => {
    const u = uzivo.find((x) => x.konektor === k.id);
    if (!u) return { ...k, uzivo: false };
    return { ...k, status: u.status, zadnje: u.zadnje, zadnjeUspjesno: u.zadnjeUspjesno, procitano: u.procitano, novih: u.novih, ukupno: u.ukupno, poruka: u.poruka, uzivo: true };
  });

export const KONEKTORI: Konektor[] = [
  { id: "ba-pufbih", naziv: "Porezna uprava FBiH", zemlja: "ba", vrsta: "porezna", url: "https://www.pufbih.ba/prinudna-naplata", nacin: "API (JSON)", svakih: 60, status: "aktivan", zadnje: "10.12.2026. 08:00", zadnjeUspjesno: "10.12.2026. 08:00", procitano: 32, novih: 1, ukupno: 418 },
  { id: "ba-purs", naziv: "Poreska uprava Republike Srpske", zemlja: "ba", vrsta: "porezna", nacin: "HTML stranica", svakih: 120, status: "upozorenje", zadnje: "10.12.2026. 07:00", zadnjeUspjesno: "10.12.2026. 07:00", procitano: 14, novih: 0, ukupno: 196, poruka: "Kod 2 oglasa nije pronađen datum isteka (promijenjen izgled stranice)." },
  { id: "ba-os-sarajevo", naziv: "Općinski sud u Sarajevu", zemlja: "ba", vrsta: "sud", nacin: "HTML stranica", svakih: 120, status: "aktivan", zadnje: "10.12.2026. 07:30", zadnjeUspjesno: "10.12.2026. 07:30", procitano: 21, novih: 2, ukupno: 287 },
  { id: "ba-os-banjaluka", naziv: "Osnovni sud u Banjoj Luci", zemlja: "ba", vrsta: "sud", nacin: "PDF dokumenti", svakih: 240, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 9, novih: 0, ukupno: 133 },
  { id: "ba-os-mostar", naziv: "Općinski sud u Mostaru", zemlja: "ba", vrsta: "sud", nacin: "HTML stranica", svakih: 120, status: "greska", zadnje: "10.12.2026. 07:45", zadnjeUspjesno: "08.12.2026. 13:45", procitano: 0, novih: 0, ukupno: 94, poruka: "Stranica izvora nije dostupna (HTTP 503) u zadnja 3 pokušaja." },
  { id: "ba-stecaj-tuzla", naziv: "Stečajni upravnik, Općinski sud u Tuzli", zemlja: "ba", vrsta: "stecaj", nacin: "HTML stranica", svakih: 360, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 4, novih: 0, ukupno: 51 },
  { id: "ba-opcina-centar", naziv: "Općina Centar Sarajevo", zemlja: "ba", vrsta: "uprava", nacin: "HTML stranica", svakih: 720, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 3, novih: 1, ukupno: 27 },
  { id: "hr-fina", naziv: "FINA, e-dražbe", zemlja: "hr", vrsta: "sud", nacin: "HTML stranica", svakih: 60, status: "aktivan", zadnje: "10.12.2026. 08:00", zadnjeUspjesno: "10.12.2026. 08:00", procitano: 146, novih: 6, ukupno: 2315 },
  { id: "hr-porezna", naziv: "Porezna uprava", zemlja: "hr", vrsta: "porezna", nacin: "HTML stranica", svakih: 120, status: "aktivan", zadnje: "10.12.2026. 07:00", zadnjeUspjesno: "10.12.2026. 07:00", procitano: 38, novih: 1, ukupno: 512 },
  { id: "hr-os-rijeka", naziv: "Općinski sud u Rijeci", zemlja: "hr", vrsta: "sud", nacin: "PDF dokumenti", svakih: 240, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 11, novih: 0, ukupno: 140 },
  { id: "hr-ts-osijek", naziv: "Stečajni upravitelj, Trgovački sud u Osijeku", zemlja: "hr", vrsta: "stecaj", nacin: "HTML stranica", svakih: 360, status: "pauziran", zadnje: "01.12.2026. 06:00", zadnjeUspjesno: "01.12.2026. 06:00", procitano: 5, novih: 0, ukupno: 48, poruka: "Pauzirano ručno dok se ne provjeri novi format oglasa." },
  { id: "hr-zadar", naziv: "Grad Zadar", zemlja: "hr", vrsta: "uprava", nacin: "HTML stranica", svakih: 720, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 2, novih: 0, ukupno: 19 },
  { id: "rs-izvrsitelji", naziv: "Javni izvršitelj, Beograd", zemlja: "rs", vrsta: "sud", nacin: "HTML stranica", svakih: 120, status: "aktivan", zadnje: "10.12.2026. 07:00", zadnjeUspjesno: "10.12.2026. 07:00", procitano: 57, novih: 3, ukupno: 804 },
  { id: "rs-poreska", naziv: "Poreska uprava Srbije", zemlja: "rs", vrsta: "porezna", nacin: "HTML stranica", svakih: 120, status: "aktivan", zadnje: "10.12.2026. 07:00", zadnjeUspjesno: "10.12.2026. 07:00", procitano: 18, novih: 0, ukupno: 233 },
  { id: "rs-stecaj", naziv: "Agencija za licenciranje stečajnih upravnika", zemlja: "rs", vrsta: "stecaj", nacin: "PDF dokumenti", svakih: 360, status: "greska", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "05.12.2026. 06:00", procitano: 0, novih: 0, ukupno: 76, poruka: "PDF oglasa se ne može pročitati (skenirani dokument bez teksta)." },
  { id: "rs-os-nis", naziv: "Osnovni sud u Nišu", zemlja: "rs", vrsta: "sud", nacin: "HTML stranica", svakih: 240, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 6, novih: 0, ukupno: 61 },
  { id: "rs-subotica", naziv: "Grad Subotica", zemlja: "rs", vrsta: "uprava", nacin: "HTML stranica", svakih: 720, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 1, novih: 0, ukupno: 12 },
  { id: "me-os-podgorica", naziv: "Osnovni sud u Podgorici", zemlja: "me", vrsta: "sud", nacin: "HTML stranica", svakih: 240, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 7, novih: 0, ukupno: 88 },
  { id: "me-uprava-prihoda", naziv: "Uprava prihoda i carina", zemlja: "me", vrsta: "porezna", nacin: "HTML stranica", svakih: 120, status: "upozorenje", zadnje: "10.12.2026. 07:00", zadnjeUspjesno: "10.12.2026. 07:00", procitano: 9, novih: 0, ukupno: 102, poruka: "Preuzimanje traje duže od uobičajenog (42 s)." },
  { id: "me-privredni-sud", naziv: "Privredni sud Crne Gore", zemlja: "me", vrsta: "stecaj", nacin: "PDF dokumenti", svakih: 360, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 3, novih: 0, ukupno: 34 },
  { id: "me-budva", naziv: "Opština Budva", zemlja: "me", vrsta: "uprava", nacin: "HTML stranica", svakih: 720, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 2, novih: 0, ukupno: 15 },
  { id: "me-os-kotor", naziv: "Osnovni sud u Kotoru", zemlja: "me", vrsta: "sud", nacin: "HTML stranica", svakih: 240, status: "aktivan", zadnje: "10.12.2026. 06:00", zadnjeUspjesno: "10.12.2026. 06:00", procitano: 4, novih: 0, ukupno: 41 },
];
