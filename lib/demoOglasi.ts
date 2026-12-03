import type { Zemlja } from "./i18n";
import type { Ponuda } from "./kategorije";
import type { Lokacija } from "./lokacija";
import { LOKACIJE_DATA } from "./lokacijeData";
import type { PhotoKey } from "./photos";
import type { Stan } from "./stanovi";

/**
 * Demo oglasi iz tabele lokacija: svako mjesto države (grad, općina, četvrt) dobija po tri oglasa,
 * jedan stan, jednu kuću i jedno zemljište, pa svaki izbor u filteru "Mjesto / grad" ima rezultate.
 * Podaci su izmišljeni, ali stalni (isti na svakom učitavanju): sve se računa iz naziva mjesta.
 * Oglasi su "izvorni" za državu, pa ne prolaze kroz premještanje mjesta iz lib/trzista.ts (samo jezik i valuta).
 * Cijene su u KM, kao i ostali primjeri; tr() ih pretvara u valutu tržišta.
 */
export type Izvorni = { izvorno: true } & Required<Pick<Lokacija, "regija" | "mjesto">>;

/** Postojeći primjeri oglasa po kategoriji (detaljna stranica), dok ne stignu pravi oglasi. */
const SLUG = {
  stanovi: ["kv-2026-004817", "kv-2026-004818"],
  kuce: ["kv-2026-005132", "kv-2026-005133"],
  zemljista: ["kv-2026-003390", "kv-2026-003391"],
};

/** Gradovi s višim cijenama (glavni gradovi i veći gradovi, njihove općine i četvrti). */
const SKUPLJE: Record<Zemlja, Set<string>> = {
  ba: new Set(["Centar", "Novo Sarajevo", "Novi Grad", "Stari Grad", "Ilidža", "Vogošća", "Banja Luka", "Mostar", "Tuzla", "Zenica", "Neum", "Bijeljina", "Trebinje"]),
  hr: new Set(["Zagreb", "Split", "Rijeka", "Dubrovnik", "Zadar", "Pula", "Opatija", "Rovinj", "Makarska", "Hvar", "Trogir", "Poreč"]),
  rs: new Set(["Beograd", "Novi Sad", "Niš", "Vračar", "Savski Venac", "Stari Grad", "Novi Beograd", "Zemun", "Čajetina", "Kragujevac", "Subotica"]),
  me: new Set(["Podgorica", "Budva", "Kotor", "Tivat", "Herceg Novi", "Bar", "Ulcinj", "Žabljak", "Kolašin"]),
};
/** Regije koje su same grad (četvrti / gradske općine), za tekst lokacije "Zagreb, Trešnjevka". */
const GRAD_REGIJA: Record<string, string> = { Zagreb: "Zagreb", Beograd: "Beograd", "Kanton Sarajevo": "Sarajevo" };
const SARAJEVO = new Set(["Centar", "Novo Sarajevo", "Novi Grad", "Stari Grad"]);

/** Deterministički "slučajni" broj 0–1 iz teksta (FNV-1a), da demo podaci budu isti na svakom učitavanju. */
function rnd(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 100000) / 100000;
}
const izbor = <T,>(arr: readonly T[], s: string) => arr[Math.floor(rnd(s) * arr.length)];
const izmedju = (a: number, b: number, s: string) => Math.round(a + rnd(s) * (b - a));
const podskup = (arr: readonly string[], s: string, min = 1) => {
  const out = arr.filter((x) => rnd(s + x) < 0.45);
  return out.length >= min ? out : [arr[Math.floor(rnd(s) * arr.length)]];
};
const fmt = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 0 });
/** Cijena zaokružena na hiljade (prodaja) ili desetice (najam). */
const km = (n: number, najam = false) => (najam ? `${fmt(Math.round(n / 10) * 10)} KM/mj.` : `${fmt(Math.round(n / 1000) * 1000)} KM`);

