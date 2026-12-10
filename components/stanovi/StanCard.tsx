"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import { useSpremi } from "@/components/nalog/spremanje";
import type { PhotoKey } from "@/lib/photos";
import { prije } from "@/lib/stanovi";
import { useTr } from "@/lib/useTrziste";
import { TX } from "@/components/T";

const arrowBtn =
  "absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-white/90 text-navy opacity-0 shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition-opacity focus:opacity-100 group-hover/photo:opacity-100 disabled:hidden";

/** Podaci kartice: stan s /stanovi ili oglas s landing stranice druge kategorije. */
export type KarticaOglasa = {
  slug: string;
  title: string;
  loc: string;
  vrsta: string;
  m2: number;
  /** prikaz površine kad m² nije prirodna mjera, npr. "2,4 ha" */
  povrsina?: string;
  price: string;
  oldPrice?: string;
  /** prije koliko dana je oglas objavljen; -1 = nepoznato (ne prikazuje se) */
  dana: number;
  photos: PhotoKey[];
  /** adresa kad nije /oglas/[slug] */
  href?: string;
  /** istaknuti datum umjesto vremena objave, npr. "Licitacija 28.10.2026." (javne prodaje) */
  datum?: string;
};

/**
 * „Standardna kartica za kategorije": kartica oglasa na stranicama kategorija (Stanovi, Kuće, Zemljišta…),
 * u Spremljenim oglasima i pregledu novog oglasa. Fotografija koja se prevlače (brojač "1 / 3", srce za spremanje u Spremljene oglase), naslov,
 * cijena (stara precrtana ako je snižena) s površinom desno, pa lokacija i vrijeme objave.
 */
export function StanCard({ x, kategorija = "Stanovi" }: { x: KarticaOglasa; kategorija?: string }) {
  const tj = useTr();
  const strip = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const { saved, prebaci } = useSpremi({ slug: x.slug, title: x.title, loc: x.loc, vrsta: x.vrsta, kategorija, m2: x.m2, povrsina: x.povrsina, price: x.price, oldPrice: x.oldPrice, dana: x.dana, photos: x.photos, href: x.href });
  const t = useTr();
  const href = x.href ?? `/oglas/${x.slug}`;
  const n = x.photos.length;

  const goTo = (i: number) => {
    const s = strip.current;
    if (!s) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.scrollTo({ left: i * s.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <article className="flex flex-col bg-white text-[#333333] shadow-[0_3px_14px_rgba(0,51,102,0.12)] transition-shadow hover:shadow-[0_6px_22px_rgba(0,51,102,0.2)]">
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
          aria-label={saved ? "Ukloni iz spremljenih" : "Spremi oglas"}
          aria-pressed={saved}
          onClick={prebaci}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center border-0 bg-transparent p-0 drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)] transition-transform hover:scale-110 motion-reduce:transition-none ${saved ? "text-blue" : "text-white/80 hover:text-white"}`}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </button>
        {/* istaknuti datum (javne prodaje: licitacija ili rok za ponude) u gornjem lijevom uglu fotografije */}
        {x.datum && (
          <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 bg-sun px-2 py-1 text-[12px] font-bold text-navy shadow-[0_1px_4px_rgba(0,0,0,0.25)]">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="15" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <TX>{x.datum}</TX>
          </span>
        )}
        <span className="pointer-events-none absolute bottom-3 left-3 bg-black/50 px-2.5 py-1 text-[12px] tracking-wider text-white">
          {cur + 1} / {n}
        </span>
        <span className="pointer-events-none absolute bottom-3 right-3 bg-neutral-700/60 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white"><TX>{x.vrsta}</TX></span>
      </div>

      <Link href={href} className="flex flex-1 flex-col gap-1.5 px-4 pb-[7px] pt-3.5 text-inherit no-underline md:px-5">
        <h2 className="m-0 line-clamp-2 min-h-[2.6em] text-[17px] font-normal leading-[1.3] text-[#333333] md:text-[18px]"><TX>{x.title}</TX></h2>
        <span className="flex items-baseline gap-2.5">
          {x.oldPrice && <s className="text-[13px] text-muted"><TX>{x.oldPrice}</TX></s>}
          <span className="h-display text-[19px] text-navy md:text-[20px]"><TX>{x.price}</TX></span>
          <span className="h-display ml-auto flex-none text-[14px]">{x.povrsina ?? `${x.m2.toLocaleString("de-DE")} m²`}</span>
        </span>
        <span className="mt-auto flex items-center justify-between gap-3 border-t border-neutral-200 pt-1.5 text-[13px] text-muted">
          <span className="flex min-w-0 items-center gap-1.5">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="flex-none">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="2.2" fill="currentColor" />
            </svg>
            <span className="truncate text-[#333333]"><TX>{x.loc}</TX></span>
          </span>
          {x.dana >= 0 && !x.datum && (
            <span className="flex flex-none items-center gap-1.5">
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {t(prije(x.dana))}
            </span>
          )}
        </span>
      </Link>
    </article>
  );
}
