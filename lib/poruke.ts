/**
 * Pravila za poruke i upite uz oglase: ko vidi razgovor, s koje je strane, da li je upit odgovoren
 * i šta je nepročitano. Podaci su u demo bazi (lib/auth/demo.ts), a ovdje su samo izračuni.
 */
import { razgovori, type Baza, type Korisnik, type Razgovor } from "@/lib/auth/demo";
import { nadjiJedinicu } from "@/lib/jediniceOglasnik";
import { dosegOglasa, rastavi } from "@/lib/korisnici";

export type Strana = "kupac" | "oglasivac";

/** S koje strane razgovora je korisnik (kupac ili oglašivač i njegov tim); null = ne vidi razgovor. */
export function strana(r: Razgovor, k: Korisnik): Strana | null {
  if (r.kupacId === k.id) return "kupac";
  if (r.vlasnikId === k.id || r.agentId === k.id) return "oglasivac";
  // tim firme: vlasnik, administratori, sadržaj i marketing vide sve upite firme; agent samo svoje i dodijeljene
  if (r.firmaId && k.firmaId === r.firmaId && dosegOglasa(k.sifra) === "firma") return "oglasivac";
  return null;
}

/** Poruka koju je napisala strana oglašivača (vlasnik, agent ili drugi član tima). */
export const odOglasivaca = (r: Razgovor, od: string | null) => od !== null && od !== r.kupacId;

const zadnjaKupca = (r: Razgovor) => [...r.poruke].reverse().find((p) => !odOglasivaca(r, p.od))?.datum ?? "";

/** Odgovoren: zadnja poruka je od oglašivača, ili je označeno da se oglašivač javio izvan Kvadratora nakon upita. */
export function odgovoren(r: Razgovor): boolean {
  const zadnja = r.poruke[r.poruke.length - 1];
  if (zadnja && odOglasivaca(r, zadnja.od)) return true;
  return !!r.odgovorenVani && r.odgovorenVani >= zadnjaKupca(r);
}

/** Vrijeme od prvog upita do prvog odgovora (ms), ili null ako odgovora još nema. */
export function vrijemeOdgovora(r: Razgovor): number | null {
  const prvi = r.poruke.find((p) => !odOglasivaca(r, p.od));
  const odg = r.poruke.find((p) => odOglasivaca(r, p.od));
  if (!prvi || !odg) return r.odgovorenVani && prvi ? Date.parse(r.odgovorenVani) - Date.parse(prvi.datum) : null;
  return Math.max(0, Date.parse(odg.datum) - Date.parse(prvi.datum));
}

/** Ima li u razgovoru poruka druge strane koju korisnik još nije pročitao. */
export function neprocitan(r: Razgovor, k: Korisnik): boolean {
  const s = strana(r, k);
  if (!s) return false;
  const do_ = r.procitano[k.id] ?? "";
  return r.poruke.some((p) => p.datum > do_ && (s === "kupac" ? odOglasivaca(r, p.od) : !odOglasivaca(r, p.od)));
}

/** Svi razgovori koje korisnik vidi, najnoviji prvi. */
export const vidljivi = (b: Baza, k: Korisnik) => razgovori(b).filter((r) => strana(r, k));

/** Broj razgovora s nepročitanim porukama (za ikonu u zaglavlju), bez arhiviranih. */
export const brojNeprocitanih = (b: Baza, k: Korisnik) => vidljivi(b, k).filter((r) => !r.arhiviran?.[k.id] && neprocitan(r, k)).length;

/** Smije li korisnik dodjeljivati upite firme članovima tima (vlasnik i administrator firme). */
export function smijeDodjeljivati(k: Korisnik) {
  const u = rastavi(k.sifra)?.uloga;
  return u === 1 || u === 2;
}

/**
 * Ko prima upit s oglasa. Oglas iz profila: njegov vlasnik i firma. Primjeri oglasa (bez vlasnika u bazi)
 * u demo verziji idu demo nalozima: privatni oglasi privatnom korisniku, ostali agenciji „Kvadrat Nekretnine“.
 */
export function primalacOglasa(b: Baza, slug: string, privatni: boolean): { vlasnikId: string; firmaId: string | null; oglasId: string | null } | null {
  const o = b.oglasi.find((x) => x.id === slug);
  if (o) return { vlasnikId: o.korisnikId, firmaId: o.firmaId, oglasId: o.id };
  // jedinica projekta (stan, model kuće): upit ide firmi koja vodi projekat
  const j = nadjiJedinicu(b, slug);
  if (j) return { vlasnikId: j.p.korisnikId, firmaId: j.p.firmaId, oglasId: null };
  const demo = privatni ? { vlasnikId: "u-privatni", firmaId: null } : { vlasnikId: "u-agencija", firmaId: "f-a" };
  return b.korisnici.some((k) => k.id === demo.vlasnikId && !k.blokiran) ? { ...demo, oglasId: null } : null;
}

/** Vrijeme poruke: danas samo sat, inače datum (godina samo ako nije tekuća). */
export function fmtVrijeme(iso: string) {
  const d = new Date(iso);
  const sad = new Date();
  const dd = (n: number) => String(n).padStart(2, "0");
  if (d.toDateString() === sad.toDateString()) return `${dd(d.getHours())}:${dd(d.getMinutes())}`;
  return `${d.getDate()}. ${d.getMonth() + 1}.${d.getFullYear() === sad.getFullYear() ? "" : ` ${d.getFullYear()}.`}`;
}

/** Trajanje u satima ili danima ("3 h", "2 dana"). */
export function fmtTrajanje(ms: number) {
  const h = ms / 3_600_000;
  if (h < 1) return `${Math.max(1, Math.round(ms / 60_000))} min`;
  if (h < 48) return `${Math.round(h)} h`;
  return `${Math.round(h / 24)} dana`;
}
