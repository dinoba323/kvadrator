import type { Baza, DemoProjekat } from "./auth/demo";
import { sviProjekti } from "./auth/demo";
import type { CategoryId } from "./categories";
import { MARKET_INFO, type Zemlja } from "./i18n";
import { fmtCijena, kategorijaJedinice, m2, naslovJedinice, sPodacimaProjekta, uOglasniku, type Jedinica } from "./jedinice";
import type { Ponuda } from "./kategorije";
import { lokacijaOglasa, type Lokacija } from "./lokacija";
import type { PhotoKey } from "./photos";
import type { Stan } from "./stanovi";

/**
 * Jedinice projekata u oglasniku: slobodna jedinica je oglas u svojoj kategoriji (stan na /stanovi, apartman na
 * /za-odmor, poslovni prostor na /poslovni-prostori, parking i garaža na /garaze), s istim poljima za filtere
 * kao ostali oglasi te kategorije. Jedinica se prikazuje na tržištu čija je valuta njena (KM u BiH…).
 */

export type ObjavljenaJedinica = { p: DemoProjekat; j: Jedinica };

const ZNAK: Record<string, string> = { KM: "KM", EUR: "€", RSD: "RSD" };

/** Slobodne jedinice svih projekata, s podacima koje nasljeđuju iz specifikacija projekta (po želji samo jedne kategorije i tržišta). */
export function objavljeneJedinice(b: Baza, cat?: CategoryId, z?: Zemlja): ObjavljenaJedinica[] {
  const valuta = z ? ZNAK[MARKET_INFO[z].valuta] : undefined;
  return sviProjekti(b).flatMap((p) =>
    (p.jedinice ?? []).filter((j) => uOglasniku(j) && (!cat || kategorijaJedinice(j) === cat) && (!valuta || j.valuta === valuta)).map((j) => ({ p, j: sPodacimaProjekta(j, p) })),
  );
}

/** Jedinica po šifri oglasa (id jedinice), s projektom. */
export function nadjiJedinicu(b: Baza, id: string): ObjavljenaJedinica | undefined {
  for (const p of sviProjekti(b)) {
    const j = p.jedinice?.find((x) => x.id === id);
    if (j) return { p, j: sPodacimaProjekta(j, p) };
  }
}

/** Prije koliko dana je jedinica objavljena: od objave projekta (poziva se samo u pregledniku). */
const dana = (p: DemoProjekat) => Math.max(0, Math.floor((Date.now() - Date.parse(p.objavljen)) / 86_400_000));

/** Naslov oglasa jedinice s nazivom projekta: "Dvosobni stan, 62 m² – Rezidencija Horizont". */
export const naslovOglasaJedinice = ({ p, j }: ObjavljenaJedinica) => `${naslovJedinice(j)} – ${p.naziv}`;

/** Fotografije: glavna slika projekta pa fotografije po vrsti jedinice. */
export function fotografijeJedinice({ p, j }: ObjavljenaJedinica): PhotoKey[] {
  const cat = kategorijaJedinice(j);
  const ostale: PhotoKey[] =
    cat === "stanovi" ? ["stan-dnevni", "stan-balkon", "kupaonica2", "stan-trpezarija"] : cat === "odmor" ? ["spavaca", "kuhinja", "kupaonica2"] : cat === "poslovni" ? ["poslovni", "izlozi", "stepenice"] : ["garaza", "stepenice", "vrata"];
  return cat === "garaze" ? [...ostale, p.photo] : [p.photo, ...ostale];
}

// --- /stanovi: isti oblik i iste vrijednosti filtera kao primjeri stanova (lib/stanovi.ts) ---

const TIP_STANA: Record<string, string> = {
  Garsonijera: "Garsonjera",
  Jednosobni: "Jednosoban",
  Dvosobni: "Dvosoban",
  Trosobni: "Trosoban",
  "Četverosobni i veći": "Četverosoban i veći",
  Penthouse: "Četverosoban i veći",
};
/** spavaće sobe, kao u primjerima: garsonjera 0, jednosoban i dvosoban 1, trosoban 2, veći 3 */
const SPAVACE: Record<string, number> = { Garsonjera: 0, Jednosoban: 1, Dvosoban: 1, Trosoban: 2, "Četverosoban i veći": 3 };

function brojSprata(j: Jedinica) {
  const s = j.detalji.sprat ?? "";
  if (/^(Suteren|Prizemlje|Visoko prizemlje)$/.test(s)) return 0;
  if (s === "Potkrovlje") return Number(j.detalji.spratova) || 1;
  return Number(s) || 0;
}

function pogodnostiStana(j: Jedinica): string[] {
  const p = new Set<string>();
  for (const x of j.pogodnosti) {
    if (x === "Balkon" || x === "Lođa" || x === "Terasa") p.add("Balkon ili lođa");
    else if (x === "Namješteno") p.add("Namješten");
    else if (["Lift", "Garaža", "Parking", "Klima uređaj", "Novogradnja"].includes(x)) p.add(x);
  }
  if (j.detalji.namjestenost === "Namješteno") p.add("Namješten");
  if (j.detalji.stanje === "Novogradnja" || j.detalji.stanje === "U izgradnji") p.add("Novogradnja");
  return [...p];
}

export function jedinicaKaoStan(x: ObjavljenaJedinica, z: Zemlja): Stan & Lokacija {
  const { p, j } = x;
  const tip = TIP_STANA[j.tip] ?? "Dvosoban";
  return {
    slug: j.id,
    title: naslovOglasaJedinice(x),
    loc: p.lokacija,
    ...lokacijaOglasa(z, p.lokacija),
    vrsta: j.vrstaOglasa === "Prodaja" ? "Prodaja" : "Najam",
    tip,
    m2: m2(j),
    sobe: SPAVACE[tip] ?? 1,
    kupatila: Number.parseInt(j.detalji.kupatila ?? "1") || 1,
    sprat: brojSprata(j),
    price: fmtCijena(j),
    dana: dana(p),
    pogodnosti: pogodnostiStana(j),
    photos: fotografijeJedinice(x),
  };
}

// --- ostale kategorije: oblik Ponuda (lib/kategorije.ts) ---

export function jedinicaKaoPonuda(x: ObjavljenaJedinica, z: Zemlja): Ponuda {
  const { p, j } = x;
  const sobe = Number.parseInt(j.detalji.sobe ?? "");
  return {
    slug: j.id,
    title: naslovOglasaJedinice(x),
    loc: p.lokacija,
    ...lokacijaOglasa(z, p.lokacija),
    vrsta: j.vrstaOglasa,
    tip: j.tip,
    m2: m2(j),
    sobe: Number.isNaN(sobe) ? (j.detalji.sobe === "Garsonjera" ? 1 : undefined) : sobe,
    price: fmtCijena(j),
    dana: dana(p),
    // model kuće: garaža i terasa s popisa prostorija su i pogodnosti po kojima se filtrira u kategoriji Kuće
    pogodnosti: [...new Set([...j.pogodnosti, ...(j.prostorije ?? []).filter((x) => x === "Garaža" || x === "Terasa")])],
    photos: fotografijeJedinice(x),
  };
}
