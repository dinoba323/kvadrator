/**
 * Krediti: valuta sajta za plaćanje usluga (izdvajanje oglasa, paketi firmi i slično).
 * Krediti se kupuju u paketima (veći paket = bonus krediti). Cijena kredita u KM određuje se u cjenovniku paketa (PAKETI_KREDITA) i može se mijenjati.
 * Firme s timom imaju jedan zajednički novčanik, ostali korisnici svoj.
 *
 * Ovaj fajl nema stanja: cjenovnik i pomoćne funkcije koristi i preglednik i (kasnije) server.
 */
import type { Paket, Sifra } from "./korisnici";
import { ima, rastavi } from "./korisnici";

/** Paketi kredita za kupovinu. */
export const PAKETI_KREDITA: { id: string; krediti: number; bonus: number; cijena: number; istaknut?: boolean }[] = [
  { id: "k50", krediti: 50, bonus: 0, cijena: 50 },
  { id: "k100", krediti: 100, bonus: 10, cijena: 100 },
  { id: "k250", krediti: 250, bonus: 35, cijena: 250, istaknut: true },
  { id: "k500", krediti: 500, bonus: 100, cijena: 500 },
];

/** Izdvajanje oglasa: trajanje u danima i cijena u kreditima. */
export const IZDVAJANJE: { dana: number; krediti: number }[] = [
  { dana: 7, krediti: 20 },
  { dana: 14, krediti: 35 },
  { dana: 30, krediti: 60 },
];

/**
 * "Cijena na upit": oglašivač upisuje cijenu (za pretragu i statistiku), ali je kupci ne vide na oglasu.
 * Naplaćuje se jednom, pri objavi. Privremena cijena: konačne cijene usluga utvrđuju se naknadno.
 */
export const CIJENA_NA_UPIT = 100;

/** Mjesečna cijena paketa firme u kreditima. */
export const CIJENA_PAKETA: Record<Paket, number> = { osnovni: 0, standard: 99, premium: 249 };

export type VrstaTransakcije = "kupovina" | "izdvajanje" | "cijenaNaUpit" | "paket" | "dodjela" | "povrat";
export const VRSTE_TRANSAKCIJA: Record<VrstaTransakcije, string> = {
  kupovina: "Kupovina kredita",
  izdvajanje: "Izdvajanje oglasa",
  cijenaNaUpit: "Cijena na upit",
  paket: "Paket firme",
  dodjela: "Dodjela (Kvadrator)",
  povrat: "Povrat",
};

/** "1 kredit", "2 kredita", "21 kredit", "11 kredita". */
export function fmtKrediti(n: number) {
  const r = n % 10 === 1 && n % 100 !== 11 ? "kredit" : "kredita";
  return `${n.toLocaleString("de-DE")} ${r}`;
}

/** Čiji novčanik koristi korisnik: zajednički firme (firme s timom) ili svoj. */
export const novcanik = (k: { id: string; sifra: Sifra; firmaId: string | null }) => (rastavi(k.sifra) && k.firmaId ? k.firmaId : k.id);

/** Kupovinu kredita i promjenu paketa radi ko ima pravo naplate (vlasnik firme, privatno lice, pravno lice). */
export const smijeKupovati = (s: Sifra) => ima(s, "naplata");
