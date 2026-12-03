"use client";

import { useSyncExternalStore } from "react";
import { KLJUC_TEME } from "./temaSkripta";

/**
 * Svijetla ili tamna tema sajta. Izbor se pamti u pregledniku (localStorage) i postavlja kao
 * `data-tema` na <html>; boje tamne teme su u app/globals.css. Bez izbora sajt je svijetao.
 */
export type Tema = "svijetla" | "tamna";

const slusaoci = new Set<() => void>();

function procitaj(): Tema {
  return document.documentElement.dataset.tema === "tamna" ? "tamna" : "svijetla";
}

export function postaviTemu(t: Tema) {
  const html = document.documentElement;
  if (t === "tamna") html.dataset.tema = "tamna";
  else delete html.dataset.tema;
  try {
    localStorage.setItem(KLJUC_TEME, t);
  } catch {
    // privatni način rada: tema vrijedi do zatvaranja stranice
  }
  slusaoci.forEach((f) => f());
}

function pretplata(f: () => void) {
  slusaoci.add(f);
  // izbor u drugoj kartici preglednika
  const naStorage = (e: StorageEvent) => {
    if (e.key !== KLJUC_TEME) return;
    if (e.newValue === "tamna") document.documentElement.dataset.tema = "tamna";
    else delete document.documentElement.dataset.tema;
    f();
  };
  window.addEventListener("storage", naStorage);
  return () => {
    slusaoci.delete(f);
    window.removeEventListener("storage", naStorage);
  };
}

/** Trenutna tema (na serveru uvijek svijetla). */
export const useTema = () => useSyncExternalStore(pretplata, procitaj, (): Tema => "svijetla");
