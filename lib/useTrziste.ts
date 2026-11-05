"use client";

import { useParams } from "next/navigation";
import { DEFAULT_MARKET, isMarket, tr, type Market } from "./i18n";

/** Tržište iz adrese (/[m]/...) u klijentskim komponentama. */
export function useTrziste(): Market {
  const { m } = useParams<{ m: string }>();
  return isMarket(m) ? m : DEFAULT_MARKET;
}

/**
 * Prevod fiksnog teksta sučelja na jezik tržišta (bez premještanja mjesta, jer to nije tekst oglasa).
 * Primjer: `const t = useTr(); t("Cijena: od najniže")` -> "Cena: od najniže" na srpskoj verziji.
 */
export function useTr() {
  const m = useTrziste();
  return (s: string) => tr(m, s, { premjesti: false });
}
