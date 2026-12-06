import type { CategoryId } from "./categories";
import type { ProjekatInvestitora, VrstaProjekata } from "./investitori";
import { pogodnostiZa, poljaZa, tipoviZa, vrsteOglasaZa, type VrstaOglasa } from "./objavaOglasa";
import type { DodaciProjekta } from "./specifikacijeProjekta";
import type { TlocrtSlika } from "./tipoviKuca";

/**
 * Jedinice projekta novogradnje: stanovi, apartmani, poslovni prostori, parking i garažna mjesta.
 * Svaka jedinica je oglas u svojoj kategoriji oglasnika, s istim podacima kao oglas iz obrasca za objavu
 * (/novi-oglas, lib/objavaOglasa.ts): vrsta oglasa, tip, detaljni podaci kategorije, pogodnosti i opis,
 * pa se slobodne jedinice pojavljuju u kategoriji i pretražuju istim filterima kao ostali oglasi.
 * Ovaj fajl nema stanja: koriste ga demo baza (lib/auth/demo.ts), Alati → Projekti i oglasnik.
 */

export type VrstaJedinice = "Stan" | "Apartman" | "Kuća" | "Poslovni prostor" | "Parking mjesto" | "Garažno mjesto";
export type StatusJedinice = "Slobodno" | "Rezervisano" | "Prodano" | "Izdano";

export type Jedinica = {
  id: string;
  /** oznaka u projektu: "S3-04", "G-12", "L-01"… */
  oznaka: string;
  vrsta: VrstaJedinice;
  /** Prodaja, Najam, Zakup ili Najam po noći, kao na oglasu (vrsteOglasaZa) */
  vrstaOglasa: VrstaOglasa;
  /** tip iz pretrage kategorije: "Dvosobni", "Apartman", "Lokal", "Garažno mjesto u zgradi"… */
  tip: string;
  /** detaljni podaci kategorije (poljaZa): povrsina, sobe, kupatila, sprat… */
  detalji: Record<string, string>;
  pogodnosti: string[];
  /** pogodnosti projekta (oprema zgrade, lift…) koje ova jedinica nema */
  bezPogodnosti?: string[];
  /** naslov oglasa; prazan = izveden iz tipa i površine */
  naslov?: string;
  opis?: string;
  /** cijena (prodaja) ili najamnina (mjesečno, za najam po noći po noći) */
  cijena: number;
  valuta: string;
  status: StatusJedinice;
  /** model montažne kuće: učitani tlocrti po etažama (bez njih se prikazuje okvirni raspored) */
  tlocrti?: TlocrtSlika[];
  /** model montažne kuće: prostorije koje ima (za filtere i pretragu) */
  prostorije?: string[];
};

export const VRSTE_JEDINICA: VrstaJedinice[] = ["Stan", "Apartman", "Kuća", "Poslovni prostor", "Parking mjesto", "Garažno mjesto"];
/** Vrste jedinica redom za vrstu projekata: kod montažnih kuća je kuća prva (i zadana). */
export const vrsteJedinicaZa = (v?: VrstaProjekata): VrstaJedinice[] => (v === "montazne" ? ["Kuća", ...VRSTE_JEDINICA.filter((x) => x !== "Kuća")] : VRSTE_JEDINICA);
export const STATUSI: StatusJedinice[] = ["Slobodno", "Rezervisano", "Prodano", "Izdano"];

/** Kategorija oglasnika u kojoj se jedinica pojavljuje. */
export const KATEGORIJA_JEDINICE: Record<VrstaJedinice, CategoryId> = {
  Stan: "stanovi",
  Apartman: "odmor",
  Kuća: "kuce",
  "Poslovni prostor": "poslovni",
  "Parking mjesto": "garaze",
  "Garažno mjesto": "garaze",
};
export const kategorijaJedinice = (j: Pick<Jedinica, "vrsta">) => KATEGORIJA_JEDINICE[j.vrsta];

/** Zadani tip pri izboru vrste jedinice. */
export const ZADANI_TIP: Record<VrstaJedinice, string> = {
  Stan: "Dvosobni",
  Apartman: "Apartman",
  Kuća: "Montažna",
  "Poslovni prostor": "Lokal",
  "Parking mjesto": "Otvoreno parkirno mjesto",
  "Garažno mjesto": "Garažno mjesto u zgradi",
};

