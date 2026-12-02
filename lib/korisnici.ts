/**
 * Tipovi korisnika, paketi i prava pristupa (interna klasifikacija iz "02 Kvadrator korisnici 3.xlsx").
 *
 * Šifre:
 * - K_NN       neregistrovani korisnik
 * - K_RK_0     privatno lice (registrovani korisnik)
 * - K_PRO_0    pravno lice, jedan korisnik
 * - K_PRO_<G><U> pravno lice s više korisnika: grupa G (A agencija, I institucija, N novogradnja, MK montažne kuće)
 *              i uloga U (1 vlasnik/administrator, 2 administrator, 3 agent ili prodajni manager, 4 administracija sadržaja)
 * - K_ORG1..5  interni korisnici Kvadratora
 *
 * Ovaj fajl nema stanja ni pristupa podacima: koristi ga i server i preglednik.
 */

export type Grupa = "A" | "I" | "N" | "MK";
export type Uloga = 1 | 2 | 3 | 4 | 5;
export const ULOGE: Uloga[] = [1, 2, 3, 4, 5];
export type SifraTima = `K_PRO_${Grupa}${Uloga}`;
export type SifraInterna = "K_ORG1" | "K_ORG2" | "K_ORG3" | "K_ORG4" | "K_ORG5";
export type Sifra = "K_NN" | "K_RK_0" | "K_PRO_0" | SifraTima | SifraInterna;

export const GRUPE: Record<Grupa, { naziv: string; kratko: string; opis: string }> = {
  A: { naziv: "Agencija za promet nekretnina", kratko: "Agencija", opis: "Agencije koje posreduju u prodaji i najmu nekretnina." },
  I: { naziv: "Institucija", kratko: "Institucija", opis: "Banke, osiguranja, sudski vještaci i slične institucije." },
  N: { naziv: "Investitor / novogradnja", kratko: "Novogradnja", opis: "Investitori i graditelji stambenih i poslovnih projekata." },
  MK: { naziv: "Proizvođač montažnih kuća", kratko: "Montažne kuće", opis: "Proizvođači i prodavci montažnih kuća." },
};

/**
 * Nazivi uloga unutar firme; kod agencija je uloga 3 "Agent za nekretnine", kod ostalih "Prodajni manager".
 * Uloga 5 (Marketing specijalist) je dodatak tabeli: promotivni sadržaj, statistika i društvene mreže, u svim timovima.
 */
export function nazivUloge(g: Grupa, u: Uloga) {
  return u === 1
    ? "Vlasnik/Administrator"
    : u === 2
      ? "Administrator"
      : u === 3
        ? g === "A"
          ? "Agent za nekretnine"
          : "Prodajni manager"
        : u === 4
          ? "Administracija sadržaja"
          : "Marketing specijalist";
}

export const INTERNE: Record<SifraInterna, string> = {
  K_ORG1: "Super administrator / Vlasnik",
  K_ORG2: "Administrator",
  K_ORG3: "Demonstrator",
  K_ORG4: "Korisnička podrška",
  K_ORG5: "Interni korisnik",
};

export function rastavi(s: Sifra): { grupa: Grupa; uloga: Uloga } | null {
  const r = /^K_PRO_(A|I|N|MK)([1-5])$/.exec(s);
  return r ? { grupa: r[1] as Grupa, uloga: Number(r[2]) as Uloga } : null;
}
export const sifraTima = (g: Grupa, u: Uloga) => `K_PRO_${g}${u}` as SifraTima;
export const jeInterni = (s: Sifra): s is SifraInterna => s.startsWith("K_ORG");
export const jeFirma = (s: Sifra) => s === "K_PRO_0" || rastavi(s) !== null;

export function nazivTipa(s: Sifra): string {
  if (s === "K_NN") return "Neregistrovani korisnik";
  if (s === "K_RK_0") return "Privatno lice";
  if (s === "K_PRO_0") return "Pravno lice (jedan korisnik)";
  if (jeInterni(s)) return `Kvadrator: ${INTERNE[s]}`;
  const t = rastavi(s)!;
  return `${GRUPE[t.grupa].kratko}: ${nazivUloge(t.grupa, t.uloga)}`;
}

