import type { ProjekatInvestitora } from "./investitori";

/**
 * Jedinice projekta novogradnje: stanovi, apartmani, poslovni prostori, parking i garažna mjesta,
 * svaka za prodaju ili najam, sa svojim statusom (slobodno, rezervisano, prodano, izdano).
 * Ovaj fajl nema stanja: koriste ga demo baza (lib/auth/demo.ts) i Alati → Projekti.
 */

export type VrstaJedinice = "Stan" | "Apartman" | "Poslovni prostor" | "Parking mjesto" | "Garažno mjesto";
export type Namjena = "Prodaja" | "Najam";
export type StatusJedinice = "Slobodno" | "Rezervisano" | "Prodano" | "Izdano";

export type Jedinica = {
  id: string;
  /** oznaka u projektu: "S3-04", "G-12", "L-01"… */
  oznaka: string;
  vrsta: VrstaJedinice;
  namjena: Namjena;
  /** "Prizemlje", "3", "Podrum -1"… */
  sprat: string;
  m2: number;
  /** samo stanovi i apartmani: "Garsonjera", "Dvosoban"… */
  sobe: string;
  /** cijena (prodaja) ili mjesečna najamnina (najam) */
  cijena: number;
  valuta: string;
  status: StatusJedinice;
};

export const VRSTE_JEDINICA: VrstaJedinice[] = ["Stan", "Apartman", "Poslovni prostor", "Parking mjesto", "Garažno mjesto"];
export const NAMJENE: Namjena[] = ["Prodaja", "Najam"];
export const SOBE = ["Garsonjera", "Jednosoban", "Dvosoban", "Trosoban", "Četverosoban", "Petosoban i više"];

/** Statusi koje jedinica može imati: prodajna se prodaje, a najamna izdaje. */
export const statusiZa = (n: Namjena): StatusJedinice[] => (n === "Prodaja" ? ["Slobodno", "Rezervisano", "Prodano"] : ["Slobodno", "Rezervisano", "Izdano"]);

export const stambena = (v: VrstaJedinice) => v === "Stan" || v === "Apartman";
export const zauzeta = (s: StatusJedinice) => s === "Prodano" || s === "Izdano";

/** Pri promjeni namjene status prelazi u odgovarajući (prodano <-> izdano). */
export function statusZaNamjenu(s: StatusJedinice, n: Namjena): StatusJedinice {
  if (n === "Najam" && s === "Prodano") return "Izdano";
  if (n === "Prodaja" && s === "Izdano") return "Prodano";
  return s;
}

const hiljade = (n: number) => Math.round(n).toLocaleString("de-DE");
/** "189.000 KM" ili "1.200 KM/mj." */
export const fmtCijena = (j: Pick<Jedinica, "cijena" | "valuta" | "namjena">) => `${hiljade(j.cijena)} ${j.valuta}${j.namjena === "Najam" ? "/mj." : ""}`;

/** Sljedeća oznaka u nizu: "G-09" -> "G-10", "S3-04" -> "S3-05"; bez broja na kraju dodaje "-2". */
export function sljedecaOznaka(o: string) {
  const r = /^(.*?)(\d+)$/.exec(o);
  if (!r) return `${o}-2`;
  return r[1] + String(Number(r[2]) + 1).padStart(r[2].length, "0");
}

/** Brojke projekta iz jedinica. */
export function sazetak(jedinice: Jedinica[]) {
  const po: Record<StatusJedinice, number> = { Slobodno: 0, Rezervisano: 0, Prodano: 0, Izdano: 0 };
  for (const j of jedinice) po[j.status]++;
  const stamb = jedinice.filter((j) => stambena(j.vrsta));
  const prodajne = (l: Jedinica[]) => l.filter((j) => j.namjena === "Prodaja" && j.status === "Slobodno");
  // najniža cijena slobodnog stana; ako nema slobodnih stanova, najniža slobodna prodajna jedinica
  const kandidati = prodajne(stamb).length ? prodajne(stamb) : prodajne(jedinice);
  const najjeftinija = [...kandidati].sort((a, b) => a.cijena - b.cijena)[0];
  return {
    ukupno: jedinice.length,
    po,
    stambenih: stamb.length,
    prodano: stamb.length ? Math.round((stamb.filter((j) => zauzeta(j.status)).length / stamb.length) * 100) : 0,
    cijenaOd: najjeftinija ? `${hiljade(najjeftinija.cijena)} ${najjeftinija.valuta}` : "",
  };
}