export const tipoviJedinice = (v: VrstaJedinice) => tipoviZa(KATEGORIJA_JEDINICE[v]);
export const vrsteOglasaJedinice = (v: VrstaJedinice) => vrsteOglasaZa(KATEGORIJA_JEDINICE[v]);
export const poljaJedinice = (v: VrstaJedinice) => poljaZa(KATEGORIJA_JEDINICE[v]);
export const pogodnostiJedinice = (v: VrstaJedinice) => pogodnostiZa(KATEGORIJA_JEDINICE[v]);

export const prodajna = (j: Pick<Jedinica, "vrstaOglasa">) => j.vrstaOglasa === "Prodaja";
/** Statusi koje jedinica može imati: prodajna se prodaje, a ostale (najam, zakup) izdaju. */
export const statusiZa = (v: VrstaOglasa): StatusJedinice[] => (v === "Prodaja" ? ["Slobodno", "Rezervisano", "Prodano"] : ["Slobodno", "Rezervisano", "Izdano"]);
/** Pri promjeni vrste oglasa status prelazi u odgovarajući (prodano <-> izdano). */
export function statusZaVrstu(s: StatusJedinice, v: VrstaOglasa): StatusJedinice {
  if (v !== "Prodaja" && s === "Prodano") return "Izdano";
  if (v === "Prodaja" && s === "Izdano") return "Prodano";
  return s;
}

export const stambena = (v: VrstaJedinice) => v === "Stan" || v === "Apartman" || v === "Kuća";
export const zauzeta = (s: StatusJedinice) => s === "Prodano" || s === "Izdano";
/** Slobodne jedinice su objavljene u oglasniku; rezervisane, prodane i izdane nisu. */
export const uOglasniku = (j: Pick<Jedinica, "status">) => j.status === "Slobodno";

/** Površina u m² iz detalja. */
export const m2 = (j: Pick<Jedinica, "detalji">) => Number((j.detalji.povrsina ?? "").replace(",", ".")) || 0;
/** Sprat (stanovi, poslovni), nivo (garaže) ili broj etaža (kuće). */
export const spratJedinice = (j: Pick<Jedinica, "detalji">) => j.detalji.sprat ?? j.detalji.nivo ?? j.detalji.etaze ?? "";

const hiljade = (n: number) => Math.round(n).toLocaleString("de-DE");
export const sufiksCijene = (v: VrstaOglasa) => (v === "Prodaja" ? "" : v === "Najam po noći" ? "/noć" : "/mj.");
/** "189.000 KM", "1.200 KM/mj." ili "90 KM/noć" */
export const fmtCijena = (j: Pick<Jedinica, "cijena" | "valuta" | "vrstaOglasa">) => `${hiljade(j.cijena)} ${j.valuta}${sufiksCijene(j.vrstaOglasa)}`;

/** Naslov oglasa jedinice: upisan ili izveden ("Dvosobni stan, 62 m²", "Lokal, 60 m²", "Garažno mjesto u zgradi"). */
export function naslovJedinice(j: Pick<Jedinica, "naslov" | "vrsta" | "tip" | "detalji">) {
  if (j.naslov?.trim()) return j.naslov.trim();
  const p = m2(j).toLocaleString("de-DE");
  if (j.vrsta === "Stan") return j.tip === "Garsonijera" || j.tip === "Penthouse" ? `${j.tip}, ${p} m²` : `${j.tip.replace(" i veći", "")} stan, ${p} m²`;
  if (j.vrsta === "Parking mjesto" || j.vrsta === "Garažno mjesto") return j.tip;
  if (j.vrsta === "Kuća") return `${j.tip === "Seoska / kamena" ? "Seoska" : j.tip} kuća, ${p} m²`;
  return `${j.tip}, ${p} m²`;
}

/** Sljedeća oznaka u nizu: "G-09" -> "G-10", "S3-04" -> "S3-05"; bez broja na kraju dodaje "-2". */
export function sljedecaOznaka(o: string) {
  const r = /^(.*?)(\d+)$/.exec(o);
  if (!r) return `${o}-2`;
  return r[1] + String(Number(r[2]) + 1).padStart(r[2].length, "0");
}

