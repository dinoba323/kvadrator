import { BS_HR } from "./jezikRjecnik";
import { BS_HR_DOPUNA, BS_ME, BS_SR } from "./jezikSrMe";
import { BS_STRANI } from "./jezikStrani";
import { BS_STRANI_NALOG } from "./jezikStraniNalog";
import { BS_STRANI_INVESTITOR } from "./jezikStraniInvestitor";
import { BS_STRANI_OBJAVA } from "./jezikStraniObjava";
import { BS_STRANI_ATRIBUTI } from "./jezikStraniAtributi";
import { premjesti } from "./trzista";

/**
 * Zemlja i jezik su odvojeni.
 * - Zemlja (regionalna verzija: ba, hr, rs, me) određuje oglase, mjesta i valutu. Bira je proxy.ts po zemlji
 *   posjetioca (Vercel `x-vercel-ip-country`) ili izbor u zaglavlju/podnožju (kolačić `trziste`).
 * - Jezik (bs, hr, sr, en, de) je samo način prikaza teksta; svaka zemlja se može gledati na bilo kojem jeziku
 *   (kolačić `jezik`). Bez izbora vrijedi jezik zemlje (BiH bosanski, Hrvatska hrvatski, Srbija i Crna Gora srpski).
 * Oba podatka nosi segment adrese [m]: "hr" (zemlja na svom jeziku) ili "hr-en" (zemlja na drugom jeziku).
 * Osnovni jezik sajta je bosanski (i podaci su na bosanskom), a ostali jezici se dobijaju rječnicima.
 * Valute: KM u BiH, euro u Hrvatskoj i Crnoj Gori, dinar u Srbiji (KM je vezana za euro: 1 € = 1,95583 KM).
 */
export const ZEMLJE = ["ba", "hr", "rs", "me"] as const;
export type Zemlja = (typeof ZEMLJE)[number];
export const JEZICI = ["bs", "hr", "sr", "cnr", "en", "de"] as const;
export type Jezik = (typeof JEZICI)[number];
/** Jezik zemlje kad posjetilac nije izabrao drugi. */
export const ZADANI_JEZIK: Record<Zemlja, Jezik> = { ba: "bs", hr: "hr", rs: "sr", me: "cnr" };
/** Jezici koje zemlja nudi (prvi je jezik zemlje). Hrvatska, Srbija i Crna Gora: svoj jezik, engleski i njemački. */
export const JEZICI_ZEMLJE: Record<Zemlja, readonly Jezik[]> = {
  ba: ["bs", "hr", "sr", "en", "de"],
  hr: ["hr", "en", "de"],
  rs: ["sr", "en", "de"],
  me: ["cnr", "en", "de"],
};
/** Segment adrese: zemlja, ili zemlja i jezik ("hr-en"). */
export type Market = Zemlja | `${Zemlja}-${Jezik}`;
export const DEFAULT_MARKET: Market = "ba";

export const isZemlja = (v: string | undefined | null): v is Zemlja => !!v && (ZEMLJE as readonly string[]).includes(v);
export const isJezik = (v: string | undefined | null): v is Jezik => !!v && (JEZICI as readonly string[]).includes(v);
export function isMarket(v: string | undefined | null): v is Market {
  if (!v) return false;
  const [z, j, ...rest] = v.split("-");
  return isZemlja(z) && rest.length === 0 && (j === undefined || (isJezik(j) && j !== ZADANI_JEZIK[z] && JEZICI_ZEMLJE[z].includes(j)));
}
/** Sve kombinacije zemlje i jezika (za generisanje stranica). */
export const MARKETS: Market[] = ZEMLJE.flatMap((z) => [z, ...JEZICI_ZEMLJE[z].filter((j) => j !== ZADANI_JEZIK[z]).map((j) => `${z}-${j}` as Market)]);

export const zemlja = (m: Market): Zemlja => m.split("-")[0] as Zemlja;
export const jezik = (m: Market): Jezik => (m.split("-")[1] as Jezik | undefined) ?? ZADANI_JEZIK[zemlja(m)];
/** Segment adrese za zemlju i jezik (bez oznake jezika kad je to jezik te zemlje ili ga zemlja ne nudi). */
export const kljuc = (z: Zemlja, j: Jezik): Market => (j === ZADANI_JEZIK[z] || !JEZICI_ZEMLJE[z].includes(j) ? z : `${z}-${j}`);