/** Broj stanova, udio prodanih i "cijena od" projekta prate jedinice (kad ih projekat ima). */
export function uskladiSJedinicama<P extends Pick<ProjekatInvestitora, "stanova" | "prodano" | "cijenaOd">>(p: P, jedinice: Jedinica[]) {
  if (!jedinice.length) return;
  const s = sazetak(jedinice);
  p.stanova = s.stambenih;
  p.prodano = s.prodano;
  p.cijenaOd = s.cijenaOd;
}

// ---------------------------------------------------------------------------------------------------------------
// Početne demo jedinice: izvedene iz podataka projekta (broj stanova, površine, cijena od, udio prodanih)

/** Mali ponovljivi generator slučajnih brojeva (isti projekat uvijek dobija iste jedinice). */
function generator(kljuc: string) {
  let h = 2166136261;
  for (const c of kljuc) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const sobeZa = (m2: number) => (m2 < 40 ? "Garsonjera" : m2 < 55 ? "Jednosoban" : m2 < 75 ? "Dvosoban" : m2 < 100 ? "Trosoban" : "Četverosoban");
const broj = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;

export function pocetneJedinice(p: ProjekatInvestitora, valuta = "KM"): Jedinica[] {
  const rnd = generator(p.slug);
  const [min, max] = (/(\d+)\D+(\d+)/.exec(p.povrsine) ?? [0, 45, 90]).slice(1).map(Number);
  const cijenaM2 = (broj(p.cijenaOd) || 2600 * min) / min;
  const udio = p.zavrsen && !p.cijenaOd ? 1 : p.prodano / 100;
  const status = (): StatusJedinice => {
    const r = rnd();
    return r < udio ? "Prodano" : r < udio + 0.06 ? "Rezervisano" : "Slobodno";
  };
  const spratova = Math.max(1, p.spratova);
  const poSpratu = Math.ceil(p.stanova / spratova);
  const jedinice: Jedinica[] = [];
  let n = 0;
  const id = () => `j-${p.slug}-${++n}`;

  for (let i = 0; i < p.stanova; i++) {
    const sprat = Math.floor(i / poSpratu) + 1;
    // površine po stanu raspoređene između najmanje i najveće, zaokružene na pola kvadrata
    const m2 = Math.round((min + (max - min) * ((i % poSpratu) / Math.max(1, poSpratu - 1))) * 2) / 2;
    jedinice.push({
      id: id(),
      oznaka: `S${sprat}-${String((i % poSpratu) + 1).padStart(2, "0")}`,
      vrsta: "Stan",
      namjena: "Prodaja",
      sprat: String(sprat),
      m2,
      sobe: sobeZa(m2),
      cijena: Math.round((cijenaM2 * m2 * (1 + sprat * 0.01)) / 500) * 500 || cijenaM2 * min,
      valuta,
      status: status(),
    });
  }
  // najniža cijena ostaje ona iz projekta: prvi stan je najmanji, na prvom spratu
  if (jedinice[0] && broj(p.cijenaOd)) {
    jedinice[0].cijena = broj(p.cijenaOd);
    if (jedinice[0].status !== "Slobodno") jedinice[0].status = "Slobodno";
  }
  const garaza = Math.round(p.stanova * 0.4);
  for (let i = 0; i < garaza; i++)
    jedinice.push({ id: id(), oznaka: `G-${String(i + 1).padStart(2, "0")}`, vrsta: "Garažno mjesto", namjena: "Prodaja", sprat: "Podrum -1", m2: 13, sobe: "", cijena: 18000, valuta, status: status() });
  if (p.stanova >= 30) {
    for (let i = 0; i < 6; i++)
      jedinice.push({ id: id(), oznaka: `P-${String(i + 1).padStart(2, "0")}`, vrsta: "Parking mjesto", namjena: "Najam", sprat: "Prizemlje", m2: 12, sobe: "", cijena: 80, valuta, status: rnd() < udio ? "Izdano" : "Slobodno" });
    for (let i = 0; i < 2; i++) {
      const m2 = 60 + i * 45;
      jedinice.push({ id: id(), oznaka: `L-${String(i + 1).padStart(2, "0")}`, vrsta: "Poslovni prostor", namjena: "Najam", sprat: "Prizemlje", m2, sobe: "", cijena: m2 * 15, valuta, status: rnd() < udio ? "Izdano" : "Slobodno" });
    }
  }
  return jedinice;
}
