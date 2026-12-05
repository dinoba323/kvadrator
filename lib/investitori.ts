import type { PhotoKey } from "./photos";

/** Faza projekta; završeni projekti idu u posebnu rubriku. */
export type StatusProjekta = "Dozvole" | "Grubi radovi" | "Završni radovi" | "Useljivo" | "Završen";

/** Projekat investitora (aktuelni ili završeni). */
export type ProjekatInvestitora = {
  slug: string;
  naziv: string;
  lokacija: string;
  status: StatusProjekta;
  /** "Useljenje XII/2027." za aktuelne, "Završen 2023." za završene */
  rok: string;
  photo: PhotoKey;
  /** glavna slika je 3D prikaz (vizualizacija), ne fotografija */
  render?: boolean;
  /**
   * Izdvojeni projekat (najviše jedan po investitoru): prikazuje se preko većeg dijela stranice, s glavnom
   * fotografijom ili 3D prikazom. Bez izdvojenog projekta stranica počinje predstavljanjem investitora.
   */
  izdvojen?: boolean;
  /** završen i useljen (ide u "Završeni projekti"); oznaka je odvojena od teksta statusa jer se tekst prevodi */
  zavrsen?: boolean;
  opis: string;
  stanova: number;
  povrsine: string;
  spratova: number;
  /** udio prodanih stanova, 0–100 */
  prodano: number;
  /** najniža cijena u ponudi; prazno kad je sve prodano */
  cijenaOd: string;
};

/** Ranije izvedeni radovi (i za druge naručioce): poslovni, javni, stambeni objekti. */
export type Referenca = { naziv: string; lokacija: string; godina: number; vrsta: string; narucilac: string; photo: PhotoKey };

export type Investitor = {
  slug: string;
  naziv: string;
  /** dva slova za znak kad nema logotipa */
  inicijali: string;
  opis: string;
  osnovan: number;
  sjediste: string;
  telefon: string;
  email: string;
  /**
   * Firma iz demo baze (Alati → Projekti) koja vodi projekte ovog investitora: u pregledniku stranica prikazuje
   * projekte iz Alata (objavljene, izmijenjene, izdvojene), a ovdje upisani su početno stanje.
   */
  firmaId?: string;
  projekti: ProjekatInvestitora[];
  reference: Referenca[];
};