export function marketFromCountry(country: string | null | undefined): Zemlja {
  switch ((country || "").toUpperCase()) {
    case "HR":
      return "hr";
    case "RS":
      return "rs";
    case "ME":
      return "me";
    default:
      return "ba";
  }
}

type Valuta = "KM" | "EUR" | "RSD";


export const MARKET_INFO: Record<Zemlja, { country: string; valuta: Valuta; label: string; short: string }> = {
  ba: { country: "Bosna i Hercegovina", valuta: "KM", label: "BiH", short: "BiH" },
  hr: { country: "Hrvatska", valuta: "EUR", label: "Hrvatska", short: "HR" },
  rs: { country: "Srbija", valuta: "RSD", label: "Srbija", short: "SRB" },
  me: { country: "Crna Gora", valuta: "EUR", label: "Crna Gora", short: "CG" },
};

/** Jezici u izborniku: naziv na samom jeziku i oznaka za <html lang>. */
export const JEZIK_INFO: Record<Jezik, { naziv: string; html: string }> = {
  bs: { naziv: "Bosanski", html: "bs" },
  hr: { naziv: "Hrvatski", html: "hr" },
  sr: { naziv: "Srpski", html: "sr-Latn" },
  cnr: { naziv: "Crnogorski", html: "cnr" },
  en: { naziv: "English", html: "en" },
  de: { naziv: "Deutsch", html: "de" },
};

const KM_PER_EUR = 1.95583;
/** Srednji kurs NBS (približno); za demo cijene u dinarima. */
const RSD_PER_EUR = 117.2;
const L_ = "a-zA-ZčćžšđČĆŽŠĐ0-9";
const ESC = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Rječnik kao regex (duže fraze prije kraćih) i tabela za zamjenu. */
function rjecnik(pairs: [string, string][]) {
  const sorted = [...pairs].sort((a, b) => b[0].length - a[0].length);
  return {
    rx: new RegExp(`(?<![${L_}])(${sorted.map(([a]) => ESC(a)).join("|")})(?![${L_}])`, "gi"),
    table: new Map(sorted.map(([a, b]) => [a.toLowerCase(), b])),
  };
}
/** Južnoslavenski jezici: zamjena riječi i fraza unutar teksta (bosanski je vrlo blizu). */
const RJECNIK: Partial<Record<Jezik, ReturnType<typeof rjecnik>>> = {
  hr: rjecnik([...BS_HR, ...BS_HR_DOPUNA]),
  sr: rjecnik(BS_SR),
  cnr: rjecnik(BS_ME),
};
/**
 * Engleski i njemački: prevodi se samo cijeli tekst koji je u rječniku (sučelje: meniji, naslovi, dugmad, filteri).
 * Tekst kojeg nema (npr. naslovi i opisi oglasa koje pišu oglašivači) ostaje na izvornom jeziku, bez miješanja jezika.
 */
// obrazac za objavu prvi: postojeći prevodi istog teksta imaju prednost
const SVI_STRANI = { ...BS_STRANI_INVESTITOR, ...BS_STRANI_OBJAVA, ...BS_STRANI_ATRIBUTI, ...BS_STRANI, ...BS_STRANI_NALOG };
const STRANI: Partial<Record<Jezik, Map<string, string>>> = {
  en: new Map(Object.entries(SVI_STRANI).map(([bs, [en]]) => [bs, en])),
  de: new Map(Object.entries(SVI_STRANI).map(([bs, [, de]]) => [bs, de])),
};

function cap(src: string, dst: string) {
  return src[0] && src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase() ? dst[0].toUpperCase() + dst.slice(1) : dst;
}

const fmt = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 0 });

/**
 * Cijene iz KM u valutu tržišta: "289.000 KM" -> "147.800 €" ili "17.320.000 RSD", "900 KM/mj." -> "460 €/mj.".
 * Euro: zaokruženo na stotine iznad 10.000; dinar: na hiljade iznad 100.000, inače na desetice.
 */
