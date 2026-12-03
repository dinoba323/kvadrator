/**
 * Slike objava za društvene mreže: formati, predlošci i podaci koje stranica šalje generatoru
 * (app/api/slika-objave). Bez Node.js koda, pa ga koristi i preglednik i server.
 */
import type { PhotoKey } from "@/lib/photos";

export type Format = "facebook" | "instagram" | "prica" | "linkedin" | "x";

/** Preporučene veličine slika po mreži. */
export const FORMATI: Record<Format, { naziv: string; opis: string; width: number; height: number }> = {
  facebook: { naziv: "Facebook objava", opis: "1200 × 630", width: 1200, height: 630 },
  instagram: { naziv: "Instagram objava", opis: "1080 × 1350", width: 1080, height: 1350 },
  prica: { naziv: "Priča / Reels / TikTok", opis: "1080 × 1920", width: 1080, height: 1920 },
  linkedin: { naziv: "LinkedIn", opis: "1200 × 627", width: 1200, height: 627 },
  x: { naziv: "X (Twitter)", opis: "1600 × 900", width: 1600, height: 900 },
};
export const FORMATI_REDOM: Format[] = ["facebook", "instagram", "prica", "linkedin", "x"];

export type Predlozak = "klasicni" | "puna" | "okvir" | "cijena" | "minimal" | "vlastiti";

/** Pet gotovih predložaka. */
export const PREDLOSCI: { id: Exclude<Predlozak, "vlastiti">; naziv: string; opis: string }[] = [
  { id: "klasicni", naziv: "Klasični", opis: "Fotografija i bijelo polje s podacima." },
  { id: "puna", naziv: "Puna fotografija", opis: "Fotografija preko cijele slike, tekst na tamnom prelivu." },
  { id: "okvir", naziv: "Okvir", opis: "Zaglavlje s logom, fotografija i tamnoplava traka s cijenom." },
  { id: "cijena", naziv: "Istaknuta cijena", opis: "Velika žuta cijena preko fotografije." },
  { id: "minimal", naziv: "Minimalni", opis: "Svijetla podloga, uokvirena fotografija, centriran tekst." },
];

export type Logo = { src: string; omjer: number };

/** Podaci koje stranica šalje generatoru slike (POST /api/slika-objave). */
export type ZahtjevSlike = {
  format: Format;
  predlozak: Predlozak;
  naslov: string;
  mjesto: string;
  cijena: string;
  oznaka: string;
  foto: PhotoKey;
  /** Logo firme; bez njega slika nosi logo Kvadratora. */
  logo?: Logo | null;
  vlastiti?: { slika: string; polozaj: "dole" | "gore" | "centar"; podloga: "tamna" | "svijetla" | "bez"; sFotografijom: boolean } | null;
};

/** Fotografija za oglase koji nemaju svoje (po kategoriji). */
export const FOTO_KATEGORIJE: Record<string, PhotoKey> = {
  Stanovi: "stan-dnevni",
  Kuće: "bijele-kuce",
  Zemljišta: "polje",
  "Poslovni prostori": "izlozi",
  Garaže: "garaza",
  "Apartmani za odmor": "plaza",
  Sobe: "soba",
  "Turistički smještaj": "stari-grad",
  "Luksuzne nekretnine": "stan-balkon",
  "Investicione nekretnine": "baner-zgrada",
  Ostalo: "dolina",
};

/** Fotografije po kategoriji (demo oglasi napravljeni u profilu još nemaju svoje fotografije). */
const FOTO_NIZ: Record<string, PhotoKey[]> = {
  Stanovi: ["stan-dnevni", "stan-boravak", "kuhinja", "spavaca", "stan-trpezarija", "kupaonica", "stan-police", "stan-ulaz"],
  Kuće: ["bijele-kuce", "ulaz-kuca", "dvoriste", "trpez", "spavaca", "kupatilo"],
  Zemljišta: ["polje", "brezuljci", "dolina", "vinograd", "brezuljci2", "zemljiste"],
  "Poslovni prostori": ["izlozi", "poslovni", "trg", "stepenice"],
  Garaže: ["garaza", "fico", "komsije"],
  "Apartmani za odmor": ["plaza", "stan-balkon", "soba", "kupaonica2"],
  Sobe: ["soba", "spavaca", "kupaonica2", "stan-ulaz"],
  "Turistički smještaj": ["stari-grad", "soba", "trpez", "kupaonica2"],
  "Luksuzne nekretnine": ["stan-balkon", "stan-dnevni", "stan-trpezarija", "kupatilo", "glavna"],
  "Investicione nekretnine": ["baner-zgrada", "novogradnja", "izlozi", "stan-boravak"],
  Ostalo: ["dolina", "montazna-kuca", "brezuljci2", "vrata"],
};

/**
 * Prve tri fotografije oglasa, redom kako se prikazuju na oglasu. Prva je ista kao na slikama objava.
 * Ostale se biraju po šifri oglasa, da različiti oglasi iste kategorije ne izgledaju isto.
 */
export function fotografijeOglasa(o: { id: string; kategorija?: string; fotografije?: PhotoKey[] }, n = 3): PhotoKey[] {
  if (o.fotografije?.length) return o.fotografije.slice(0, n);
  const niz = FOTO_NIZ[o.kategorija ?? ""] ?? FOTO_NIZ.Stanovi;
  const prva = FOTO_KATEGORIJE[o.kategorija ?? ""] ?? niz[0];
  let h = 0;
  for (const c of o.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const ostale = niz.filter((x) => x !== prva);
  const pomak = h % ostale.length;
  return [prva, ...ostale.slice(pomak), ...ostale.slice(0, pomak)].slice(0, n);
}

/** Oznaka na slici: "Stanovi · prodaja" ili "· najam" (cijena po mjesecu ili noći). */
export const oznakaOglasa = (kategorija: string | undefined, cijena: string) =>
  [kategorija, /\/(mj|noć)/.test(cijena) ? "najam" : "prodaja"].filter(Boolean).join(" · ");
