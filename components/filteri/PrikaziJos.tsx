"use client";

import { useState } from "react";

import { T } from "@/components/T";
const KORAK = 24;

/**
 * Lista se prikazuje u dijelovima od 24 kartice. `kljuc` opisuje trenutne filtere i sortiranje:
 * kad se promijeni, lista se vraća na prvi dio.
 */
export function usePrikaziJos(kljuc: string) {
  const [stanje, setStanje] = useState({ kljuc, n: KORAK });
  // filteri su se promijenili: vrati na prvi dio (prilagođavanje stanja tokom crtanja, bez efekta)
  if (stanje.kljuc !== kljuc) setStanje({ kljuc, n: KORAK });
  const n = stanje.kljuc === kljuc ? stanje.n : KORAK;
  return { n, jos: () => setStanje({ kljuc, n: n + KORAK }) };
}

/** Dugme ispod mreže kartica: koliko je prikazano od ukupno i "Prikaži još". */
export function PrikaziJos({ prikazano, ukupno, jos }: { prikazano: number; ukupno: number; jos: () => void }) {
  if (prikazano >= ukupno) return null;
  return (
    <div className="mt-6 flex flex-col items-center gap-2">
      <p className="m-0 text-[13px] text-muted">
        <T>Prikazano</T> {prikazano} od {ukupno}
      </p>
      <button type="button" onClick={jos} className="h-11 cursor-pointer border border-navy bg-white px-6 text-[15px] text-navy hover:bg-ice">
        <T>Prikaži još</T>
      </button>
    </div>
  );
}
