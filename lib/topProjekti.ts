import type { PhotoKey } from "./photos";

/** Stan u ponudi unutar projekta novogradnje (primjer podataka). */
/** href: zasebna stranica jedinice (npr. model montažne kuće); bez njega vodi na stranicu projekta */
export type ProjektStan = { photo: PhotoKey; price: string; sobe: string; m2: string; href?: string };

/** Projekat novogradnje sa stanovima u ponudi. */
export type Projekat = { title: string; photo: PhotoKey; stanovi: ProjektStan[] };

/**
 * Novi projekti za stranicu /novogradnja (ispod izdvojenih), najnoviji prvi.
 * Ilustrativni primjeri, kao i ostali oglasi.
 */
export const NOVI_PROJEKTI: Projekat[] = [
  {
    title: "Rezidencija Koševo, Centar",
    photo: "stan-balkon",
    stanovi: [
      { photo: "stan-dnevni", price: "224.000 KM", sobe: "2 sobe", m2: "52 m²" },
      { photo: "stan-trpezarija", price: "298.000 KM", sobe: "3 sobe", m2: "69 m²" },
      { photo: "stan-balkon", price: "389.000 KM", sobe: "4 sobe", m2: "94 m²" },
    ],
  },
  {
    title: "Nedžarići park, Novi Grad",
    photo: "stan-dnevni",
    stanovi: [
      { photo: "stan-police", price: "142.000 KM", sobe: "1 soba", m2: "37 m²" },
      { photo: "stan-boravak", price: "188.000 KM", sobe: "2 sobe", m2: "51 m²" },
      { photo: "stan-dnevni", price: "236.000 KM", sobe: "3 sobe", m2: "66 m²" },
      { photo: "stan-blagovaonica", price: "279.000 KM", sobe: "3 sobe", m2: "78 m²" },
    ],
  },
  {
    title: "Kula na Otoci, Novi Grad",
    photo: "stan-police",
    stanovi: [
      { photo: "stan-ulaz", price: "171.000 KM", sobe: "2 sobe", m2: "48 m²" },
      { photo: "stan-dnevni", price: "219.000 KM", sobe: "2 sobe", m2: "61 m²" },
    ],
  },
  {
    title: "Vila Hrid, Stari grad",
    photo: "stan-trpezarija",
    stanovi: [
      { photo: "stan-balkon", price: "345.000 KM", sobe: "3 sobe", m2: "84 m²" },
      { photo: "stan-boravak", price: "418.000 KM", sobe: "4 sobe", m2: "102 m²" },
      { photo: "stan-trpezarija", price: "520.000 KM", sobe: "5 soba", m2: "131 m²" },
    ],
  },
  {
    title: "Zgrada Aria, Dobrinja",
    photo: "stan-blagovaonica",
    stanovi: [
      { photo: "stan-police", price: "149.000 KM", sobe: "1 soba", m2: "40 m²" },
      { photo: "stan-dnevni", price: "196.000 KM", sobe: "2 sobe", m2: "54 m²" },
      { photo: "stan-blagovaonica", price: "244.000 KM", sobe: "3 sobe", m2: "68 m²" },
    ],
  },
  {
    title: "Stanovi uz Bosnu, Ilidža",
    photo: "stan-boravak",
    stanovi: [
      { photo: "stan-boravak", price: "163.000 KM", sobe: "2 sobe", m2: "50 m²" },
      { photo: "stan-ulaz", price: "207.000 KM", sobe: "3 sobe", m2: "63 m²" },
    ],
  },
  {
    title: "Panorama Vraca, Novo Sarajevo",
    photo: "stan-ulaz",
    stanovi: [
      { photo: "stan-trpezarija", price: "255.000 KM", sobe: "2 sobe", m2: "58 m²" },
      { photo: "stan-balkon", price: "332.000 KM", sobe: "3 sobe", m2: "77 m²" },
      { photo: "stan-dnevni", price: "410.000 KM", sobe: "4 sobe", m2: "96 m²" },
    ],
  },
  {
    title: "Kvart Mojmilo, Novi Grad",
    photo: "kupaonica2",
    stanovi: [
      { photo: "stan-police", price: "158.000 KM", sobe: "1 soba", m2: "41 m²" },
      { photo: "stan-boravak", price: "201.000 KM", sobe: "2 sobe", m2: "55 m²" },
      { photo: "stan-blagovaonica", price: "247.000 KM", sobe: "3 sobe", m2: "70 m²" },
    ],
  },
];

/**
 * Stanovi u ponudi po projektu iz HOME2.novogradnja (ključ je naziv projekta).
 * Ilustrativni primjeri, kao i ostali oglasi na početnoj.
 */
export const PROJEKT_STANOVI: Record<string, ProjektStan[]> = {
  "Zgrada uz Miljacku, Grbavica": [
    { photo: "stan-dnevni", price: "189.000 KM", sobe: "1 soba", m2: "42 m²" },
    { photo: "stan-boravak", price: "246.000 KM", sobe: "2 sobe", m2: "58 m²" },
    { photo: "stan-balkon", price: "318.000 KM", sobe: "3 sobe", m2: "76 m²" },
    { photo: "stan-trpezarija", price: "472.000 KM", sobe: "4 sobe", m2: "118 m²" },
  ],
  "Stambeni niz na Stupu, Ilidža": [
    { photo: "stan-police", price: "158.000 KM", sobe: "1 soba", m2: "39 m²" },
    { photo: "stan-blagovaonica", price: "214.000 KM", sobe: "2 sobe", m2: "55 m²" },
    { photo: "stan-dnevni", price: "268.000 KM", sobe: "3 sobe", m2: "71 m²" },
  ],
  "Vile na Bjelavama, Centar": [
    { photo: "stan-balkon", price: "395.000 KM", sobe: "3 sobe", m2: "92 m²" },
    { photo: "stan-boravak", price: "455.000 KM", sobe: "4 sobe", m2: "108 m²" },
  ],
  "Kvart uz park, Bistrik": [
    { photo: "stan-trpezarija", price: "205.000 KM", sobe: "2 sobe", m2: "49 m²" },
    { photo: "stan-police", price: "262.000 KM", sobe: "3 sobe", m2: "64 m²" },
    { photo: "stan-ulaz", price: "330.000 KM", sobe: "3 sobe", m2: "81 m²" },
  ],
};
