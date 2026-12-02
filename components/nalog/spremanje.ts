"use client";

import { useRouter } from "next/navigation";
import { idSpremljenog, prebaciSpremljeno, spremljeniKorisnika, type SpremljeniOglas } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";

export type ZaSpremanje = Omit<SpremljeniOglas, "spremljen">;

/** Lista spremljenih oglasa prijavljenog korisnika (prazna za neprijavljene). */
export function useSpremljeni() {
  const s = useNalog();
  const k = s?.korisnik;
  return { k, lista: s && k ? spremljeniKorisnika(s.baza, k.id) : [] };
}

/** Srce na kartici ili oglasu: spremljen ili ne, i prebacivanje. Neprijavljeni korisnik ide na prijavu. */
export function useSpremi(o: ZaSpremanje) {
  const router = useRouter();
  const { k, lista } = useSpremljeni();
  const saved = lista.some((x) => idSpremljenog(x) === idSpremljenog(o));
  const prebaci = () => {
    if (!k) return router.push("/prijava");
    prebaciSpremljeno(k.id, o);
  };
  return { saved, prebaci };
}
