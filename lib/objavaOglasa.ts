/**
 * Postavke obrasca za objavu oglasa (/novi-oglas): vrste nekretnina, tipovi, polja detaljnih podataka
 * i pogodnosti po vrsti. Nazivi vrsta su isti kao u "Mojim oglasima" (FOTO_KATEGORIJE u lib/objave.ts),
 * a tipovi i brzi filteri iz lib/categories.ts, pa objavljen oglas odgovara filterima na sajtu.
 */
import { CATS, type CategoryId } from "./categories";

/** Vrsta nekretnine u obrascu -> kategorija sajta. */
export const VRSTE_NEKRETNINE: { naziv: string; cat: CategoryId }[] = [
  { naziv: "Stanovi", cat: "stanovi" },
  { naziv: "Kuće", cat: "kuce" },
  { naziv: "Zemljišta", cat: "zemljista" },
  { naziv: "Poslovni prostori", cat: "poslovni" },
  { naziv: "Apartmani za odmor", cat: "odmor" },
  { naziv: "Turistički smještaj", cat: "turisticki" },
  { naziv: "Garaže", cat: "garaze" },
  { naziv: "Sobe", cat: "sobe" },
  { naziv: "Investicione nekretnine", cat: "investicione" },
  { naziv: "Luksuzne nekretnine", cat: "luksuzne" },
  { naziv: "Ostalo", cat: "ostalo" },
];

export const VRSTE_OGLASA = ["Prodaja", "Najam", "Najam po noći", "Zakup"] as const;
export type VrstaOglasa = (typeof VRSTE_OGLASA)[number];
/** Najam po noći ima smisla samo za smještaj; zakup za poslovne prostore, zemljišta i garaže. */
export function vrsteOglasaZa(cat: CategoryId): VrstaOglasa[] {
  if (cat === "odmor" || cat === "turisticki") return ["Prodaja", "Najam", "Najam po noći"];
  if (cat === "poslovni" || cat === "zemljista" || cat === "garaze" || cat === "investicione") return ["Prodaja", "Zakup"];
  if (cat === "sobe") return ["Najam"];
  return ["Prodaja", "Najam"];
}

/** Tipovi za vrstu nekretnine (bez prve stavke "Svi tipovi" iz pretrage). */
export const tipoviZa = (cat: CategoryId) => (CATS.find((c) => c.id === cat)?.types ?? []).slice(1);

/** Polje detaljnih podataka. */
export type PoljeDetalja =
  | { id: string; naziv: string; vrsta: "broj"; jedinica?: string; min?: number; max?: number; obavezno?: boolean }
  | { id: string; naziv: string; vrsta: "izbor"; opcije: string[]; obavezno?: boolean };

const POVRSINA: PoljeDetalja = { id: "povrsina", naziv: "Površina", vrsta: "broj", jedinica: "m²", min: 1, obavezno: true };
const SOBE: PoljeDetalja = { id: "sobe", naziv: "Broj soba", vrsta: "izbor", opcije: ["Garsonjera", "1", "1,5", "2", "2,5", "3", "4", "5 i više"], obavezno: true };
const KUPATILA: PoljeDetalja = { id: "kupatila", naziv: "Broj kupatila", vrsta: "izbor", opcije: ["1", "2", "3", "4 i više"] };
const SPRAT: PoljeDetalja = { id: "sprat", naziv: "Sprat", vrsta: "izbor", opcije: ["Suteren", "Prizemlje", "Visoko prizemlje", ...Array.from({ length: 20 }, (_, i) => String(i + 1)), "Potkrovlje"] };
const SPRATOVA: PoljeDetalja = { id: "spratova", naziv: "Ukupno spratova zgrade", vrsta: "broj", min: 1, max: 60 };
const GODINA: PoljeDetalja = { id: "godina", naziv: "Godina izgradnje", vrsta: "broj", min: 1800, max: 2035 };
const STANJE: PoljeDetalja = { id: "stanje", naziv: "Stanje", vrsta: "izbor", opcije: ["Novogradnja", "Renovirano", "Dobro stanje", "Za renoviranje", "U izgradnji"] };
const GRIJANJE: PoljeDetalja = {
  id: "grijanje",
  naziv: "Grijanje",
  vrsta: "izbor",
  opcije: ["Centralno (gradsko)", "Etažno na plin", "Etažno na struju", "Toplotna pumpa", "Peć na drva ili pelet", "Klima uređaj", "Bez grijanja"],
};
const NAMJESTENOST: PoljeDetalja = { id: "namjestenost", naziv: "Namještenost", vrsta: "izbor", opcije: ["Namješteno", "Polunamješteno", "Nenamješteno"] };
const ENERGETSKI: PoljeDetalja = { id: "energetski", naziv: "Energetski razred", vrsta: "izbor", opcije: ["A+", "A", "B", "C", "D", "E", "F", "G", "Nije poznato"] };

