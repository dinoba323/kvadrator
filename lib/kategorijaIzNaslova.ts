/** Naslov → vrsta nekretnine, za oglase koji nemaju zapisanu kategoriju (stariji demo oglasi, oglasi na mapi). */
const PREPOZNAVANJE: [RegExp, string][] = [
  [/vila|penthouse/i, "Luksuzne nekretnine"],
  [/garaž|parking/i, "Garaže"],
  [/zemlji|plac|parcel/i, "Zemljišta"],
  [/poslovn|ured|lokal|hala|skladi/i, "Poslovni prostori"],
  [/pansion|hotel|hostel/i, "Turistički smještaj"],
  [/apartman|brvnar|vikendic/i, "Apartmani za odmor"],
  [/\bsoba\b/i, "Sobe"],
  [/kuć/i, "Kuće"],
  [/stan|garsonjer/i, "Stanovi"],
];

export const kategorijaIzNaslova = (naslov: string) => PREPOZNAVANJE.find(([r]) => r.test(naslov))?.[1] ?? "Ostalo";

/** "1.250 m²" → 1250, "2,4 ha" → 24000; bez broja 0. */
export function m2IzTeksta(a: string) {
  const n = Number(a.match(/[\d.,]+/)?.[0].replace(/\./g, "").replace(",", ".") ?? 0);
  return /ha\b/.test(a) ? Math.round(n * 10000) : n;
}