const STAN_TIP: [string, number, number, number][] = [
  // tip, sobe (spavaće), m² od, m² do
  ["Garsonjera", 0, 24, 36],
  ["Jednosoban", 1, 34, 48],
  ["Dvosoban", 1, 45, 65],
  ["Trosoban", 2, 62, 90],
  ["Četverosoban i veći", 3, 85, 130],
];
const STAN_NASLOV = ["{tip} stan s balkonom", "{tip} stan blizu centra", "Svijetao {tip} stan", "{tip} stan u mirnoj ulici", "Renoviran {tip} stan", "{tip} stan s pogledom"];
const GARSONJERA_NASLOV = ["Garsonjera s balkonom", "Garsonjera blizu centra", "Svijetla garsonjera", "Garsonjera u mirnoj ulici", "Renovirana garsonjera", "Garsonjera s pogledom"];
/** "Dvosoban" -> "Dvosoban stan s balkonom", "Svijetao dvosoban stan"… */
const stanNaslov = (tip: string, s: string) => {
  if (tip === "Garsonjera") return izbor(GARSONJERA_NASLOV, s);
  const t = izbor(STAN_NASLOV, s).replace("{tip}", tip.split(" ")[0].toLowerCase());
  return t[0].toUpperCase() + t.slice(1);
};
const STAN_POG = ["Lift", "Balkon ili lođa", "Garaža", "Parking", "Klima uređaj", "Namješten", "Novogradnja"];
const STAN_FOTO: PhotoKey[][] = [
  ["stan-dnevni", "stan-trpezarija", "kupaonica2"],
  ["stan-boravak", "stan-blagovaonica", "kupatilo"],
  ["stan-balkon", "stan-ulaz", "kupaonica"],
  ["stan-trpezarija", "stan-police", "kupaonica2"],
];

const KUCA_TIP = ["Samostojeća", "Dvojna", "U nizu", "Vila", "Montažna", "Seoska / kamena"];
const KUCA_NASLOV: Record<string, string> = {
  Samostojeća: "Samostojeća kuća s okućnicom",
  Dvojna: "Dvojna kuća s dvorištem",
  "U nizu": "Kuća u nizu, dvije etaže",
  Vila: "Vila s bazenom",
  Montažna: "Montažna kuća na parceli",
  "Seoska / kamena": "Kamena kuća za renoviranje",
};
const KUCA_POG = ["Okućnica", "Garaža", "Bazen", "Terasa", "Centralno grijanje", "Legalizirano"];
const KUCA_FOTO: PhotoKey[][] = [
  ["bijele-kuce", "dvoriste", "kuhinja"],
  ["ulaz-kuca", "dvoriste", "spavaca"],
  ["komsije", "stepenice", "kupatilo"],
  ["montazna-kuca", "dvoriste", "kuhinja"],
];

const ZEM_TIP: [string, string][] = [
  ["Građevinsko", "Građevinsko zemljište"],
  ["Poljoprivredno", "Poljoprivredno zemljište"],
  ["Šumsko", "Šumsko zemljište"],
  ["Turističko", "Zemljište za vikendicu"],
];
const ZEM_POG = ["Građevinska dozvola", "Ravan teren", "Struja i voda", "Asfaltni pristup", "Pogled"];
const ZEM_FOTO: PhotoKey[][] = [
  ["zemljiste", "polje", "brezuljci"],
  ["polje", "dolina", "brezuljci2"],
  ["brezuljci", "zemljiste", "dolina"],
  ["vinograd", "brezuljci2", "polje"],
];

type Mjesto = { regija: string; mjesto: string; loc: string; skuplje: boolean };

function mjesta(m: Zemlja): Mjesto[] {
  return LOKACIJE_DATA[m].flatMap(([regija, , lista]) =>
    lista.map((mjesto) => {
      const grad = GRAD_REGIJA[regija];
      const uGradu = grad && mjesto !== grad && (regija !== "Kanton Sarajevo" || SARAJEVO.has(mjesto));
      return {
        regija,
        mjesto,
        loc: uGradu ? `${grad}, ${mjesto}` : mjesto,
        skuplje: SKUPLJE[m].has(mjesto) || SKUPLJE[m].has(grad ?? "") || uGradu === true,
      };
    }),
  );
}

const CACHE = new Map<string, unknown[]>();
function cache<T>(k: string, f: () => T[]): T[] {
  if (!CACHE.has(k)) CACHE.set(k, f());
  return CACHE.get(k) as T[];
}