/** Primjeri investitora (ilustrativni podaci, kao i ostali oglasi na sajtu). */
export const INVESTITORI: Investitor[] = [
  {
    slug: "horizont-invest",
    naziv: "Horizont Invest",
    inicijali: "HI",
    opis: "Gradimo stambene zgrade s garažama, liftovima i energetskim certifikatom A. Svaki stan prodajemo s jasnim rokom useljenja i bankovnom garancijom.",
    osnovan: 2004,
    sjediste: "Sarajevo",
    telefon: "+387 33 000 100",
    email: "prodaja@horizont-invest.primjer",
    firmaId: "f-n",
    projekti: [
      {
        slug: "rezidencija-horizont",
        naziv: "Rezidencija Horizont",
        lokacija: "Grbavica, Novo Sarajevo",
        status: "Grubi radovi",
        rok: "Useljenje 2027.",
        photo: "baner-zgrada",
        render: true,
        izdvojen: true,
        opis: "Moderna zgrada s 12 spratova, panoramskim terasama i podzemnom garažom. Stanovi od garsonijera do penthousea.",
        stanova: 96,
        povrsine: "38–140 m²",
        spratova: 12,
        prodano: 46,
        cijenaOd: "168.000 KM",
      },
      {
        slug: "zgrada-uz-miljacku",
        naziv: "Zgrada uz Miljacku",
        lokacija: "Grbavica, Novo Sarajevo",
        status: "Završni radovi",
        rok: "Useljenje XII/2026.",
        photo: "novogradnja",
        opis: "Stambena zgrada uz šetalište, s lođama prema rijeci i ostavama u podrumu.",
        stanova: 38,
        povrsine: "42–118 m²",
        spratova: 7,
        prodano: 81,
        cijenaOd: "189.000 KM",
      },
      {
        slug: "kvart-uz-park",
        naziv: "Kvart uz park",
        lokacija: "Bistrik, Stari grad",
        status: "Dozvole",
        rok: "Početak gradnje 2027.",
        photo: "kartica-novogradnja",
        render: true,
        opis: "Tri niže zgrade oko zajedničkog parka, s igralištem i garažom ispod cijelog kompleksa.",
        stanova: 24,
        povrsine: "45–96 m²",
        spratova: 4,
        prodano: 8,
        cijenaOd: "215.000 KM",
      },
      {
        slug: "stambeni-niz-stup",
        naziv: "Stambeni niz na Stupu",
        lokacija: "Stup, Ilidža",
        status: "Završen",
        zavrsen: true,
        rok: "Završen 2024.",
        photo: "stan-balkon",
        opis: "Niz od šest zgrada s 64 stana i garažom u podrumu.",
        stanova: 64,
        povrsine: "36–88 m²",
        spratova: 5,
        prodano: 100,
        cijenaOd: "",
      },
      {
        slug: "vile-na-bjelavama",
        naziv: "Vile na Bjelavama",
        lokacija: "Bjelave, Centar",
        status: "Završen",
        zavrsen: true,
        rok: "Završen 2022.",
        photo: "stan-trpezarija",
        opis: "Dvanaest stanova s terasama i pogledom na grad.",
        stanova: 12,
        povrsine: "74–152 m²",
        spratova: 3,
        prodano: 92,
        cijenaOd: "410.000 KM",
      },
      {
        slug: "zgrada-aria",
        naziv: "Zgrada Aria",
        lokacija: "Dobrinja, Novi Grad",
        status: "Završen",
        zavrsen: true,
        rok: "Završen 2019.",
        photo: "stan-dnevni",
        opis: "Stambeno-poslovna zgrada s lokalima u prizemlju.",
        stanova: 42,
        povrsine: "40–92 m²",
        spratova: 8,
        prodano: 100,
        cijenaOd: "",
      },
    ],
    reference: [
      { naziv: "Poslovni centar Trg", lokacija: "Marijin Dvor, Centar", godina: 2021, vrsta: "Poslovni objekat", narucilac: "Privatni investitor", photo: "trg" },
      { naziv: "Osnovna škola, rekonstrukcija", lokacija: "Hrasno, Novo Sarajevo", godina: 2020, vrsta: "Javni objekat", narucilac: "Općina Novo Sarajevo", photo: "stepenice" },
      { naziv: "Hotel u Starom gradu", lokacija: "Baščaršija, Stari grad", godina: 2018, vrsta: "Turistički objekat", narucilac: "Privatni investitor", photo: "stari-grad" },
      { naziv: "Trgovački lokali uz šetalište", lokacija: "Ilidža", godina: 2016, vrsta: "Poslovni objekat", narucilac: "Privatni investitor", photo: "izlozi" },
    ],
  },
  {
    slug: "bosna-stan",
    naziv: "Bosna stan",
    inicijali: "BS",
    opis: "Porodična građevinska firma. Gradimo manje zgrade u mirnim dijelovima grada, s vrtovima i parkingom za svaki stan.",
    osnovan: 1998,
    sjediste: "Ilidža",
    telefon: "+387 33 000 200",
    email: "info@bosna-stan.primjer",
    projekti: [
      {
        slug: "stanovi-uz-bosnu",
        naziv: "Stanovi uz Bosnu",
        lokacija: "Butmir, Ilidža",
        status: "Završni radovi",
        rok: "Useljenje VI/2027.",
        photo: "stan-boravak",
        opis: "Dvije zgrade s po 16 stanova, vrtovima u prizemlju i parkingom za svaki stan.",
        stanova: 32,
        povrsine: "48–86 m²",
        spratova: 4,
        prodano: 63,
        cijenaOd: "163.000 KM",
      },
      {
        slug: "kvart-mojmilo",
        naziv: "Kvart Mojmilo",
        lokacija: "Mojmilo, Novi Grad",
        status: "Završen",
        zavrsen: true,
        rok: "Završen 2023.",
        photo: "ulaz-kuca",
        opis: "Zgrada s 18 stanova uz šetnicu na Mojmilu.",
        stanova: 18,
        povrsine: "41–79 m²",
        spratova: 5,
        prodano: 100,
        cijenaOd: "",
      },
    ],
    reference: [
      { naziv: "Vrtić na Otoci", lokacija: "Otoka, Novi Grad", godina: 2019, vrsta: "Javni objekat", narucilac: "Općina Novi Grad", photo: "soba" },
    ],
  },
];

export function getInvestitor(slug: string) {
  return INVESTITORI.find((i) => i.slug === slug);
}

/** Završeni projekti idu u svoju rubriku; ostali su aktuelni. */
export const zavrsen = (p: Pick<ProjekatInvestitora, "zavrsen">) => !!p.zavrsen;