/** Brojke projekta iz jedinica. */
export function sazetak(jedinice: Jedinica[]) {
  const po: Record<StatusJedinice, number> = { Slobodno: 0, Rezervisano: 0, Prodano: 0, Izdano: 0 };
  for (const j of jedinice) po[j.status]++;
  const stamb = jedinice.filter((j) => stambena(j.vrsta));
  const prodajne = (l: Jedinica[]) => l.filter((j) => prodajna(j) && j.status === "Slobodno");
  // najniža cijena slobodnog stana; ako nema slobodnih stanova, najniža slobodna prodajna jedinica
  const kandidati = prodajne(stamb).length ? prodajne(stamb) : prodajne(jedinice);
  const najjeftinija = [...kandidati].sort((a, b) => a.cijena - b.cijena)[0];
  return {
    ukupno: jedinice.length,
    po,
    stambenih: stamb.length,
    prodano: stamb.length ? Math.round((stamb.filter((j) => zauzeta(j.status)).length / stamb.length) * 100) : 0,
    cijenaOd: najjeftinija ? `${hiljade(najjeftinija.cijena)} ${najjeftinija.valuta}` : "",
  };
}

/** Broj stanova, udio prodanih i "cijena od" projekta prate jedinice (kad ih projekat ima). */
export function uskladiSJedinicama<P extends Pick<ProjekatInvestitora, "stanova" | "prodano" | "cijenaOd">>(p: P, jedinice: Jedinica[]) {
  if (!jedinice.length) return;
  const s = sazetak(jedinice);
  p.stanova = s.stambenih;
  p.prodano = s.prodano;
  p.cijenaOd = s.cijenaOd;
}

// ---------------------------------------------------------------------------------------------------------------
// Stariji zapis (namjena, m2, sobe i sprat kao zasebna polja) -> isti podaci kao na oglasu

const TIP_IZ_SOBA: Record<string, string> = { Garsonjera: "Garsonijera", Jednosoban: "Jednosobni", Dvosoban: "Dvosobni", Trosoban: "Trosobni", Četverosoban: "Četverosobni i veći", "Petosoban i više": "Četverosobni i veći" };
const BROJ_SOBA: Record<string, string> = { Garsonijera: "Garsonjera", Jednosobni: "1", Dvosobni: "2", Trosobni: "3", "Četverosobni i veći": "4", Penthouse: "4" };

/** Jedinica sačuvana u starijem obliku dobija vrstu oglasa, tip i detalje; nova ostaje kakva jeste. */
export function normalizujJedinicu(x: Jedinica): Jedinica {
  if (x.detalji) return x;
  const st = x as unknown as { namjena?: string; m2?: number; sobe?: string; sprat?: string } & Jedinica;
  const cat = KATEGORIJA_JEDINICE[st.vrsta] ?? "stanovi";
  const vrstaOglasa: VrstaOglasa = st.namjena === "Najam" ? (cat === "stanovi" || cat === "odmor" ? "Najam" : "Zakup") : "Prodaja";
  const tip = st.vrsta === "Stan" ? (TIP_IZ_SOBA[st.sobe ?? ""] ?? ZADANI_TIP.Stan) : ZADANI_TIP[st.vrsta];
  const detalji: Record<string, string> = { povrsina: String(st.m2 ?? "") };
  if (cat === "garaze") detalji.nivo = /-1/.test(st.sprat ?? "") ? "-1" : "Prizemlje";
  else if (st.sprat) detalji.sprat = st.sprat;
  if (stambena(st.vrsta)) detalji.sobe = BROJ_SOBA[tip] ?? "2";
  return { id: st.id, oznaka: st.oznaka, vrsta: st.vrsta, vrstaOglasa, tip, detalji, pogodnosti: [], cijena: st.cijena, valuta: st.valuta, status: st.status };
}

// ---------------------------------------------------------------------------------------------------------------
// Početne demo jedinice: izvedene iz podataka projekta (broj stanova, površine, cijena od, udio prodanih)