/** Demo stanovi: po jedan u svakom mjestu države. */
export function demoStanovi(m: Zemlja): (Stan & Izvorni)[] {
  return cache(`stan-${m}`, () =>
    mjesta(m).map((x, i) => {
      const s = `${m}|${x.regija}|${x.mjesto}|stan`;
      const [tip, sobe, od, doM2] = izbor(STAN_TIP, s + "tip");
      const m2 = izmedju(od, doM2, s + "m2");
      const najam = rnd(s + "vrsta") < 0.25;
      const poM2 = (x.skuplje ? 2600 : 1500) * (0.75 + rnd(s + "cijena") * 0.6);
      return {
        slug: SLUG.stanovi[i % 2],
        title: stanNaslov(tip, s + "naslov"),
        loc: x.loc,
        vrsta: najam ? "Najam" : "Prodaja",
        tip,
        m2,
        sobe,
        kupatila: m2 > 95 ? 2 : 1,
        sprat: izmedju(0, 8, s + "sprat"),
        price: najam ? km((m2 * poM2) / 220, true) : km(m2 * poM2),
        dana: izmedju(1, 120, s + "dana"),
        pogodnosti: podskup(STAN_POG, s + "pog"),
        photos: izbor(STAN_FOTO, s + "foto"),
        izvorno: true,
        regija: x.regija,
        mjesto: x.mjesto,
      };
    }),
  );
}

/** Demo kuće i zemljišta za landing stranice kategorija: po jedan oglas u svakom mjestu države. */
export function demoPonude(m: Zemlja, kategorija: string): (Ponuda & Izvorni)[] {
  if (kategorija !== "kuce" && kategorija !== "zemljista") return [];
  return cache(`${kategorija}-${m}`, () =>
    mjesta(m).map((x, i) => {
      const s = `${m}|${x.regija}|${x.mjesto}|${kategorija}`;
      const zajedno = { loc: x.loc, dana: izmedju(1, 120, s + "dana"), izvorno: true as const, regija: x.regija, mjesto: x.mjesto };
      if (kategorija === "kuce") {
        const tip = izbor(KUCA_TIP, s + "tip");
        const m2 = izmedju(tip === "Vila" ? 220 : 80, tip === "Vila" ? 380 : 240, s + "m2");
        const najam = rnd(s + "vrsta") < 0.15;
        const poM2 = (x.skuplje ? 2300 : 1200) * (0.7 + rnd(s + "cijena") * 0.6) * (tip === "Vila" ? 1.4 : tip === "Seoska / kamena" ? 0.6 : 1);
        return {
          ...zajedno,
          slug: SLUG.kuce[i % 2],
          title: KUCA_NASLOV[tip],
          vrsta: najam ? "Najam" : "Prodaja",
          tip,
          m2,
          sobe: Math.min(5, Math.max(2, Math.round(m2 / 45))),
          price: najam ? km((m2 * poM2) / 240, true) : km(m2 * poM2),
          pogodnosti: podskup(tip === "Vila" ? KUCA_POG : KUCA_POG.filter((p) => p !== "Bazen"), s + "pog"),
          photos: tip === "Vila" ? ["hero", "glavna", "kupaonica"] : izbor(KUCA_FOTO, s + "foto"),
        };
      }
      const [tip, naslov] = izbor(ZEM_TIP, s + "tip");
      const m2 = tip === "Poljoprivredno" || tip === "Šumsko" ? izmedju(3000, 30000, s + "m2") : izmedju(400, 2000, s + "m2");
      const poM2 = tip === "Građevinsko" ? (x.skuplje ? 260 : 90) : tip === "Turističko" ? 70 : 6;
      const zakup = rnd(s + "vrsta") < 0.1;
      return {
        ...zajedno,
        slug: SLUG.zemljista[i % 2],
        title: naslov,
        vrsta: zakup ? "Zakup" : "Prodaja",
        tip,
        m2,
        // veće parcele u hektarima
        povrsina: m2 >= 10000 ? `${(m2 / 10000).toLocaleString("de-DE", { maximumFractionDigits: 1 })} ha` : undefined,
        // zakup: mjesečno oko 0,4% vrijednosti
        price: zakup ? km(Math.max(80, (m2 * poM2) / 250), true) : km(Math.max(3000, m2 * poM2 * (0.7 + rnd(s + "cijena") * 0.6))),
        pogodnosti: podskup(ZEM_POG, s + "pog"),
        photos: izbor(ZEM_FOTO, s + "foto"),
      };
    }),
  );
}