/** Polja trećeg koraka po kategoriji; prvo obavezna, zatim ostala. */
export function poljaZa(cat: CategoryId): PoljeDetalja[] {
  switch (cat) {
    case "stanovi":
    case "luksuzne":
      return [POVRSINA, SOBE, KUPATILA, SPRAT, SPRATOVA, GODINA, STANJE, GRIJANJE, NAMJESTENOST, ENERGETSKI];
    case "odmor":
      return [POVRSINA, SOBE, KUPATILA, { id: "kreveti", naziv: "Broj kreveta", vrsta: "broj", min: 1, max: 40 }, STANJE, GRIJANJE, NAMJESTENOST];
    case "kuce":
      return [
        { ...POVRSINA, naziv: "Stambena površina" },
        { id: "okucnica", naziv: "Površina okućnice", vrsta: "broj", jedinica: "m²", min: 0 },
        SOBE,
        KUPATILA,
        { id: "etaze", naziv: "Broj etaža", vrsta: "izbor", opcije: ["1", "2", "3", "4 i više"] },
        GODINA,
        STANJE,
        GRIJANJE,
        NAMJESTENOST,
        ENERGETSKI,
      ];
    case "zemljista":
      return [
        { ...POVRSINA, naziv: "Površina parcele" },
        { id: "dozvola", naziv: "Građevinska dozvola", vrsta: "izbor", opcije: ["Ima", "U postupku", "Nema"] },
        { id: "pristup", naziv: "Pristupni put", vrsta: "izbor", opcije: ["Asfalt", "Makadam", "Bez puta"] },
        { id: "nagib", naziv: "Teren", vrsta: "izbor", opcije: ["Ravan", "Blagi nagib", "Strm"] },
      ];
    case "garaze":
      return [POVRSINA, { id: "nivo", naziv: "Nivo", vrsta: "izbor", opcije: ["Prizemlje", "-1", "-2", "-3", "Otvoreno"] }, { id: "mjesta", naziv: "Broj parking mjesta", vrsta: "broj", min: 1, max: 20 }];
    case "sobe":
      return [POVRSINA, { id: "kreveti", naziv: "Broj kreveta", vrsta: "izbor", opcije: ["1", "2", "3 i više"] }, { id: "ukucana", naziv: "Ukupno ukućana", vrsta: "broj", min: 1, max: 20 }, NAMJESTENOST, GRIJANJE];
    default:
      // poslovni, turistički, investicione, ostalo
      return [POVRSINA, { id: "prostorije", naziv: "Broj prostorija", vrsta: "broj", min: 1, max: 500 }, SPRAT, GODINA, STANJE, GRIJANJE, ENERGETSKI];
  }
}

const OPCE_STAN = ["Lift", "Balkon", "Lođa", "Terasa", "Parking", "Garaža", "Podrum ili ostava", "Klima uređaj", "Internet", "Video nadzor", "Interfon", "Pristup za invalide"];
const OPCE_KUCA = ["Okućnica", "Garaža", "Bazen", "Terasa", "Ljetna kuhinja", "Kamin", "Klima uređaj", "Alarm", "Solarni paneli", "Legalizirano"];
const OPCE_ZEMLJISTE = ["Struja", "Voda", "Kanalizacija", "Plin", "Uz more", "Pogled", "Uknjiženo"];
const OPCE_POSLOVNI = ["Izlog", "Pješačka zona", "Parking", "Rampa", "Klima uređaj", "Lift", "Video nadzor", "Pristup za invalide"];

/** Pogodnosti za odabir: opće za vrstu plus brzi filteri kategorije iz pretrage, bez ponavljanja. */
export function pogodnostiZa(cat: CategoryId): string[] {
  const opce =
    cat === "kuce" ? OPCE_KUCA : cat === "zemljista" ? OPCE_ZEMLJISTE : cat === "poslovni" || cat === "investicione" || cat === "garaze" ? OPCE_POSLOVNI : OPCE_STAN;
  const chips = CATS.find((c) => c.id === cat)?.chips ?? [];
  return [...new Set([...opce, ...chips])];
}

/** Marketing u petom koraku: dodatno uz izdvajanje. */
export const MARKETING: { id: string; naziv: string; opis: string; opcija?: "objaveMreze" }[] = [
  { id: "mreze", naziv: "Objava na društvenim mrežama", opis: "Gotov tekst i slika objave za Facebook, Instagram i ostale mreže, u Alatima.", opcija: "objaveMreze" },
  { id: "obavijest", naziv: "Obavijest zainteresovanim kupcima", opis: "Korisnici sa spašenom pretragom za ovu vrstu i lokaciju dobijaju obavijest o novom oglasu." },
  { id: "hitno", naziv: "Oznaka „Hitna prodaja“", opis: "Oznaka na kartici oglasa za brže javljanje kupaca. Besplatno." },
];
