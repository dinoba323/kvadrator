import type { PhotoKey } from "./photos";
import type { ProjektStan } from "./topProjekti";

/** Montažna kuća s oglednom fotografijom i modelima (veličinama) iste kuće. */
export type MontaznaKuca = { name: string; loc: string; photo: PhotoKey; modeli: ProjektStan[] };

/**
 * Montažne kuće za traku na početnoj. Ilustrativni primjeri: `loc` je mjesto proizvođača, `sobe` nosi naziv modela,
 * `price` ukupnu cijenu modela "ključ u ruke".
 */
/** Nove montažne kuće za stranicu /montazne-kuce (ispod izdvojenih), najnovije prve. Ilustrativni primjeri. */
export const NOVE_KUCE: MontaznaKuca[] = [
  {
    name: "Skandinavska kuća Fjord",
    loc: "Zenica",
    photo: "bijele-kuce",
    modeli: [
      { photo: "stan-dnevni", price: "138.000 KM", sobe: "Fjord 75", m2: "75 m²" },
      { photo: "stan-balkon", price: "171.000 KM", sobe: "Fjord 98", m2: "98 m²" },
      { photo: "stan-trpezarija", price: "204.000 KM", sobe: "Fjord 120", m2: "120 m²" },
    ],
  },
  {
    name: "Planinska kuća Vlašić",
    loc: "Travnik",
    photo: "dolina",
    modeli: [
      { photo: "dolina", price: "99.000 KM", sobe: "Vlašić 55", m2: "55 m²" },
      { photo: "brezuljci", price: "131.000 KM", sobe: "Vlašić 78", m2: "78 m²" },
    ],
  },
  {
    name: "Mini kuća Studio",
    loc: "Sarajevo",
    photo: "stan-police",
    modeli: [
      { photo: "stan-police", price: "48.000 KM", sobe: "Studio 25", m2: "25 m²" },
      { photo: "soba", price: "59.000 KM", sobe: "Studio 32", m2: "32 m²" },
      { photo: "stan-dnevni", price: "71.000 KM", sobe: "Studio 40", m2: "40 m²" },
    ],
  },
  {
    name: "Kuća na sprat Duo",
    loc: "Tešanj",
    photo: "ulaz-kuca",
    modeli: [
      { photo: "ulaz-kuca", price: "176.000 KM", sobe: "Duo 120", m2: "120 m²" },
      { photo: "stan-boravak", price: "219.000 KM", sobe: "Duo 150", m2: "150 m²" },
      { photo: "stan-balkon", price: "262.000 KM", sobe: "Duo 180", m2: "180 m²" },
    ],
  },
  {
    name: "Bungalov Sunce",
    loc: "Mostar",
    photo: "plaza",
    modeli: [
      { photo: "plaza", price: "112.000 KM", sobe: "Sunce 70", m2: "70 m²" },
      { photo: "stan-trpezarija", price: "145.000 KM", sobe: "Sunce 92", m2: "92 m²" },
    ],
  },
  {
    name: "Drvena kuća Bor",
    loc: "Konjic",
    photo: "brezuljci2",
    modeli: [
      { photo: "brezuljci2", price: "84.000 KM", sobe: "Bor 50", m2: "50 m²" },
      { photo: "dvoriste", price: "109.000 KM", sobe: "Bor 68", m2: "68 m²" },
      { photo: "stan-boravak", price: "136.000 KM", sobe: "Bor 88", m2: "88 m²" },
    ],
  },
  {
    name: "Pasivna kuća Eko",
    loc: "Banja Luka",
    photo: "polje",
    modeli: [
      { photo: "polje", price: "189.000 KM", sobe: "Eko 100", m2: "100 m²" },
      { photo: "stan-blagovaonica", price: "238.000 KM", sobe: "Eko 130", m2: "130 m²" },
    ],
  },
  {
    name: "Kuća s garažom Urban",
    loc: "Tuzla",
    photo: "dvoriste",
    modeli: [
      { photo: "dvoriste", price: "158.000 KM", sobe: "Urban 105", m2: "105 m²" },
      { photo: "garaza", price: "193.000 KM", sobe: "Urban 130", m2: "130 m²" },
      { photo: "stan-dnevni", price: "227.000 KM", sobe: "Urban 155", m2: "155 m²" },
    ],
  },
];

export const MONTAZNE_KUCE: MontaznaKuca[] = [
  {
    name: "Brvnara Alpe",
    loc: "Konjic",
    photo: "ulaz-kuca",
    modeli: [
      { photo: "ulaz-kuca", price: "89.000 KM", sobe: "Alpe 60", m2: "60 m²" },
      { photo: "dvoriste", price: "118.000 KM", sobe: "Alpe 85", m2: "85 m²" },
      { photo: "stan-boravak", price: "149.000 KM", sobe: "Alpe 110", m2: "110 m²" },
    ],
  },
  {
    name: "Moderna kocka",
    loc: "Sarajevo",
    photo: "bijele-kuce",
    modeli: [
      { photo: "bijele-kuce", price: "165.000 KM", sobe: "Kocka 90", m2: "90 m²" },
      { photo: "stan-dnevni", price: "212.000 KM", sobe: "Kocka 120", m2: "120 m²" },
      { photo: "stan-balkon", price: "268.000 KM", sobe: "Kocka 150", m2: "150 m²" },
      { photo: "stan-trpezarija", price: "315.000 KM", sobe: "Kocka 180", m2: "180 m²" },
    ],
  },
  {
    name: "A-frame vikendica",
    loc: "Kupres",
    photo: "brezuljci",
    modeli: [
      { photo: "brezuljci", price: "72.000 KM", sobe: "A-frame 40", m2: "40 m²" },
      { photo: "dolina", price: "96.000 KM", sobe: "A-frame 54", m2: "54 m²" },
    ],
  },
  {
    name: "Porodična prizemnica",
    loc: "Tešanj",
    photo: "dvoriste",
    modeli: [
      { photo: "dvoriste", price: "124.000 KM", sobe: "Prizemnica 86", m2: "86 m²" },
      { photo: "stan-blagovaonica", price: "158.000 KM", sobe: "Prizemnica 110", m2: "110 m²" },
      { photo: "stan-police", price: "189.000 KM", sobe: "Prizemnica 132", m2: "132 m²" },
    ],
  },
];
