"use client";

import { useSyncExternalStore } from "react";
import { baza, pretplati, sesijaId, type Baza, type Firma, type Korisnik } from "./demo";

export type Stanje = { baza: Baza; korisnik: Korisnik | null; firma: Firma | null };

let zadnji: { b: Baza; sid: string | null; s: Stanje } | null = null;

function snimak(): Stanje {
  const b = baza();
  const sid = sesijaId();
  if (zadnji && zadnji.b === b && zadnji.sid === sid) return zadnji.s;
  const korisnik = b.korisnici.find((k) => k.id === sid && !k.blokiran) ?? null;
  const firma = korisnik?.firmaId ? (b.firme.find((f) => f.id === korisnik.firmaId) ?? null) : null;
  zadnji = { b, sid, s: { baza: b, korisnik, firma } };
  return zadnji.s;
}

/**
 * Prijavljeni korisnik, njegova firma i cijela demo baza. Na serveru i pri prvom iscrtavanju vraća `null`
 * (nalog se zna tek u pregledniku), pa stranice tada prikazuju stanje "učitavanje".
 */
export function useNalog(): Stanje | null {
  return useSyncExternalStore(pretplati, snimak, () => null);
}
