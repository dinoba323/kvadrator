import type { Jedinica } from "./jedinice";

/**
 * Stranice tipa montažne kuće (/montazne-kuce/[proizvođač]/[tip]) i modela (…/[tip]/[model]): adrese, tipski tlocrt
 * izveden iz površine, broja soba i etaža modela, materijali iz specifikacija tipa i šta je uključeno u cijenu.
 * Proizvođač u Alatima upisuje tip kuće i modele; ovo su izračuni iz tih podataka.
 */

/** Adresa tipa: šifra tipa bez "p-" (početni tipovi imaju čitljive šifre: "alpina"). */
export const tipSlug = (p: { id?: string; slug?: string }) => (p.id ?? p.slug ?? "").replace(/^p-/, "");

const SLOVA: Record<string, string> = { č: "c", ć: "c", ž: "z", š: "s", đ: "dj" };
/** Adresa modela iz oznake: "Alpina 90" -> "alpina-90". */
export const modelSlug = (j: Pick<Jedinica, "oznaka" | "id">) =>
  j.oznaka
    .toLowerCase()
    .replace(/[čćžšđ]/g, (c) => SLOVA[c])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || j.id;

export const putanjaTipa = (proizvodjac: string, p: { id?: string; slug?: string }) => `/montazne-kuce/${proizvodjac}/${tipSlug(p)}`;
export const putanjaModela = (proizvodjac: string, p: { id?: string; slug?: string }, j: Pick<Jedinica, "oznaka" | "id">) => `${putanjaTipa(proizvodjac, p)}/${modelSlug(j)}`;

// ---------------------------------------------------------------------------------------------------------------
// Tlocrt: prostorije u dvije trake (dnevni dio naprijed, noćni ili pomoćni dio pozadi), širine po udjelu površine.

/** Prostorija na tlocrtu: položaj i mjere u metrima (s = širina, d = dubina). */
export type Prostorija = { naziv: string; x: number; y: number; s: number; d: number };
export type Etaza = { naziv: string; sirina: number; dubina: number; prostorije: Prostorija[] };

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Broj etaža modela (1–3) iz detalja "etaze" ili iz tipa kuće. */
export function brojEtaza(j: Pick<Jedinica, "detalji">, spratova = 1) {
  const n = parseInt(j.detalji.etaze ?? "", 10) || spratova || 1;
  return Math.min(3, Math.max(1, n));
}

const NAZIVI_ETAZA = ["Prizemlje", "Sprat", "Potkrovlje"];

/** Raspored prostorija po etažama: [prednja traka, zadnja traka], prostorija je [naziv, udio površine]. */
function program(sobe: number, kupatila: number, etaza: number): [string, number][][][] {
  const spavace = Math.max(1, sobe - 1);
  const sobeLista = (n: number, od = 0): [string, number][] => Array.from({ length: n }, (_, i) => [i + od === 0 ? "Glavna spavaća soba" : "Spavaća soba", i + od === 0 ? 1.6 : 1.2]);
  const kup = (n: number): [string, number][] => Array.from({ length: n }, () => ["Kupatilo", 0.7]);
  if (etaza === 1) {
    return [[
      [["Dnevni boravak", 3], ["Kuhinja i trpezarija", 2], ["Ulaz i hodnik", 0.9]],
      [...sobeLista(spavace), ...kup(Math.max(1, kupatila)), ["Ostava", 0.35]],
    ]];
  }
  // prizemlje: dnevni dio i pomoćne prostorije (radna soba kad ima više spavaćih); gore spavaće sobe i kupatilo
  const radna = spavace >= 3 ? 1 : 0;
  const prizemlje: [string, number][][] = [
    [["Dnevni boravak", 3], ["Kuhinja i trpezarija", 2]],
    [["Ulaz i stepenište", 1], ...(radna ? ([["Radna soba", 1.2]] as [string, number][]) : []), [kupatila >= 2 ? "Kupatilo" : "WC", kupatila >= 2 ? 0.7 : 0.4], ["Tehnička prostorija", 0.5], ["Ostava", 0.35]],
  ];
  const gore = sobeLista(spavace - radna);
  const pola = Math.ceil(gore.length / 2);
  const sprat: [string, number][][] = [gore.slice(0, pola), [...gore.slice(pola), ["Kupatilo", 0.7], ["Hodnik i stepenište", 0.9]]];
  const etaze = [prizemlje, sprat];
  if (etaza === 3) etaze.push([[["Potkrovna soba", 2]], [["Galerija", 1.4], ["Ostava", 0.5]]]);
  return etaze;
}

