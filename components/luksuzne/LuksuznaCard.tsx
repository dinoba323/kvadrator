"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { useSpremi } from "@/components/nalog/spremanje";
import type { Luksuzna } from "@/lib/luksuzne";
import { useTr } from "@/lib/useTrziste";
import { TX } from "@/components/T";

const arrowBtn =
  "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-white/90 text-navy opacity-0 shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition-opacity focus:opacity-100 group-hover/photo:opacity-100 disabled:hidden";

/** 1 spavaća soba, 2–4 spavaće sobe, 5 i više spavaćih soba. */
function spavacih(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "spavaća soba";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "spavaće sobe";
  return "spavaćih soba";
}

/**
 * „Luksuzna kartica za kategorije": velika kartica luksuzne nekretnine (stranica Luksuzne nekretnine). Glavna fotografija koja se prevlači (brojač "1 / 6", srce za spremanje),
 * red sličica ispod, naslov, lokacija s površinom, opis i cijena (stara precrtana ako je snižena).
 */
export function LuksuznaCard({ x }: { x: Luksuzna }) {
  const tj = useTr();
  const strip = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const { saved, prebaci } = useSpremi({ slug: x.slug, title: x.title, loc: x.loc, vrsta: x.vrsta, kategorija: "Luksuzne nekretnine", m2: x.m2, price: x.price, oldPrice: x.oldPrice, dana: -1, photos: x.photos });
  const t = useTr();
  const href = `/oglas/${x.slug}`;
  const n = x.photos.length;

  const goTo = (i: number) => {
    const s = strip.current;
    if (!s) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.scrollTo({ left: i * s.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  // sličice: sljedeće tri fotografije nakon trenutne (kružno)
  const thumbs = [1, 2, 3].map((k) => (cur + k) % n);

  return (
    <article className="flex flex-col bg-white text-[#333333] shadow-[0_3px_14px_rgba(0,51,102,0.12)]">
      <div className="group/photo relative aspect-[4/3] overflow-hidden bg-ice">
        <div
          ref={strip}
          onScroll={(e) => setCur(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {x.photos.map((k, i) => (
            <Link key={`${k}-${i}`} href={href} tabIndex={i ? -1 : undefined} className="block h-full w-full flex-none snap-start">
              <Photo k={k} alt={`${x.title}, fotografija ${i + 1} od ${n}`} />
            </Link>
          ))}
        </div>
        <button type="button" aria-label={tj("Prethodna fotografija")} disabled={cur === 0} onClick={() => goTo(cur - 1)} className={`${arrowBtn} left-3`}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" aria-label={tj("Sljedeća fotografija")} disabled={cur === n - 1} onClick={() => goTo(cur + 1)} className={`${arrowBtn} right-3`}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button
          type="button"
          aria-label={saved ? "Ukloni iz spremljenih" : "Spremi nekretninu"}
          aria-pressed={saved}
          onClick={prebaci}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border-0 bg-transparent p-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)] transition-transform hover:scale-110 motion-reduce:transition-none text-white/80 hover:text-white"
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={saved ? "#3399cc" : "none"} stroke={saved ? "#3399cc" : "currentColor"} strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="pointer-events-none absolute bottom-3 left-3 bg-black/50 px-2.5 py-1 text-[12px] tracking-wider text-white">
          {cur + 1} / {n}
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 bg-neutral-700/60 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white"><TX>{x.vrsta}</TX></span>
      </div>

      {/* sličice: klik prikaže tu fotografiju gore */}
      <div className="grid grid-cols-3 gap-2 bg-[#f4f6f8] p-2">
        {thumbs.map((i) => (
          <button key={i} type="button" aria-label={`Prikaži fotografiju ${i + 1}`} onClick={() => goTo(i)} className="relative aspect-[4/3] overflow-hidden border-0 p-0 hover:opacity-85">
            <Photo k={x.photos[i]} alt="" />
          </button>
        ))}
      </div>

      <Link href={href} className="flex flex-1 flex-col gap-2.5 px-4 pb-4 pt-3.5 text-inherit no-underline md:px-5">
        <h2 className="m-0 line-clamp-2 min-h-[2.5em] text-[17px] font-normal leading-[1.3] text-[#333333] md:text-[19px]"><TX>{x.title}</TX></h2>
        <span className="flex items-center justify-between gap-3 text-[14px]">
          <span className="flex min-w-0 items-center gap-1.5 text-muted">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="flex-none">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="2.2" fill="currentColor" />
            </svg>
            <span className="truncate"><TX>{x.loc}</TX></span>
          </span>
          <span className="h-display flex-none">{x.m2.toLocaleString("de-DE")} m²</span>
        </span>
        <span className="text-[13px] text-muted">
          {t(`${x.sobe} ${spavacih(x.sobe)} · ${x.kupatila} kupatila · ${x.etaze === 1 ? "jedan nivo" : `${x.etaze} etaže`}`)}
        </span>
        <p className="m-0 line-clamp-4 text-[14px] leading-[1.6]"><TX>{x.desc}</TX></p>
        <span className="mt-auto flex items-baseline gap-3 border-t border-neutral-200 pt-3">
          {x.oldPrice && <s className="text-[14px] text-muted"><TX>{x.oldPrice}</TX></s>}
          <span className="h-display text-[20px] text-navy md:text-[22px]"><TX>{x.price}</TX></span>
        </span>
      </Link>
    </article>
  );
}
