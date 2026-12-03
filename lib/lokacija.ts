import type { Zemlja } from "./i18n";
import { LOKACIJE_DATA, NASELJA_DATA } from "./lokacijeData";

/** Lokacija oglasa prema tabeli lokacija: regija (kanton / regija / županija / region) i grad / općina / mjesto. */
export type Lokacija = { regija?: string; mjesto?: string };

/** Regije države s mjestima, za padajuće menije u filterima (država = tržište odabrano na vrhu stranice). */
export type RegijaMjesta = { regija: string; mjesta: string[] };

/**
 * Gradovi koji nisu jedinica u tabeli, nego cijela regija (npr. Sarajevo = četiri općine Kantona Sarajevo):
 * oglas s takvom lokacijom pripada regiji, a mjesto se uzima iz ostatka lokacije ako ga ima.
 */
const GRAD_REGIJA: Partial<Record<Zemlja, Record<string, string>>> = {
  ba: { Sarajevo: "Kanton Sarajevo", "Istočno Sarajevo": "Sarajevsko-romanijska regija" },
};

type Indeks = { mjesto: Map<string, string>; mjestoMalo: Map<string, [string, string]>; naselje: Map<string, [string, string]> };
const INDEKS: Partial<Record<Zemlja, Indeks>> = {};

function indeks(m: Zemlja): Indeks {
  if (INDEKS[m]) return INDEKS[m];
  const mjesto = new Map<string, string>();
  const mjestoMalo = new Map<string, [string, string]>();
  // isto ime u dvije regije (npr. Trnovo, Kupres u oba entiteta): vrijedi prvo, kao u tabeli
  for (const [regija, , mjesta] of LOKACIJE_DATA[m])
    for (const x of mjesta) {
      if (!mjesto.has(x)) mjesto.set(x, regija);
      if (!mjestoMalo.has(x.toLowerCase())) mjestoMalo.set(x.toLowerCase(), [regija, x]);
    }
  const naselje = new Map<string, [string, string]>();
  for (const [n, regija, x] of NASELJA_DATA[m]) if (!naselje.has(n.toLowerCase())) naselje.set(n.toLowerCase(), [regija, x]);
  return (INDEKS[m] = { mjesto, mjestoMalo, naselje });
}

/**
 * Opći nazivi dijelova grada koji postoje kao općina / četvrt samo u jednom gradu ("Centar" u Sarajevu,
 * "Stari Grad" u Beogradu…): uzimaju se samo ako ostatak lokacije ne upućuje na drugu regiju
 * ("Centar, Banja Luka" je Banja Luka, a ne općina Centar u Sarajevu).
 */
const OPCI_NAZIVI = new Set(["centar", "stari grad", "donji grad"]);

/** Jedan dio lokacije: grad / općina iz tabele, pa naselje, pa naziv bez obzira na velika slova, pa grad-regija. */
function dioLokacije(m: Zemlja, ix: Indeks, d: string): (Lokacija & { naselje?: boolean }) | undefined {
  const regija = ix.mjesto.get(d);
  if (regija) return { regija, mjesto: d };
  const n = ix.naselje.get(d.toLowerCase());
  if (n) return { regija: n[0], mjesto: n[1], naselje: true };
  const x = ix.mjestoMalo.get(d.toLowerCase());
  if (x) return { regija: x[0], mjesto: x[1] };
  const r = GRAD_REGIJA[m]?.[d];
  return r ? { regija: r } : undefined;
}

/**
 * Regija i mjesto za tekst lokacije oglasa ("Sarajevo, Hrasno", "Hrasno, Novo Sarajevo", "Zagreb, Knežija"…).
 * Svaki dio lokacije se traži u tabeli; od pogodaka u istoj regiji uzima se najprecizniji (četvrt prije grada:
 * "Zagreb, Knežija" je četvrt Trešnjevka, a ne samo Zagreb). Bez pogotka vraća prazan objekt
 * (oglas se tada vidi samo kad filter lokacije nije postavljen).
 */
export function lokacijaOglasa(m: Zemlja, loc: string): Lokacija {
  const ix = indeks(m);
  const pogoci = loc
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .flatMap((d) => {
      const l = dioLokacije(m, ix, d);
      return l ? [{ ...l, opci: OPCI_NAZIVI.has(d.toLowerCase()) }] : [];
    });
  // opći naziv vrijedi samo ako se ostatak lokacije slaže s njim (ista regija, a mjesto isto ili nepoznato)
  const posebni = pogoci.filter((p) => !p.opci);
  const vazeci = pogoci.filter(
    (p) => !p.opci || !posebni.length || posebni.some((x) => x.regija === p.regija && (!x.mjesto || x.mjesto === p.mjesto)),
  );
  if (!vazeci.length) return {};
  const regija = vazeci[0].regija;
  // preciznost: ima mjesto (+2), mjesto nije cijela regija kao "Zagreb" u regiji Zagreb (+2),
  // naselje iz tabele naselja (+1): "Podgorica, Golubovci" je Zeta, kojoj pripadaju Golubovci
  const tezina = (p: Lokacija & { naselje?: boolean }) => (p.mjesto ? 2 : 0) + (p.mjesto && p.mjesto !== p.regija ? 2 : 0) + (p.naselje ? 1 : 0);
  const naj = vazeci.filter((p) => p.regija === regija).reduce((a, b) => (tezina(b) > tezina(a) ? b : a));
  return naj.mjesto ? { regija, mjesto: naj.mjesto } : { regija };
}

/** Sve regije države s njihovim mjestima, redom iz tabele. */
export function regijeTrzista(m: Zemlja): RegijaMjesta[] {
  return LOKACIJE_DATA[m].map(([regija, , mjesta]) => ({ regija, mjesta }));
}

/** Entitet ili distrikt regije (samo BiH), npr. "Federacija BiH" za "Kanton Sarajevo". */
export function entitetRegije(m: Zemlja, regija: string): string | undefined {
  return LOKACIJE_DATA[m].find(([r]) => r === regija)?.[1] || undefined;
}