/** Sve šifre, redom kao u tabeli (za izbor tipa u kontrolnom panelu). */
export const SVE_SIFRE: Sifra[] = [
  "K_RK_0",
  "K_PRO_0",
  ...(["A", "I", "N", "MK"] as Grupa[]).flatMap((g) => ULOGE.map((u) => sifraTima(g, u))),
  "K_ORG1",
  "K_ORG2",
  "K_ORG3",
  "K_ORG4",
  "K_ORG5",
];

/** Izbori pri registraciji; ko registruje firmu s više korisnika postaje njen vlasnik (uloga 1). */
export const REGISTRACIJA: { sifra: Sifra; naziv: string; opis: string }[] = [
  { sifra: "K_RK_0", naziv: "Privatno lice", opis: "Prodajem, iznajmljujem ili tražim nekretninu za sebe." },
  { sifra: "K_PRO_0", naziv: "Firma (jedan korisnik)", opis: "Pravno lice koje oglašava vlastite nekretnine." },
  { sifra: "K_PRO_A1", naziv: GRUPE.A.naziv, opis: GRUPE.A.opis },
  { sifra: "K_PRO_I1", naziv: GRUPE.I.naziv, opis: GRUPE.I.opis },
  { sifra: "K_PRO_N1", naziv: GRUPE.N.naziv, opis: GRUPE.N.opis },
  { sifra: "K_PRO_MK1", naziv: GRUPE.MK.naziv, opis: GRUPE.MK.opis },
];

// ---------------------------------------------------------------------------------------------------------------
// Paketi (nivo usluge) za firme s više korisnika

export type Paket = "osnovni" | "standard" | "premium";
export const PAKETI: Record<Paket, { naziv: string; oglasa: number; tim: number; izdvajanja: number }> = {
  osnovni: { naziv: "Osnovni", oglasa: 25, tim: 3, izdvajanja: 0 },
  standard: { naziv: "Standard", oglasa: 100, tim: 10, izdvajanja: 5 },
  premium: { naziv: "Premium", oglasa: Infinity, tim: Infinity, izdvajanja: 20 },
};
export const PAKETI_REDOM: Paket[] = ["osnovni", "standard", "premium"];

// ---------------------------------------------------------------------------------------------------------------
// Opcije (prava)

export type Opcija =
  | "pregled"
  | "kontakt"
  | "sacuvano"
  | "objava"
  | "izdvajanje"
  | "profilFirme"
  | "statistika"
  | "tim"
  | "uvoz"
  | "javneProdaje"
  | "projekti"
  | "katalogMK"
  | "tv"
  | "drustvene"
  | "objaveMreze"
  | "vlastitiLogo"
  | "naplata";

