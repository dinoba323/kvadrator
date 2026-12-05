"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Padajući meni (<details>) koji se sam zatvara:
 * - dodir ili klik bilo gdje izvan menija: odmah;
 * - miš napusti meni (računar): nakon `ms` (zadano 1 s), povratak miša prije isteka poništava zatvaranje;
 * - meni je otvoren, a ne koristi se (nema dodira, pomjeranja miša, skrolanja ni tipki u njemu): nakon `mirovanje` (zadano 5 s).
 * Koriste ga meni naloga u zaglavlju i meni "Opcije" u donjoj traci na mobitelu.
 */
export function useZatvaranjeMenija(ms = 1000, mirovanje = 5000) {
  const ref = useRef<HTMLDetailsElement>(null);
  const tajmer = useRef<number | undefined>(undefined);

  const zatvori = useCallback(() => {
    window.clearTimeout(tajmer.current);
    if (ref.current) ref.current.open = false;
  }, []);

  const zakazi = useCallback(
    (za: number) => {
      window.clearTimeout(tajmer.current);
      tajmer.current = window.setTimeout(zatvori, za);
    },
    [zatvori],
  );

  useEffect(() => {
    // dodir ili klik izvan otvorenog menija zatvara ga odmah
    const izvan = (e: PointerEvent) => {
      const d = ref.current;
      if (d?.open && !d.contains(e.target as Node)) zatvori();
    };
    document.addEventListener("pointerdown", izvan, true);
    return () => {
      document.removeEventListener("pointerdown", izvan, true);
      window.clearTimeout(tajmer.current);
    };
  }, [zatvori]);

  /** svaka radnja u otvorenom meniju ponovo pokreće odbrojavanje mirovanja */
  const koristi = () => {
    if (ref.current?.open) zakazi(mirovanje);
  };

  return {
    /** svojstva za <details> */
    props: {
      ref,
      onToggle: () => (ref.current?.open ? zakazi(mirovanje) : window.clearTimeout(tajmer.current)),
      onPointerMove: koristi,
      onPointerDown: koristi,
      onKeyDown: koristi,
      onScroll: koristi,
      onMouseLeave: () => {
        if (ref.current?.open) zakazi(ms);
      },
    },
    zatvori,
  };
}