/**
 * Tipski tlocrt modela: neto površina se dijeli na etaže jednakog gabarita (pravougaonik oko 1,4 : 1),
 * a etaža na dvije trake s prostorijama po udjelu površine. Mjere su zaokružene na centimetar.
 */
export function tlocrtModela(j: Pick<Jedinica, "detalji">, spratova = 1): Etaza[] {
  const povrsina = parseFloat(j.detalji.povrsina ?? "") || 80;
  const sobe = parseInt(j.detalji.sobe ?? "", 10) || 3;
  const kupatila = parseInt(j.detalji.kupatila ?? "", 10) || 1;
  const etaza = brojEtaza(j, spratova);
  const naEtazi = povrsina / etaza;
  const sirina = Math.round(Math.sqrt(naEtazi * 1.4) * 10) / 10;
  const dubina = r2(naEtazi / sirina);
  return program(sobe, kupatila, etaza).map((trake, i) => {
    const ukupno = trake.reduce((s, t) => s + t.reduce((a, [, u]) => a + u, 0), 0);
    const prostorije: Prostorija[] = [];
    let y = 0;
    trake.forEach((t, ti) => {
      const udio = t.reduce((a, [, u]) => a + u, 0);
      const d = ti === trake.length - 1 ? r2(dubina - y) : r2((dubina * udio) / ukupno);
      let x = 0;
      t.forEach(([naziv, u], pi) => {
        const s = pi === t.length - 1 ? r2(sirina - x) : r2((sirina * u) / udio);
        prostorije.push({ naziv, x, y, s, d });
        x = r2(x + s);
      });
      y = r2(y + d);
    });
    return { naziv: NAZIVI_ETAZA[i], sirina, dubina, prostorije };
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Tlocrt koji dodaje proizvođač: slika za svaku etažu (s mjerama i nazivima prostorija na samom crtežu) i popis
// prostorija modela, za filtere i pretragu. Bez slika se prikazuje okvirni raspored izračunat gore.

/** Učitani tlocrt jedne etaže (slika kao data URL u demo bazi; u pravoj verziji adresa fajla). */
export type TlocrtSlika = { etaza: string; slika: string };

export const NAZIVI_ETAZA_UNOS = ["Prizemlje", "Sprat", "Potkrovlje", "Podrum"];

/** Prostorije po kojima se modeli filtriraju i pretražuju. */
export const PROSTORIJE = [
  "Dnevni boravak",
  "Kuhinja",
  "Trpezarija",
  "Spavaća soba",
  "Dječija soba",
  "Radna soba",
  "Kupatilo",
  "WC",
  "Garderoba",
  "Ostava",
  "Tehnička prostorija",
  "Vešeraj",
  "Galerija",
  "Podrum",
  "Terasa",
  "Natkrivena terasa",
  "Garaža",
  "Nadstrešnica za auto",
];

/** Prostorija okvirnog rasporeda -> prostorije s popisa. */
const IZ_RASPOREDA: Record<string, string[]> = {
  "Dnevni boravak": ["Dnevni boravak"],
  "Kuhinja i trpezarija": ["Kuhinja", "Trpezarija"],
  "Glavna spavaća soba": ["Spavaća soba"],
  "Spavaća soba": ["Spavaća soba"],
  "Potkrovna soba": ["Spavaća soba"],
  "Radna soba": ["Radna soba"],
  Kupatilo: ["Kupatilo"],
  WC: ["WC"],
  Ostava: ["Ostava"],
  "Tehnička prostorija": ["Tehnička prostorija"],
  Galerija: ["Galerija"],
};

/**
 * Prostorije modela: one koje je proizvođač označio, a bez toga iz okvirnog rasporeda (sobe, kupatila, etaže)
 * i pogodnosti (terasa, garaža).
 */
export function prostorijeModela(j: Pick<Jedinica, "detalji" | "pogodnosti" | "prostorije">, spratova = 1): string[] {
  if (j.prostorije) return j.prostorije;
  const s = new Set(tlocrtModela(j, spratova).flatMap((e) => e.prostorije.flatMap((p) => IZ_RASPOREDA[p.naziv] ?? [])));
  for (const p of j.pogodnosti) if (p === "Terasa" || p === "Garaža") s.add(p);
  return PROSTORIJE.filter((p) => s.has(p));
}

/** Mjera u metrima s decimalnim zarezom: 4,25. */
export const fmtMetri = (n: number) => n.toFixed(2).replace(".", ",");
/** Površina s jednom decimalom: 13,4. */
export const fmtM2 = (n: number) => (Math.round(n * 10) / 10).toFixed(1).replace(".", ",");

// ---------------------------------------------------------------------------------------------------------------
// Materijali i cijena

const ZIDOVI: Record<string, string> = {
  "Drvena skeletna (okvirna)": "Drveni okvir 16 cm s izolacijom od kamene vune, OSB ploča, parna brana i gips-karton s unutrašnje strane; zid oko 30 cm",
  "Masivno drvo (CLT)": "Ploča od unakrsno lijepljenog drveta 10 cm, drvena vlaknatica 16 cm i fasada; zid oko 32 cm",
  Brvnara: "Lijepljene grede smreke 20 cm, s unutrašnje strane vidljivo drvo",
  "Lagana čelična konstrukcija": "Pocinčani čelični profili s izolacijom od kamene vune 15 cm i dvostrukim gips-kartonom; zid oko 28 cm",
  "Betonski paneli": "Armiranobetonski sendvič paneli s 15 cm izolacije; zid oko 35 cm",
};

const KROVOVI: Record<string, string> = {
  Dvovodni: "Drvena krovna konstrukcija, toplotna izolacija 24 cm, crijep ili lim po izboru",
  Četverovodni: "Drvena krovna konstrukcija, toplotna izolacija 24 cm, crijep ili lim po izboru",
  Jednovodni: "Drvena krovna konstrukcija, toplotna izolacija 24 cm, limeni pokrov",
  Ravni: "Drvena ploča, toplotna izolacija 24 cm, hidroizolacijska membrana i šljunak",
};

/** Materijali modela iz specifikacija tipa kuće: [stavka, opis]. */
export function materijali(spec: Record<string, string> = {}): [string, string][] {
  const l: [string, string | undefined][] = [
    ["Konstrukcija", spec.konstrukcija],
    ["Vanjski zidovi", ZIDOVI[spec.konstrukcija ?? ""]],
    ["Fasada", spec.fasada],
    ["Krov", spec.krov && [spec.krov, KROVOVI[spec.krov]].filter(Boolean).join(": ")],
    ["Stolarija", spec.stolarija],
    ["Unutrašnji zidovi", "Drveni okvir sa zvučnom izolacijom, obostrano gips-karton"],
    ["Podovi", "Hrastov parket u sobama, keramika u kupatilu, kuhinji i ulazu"],
    ["Grijanje", spec.grijanje],
    ["Sanitarije", "Keramika i armature srednje klase, tuš kabina ili kada po izboru"],
  ];
  return l.filter((x): x is [string, string] => !!x[1]);
}

const OSNOVA = ["Projekat kuće i statički proračun", "Prevoz i montaža na vašoj parceli"];
const UKLJUCENO: Record<string, string[]> = {
  "Ključ u ruke": ["Konstrukcija, krov i fasada", "Vanjska stolarija", "Elektro i vodoinstalacije", "Grijanje prema specifikaciji", "Podovi, keramika i sanitarije", "Unutrašnja vrata", "Bojenje zidova"],
  "Treća faza (bez završnih radova)": ["Konstrukcija, krov i fasada", "Vanjska stolarija", "Razvedene elektro i vodoinstalacije"],
  "Roh-bau (konstrukcija i krov)": ["Konstrukcija i krov", "Vanjski zidovi s izolacijom"],
};
const NIJE_UKLJUCENO_SVE = ["Temeljna ploča", "Priključci na struju, vodu i kanalizaciju", "Građevinska dozvola i takse", "Uređenje okućnice", "Kuhinja i namještaj"];
const NIJE_UKLJUCENO: Record<string, string[]> = {
  "Ključ u ruke": [],
  "Treća faza (bez završnih radova)": ["Podovi, keramika i sanitarije", "Unutrašnja vrata", "Bojenje zidova"],
  "Roh-bau (konstrukcija i krov)": ["Fasada (završni sloj)", "Vanjska stolarija", "Elektro i vodoinstalacije", "Podovi, keramika i sanitarije", "Unutrašnja vrata", "Bojenje zidova"],
};

/** Šta je uključeno u cijenu modela (po stepenu gotovosti i opremi tipa kuće), a šta nije. */
export function cijenaUkljucuje(spec: Record<string, string> = {}, oprema: string[] = []) {
  const g = spec.gotovost && UKLJUCENO[spec.gotovost] ? spec.gotovost : "Ključ u ruke";
  return {
    ukljuceno: [...OSNOVA, ...UKLJUCENO[g], ...oprema.filter((o) => o !== "Prilagodba projekta po želji")],
    nije: [...NIJE_UKLJUCENO[g], ...NIJE_UKLJUCENO_SVE],
  };
}