export const OPCIJE: Record<Opcija, { naziv: string; opis: string }> = {
  pregled: { naziv: "Pregled i pretraga oglasa", opis: "Pretraga, filteri i stranice oglasa." },
  kontakt: { naziv: "Kontakt oglašivača", opis: "Slanje poruka oglašivačima." },
  sacuvano: { naziv: "Sačuvani oglasi i pretrage", opis: "Spašene nekretnine, pretrage i obavijesti o novim oglasima." },
  objava: { naziv: "Objava oglasa", opis: "Objava i uređivanje vlastitih oglasa." },
  izdvajanje: { naziv: "Plaćeno izdvajanje oglasa", opis: "Isticanje oglasa na početnoj i u rezultatima pretrage." },
  profilFirme: { naziv: "Javni profil firme", opis: "Stranica firme s logom, opisom i svim oglasima." },
  statistika: { naziv: "Statistika oglasa", opis: "Pregledi, spašavanja i upiti po oglasu." },
  tim: { naziv: "Tim", opis: "Pozivanje i uklanjanje članova tima." },
  uvoz: { naziv: "Masovni uvoz oglasa", opis: "Uvoz oglasa iz XML ili CSV fajla." },
  javneProdaje: { naziv: "Javne prodaje", opis: "Objava stečajnih, izvršnih i aukcijskih prodaja." },
  projekti: { naziv: "Projekti novogradnje", opis: "Stranica projekta sa stanovima i poslovnim jedinicama." },
  katalogMK: { naziv: "Katalog montažnih kuća", opis: "Modeli montažnih kuća s cijenama i tlocrtima." },
  tv: { naziv: "Kvadrator TV", opis: "Video predstavljanje nekretnina i projekata." },
  drustvene: { naziv: "Upiti s društvenih mreža", opis: "Upiti (leadovi) iz Facebook i Instagram oglasa, dodjela agentu i praćenje statusa." },
  objaveMreze: { naziv: "Objave za društvene mreže", opis: "Tekst i slika objave za Facebook, Instagram, priče, LinkedIn i X, iz gotovog ili vlastitog predloška." },
  vlastitiLogo: { naziv: "Logo firme na objavama", opis: "Slike objava nose logo vaše firme, a logo Kvadratora je diskretno u uglu." },
  naplata: { naziv: "Paket i naplata", opis: "Promjena paketa, fakture i plaćanje izdvajanja." },
};

/** Opcije koje ima sama vrsta korisnika (prije ograničenja uloge unutar firme). */
const PO_VRSTI: Record<"K_NN" | "K_RK_0" | "K_PRO_0" | Grupa, Opcija[]> = {
  K_NN: ["pregled"],
  K_RK_0: ["pregled", "kontakt", "sacuvano", "objava", "izdvajanje", "statistika", "objaveMreze", "naplata"],
  K_PRO_0: ["pregled", "kontakt", "sacuvano", "objava", "izdvajanje", "profilFirme", "statistika", "objaveMreze", "naplata"],
  A: ["pregled", "kontakt", "sacuvano", "objava", "izdvajanje", "profilFirme", "statistika", "tim", "uvoz", "tv", "drustvene", "objaveMreze", "vlastitiLogo", "naplata"],
  I: ["pregled", "kontakt", "sacuvano", "objava", "izdvajanje", "profilFirme", "statistika", "tim", "uvoz", "javneProdaje", "drustvene", "objaveMreze", "vlastitiLogo", "naplata"],
  N: ["pregled", "kontakt", "sacuvano", "objava", "izdvajanje", "profilFirme", "statistika", "tim", "uvoz", "projekti", "tv", "drustvene", "objaveMreze", "vlastitiLogo", "naplata"],
  MK: ["pregled", "kontakt", "sacuvano", "objava", "izdvajanje", "profilFirme", "statistika", "tim", "katalogMK", "tv", "drustvene", "objaveMreze", "vlastitiLogo", "naplata"],
};

/** Šta uloga unutar firme NE smije (vlasnik smije sve). */
const BEZ_ULOGE: Record<Uloga, Opcija[]> = {
  1: [],
  2: ["naplata"],
  3: ["naplata", "tim", "profilFirme", "uvoz", "drustvene"],
  4: ["naplata", "tim", "izdvajanje", "drustvene"],
  // marketing: promocija i statistika svih oglasa firme, ali ne objavljuje i ne mijenja oglase
  5: ["naplata", "tim", "uvoz", "objava", "javneProdaje", "projekti", "katalogMK"],
};

/** Koliko oglasa uloga vidi i uređuje unutar firme. */
export type Doseg = "nista" | "svoji" | "firma";
export function dosegOglasa(s: Sifra): Doseg {
  const t = rastavi(s);
  if (!t) return s === "K_NN" || jeInterni(s) ? "nista" : "svoji";
  return t.uloga === 3 ? "svoji" : "firma";
}
/** Administracija sadržaja uređuje oglase firme, ali ih ne briše; marketing ih samo vidi. */
export const smijeBrisatiOglase = (s: Sifra) => { const u = rastavi(s)?.uloga; return u !== 4 && u !== 5; };
export const smijeUredjivatiOglase = (s: Sifra) => dosegOglasa(s) !== "nista" && rastavi(s)?.uloga !== 5;