function uValutu(s: string, valuta: Valuta) {
  if (valuta === "KM") return s;
  const eur = valuta === "EUR";
  const znak = eur ? "€" : "RSD";
  return s
    .replace(/(\d{1,3}(?:\.\d{3})*(?:,\d+)?)\s?KM/g, (_, num: string) => {
      const km = parseFloat(num.replace(/\./g, "").replace(",", "."));
      let v = eur ? km / KM_PER_EUR : (km / KM_PER_EUR) * RSD_PER_EUR;
      if (eur) v = v >= 10000 ? Math.round(v / 100) * 100 : Math.round(v);
      else v = v >= 100000 ? Math.round(v / 1000) * 1000 : Math.round(v / 10) * 10;
      return `${fmt(v)} ${znak}`;
    })
    .replace(/\(KM(\/|\))/g, `(${znak}$1`)
    .replace(/\bKM \(BAM\)/g, eur ? "EUR (€)" : "RSD (dinar)");
}

/** Obrasci s brojevima za engleski i njemački ("12 kredita" -> "12 credits"). */
const OBRASCI: [RegExp, string, string][] = [
  [/^([\d.,]+) kredit(?:a|i)?$/, "$1 credits", "$1 Credits"],
  [/^([\d.,]+) kredit(?:a|i)? \/ mjesečno$/, "$1 credits / month", "$1 Credits / Monat"],
  [/^([\d.,]+) dan(?:a)?$/, "$1 days", "$1 Tage"],
  [/^prije ([\d]+) dana$/, "$1 days ago", "vor $1 Tagen"],
  [/^([\d.,]+) od ([\d.,]+)$/, "$1 of $2", "$1 von $2"],
  [/^([\d.,]+) oglas(?:a)?$/, "$1 listings", "$1 Anzeigen"],
  [/^([\d.,]+) aktivnih oglasa$/, "$1 active listings", "$1 aktive Anzeigen"],
  [/^([\d.,]+) \/ neograničeno$/, "$1 / unlimited", "$1 / unbegrenzt"],
  [/^Sniženo (−?\d+%)$/, "Reduced $1", "Reduziert $1"],
  [/^([\d]+) kupatila$/, "$1 bathrooms", "$1 Bäder"],
  [/^([\d]+) kreveta$/, "$1 beds", "$1 Betten"],
  [/^([\d]+) prostorija$/, "$1 rooms", "$1 Räume"],
  [/^([\d]+) fotografij(?:a|e)$/, "$1 photos", "$1 Fotos"],
  [/^([\d]+) mjesec(?:a|i)$/, "$1 months", "$1 Monate"],
  [/^adaptirano (\d{4})\.$/, "renovated in $1", "renoviert $1"],
  [/^obnovljen (\d{4})\.$/, "renovated in $1", "renoviert $1"],
  [/^krov obnovljen (\d{4})\.$/, "roof renewed in $1", "Dach erneuert $1"],
  [/^parcela ([\d.,]+ m²)$/, "plot $1", "Grundstück $1"],
  [/^od (\d+), s liftom$/, "of $1, with lift", "von $1, mit Aufzug"],
  [/^od (\d+), dva lifta$/, "of $1, two lifts", "von $1, zwei Aufzüge"],
  [/^do (\d+) gostiju$/, "up to $1 guests", "bis zu $1 Gäste"],
  [/^Zakup najmanje (\d+) godin(?:e|a)$/, "Lease of at least $1 years", "Pacht mindestens $1 Jahre"],
];

/** Jedan dio teksta: cijeli iz rječnika, po obrascu s brojem, ili bez završne tačke/dvotačke; inače undefined. */
function straniDio(map: Map<string, string>, t: string, de: boolean): string | undefined {
  const cijeli = map.get(t);
  if (cijeli !== undefined) return cijeli;
  for (const [rx, en, dd] of OBRASCI) if (rx.test(t)) return t.replace(rx, de ? dd : en);
  // "Tekst." -> prevod + ".", "Naslov:" -> "Title:"
  const kraj = t.slice(-1);
  if ((kraj === "." || kraj === ":") && map.has(t.slice(0, -1))) return `${map.get(t.slice(0, -1))}${kraj}`;
  return undefined;
}