/** Mali ponovljivi generator slučajnih brojeva (isti projekat uvijek dobija iste jedinice). */
function generator(kljuc: string) {
  let h = 2166136261;
  for (const c of kljuc) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const tipZa = (m2: number) => (m2 < 40 ? "Garsonijera" : m2 < 55 ? "Jednosobni" : m2 < 75 ? "Dvosobni" : m2 < 100 ? "Trosobni" : "Četverosobni i veći");
const broj = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;

export function pocetneJedinice(p: ProjekatInvestitora, valuta = "KM"): Jedinica[] {
  if (p.vrsta === "montazne") return pocetniModeliKuce(p, valuta);
  const rnd = generator(p.slug);
  const [min, max] = (/(\d+)\D+(\d+)/.exec(p.povrsine) ?? [0, 45, 90]).slice(1).map(Number);
  const cijenaM2 = (broj(p.cijenaOd) || 2600 * min) / min;
  const udio = p.zavrsen && !p.cijenaOd ? 1 : p.prodano / 100;
  const status = (): StatusJedinice => {
    const r = rnd();
    return r < udio ? "Prodano" : r < udio + 0.06 ? "Rezervisano" : "Slobodno";
  };
  const spratova = Math.max(1, p.spratova);
  const poSpratu = Math.ceil(p.stanova / spratova);
  // useljivi i završeni projekti su novogradnja, ostali u izgradnji
  const stanje = p.zavrsen || p.status === "Useljivo" ? "Novogradnja" : "U izgradnji";
  const godina = /(\d{4})/.exec(p.rok)?.[1] ?? "2026";
  const jedinice: Jedinica[] = [];
  let n = 0;
  const id = () => `j-${p.slug}-${++n}`;

  for (let i = 0; i < p.stanova; i++) {
    const sprat = Math.floor(i / poSpratu) + 1;
    // površine po stanu raspoređene između najmanje i najveće, zaokružene na pola kvadrata
    const kv = Math.round((min + (max - min) * ((i % poSpratu) / Math.max(1, poSpratu - 1))) * 2) / 2;
    const tip = tipZa(kv);
    jedinice.push({
      id: id(),
      oznaka: `S${sprat}-${String((i % poSpratu) + 1).padStart(2, "0")}`,
      vrsta: "Stan",
      vrstaOglasa: "Prodaja",
      tip,
      detalji: {
        povrsina: String(kv).replace(".", ","),
        sobe: BROJ_SOBA[tip],
        kupatila: kv >= 75 ? "2" : "1",
        sprat: String(sprat),
        spratova: String(spratova),
        godina,
        stanje,
        grijanje: "Centralno (gradsko)",
        namjestenost: "Nenamješteno",
        energetski: "A",
      },
      pogodnosti: ["Lift", kv >= 75 ? "Terasa" : "Balkon", "Parking", "Video nadzor", "Interfon", "Novogradnja"],
      cijena: Math.round((cijenaM2 * kv * (1 + sprat * 0.01)) / 500) * 500 || cijenaM2 * min,
      valuta,
      status: status(),
    });
  }
  // najniža cijena ostaje ona iz projekta: prvi stan je najmanji, na prvom spratu
  if (jedinice[0] && broj(p.cijenaOd)) {
    jedinice[0].cijena = broj(p.cijenaOd);
    jedinice[0].status = "Slobodno";
  }
  const garaza = Math.round(p.stanova * 0.4);
  for (let i = 0; i < garaza; i++)
    jedinice.push({
      id: id(),
      oznaka: `G-${String(i + 1).padStart(2, "0")}`,
      vrsta: "Garažno mjesto",
      vrstaOglasa: "Prodaja",
      tip: "Garažno mjesto u zgradi",
      detalji: { povrsina: "13", nivo: "-1", mjesta: "1" },
      pogodnosti: ["Video nadzor", "Daljinski ulaz", "Pristup 24/7"],
      cijena: 18000,
      valuta,
      status: status(),
    });
  if (p.stanova >= 30) {
    for (let i = 0; i < 6; i++)
      jedinice.push({
        id: id(),
        oznaka: `P-${String(i + 1).padStart(2, "0")}`,
        vrsta: "Parking mjesto",
        vrstaOglasa: "Zakup",
        tip: "Otvoreno parkirno mjesto",
        detalji: { povrsina: "12", nivo: "Otvoreno", mjesta: "1" },
        pogodnosti: ["Video nadzor", "Pristup 24/7"],
        cijena: 80,
        valuta,
        status: rnd() < udio ? "Izdano" : "Slobodno",
      });
    for (let i = 0; i < 2; i++) {
      const kv = 60 + i * 45;
      jedinice.push({
        id: id(),
        oznaka: `L-${String(i + 1).padStart(2, "0")}`,
        vrsta: "Poslovni prostor",
        vrstaOglasa: "Zakup",
        tip: "Lokal",
        detalji: { povrsina: String(kv), prostorije: String(1 + i), sprat: "Prizemlje", godina, stanje, grijanje: "Centralno (gradsko)", energetski: "A" },
        pogodnosti: ["Izlog", "Parking", "Klima uređaj", "Pristup za invalide"],
        cijena: kv * 15,
        valuta,
        status: rnd() < udio ? "Izdano" : "Slobodno",
      });
    }
  }
  return jedinice;
}

/**
 * Modeli tipa montažne kuće: "stanova" modela, površine ravnomjerno od najmanje do najveće ("Alpina 90" … "Alpina 150"),
 * oznaka je naziv modela. Svi su u ponudi (kuća se proizvodi po narudžbi); cijena raste s površinom.
 */
function pocetniModeliKuce(p: ProjekatInvestitora, valuta: string): Jedinica[] {
  const [min, max] = (/(\d+)\D+(\d+)/.exec(p.povrsine) ?? [0, 60, 120]).slice(1).map(Number);
  const n = Math.max(1, p.stanova);
  const cijenaM2 = (broj(p.cijenaOd) || 1300 * min) / min;
  return Array.from({ length: n }, (_, i) => {
    const kv = Math.round((min + ((max - min) * i) / Math.max(1, n - 1)) / 5) * 5;
    const sobe = kv < 60 ? "2" : kv < 90 ? "3" : kv < 130 ? "4" : "5 i više";
    return {
      id: `j-${p.slug}-${i + 1}`,
      oznaka: `${p.naziv} ${kv}`,
      vrsta: "Kuća",
      vrstaOglasa: "Prodaja",
      tip: "Montažna",
      detalji: { povrsina: String(kv), sobe, kupatila: kv >= 110 ? "2" : "1", namjestenost: "Nenamješteno" },
      pogodnosti: kv >= 100 ? ["Terasa", "Garaža"] : ["Terasa"],
      cijena: i === 0 && broj(p.cijenaOd) ? broj(p.cijenaOd) : Math.round((cijenaM2 * kv) / 1000) * 1000,
      valuta,
      status: "Slobodno",
    } satisfies Jedinica;
  });
}

// ---------------------------------------------------------------------------------------------------------------
// Specifikacije projekta vrijede za sve jedinice: jedinica u `detalji` i `pogodnosti` čuva samo svoje podatke
// i izmjene, a ostalo preuzima iz projekta. Promjena u projektu tako stiže do svih jedinica koje je nisu mijenjale.

export type ProjekatZaJedinice = Pick<ProjekatInvestitora, "spratova" | "rok" | "status" | "zavrsen" | "vrsta"> & Pick<DodaciProjekta, "specifikacije" | "oprema">;

/** Grijanje i energetski razred iz specifikacija projekta, u vrijednostima obrasca oglasa. */
const GRIJANJE_OGLASA: Record<string, string> = { "Podno grijanje, toplotna pumpa": "Toplotna pumpa" };
const ENERGETSKI_OGLASA: Record<string, string> = { "U postupku": "Nije poznato" };
/** Oprema zgrade -> pogodnost oglasa. */
const POGODNOST_OPREME: Record<string, string> = {
  "Video nadzor": "Video nadzor",
  "Interfon s kamerom": "Interfon",
  "Ostave za stanove": "Podrum ili ostava",
  "Pristup za invalide": "Pristup za invalide",
  "Punionica za električna vozila": "Punionica za električna vozila",
  "Solarni paneli": "Solarni paneli",
  // oprema tipa montažne kuće
  "Klima uređaji": "Klima uređaj",
  Kamin: "Kamin",
  "Natkrivena terasa": "Terasa",
};

/** Podaci koje jedinica date vrste dobija iz projekta (samo polja i pogodnosti koje njena kategorija ima). */
export function izProjekta(p: ProjekatZaJedinice, vrsta: VrstaJedinice): { detalji: Record<string, string>; pogodnosti: string[] } {
  const s = p.specifikacije ?? {};
  const kandidati: Record<string, string | undefined> = {
    spratova: p.spratova > 0 ? String(p.spratova) : undefined,
    godina: /(\d{4})/.exec(p.rok)?.[1],
    // kuća iz ponude proizvođača je nova; zgrada je novogradnja kad je useljiva
    stanje: p.vrsta === "montazne" || p.zavrsen || p.status === "Useljivo" || p.status === "Završen" ? "Novogradnja" : "U izgradnji",
    // kuće: broj etaža iz projekta (tipa kuće)
    etaze: p.vrsta === "montazne" && p.spratova > 0 ? (p.spratova >= 4 ? "4 i više" : String(p.spratova)) : undefined,
    grijanje: s.grijanje && (GRIJANJE_OGLASA[s.grijanje] ?? s.grijanje),
    energetski: s.energetski && (ENERGETSKI_OGLASA[s.energetski] ?? s.energetski),
  };
  const detalji: Record<string, string> = {};
  for (const polje of poljaJedinice(vrsta)) {
    const v = kandidati[polje.id];
    if (v && (polje.vrsta !== "izbor" || polje.opcije.includes(v))) detalji[polje.id] = v;
  }
  const ponudjene = pogodnostiJedinice(vrsta);
  const garaza = KATEGORIJA_JEDINICE[vrsta] === "stanovi" || KATEGORIJA_JEDINICE[vrsta] === "odmor" ? "Garaža" : "Parking";
  const zelje = [
    "Novogradnja",
    p.vrsta === "montazne" && "Montažna",
    Number(s.liftovi) > 0 && "Lift",
    Number(s.garaza) > 0 && garaza,
    /klima|VRF/i.test(s.hladjenje ?? "") && !/priprema|bez/i.test(s.hladjenje ?? "") && "Klima uređaj",
    ...(p.oprema ?? []).map((o) => POGODNOST_OPREME[o]),
  ];
  const pogodnosti = [...new Set(zelje.filter((x): x is string => !!x && ponudjene.includes(x)))];
  return { detalji, pogodnosti };
}

/** Jedinica s podacima projekta: zajednički podaci iz projekta, preko njih izmjene jedinice. */
export function sPodacimaProjekta(j: Jedinica, p: ProjekatZaJedinice): Jedinica {
  const n = izProjekta(p, j.vrsta);
  const bez = new Set(j.bezPogodnosti ?? []);
  return {
    ...j,
    detalji: Object.fromEntries(Object.entries({ ...n.detalji, ...j.detalji }).filter(([, v]) => v !== "")),
    pogodnosti: [...new Set([...n.pogodnosti.filter((x) => !bez.has(x)), ...j.pogodnosti])],
  };
}

/**
 * Obrnuto: od punih podataka jedinice (obrazac) ostaju samo oni koji se razlikuju od projekta. Polje koje projekat
 * popunjava, a jedinica ga isprazni, čuva se kao "" (jedinica ga namjerno nema); isključena pogodnost projekta
 * ide u `bezPogodnosti`.
 */
export function samoIzmjene<J extends Pick<Jedinica, "vrsta" | "detalji" | "pogodnosti">>(j: J, p: ProjekatZaJedinice): J & { bezPogodnosti?: string[] } {
  const n = izProjekta(p, j.vrsta);
  const detalji: Record<string, string> = {};
  for (const [k, v] of Object.entries(j.detalji)) if (v.trim() && v !== n.detalji[k]) detalji[k] = v.trim();
  for (const k of Object.keys(n.detalji)) if (!j.detalji[k]?.trim()) detalji[k] = "";
  // pogodnost projekta koju jedinica već ima ne pamti se posebno
  const pogodnosti = j.pogodnosti.filter((x) => !n.pogodnosti.includes(x));
  const bezPogodnosti = n.pogodnosti.filter((x) => !j.pogodnosti.includes(x));
  return { ...j, detalji, pogodnosti, bezPogodnosti: bezPogodnosti.length ? bezPogodnosti : undefined };
}

/** Jedinica sačuvana prije nasljeđivanja: vrijednosti jednake projektu prelaze na projekat. */
export function preuzmiOdProjekta(j: Jedinica, p: ProjekatZaJedinice): Jedinica {
  if (j.bezPogodnosti || Object.values(j.detalji).includes("")) return j;
  const n = izProjekta(p, j.vrsta);
  return {
    ...j,
    detalji: Object.fromEntries(Object.entries(j.detalji).filter(([k, v]) => v !== n.detalji[k])),
    pogodnosti: j.pogodnosti.filter((x) => !n.pogodnosti.includes(x)),
  };
}