export function opcije(s: Sifra): Opcija[] {
  if (jeInterni(s)) return ["pregled", "kontakt", "sacuvano"];
  const t = rastavi(s);
  if (!t) return PO_VRSTI[s as "K_NN" | "K_RK_0" | "K_PRO_0"];
  return PO_VRSTI[t.grupa].filter((o) => !BEZ_ULOGE[t.uloga].includes(o));
}
export const ima = (s: Sifra, o: Opcija) => opcije(s).includes(o);

/** Ko bi imao zaključanu opciju, za poruku "dostupno za ..." uz zaključanu karticu. */
export function kojiTipoviImaju(o: Opcija): string[] {
  const out: string[] = [];
  if (PO_VRSTI.K_RK_0.includes(o)) out.push("privatna lica");
  if (PO_VRSTI.K_PRO_0.includes(o)) out.push("firme");
  for (const g of ["A", "I", "N", "MK"] as Grupa[]) if (PO_VRSTI[g].includes(o)) out.push(GRUPE[g].kratko.toLowerCase());
  return [...new Set(out)];
}

/** Ograničenja po tipu i paketu (Infinity = bez ograničenja). */
export function limiti(s: Sifra, paket: Paket = "osnovni") {
  if (s === "K_RK_0") return { oglasa: 3, tim: 0, izdvajanja: 0 };
  if (s === "K_PRO_0") return { oglasa: 10, tim: 0, izdvajanja: 0 };
  if (rastavi(s)) return { oglasa: PAKETI[paket].oglasa, tim: PAKETI[paket].tim, izdvajanja: PAKETI[paket].izdvajanja };
  return { oglasa: 0, tim: 0, izdvajanja: 0 };
}
/** Paketi postoje samo za firme s više korisnika. */
export const imaPakete = (s: Sifra) => rastavi(s) !== null;

// ---------------------------------------------------------------------------------------------------------------
// Prava u internom kontrolnom panelu

export type PravoPanela = "pregled" | "moderacija" | "blokiranje" | "tipIPaket" | "interni";
const PANEL: Record<SifraInterna, PravoPanela[]> = {
  K_ORG1: ["pregled", "moderacija", "blokiranje", "tipIPaket", "interni"],
  K_ORG2: ["pregled", "moderacija", "blokiranje", "tipIPaket"],
  K_ORG3: ["pregled"],
  K_ORG4: ["pregled", "blokiranje"],
  K_ORG5: ["pregled", "moderacija"],
};
export const pravaPanela = (s: Sifra): PravoPanela[] => (jeInterni(s) ? PANEL[s] : []);
export const imaPanel = (s: Sifra, p: PravoPanela = "pregled") => pravaPanela(s).includes(p);

/** Slike objava nose logo firme samo za firme s paketom; besplatni i privatni korisnici dobijaju logo Kvadratora. */
export const logoFirmeNaObjavama = (s: Sifra) => ima(s, "vlastitiLogo");

/**
 * Historijska statistika cijena (završeni oglasi: realizovane cijene, razlike, vrijeme do prodaje, razlozi).
 * Firme s timom: vlasnik uvijek, ostali članovi samo ako im vlasnik dozvoli. Korisnik bez tima vidi svoju historiju.
 */
export function vidiHistoriju(k: { sifra: Sifra; vidiHistoriju?: boolean }) {
  const t = rastavi(k.sifra);
  if (!t) return !jeInterni(k.sifra);
  return t.uloga === 1 || !!k.vidiHistoriju;
}
export const jeVlasnik = (s: Sifra) => rastavi(s)?.uloga === 1;

/** Stranica Alati (oglasi, statistika, marketing, tim, paket, historija) postoji za sve registrovane korisnike osim internih. */
export const imaAlate = (s: Sifra) => s !== "K_NN" && !jeInterni(s);
