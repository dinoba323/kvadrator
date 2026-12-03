"use client";

import { useParams, useRouter } from "next/navigation";
import { trenutni } from "@/lib/auth/demo";

const TRZISTA = ["ba", "hr", "rs", "me"];

/**
 * Početna stranica regije prijavljenog korisnika: regija u kojoj se registrovao, a za starije naloge bez nje
 * regija koju trenutno gleda ("/" je preko proxy.ts već početna te regije, bez oznake u adresi).
 */
export function pocetnaRegije(trenutnaRegija: string) {
  const t = trenutni()?.trziste;
  return t && TRZISTA.includes(t) && t !== trenutnaRegija ? `/${t}` : "/";
}

/** Nakon prijave: na početnu stranicu Kvadratora za regiju korisnika. */
export function useNakonPrijave() {
  const router = useRouter();
  const { m } = useParams<{ m: string }>();
  return () => router.push(pocetnaRegije(m));
}
