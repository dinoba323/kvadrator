import type { PhotoKey } from "./photos";

/** Stan za stranicu /stanovi (ilustrativni primjeri). */
export type Stan = {
  slug: string;
  title: string;
  /** "Grad, naselje" */
  loc: string;
  vrsta: "Prodaja" | "Najam";
  tip: string;
  m2: number;
  sobe: number;
  kupatila: number;
  /** 0 = prizemlje */
  sprat: number;
  price: string;
  oldPrice?: string;
  /** prije koliko dana je oglas objavljen */
  dana: number;
  pogodnosti: string[];
  photos: PhotoKey[];
};

export const TIPOVI_STANA = ["Garsonjera", "Jednosoban", "Dvosoban", "Trosoban", "Četverosoban i veći"];
export const POGODNOSTI_STANA = ["Lift", "Balkon ili lođa", "Garaža", "Parking", "Klima uređaj", "Namješten", "Novogradnja"];

const S = (slug: string, x: Omit<Stan, "slug">): Stan => ({ slug, ...x });

export const STANOVI: Stan[] = [
  S("kv-2026-004817", { title: "Trosoban stan s balkonom i garažnim mjestom", loc: "Sarajevo, Hrasno", vrsta: "Prodaja", tip: "Trosoban", m2: 78, sobe: 2, kupatila: 1, sprat: 4, price: "289.000 KM", oldPrice: "304.000 KM", dana: 3, pogodnosti: ["Lift", "Balkon ili lođa", "Garaža"], photos: ["stan-dnevni", "stan-trpezarija", "kupaonica2"] }),
  S("kv-2026-004818", { title: "Penthouse sa pogledom na grad, Marijin Dvor", loc: "Sarajevo, Marijin Dvor", vrsta: "Prodaja", tip: "Četverosoban i veći", m2: 180, sobe: 3, kupatila: 2, sprat: 9, price: "958.000 KM", oldPrice: "1.035.000 KM", dana: 60, pogodnosti: ["Lift", "Balkon ili lođa", "Garaža", "Klima uređaj", "Novogradnja"], photos: ["baner-zgrada", "stan-balkon", "kupatilo"] }),
  S("kv-2026-003390", { title: "Lux apartman u centru grada", loc: "Banja Luka, Centar", vrsta: "Prodaja", tip: "Dvosoban", m2: 71, sobe: 1, kupatila: 1, sprat: 6, price: "665.000 KM", oldPrice: "718.000 KM", dana: 62, pogodnosti: ["Lift", "Klima uređaj", "Namješten", "Novogradnja"], photos: ["kupaonica2", "stan-police", "stan-dnevni"] }),
  S("kv-2026-003391", { title: "Penthouse u prestižnoj zgradi na Rondou", loc: "Mostar, Rondo", vrsta: "Prodaja", tip: "Trosoban", m2: 93, sobe: 2, kupatila: 2, sprat: 7, price: "577.000 KM", oldPrice: "623.000 KM", dana: 58, pogodnosti: ["Lift", "Balkon ili lođa", "Parking", "Klima uređaj"], photos: ["stan-balkon", "stan-trpezarija", "kupatilo"] }),
  S("kv-2026-006021", { title: "Komforan porodični četverosoban stan s lođom", loc: "Sarajevo, Ciglane", vrsta: "Prodaja", tip: "Četverosoban i veći", m2: 84, sobe: 3, kupatila: 1, sprat: 3, price: "455.000 KM", oldPrice: "491.000 KM", dana: 55, pogodnosti: ["Balkon ili lođa", "Lift", "Parking"], photos: ["stan-boravak", "stan-blagovaonica", "kupaonica2"] }),
  S("kv-2026-006022", { title: "Trosoban stan s panoramskim pogledom", loc: "Sarajevo, Bistrik", vrsta: "Prodaja", tip: "Trosoban", m2: 86, sobe: 2, kupatila: 1, sprat: 5, price: "613.000 KM", oldPrice: "662.000 KM", dana: 90, pogodnosti: ["Balkon ili lođa", "Klima uređaj"], photos: ["kupatilo", "stan-dnevni", "stan-balkon"] }),
  S("kv-2026-002741", { title: "Prostran stan na atraktivnoj lokaciji s garažom", loc: "Tuzla, Kula", vrsta: "Prodaja", tip: "Četverosoban i veći", m2: 112, sobe: 3, kupatila: 2, sprat: 2, price: "732.000 KM", oldPrice: "791.000 KM", dana: 120, pogodnosti: ["Garaža", "Lift", "Balkon ili lođa", "Klima uređaj"], photos: ["stan-trpezarija", "stan-boravak", "kupaonica2"] }),
  S("kv-2026-002742", { title: "Moderan dvosoban stan u novogradnji visoke klase", loc: "Sarajevo, Stup", vrsta: "Prodaja", tip: "Dvosoban", m2: 62, sobe: 1, kupatila: 1, sprat: 1, price: "238.500 KM", dana: 7, pogodnosti: ["Novogradnja", "Lift", "Parking", "Balkon ili lođa"], photos: ["novogradnja", "stan-police", "stan-dnevni"] }),
  S("kv-2026-001508", { title: "Prostran stan blizu tramvaja", loc: "Sarajevo, Čengić Vila", vrsta: "Prodaja", tip: "Trosoban", m2: 59, sobe: 2, kupatila: 1, sprat: 2, price: "205.000 KM", dana: 14, pogodnosti: ["Balkon ili lođa", "Lift"], photos: ["stan-boravak", "stan-ulaz", "kupatilo"] }),
  S("kv-2026-001509", { title: "Namještena garsonjera blizu Vijećnice", loc: "Sarajevo, Baščaršija", vrsta: "Najam", tip: "Garsonjera", m2: 32, sobe: 0, kupatila: 1, sprat: 1, price: "650 KM/mj.", dana: 2, pogodnosti: ["Namješten", "Klima uređaj"], photos: ["soba", "kupaonica2", "stan-police"] }),
  S("kv-2026-007344", { title: "Jednoiposoban stan, useljiv odmah", loc: "Sarajevo, Grbavica", vrsta: "Prodaja", tip: "Jednosoban", m2: 41, sobe: 1, kupatila: 1, sprat: 3, price: "168.000 KM", dana: 5, pogodnosti: ["Lift", "Balkon ili lođa"], photos: ["stan-dnevni", "soba", "kupatilo"] }),
  S("kv-2026-000912", { title: "Dvosoban stan s ugradbenim policama", loc: "Sarajevo, Otoka", vrsta: "Najam", tip: "Dvosoban", m2: 64, sobe: 1, kupatila: 1, sprat: 4, price: "1.050 KM/mj.", dana: 10, pogodnosti: ["Namješten", "Lift", "Klima uređaj", "Parking"], photos: ["stan-police", "stan-trpezarija", "kupaonica2"] }),
  S("kv-2026-000913", { title: "Stan s balkonom prema parku", loc: "Sarajevo, Velešići", vrsta: "Najam", tip: "Trosoban", m2: 82, sobe: 2, kupatila: 1, sprat: 2, price: "1.200 KM/mj.", dana: 21, pogodnosti: ["Balkon ili lođa", "Namješten", "Parking"], photos: ["stan-balkon", "stan-boravak", "kupatilo"] }),
  S("kv-2026-008106", { title: "Renoviran stan u Starom Gradu", loc: "Sarajevo, Bistrik", vrsta: "Prodaja", tip: "Dvosoban", m2: 67, sobe: 1, kupatila: 1, sprat: 0, price: "254.000 KM", dana: 30, pogodnosti: ["Klima uređaj"], photos: ["stan-blagovaonica", "stari-grad", "kupaonica2"] }),
  S("kv-2026-008107", { title: "Porodični stan blizu škole", loc: "Sarajevo, Mojmilo", vrsta: "Prodaja", tip: "Trosoban", m2: 73, sobe: 2, kupatila: 1, sprat: 5, price: "226.000 KM", dana: 45, pogodnosti: ["Lift", "Balkon ili lođa", "Parking"], photos: ["stan-trpezarija", "stan-dnevni", "kupatilo"] }),
  S("kv-2026-009457", { title: "Četverosoban stan s pogledom na grad", loc: "Sarajevo, Koševo", vrsta: "Prodaja", tip: "Četverosoban i veći", m2: 104, sobe: 3, kupatila: 2, sprat: 6, price: "365.000 KM", dana: 75, pogodnosti: ["Lift", "Balkon ili lođa", "Garaža", "Klima uređaj"], photos: ["stan-balkon", "stan-trpezarija", "stan-boravak"] }),
  S("kv-2026-004102", { title: "Dvosoban stan uz šetalište", loc: "Banja Luka, Borik", vrsta: "Najam", tip: "Dvosoban", m2: 58, sobe: 1, kupatila: 1, sprat: 3, price: "900 KM/mj.", dana: 4, pogodnosti: ["Namješten", "Balkon ili lođa", "Klima uređaj"], photos: ["stan-dnevni", "stan-ulaz", "kupaonica2"] }),
  S("kv-2026-004103", { title: "Trosoban stan na Aleksi Šantiću", loc: "Mostar, Centar", vrsta: "Prodaja", tip: "Trosoban", m2: 88, sobe: 2, kupatila: 1, sprat: 2, price: "312.000 KM", dana: 18, pogodnosti: ["Balkon ili lođa", "Klima uređaj", "Parking"], photos: ["stan-boravak", "stan-blagovaonica", "kupatilo"] }),
];

/** "Danas", "Prije 3 dana", "Prije 2 sedmice", "Prije 2 mjeseca". */
export function prije(dana: number) {
  if (dana < 1) return "Danas";
  if (dana === 1) return "Jučer";
  if (dana < 7) return `Prije ${dana} dana`;
  if (dana < 30) {
    const s = Math.round(dana / 7);
    return s === 1 ? "Prije sedmicu" : `Prije ${s} sedmice`;
  }
  const m = Math.round(dana / 30);
  return m === 1 ? "Prije mjesec" : m <= 4 ? `Prije ${m} mjeseca` : `Prije ${m} mjeseci`;
}
