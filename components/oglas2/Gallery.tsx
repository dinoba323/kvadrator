"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";
import { useTr } from "@/lib/useTrziste";
import { T, TX } from "@/components/T";

type P = { k: PhotoKey; alt: string };

function Arrow({ dir }: { dir: "l" | "r" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d={dir === "l" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Oznaka preko fotografije (npr. „Prodano“): dijagonalna traka u gornjem lijevom uglu, iznad slike.
 * Sama fotografija se ne mijenja.
 */
function Oznaka({ tekst, velika = false }: { tekst?: string; velika?: boolean }) {
  if (!tekst) return null;
  const d = velika ? 70 : 50;
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      <span
        className={`absolute bg-sun text-center font-bold uppercase text-navy shadow-[0_4px_12px_rgba(0,0,0,0.25)] ${velika ? "w-[260px] py-2 text-[17px] tracking-[0.16em]" : "w-[190px] py-1.5 text-[13px] tracking-[0.12em]"}`}
        style={{ left: d, top: d, transform: "translate(-50%, -50%) rotate(-45deg)" }}
      >
        <TX>{tekst}</TX>
      </span>
    </span>
  );
}

/**
 * Galerija oglasa: na računaru jedna velika i četiri manje fotografije u mreži iste visine,
 * na mobitelu traka preko cijele širine koja se prevlači. Klik otvara fotografije preko cijelog ekrana.
 */
export function Gallery({ photos, total, tint, oznaka }: { photos: P[]; total: number; tint: string; /** Npr. „Prodano“: traka preko svake fotografije. */ oznaka?: string }) {
  const tj = useTr();
  const [open, setOpen] = useState<number | null>(null);
  const [cur, setCur] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const n = photos.length;
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  const thumbs = photos.slice(1, 5);
  const btn = "absolute inset-0 h-full w-full cursor-zoom-in";

  return (
    <>
      {/* mobitel */}
      <div className="relative md:hidden">
        <div
          ref={strip}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onScroll={(e) => setCur(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {photos.map((p, i) => (
            <div key={p.k} className="relative aspect-[4/3] w-full flex-none snap-start" style={{ background: tint }}>
              <Photo k={p.k} alt={p.alt} />
              <Oznaka tekst={oznaka} velika />
              <button type="button" className={btn} aria-label={`Otvori fotografiju ${i + 1}`} onClick={() => setOpen(i)} />
            </div>
          ))}
        </div>
        <span className="pointer-events-none absolute bottom-3 right-3 bg-black/60 px-2.5 py-1 text-[13px] font-bold text-white">
          {cur + 1} / {total}
        </span>
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5" aria-hidden="true">
          {photos.map((p, i) => (
            <span key={p.k} className={`h-1.5   transition-all ${i === cur ? "w-4 bg-white" : "w-1.5 bg-white/60"}`} />
          ))}
        </div>
      </div>

      {/* računar */}
      <div
        className={`hidden h-[460px] gap-2 overflow-hidden   md:grid ${
          thumbs.length >= 4 ? "grid-cols-4 grid-rows-2" : thumbs.length >= 2 ? "grid-cols-3 grid-rows-2" : thumbs.length === 1 ? "grid-cols-3" : "grid-cols-1"
        }`}
      >
        <div className={`relative ${thumbs.length ? "col-span-2 row-span-2" : ""}`} style={{ background: tint }}>
          <Photo k={photos[0].k} alt={photos[0].alt} />
          <Oznaka tekst={oznaka} velika />
          <button type="button" className={btn} aria-label={tj("Otvori fotografije")} onClick={() => setOpen(0)} />
        </div>
        {thumbs.slice(0, thumbs.length >= 4 ? 4 : 2).map((p, i, arr) => {
          const last = i === arr.length - 1;
          return (
            <div key={p.k} className={`relative ${thumbs.length === 1 ? "row-span-2" : ""}`} style={{ background: tint }}>
              <Photo k={p.k} alt={p.alt} />
              <Oznaka tekst={oznaka} />
              {last && (
                <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 bg-white px-3 py-2 text-sm font-bold text-navy shadow-[0_6px_16px_rgba(0,0,0,0.18)]">
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                  Sve fotografije ({total})
                </span>
              )}
              <button type="button" className={btn} aria-label={`Otvori fotografiju ${i + 2}`} onClick={() => setOpen(i + 1)} />
            </div>
          );
        })}
      </div>

      {/* preko cijelog ekrana */}
      {open !== null && (
        <div role="dialog" aria-modal="true" aria-label={tj("Fotografije")} className="fixed inset-0 z-50 flex flex-col bg-[#0b1724]/95">
          <div className="flex items-center justify-between px-4 py-3 text-white md:px-8">
            <span className="text-sm font-bold">
              {open + 1} / {n}
            </span>
            <button type="button" onClick={() => setOpen(null)} className="flex h-11 items-center gap-2 px-3 text-[15px] font-bold text-white hover:bg-white/10">
              <T>Zatvori</T>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-6 md:px-20">
            <div className="relative h-full max-h-[80vh] w-full max-w-[1200px]">
              <Photo k={photos[open].k} alt={photos[open].alt} style={{ objectFit: "contain" }} />
              <Oznaka tekst={oznaka} velika />
            </div>
            {n > 1 && (
              <>
                <button type="button" aria-label={tj("Prethodna")} onClick={() => go(-1)} className="absolute left-2 flex h-12 w-12 items-center justify-center bg-white text-navy md:left-6">
                  <Arrow dir="l" />
                </button>
                <button type="button" aria-label={tj("Sljedeća")} onClick={() => go(1)} className="absolute right-2 flex h-12 w-12 items-center justify-center bg-white text-navy md:right-6">
                  <Arrow dir="r" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