function strani(map: Map<string, string>, s: string, de: boolean): string {
  const t = s.trim();
  if (!t) return s;
  const cijeli = straniDio(map, t, de);
  if (cijeli !== undefined) return s.replace(t, cijeli);
  // dijelovi odvojeni s " · ", " – ", ": " ili ", " (npr. "7 dana · besplatno", "Institucija: Administrator")
  for (const sep of [" · ", " – ", ": ", ", "]) {
    if (!t.includes(sep)) continue;
    const izvorni = t.split(sep);
    const dijelovi = izvorni.map((d) => strani(map, d, de));
    if (dijelovi.some((d, i) => d !== izvorni[i])) return s.replace(t, dijelovi.join(sep));
  }
  return s;
}

/**
 * Tekst za zemlju i jezik: mjesta iz demo oglasa premještena u zemlju, tekst na izabranom jeziku
 * i cijene u valuti zemlje. Za BiH na bosanskom vraća tekst nepromijenjen.
 */
export function tr(m: Market, s: string, opt: { premjesti?: boolean } = {}): string {
  const z = zemlja(m);
  const j = jezik(m);
  if (z === "ba" && j === "bs") return s;
  let out = opt.premjesti === false ? s : premjesti(z, s);
  const r = RJECNIK[j];
  if (r) out = out.replace(r.rx, (w) => cap(w, r.table.get(w.toLowerCase()) ?? w));
  const st = STRANI[j];
  if (st) out = strani(st, out, j === "de");
  return uValutu(out, MARKET_INFO[z].valuta);
}

const SKIP = new Set(["slug", "photo", "k", "cat", "id", "icon", "href", "fill", "points", "vb", "tx", "code", "colors"]);
/** Pod ovim ključevima su stvarna mjesta (npr. kartice regija), pa se ne premještaju, samo prevode. */
const BEZ_PREMJESTANJA = new Set(["regije", "country"]);

/** Isto kao `tr`, ali kroz cijeli objekt podataka (ključevi poput slug/photo se ne diraju). */
export function localize<T>(m: Market, obj: T): T {
  if (m === "ba" || m === "ba-bs") return obj;
  const walk = (v: unknown, key: string | undefined, premjesti: boolean): unknown => {
    if (key && SKIP.has(key)) return v;
    const p = premjesti && !(key && BEZ_PREMJESTANJA.has(key));
    if (typeof v === "string") return tr(m, v, { premjesti: p });
    if (Array.isArray(v)) return v.map((x) => walk(x, undefined, p));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, k, p)]));
    return v;
  };
  return walk(obj, undefined, true) as T;
}

/** Primjeri za pametnu pretragu i mjesto u pretrazi, po zemlji (prevode se kroz `tr`). */
export const MARKET_SEARCH: Record<Zemlja, { examples: string[]; placeholder: string; city: string }> = {
  ba: {
    examples: ["Dvosoban stan na Grbavici, do 200.000 KM", "Vikendica blizu Jahorine", "Soba blizu Kampusa, režije uključene"],
    placeholder: "Opišite šta tražite, npr. dvosoban stan na Grbavici do 200.000 KM",
    city: "npr. Sarajevo, Grbavica",
  },
  hr: {
    examples: ["Dvosoban stan u Zagrebu, do 150.000 €", "Kuća za odmor u Istri", "Garsonijera blizu fakulteta u Splitu"],
    placeholder: "Opišite što tražite, npr. dvosoban stan u Zagrebu do 150.000 €",
    city: "npr. Zagreb, Trešnjevka",
  },
  rs: {
    examples: ["Dvosoban stan na Novom Beogradu", "Vikendica na Zlatiboru", "Soba blizu fakulteta u Novom Sadu"],
    placeholder: "Opišite šta tražite, npr. dvosoban stan na Novom Beogradu",
    city: "npr. Beograd, Vračar",
  },
  me: {
    examples: ["Stan u Budvi s pogledom na more", "Kuća za odmor u Boki", "Garsonijera u Podgorici, do 80.000 €"],
    placeholder: "Opišite šta tražite, npr. stan u Budvi s pogledom na more",
    city: "npr. Budva, Bečići",
  },
};
