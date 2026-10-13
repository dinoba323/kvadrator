import { BS_HR } from "./jezikRjecnik";

/**
 * Tržišta: bira ih proxy.ts po zemlji posjetioca (Vercel `x-vercel-ip-country`) ili po izboru u podnožju.
 * Osnovni jezik sajta je bosanski; posjetioci iz Hrvatske dobijaju hrvatski.
 * U Hrvatskoj i Crnoj Gori cijene se prikazuju u eurima (KM je vezana za euro: 1 € = 1,95583 KM).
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

export const MARKET_INFO: Record<Market, { country: string; lang: "bs" | "hr"; htmlLang: string; eur: boolean; label: string }> = {
  ba: { country: "Bosna i Hercegovina", lang: "bs", htmlLang: "bs", eur: false, label: "BiH" },
  hr: { country: "Hrvatska", lang: "hr", htmlLang: "hr", eur: true, label: "Hrvatska" },
  rs: { country: "Srbija", lang: "bs", htmlLang: "bs", eur: false, label: "Srbija" },
  me: { country: "Crna Gora", lang: "bs", htmlLang: "bs", eur: true, label: "Crna Gora" },
};

const KM_PER_EUR = 1.95583;
const L_ = "a-zA-ZčćžšđČĆŽŠĐ0-9";

const PAIRS = [...BS_HR].sort((a, b) => b[0].length - a[0].length);
const RX = new RegExp(`(?<![${L_}])(${PAIRS.map(([a]) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![${L_}])`, "gi");
const TABLE = new Map(PAIRS.map(([a, b]) => [a.toLowerCase(), b]));

function cap(src: string, dst: string) {
  return src[0] && src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase() ? dst[0].toUpperCase() + dst.slice(1) : dst;
}

const fmt = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 0 });

/** "289.000 KM" -> "147.800 €", "900 KM/mj." -> "460 €/mj."; zaokruženo na stotine iznad 10.000. */
function toEur(s: string) {
  return s
    .replace(/(\d{1,3}(?:\.\d{3})*(?:,\d+)?)\s?KM/g, (_, num: string) => {
      const km = parseFloat(num.replace(/\./g, "").replace(",", "."));
      let eur = km / KM_PER_EUR;
      eur = eur >= 10000 ? Math.round(eur / 100) * 100 : Math.round(eur);
      return `${fmt(eur)} €`;
    })
    .replace(/\(KM(\/|\))/g, "(€$1")
    .replace(/\bKM \(BAM\)/g, "EUR (€)");
}

/** Tekst za tržište: hrvatski rječnik za Hrvatsku, eure za Hrvatsku i Crnu Goru. */
export function tr(m: Market, s: string): string {
  let out = s;
  if (MARKET_INFO[m].lang === "hr") out = out.replace(RX, (w) => cap(w, TABLE.get(w.toLowerCase()) ?? w));
  if (MARKET_INFO[m].eur) out = toEur(out);
  return out;
}

const SKIP = new Set(["slug", "photo", "k", "cat", "id", "icon", "href", "fill", "points", "vb", "tx", "code", "colors"]);

/** Isto kao `tr`, ali kroz cijeli objekt podataka (ključevi poput slug/photo se ne diraju). */
export function localize<T>(m: Market, obj: T): T {
  if (m === "ba" || m === "rs") return obj;
  const walk = (v: unknown, key?: string): unknown => {
    if (key && SKIP.has(key)) return v;
    if (typeof v === "string") return tr(m, v);
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, k)]));
    return v;
  };
  return walk(obj) as T;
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
