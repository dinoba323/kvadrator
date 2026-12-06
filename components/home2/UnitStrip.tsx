"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import type { ProjektStan } from "@/lib/topProjekti";

const arrowBtn =
  "absolute top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-white/90 text-navy shadow-[0_2px_8px_rgba(0,0,0,0.35)] disabled:hidden";

/** Stanovi u ponudi na dnu fotografije projekta: prevlače se prstom ili strelicama lijevo-desno. */
export function UnitStrip({ units, href }: { units: ProjektStan[]; href: string }) {
  const strip = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: units.length < 2 });

  const sync = () => {
    const s = strip.current;
    if (!s) return;
    setEdge({ start: s.scrollLeft <= 1, end: s.scrollLeft + s.clientWidth >= s.scrollWidth - 1 });
  };
  // strelice se sakriju ako svi stanovi već stanu u širinu kartice
  useEffect(sync, []);

  const go = (dir: number) => {
    const s = strip.current;
    const first = s?.querySelector("li");
    if (!s || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // pomak za jednu karticu stana (širina + razmak)
    s.scrollBy({ left: dir * (first.getBoundingClientRect().width + 6), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={strip}
        onScroll={sync}
        className="m-0 flex list-none snap-x snap-mandatory gap-1.5 overflow-x-auto overscroll-x-contain p-0 px-2 [scroll-padding-inline:8px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {units.map((u) => (
          <li key={`${u.sobe}|${u.m2}|${u.price}`} className="flex-none snap-start">
            <Link href={u.href ?? href} className="flex w-[150px] items-center gap-2 overflow-hidden rounded-md bg-white text-[#333333] no-underline md:w-[165px]">
              <span className="relative block h-[40px] w-[40px] flex-none md:h-[46px] md:w-[46px]">
                <Photo k={u.photo} alt="" />
              </span>
              <span className="flex min-w-0 flex-col py-1 pr-2 leading-tight">
                {/* bez cijene: broj soba (ili naziv modela) i površina */}
                <span className="h-display truncate text-[12px] md:text-[13px]">{u.sobe}</span>
                <span className="truncate text-[11px] md:text-[12px]">{u.m2}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {units.length > 1 && (
        <>
          <button type="button" aria-label="Prethodni stan" disabled={edge.start} onClick={() => go(-1)} className={`${arrowBtn} left-1`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" aria-label="Sljedeći stan" disabled={edge.end} onClick={() => go(1)} className={`${arrowBtn} right-1`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
