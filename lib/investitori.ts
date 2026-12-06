import type { PhotoKey } from "./photos";

/**
 * Faza projekta; završeni projekti idu u posebnu rubriku. Tip montažne kuće ima status u ponudi
 * (povučeni iz ponude idu u posebnu rubriku, kao završeni projekti).
 */
export type StatusProjekta = "Dozvole" | "Grubi radovi" | "Završni radovi" | "Useljivo" | "Završen" | "Uskoro u ponudi" | "U ponudi" | "Povučen iz ponude";

/**
 * Vrsta projekata firme: novogradnja (projekti zgrada, jedinice su stanovi, lokali, garaže) ili montažne kuće
 * (tipovi kuća, jedinice su modeli kuće). Obje koriste iste Alate, obrasce i oglasnik.
 */
export type VrstaProjekata = "novogradnja" | "montazne";

/** Projekat investitora (aktuelni ili završeni). */
export type ProjekatInvestitora = {
  slug: string;
  /** "montazne": tip montažne kuće; bez polja projekat novogradnje */
  vrsta?: VrstaProjekata;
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
  /** "montazne": proizvođač montažnih kuća (stranica /montazne-kuce/[slug], projekti su tipovi kuća) */
  vrsta?: VrstaProjekata;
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

/**
 * Proizvođači montažnih kuća: isti oblik kao investitor, a projekti su tipovi kuća. Broj "stanova" je broj modela
 * tipa, površine su površine modela, spratova je broj etaža, a rok je rok isporuke i montaže.
 */
INVESTITORI.push({
  slug: "drvo-kuce",
  vrsta: "montazne",
  naziv: "Drvo Kuće d.o.o.",
  inicijali: "DK",
  opis: "Proizvodimo montažne kuće od drveta u vlastitoj fabrici, od projekta do ključa u ruke. Montaža na vašoj parceli traje nekoliko sedmica, uz garanciju na konstrukciju.",
  osnovan: 2009,
  sjediste: "Banja Luka",
  telefon: "+387 51 000 300",
  email: "prodaja@drvo-kuce.primjer",
  firmaId: "f-mk",
  projekti: [
    {
      slug: "alpina",
      vrsta: "montazne",
      naziv: "Alpina",
      lokacija: "Industrijska 3, Banja Luka",
      status: "U ponudi",
      rok: "Montaža za 90 dana",
      photo: "ulaz-kuca",
      izdvojen: true,
      opis: "Prizemna i spratna porodična kuća s dvovodnim krovom i velikom natkrivenom terasom. Modeli od 90 do 150 m².",
      stanova: 4,
      povrsine: "90–150 m²",
      spratova: 2,
      prodano: 0,
      cijenaOd: "118.000 KM",
    },
    {
      slug: "fjord",
      vrsta: "montazne",
      naziv: "Fjord",
      lokacija: "Industrijska 3, Banja Luka",
      status: "U ponudi",
      rok: "Montaža za 75 dana",
      photo: "bijele-kuce",
      opis: "Skandinavska kuća ravnih linija s velikim staklenim površinama i ravnim krovom.",
      stanova: 3,
      povrsine: "75–120 m²",
      spratova: 1,
      prodano: 0,
      cijenaOd: "138.000 KM",
    },
    {
      slug: "bor",
      vrsta: "montazne",
      naziv: "Bor",
      lokacija: "Industrijska 3, Banja Luka",
      status: "Uskoro u ponudi",
      rok: "Montaža za 60 dana",
      photo: "brezuljci2",
      render: true,
      opis: "Mala drvena kuća za vikend ili za mladu porodicu, s galerijom u potkrovlju.",
      stanova: 3,
      povrsine: "50–88 m²",
      spratova: 1,
      prodano: 0,
      cijenaOd: "84.000 KM",
    },
  ],
  reference: [
    { naziv: "Naselje montažnih kuća Lauš", lokacija: "Lauš, Banja Luka", godina: 2022, vrsta: "Stambeni objekti", narucilac: "Privatni investitor", photo: "dvoriste" },
    { naziv: "Planinske kuće na Jahorini", lokacija: "Jahorina", godina: 2020, vrsta: "Turistički objekti", narucilac: "Privatni investitor", photo: "brezuljci" },
  ],
});

/** Još proizvođača montažnih kuća (ilustrativni podaci): svaki je firma u demo bazi s vlasnikom i tipovima kuća u Alatima. */
const montazna = (slug: string, naziv: string, lokacija: string, rok: string, photo: PhotoKey, opis: string, stanova: number, povrsine: string, spratova: number, cijenaOd: string, x: Partial<ProjekatInvestitora> = {}): ProjekatInvestitora => ({
  slug,
  vrsta: "montazne",
  naziv,
  lokacija,
  status: "U ponudi",
  rok,
  photo,
  opis,
  stanova,
  povrsine,
  spratova,
  prodano: 0,
  cijenaOd,
  ...x,
});

INVESTITORI.push(
  {
    slug: "brvnare-prenj",
    vrsta: "montazne",
    naziv: "Brvnare Prenj d.o.o.",
    inicijali: "BP",
    opis: "Gradimo brvnare i planinske kuće od masivnog drveta iz domaćih šuma. Kuću sklapamo u radionici i montiramo na parceli za nekoliko sedmica.",
    osnovan: 2004,
    sjediste: "Konjic",
    telefon: "+387 36 000 400",
    email: "info@brvnare-prenj.primjer",
    firmaId: "f-mk2",
    projekti: [
      montazna("alpe", "Alpe", "Ostrožac bb, Konjic", "Montaža za 120 dana", "ulaz-kuca", "Brvnara od masivnih brvana s kamenim temeljom i velikom natkrivenom terasom, za stalno stanovanje ili vikend.", 3, "60–110 m²", 2, "89.000 KM", { izdvojen: true }),
      montazna("a-frame", "A-frame", "Ostrožac bb, Konjic", "Montaža za 45 dana", "brezuljci", "Vikendica s krovom do zemlje i galerijom za spavanje, za planinu ili obalu rijeke.", 2, "40–54 m²", 2, "72.000 KM"),
      montazna("vlasic", "Vlašić", "Ostrožac bb, Konjic", "Montaža za 60 dana", "dolina", "Prizemna planinska kuća sa strmim krovom za snijeg i kaminom u dnevnom boravku.", 2, "55–78 m²", 1, "99.000 KM"),
    ],
    reference: [
      { naziv: "Brvnare na Boračkom jezeru", lokacija: "Borci, Konjic", godina: 2023, vrsta: "Turistički objekti", narucilac: "Privatni investitor", photo: "brezuljci" },
    ],
  },
  {
    slug: "modul-dom",
    vrsta: "montazne",
    naziv: "Modul Dom d.o.o.",
    inicijali: "MD",
    opis: "Moderne modularne kuće ravnih linija, od mini kuće do porodične kuće s garažom. Moduli se proizvode u hali i za nekoliko dana postavljaju na parcelu.",
    osnovan: 2016,
    sjediste: "Sarajevo",
    telefon: "+387 33 000 500",
    email: "prodaja@modul-dom.primjer",
    firmaId: "f-mk3",
    projekti: [
      montazna("kocka", "Kocka", "Butmirska cesta 20, Sarajevo", "Montaža za 100 dana", "bijele-kuce", "Moderna kuća ravnog krova sa staklenim zidom prema vrtu i terasom na krovu.", 4, "90–180 m²", 2, "165.000 KM", { izdvojen: true }),
      montazna("studio", "Studio", "Butmirska cesta 20, Sarajevo", "Montaža za 30 dana", "stan-police", "Mini kuća za jednu ili dvije osobe, kućni ured ili apartman za izdavanje.", 3, "25–40 m²", 1, "48.000 KM"),
      montazna("urban", "Urban", "Butmirska cesta 20, Sarajevo", "Montaža za 90 dana", "dvoriste", "Gradska kuća na sprat s garažom u prizemlju, za uske parcele.", 3, "105–155 m²", 2, "158.000 KM"),
    ],
    reference: [
      { naziv: "Modularno naselje Butmir", lokacija: "Butmir, Sarajevo", godina: 2024, vrsta: "Stambeni objekti", narucilac: "Privatni investitor", photo: "bijele-kuce" },
    ],
  },
  {
    slug: "eko-gradnja",
    vrsta: "montazne",
    naziv: "Eko Gradnja d.o.o.",
    inicijali: "EG",
    opis: "Energetski efikasne i pasivne montažne kuće s toplotnom pumpom i solarnim panelima. Uz svaku kuću dajemo proračun potrošnje energije.",
    osnovan: 2012,
    sjediste: "Tešanj",
    telefon: "+387 32 000 600",
    email: "kuce@eko-gradnja.primjer",
    firmaId: "f-mk4",
    projekti: [
      montazna("eko", "Eko", "Industrijska zona Bukva, Tešanj", "Montaža za 120 dana", "polje", "Pasivna kuća na sprat s debelom izolacijom, rekuperacijom zraka i solarnim panelima na krovu.", 2, "100–130 m²", 2, "189.000 KM", { izdvojen: true }),
      montazna("duo", "Duo", "Industrijska zona Bukva, Tešanj", "Montaža za 110 dana", "stan-boravak", "Kuća na sprat za veću porodicu, s dnevnim dijelom u prizemlju i spavaćim sobama na spratu.", 3, "120–180 m²", 2, "176.000 KM"),
      montazna("sunce", "Sunce", "Industrijska zona Bukva, Tešanj", "Montaža za 75 dana", "plaza", "Prizemni bungalov s velikim staklenim površinama prema jugu i natkrivenom terasom.", 2, "70–92 m²", 1, "112.000 KM"),
      montazna("prizemnica", "Prizemnica", "Industrijska zona Bukva, Tešanj", "Montaža za 80 dana", "brezuljci2", "Porodična prizemna kuća bez stepenica, s tri spavaće sobe i ostavom.", 3, "86–120 m²", 1, "129.000 KM", { status: "Uskoro u ponudi", render: true }),
    ],
    reference: [
      { naziv: "Pasivne kuće u Tešnju", lokacija: "Tešanj", godina: 2022, vrsta: "Stambeni objekti", narucilac: "Privatni investitor", photo: "polje" },
    ],
  },
);

export function getInvestitor(slug: string) {
  return INVESTITORI.find((i) => i.slug === slug);
}

/** Vrsta projekata investitora (proizvođač montažnih kuća ili investitor u novogradnji). */
export const vrstaInvestitora = (i: Pick<Investitor, "vrsta">): VrstaProjekata => i.vrsta ?? "novogradnja";
/** Javna stranica firme: investitor u novogradnji ili proizvođač montažnih kuća. */
export const putanjaInvestitora = (i: Pick<Investitor, "vrsta" | "slug">) => (i.vrsta === "montazne" ? `/montazne-kuce/${i.slug}` : `/investitor/${i.slug}`);

/** Završeni projekti idu u svoju rubriku; ostali su aktuelni. */
export const zavrsen = (p: Pick<ProjekatInvestitora, "zavrsen">) => !!p.zavrsen;
