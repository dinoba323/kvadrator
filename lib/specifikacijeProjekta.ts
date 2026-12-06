import type { PhotoKey } from "./photos";

/**
 * Dodatni podaci projekta novogradnje (Alati → Projekti → Uredi projekat): vizualizacija (galerija, video),
 * tehničke specifikacije zgrade i marketing (slogan, prodajni ured, kontakt, posebna ponuda).
 */

/** Polje specifikacije: izbor iz liste ili broj. */
export type PoljeSpecifikacije = { id: string; naziv: string; opcije?: string[]; jedinica?: string };

export const SPECIFIKACIJE: PoljeSpecifikacije[] = [
  { id: "konstrukcija", naziv: "Konstrukcija", opcije: ["Armiranobetonska skeletna", "Armiranobetonska zidna", "Zidana s AB serklažima", "Čelična"] },
  { id: "fasada", naziv: "Fasada", opcije: ["ETICS, kamena vuna", "ETICS, stiropor", "Ventilirana fasada", "Kombinovana (kamen i žbuka)"] },
  { id: "stolarija", naziv: "Stolarija", opcije: ["PVC, troslojno staklo", "PVC, dvoslojno staklo", "ALU, troslojno staklo", "Drvo-ALU"] },
  { id: "grijanje", naziv: "Grijanje", opcije: ["Centralno (gradsko)", "Etažno na plin", "Toplotna pumpa", "Podno grijanje, toplotna pumpa", "Etažno na struju"] },
  { id: "hladjenje", naziv: "Hlađenje", opcije: ["Klima uređaji u svim prostorijama", "Priprema za klima uređaje", "Centralni sistem (VRF)", "Bez hlađenja"] },
  { id: "podovi", naziv: "Podovi", opcije: ["Hrastov parket", "Laminat", "Keramika i parket", "Vinil"] },
  { id: "energetski", naziv: "Energetski razred", opcije: ["A+", "A", "B", "C", "U postupku"] },
  { id: "liftovi", naziv: "Broj liftova", jedinica: "" },
  { id: "garaza", naziv: "Mjesta u podzemnoj garaži", jedinica: "" },
];

/** Oprema i zajednički sadržaji zgrade. */
export const OPREMA_ZGRADE = [
  "Video nadzor",
  "Interfon s kamerom",
  "Punionica za električna vozila",
  "Ostave za stanove",
  "Prostor za bicikle",
  "Zelene površine",
  "Dječije igralište",
  "Solarni paneli",
  "Pristup za invalide",
  "Recepcija / domar",
];

export type MarketingProjekta = {
  /** kratka poruka uz naziv projekta: "Živite iznad grada" */
  slogan?: string;
  /** posebna ponuda: "Popust 5% za uplatu do kraja mjeseca" */
  akcija?: string;
  ured?: string;
  telefon?: string;
  email?: string;
  web?: string;
};

export type DodaciProjekta = {
  /** fotografije i 3D prikazi u galeriji projekta, redom */
  galerija?: PhotoKey[];
  /** video ili virtuelna šetnja (link) */
  video?: string;
  specifikacije?: Record<string, string>;
  oprema?: string[];
  marketing?: MarketingProjekta;
};
