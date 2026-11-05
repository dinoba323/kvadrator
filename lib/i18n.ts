import { BS_HR } from "./jezikRjecnik";
import { BS_HR_DOPUNA, BS_ME, BS_SR } from "./jezikSrMe";
import { premjesti } from "./trzista";

/**
 * Tržišta: bira ih proxy.ts po zemlji posjetioca (Vercel `x-vercel-ip-country`), po izboru države u zaglavlju
 * ili u podnožju. Svako tržište je regionalna verzija istih stranica: oglasi iz te države, cijene u njenoj
 * valuti i tekst na njenom jeziku. Osnovni jezik sajta je bosanski (i podaci su na bosanskom), a ostali jezici
 * se dobijaju rječnicima. Valute: KM u BiH, euro u Hrvatskoj i Crnoj Gori, dinar u Srbiji
 * (KM je vezana za euro: 1 € = 1,95583 KM).
 */
export const MARKETS = ["ba", "hr", "rs", "me"] as const;
export type Market = (typeof MARKETS)[number];
export const DEFAULT_MARKET: Market = "ba";

export const isMarket = (v: string | undefined | null): v is Market => !!v && (MARKETS as readonly string[]).includes(v);

export function marketFromCountry(country: string | null | undefined): Market {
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

type Lang = "bs" | "hr" | "sr" | "cnr";
type Valuta = "KM" | "EUR" | "RSD";

export const MARKET_INFO: Record<Market, { country: string; lang: Lang; htmlLang: string; valuta: Valuta; label: string; short: string }> = {
  ba: { country: "Bosna i Hercegovina", lang: "bs", htmlLang: "bs", valuta: "KM", label: "BiH", short: "BiH" },
  hr: { country: "Hrvatska", lang: "hr", htmlLang: "hr", valuta: "EUR", label: "Hrvatska", short: "HR" },
  rs: { country: "Srbija", lang: "sr", htmlLang: "sr-Latn", valuta: "RSD", label: "Srbija", short: "SRB" },
  me: { country: "Crna Gora", lang: "cnr", htmlLang: "cnr", valuta: "EUR", label: "Crna Gora", short: "CG" },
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
const RJECNIK: Partial<Record<Lang, ReturnType<typeof rjecnik>>> = {
  hr: rjecnik([...BS_HR, ...BS_HR_DOPUNA]),
  sr: rjecnik(BS_SR),
  cnr: rjecnik(BS_ME),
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

/**
 * Tekst za tržište: mjesta iz demo oglasa premještena u državu tržišta, rječnik jezika tržišta
 * (hrvatski, srpski ekavski, crnogorski) i cijene u valuti tržišta. Za BiH vraća tekst nepromijenjen.
 */
export function tr(m: Market, s: string, opt: { premjesti?: boolean } = {}): string {
  if (m === "ba") return s;
  let out = opt.premjesti === false ? s : premjesti(m, s);
  const r = RJECNIK[MARKET_INFO[m].lang];
  if (r) out = out.replace(r.rx, (w) => cap(w, r.table.get(w.toLowerCase()) ?? w));
  return uValutu(out, MARKET_INFO[m].valuta);
}

const SKIP = new Set(["slug", "photo", "k", "cat", "id", "icon", "href", "fill", "points", "vb", "tx", "code", "colors"]);
/** Pod ovim ključevima su stvarna mjesta (npr. kartice regija), pa se ne premještaju, samo prevode. */
const BEZ_PREMJESTANJA = new Set(["regije", "country"]);

/** Isto kao `tr`, ali kroz cijeli objekt podataka (ključevi poput slug/photo se ne diraju). */
export function localize<T>(m: Market, obj: T): T {
  if (m === "ba") return obj;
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

/** Primjeri za pametnu pretragu i mjesto u pretrazi, po tržištu. */
export const MARKET_SEARCH: Record<Market, { examples: string[]; placeholder: string; city: string }> = {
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
