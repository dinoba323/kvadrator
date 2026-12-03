"use client";

import { T } from "@/components/T";
import Link from "next/link";
import { useRef, type ReactNode } from "react";

function Chevron({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Rubrika s naslovom i vodoravnom trakom kartica. Na mobitelu se traka prevlači prstom,
 * a na računaru je pomjeraju i strelice. Traka počinje u ravnini sa sadržajem i ide do ruba ekrana.
 */
export function ScrollRow({
  id,
  label,
  heading,
  more,
  bg = "#ffffff",
  darkArrows = false,
  className = "",
  trackClassName = "",
  children,
}: {
  id?: string;
  label: string;
  heading: ReactNode;
  more?: { href: string; text: string };
  bg?: string;
  darkArrows?: boolean;
  className?: string;
  /** Dodatna klasa trake. */
  trackClassName?: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const t = track.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * Math.max(280, t.clientWidth * 0.8), behavior: reduce ? "auto" : "smooth" });
  };
  const btn = `hidden h-11 w-11 items-center justify-center   border-0 shadow-[0_4px_14px_rgba(0,51,102,0.14)] md:flex ${
    darkArrows ? "bg-navy text-white" : "bg-white text-navy"
  }`;
  return (
    <section id={id} aria-label={label} className={`pb-2 pt-7 md:pb-5 md:pt-14 ${bg ? "tint" : ""} ${className}`} style={bg ? ({ "--tint": bg } as React.CSSProperties) : undefined}>
      <div className="mb-3.5 flex max-w-[1920px] flex-wrap items-end justify-between gap-x-6 gap-y-3 px-4 md:mb-5 md:px-8">
        <div className="min-w-0 flex-[1_1_320px]">{heading}</div>
        <div className="flex items-center gap-2.5">
          <button type="button" aria-label="Prethodni" className={btn} onClick={() => scroll(-1)}>
            <Chevron d="M15 6l-6 6 6 6" />
          </button>
          <button type="button" aria-label="Sljedeći" className={btn} onClick={() => scroll(1)}>
            <Chevron d="M9 6l6 6-6 6" />
          </button>
          {more && (
            <Link href={more.href} className="h-display ml-1 py-2.5 text-[15px] no-underline hover:underline">
              {more.text} ›
            </Link>
          )}
        </div>
      </div>
      <div ref={track} className={`track ${trackClassName}`}>
        {children}
      </div>
    </section>
  );
}

/** Jedna vodoravna traka s vlastitim naslovom i strelicama; više njih može stajati u istoj rubrici. */
export function TrackRow({ label, count, icon, children }: { label: string; count?: string; icon?: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const t = track.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * Math.max(280, t.clientWidth * 0.8), behavior: reduce ? "auto" : "smooth" });
  };
  const btn = "hidden h-10 w-10 items-center justify-center   border-0 bg-white text-navy shadow-[0_4px_14px_rgba(0,51,102,0.14)] md:flex";
  return (
    <div role="group" aria-label={label} className="w-full">
      <div className="flex max-w-[1920px] items-center justify-between gap-4 px-4 md:px-8">
        <h3 className="h-display m-0 flex items-center gap-2 text-lg md:text-xl">
          {icon}
          <T>{label}</T>
          {count && <span className="ml-2 font-sans text-sm font-normal text-muted">{count}</span>}
        </h3>
        <div className="flex gap-2">
          <button type="button" aria-label={`${label}: prethodni`} className={btn} onClick={() => scroll(-1)}>
            <Chevron d="M15 6l-6 6 6 6" />
          </button>
          <button type="button" aria-label={`${label}: sljedeći`} className={btn} onClick={() => scroll(1)}>
            <Chevron d="M9 6l6 6-6 6" />
          </button>
        </div>
      </div>
      <div ref={track} className="track !pt-3">
        {children}
      </div>
    </div>
  );
}

/** Naslov rubrike s kratkim podnaslovom. */
export function RowHeading({ title, sub, color }: { title: string; sub?: string; color?: string }) {
  return (
    <>
      <h2 className="h-display m-0 flex items-center gap-3 text-2xl leading-[1.15] md:text-[34px]" style={color ? { color } : undefined}>
        {/* kvadrat kao znak Kvadratora */}
        <span aria-hidden="true" className="h-3 w-3 flex-none bg-current md:h-4 md:w-4" />
        <T>{title}</T>
      </h2>
      {sub && <p className="m-0 mt-1.5 max-w-[640px] text-[15px] text-muted md:text-[17px]"><T>{sub}</T></p>}
    </>
  );
}

/** Traka bez naslova: kartice se prevlače, a na računaru se strelice pojave preko krajeva trake. */
export function BareRow({ label, edge, children }: { label: string; edge?: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const t = track.current;
    if (!t) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * Math.max(280, t.clientWidth * 0.8), behavior: reduce ? "auto" : "smooth" });
  };
  const btn =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border-0 bg-white text-navy opacity-0 shadow-[0_4px_14px_rgba(0,51,102,0.18)] transition-opacity focus:opacity-100 group-hover:opacity-100 md:flex";
  return (
    <div role="group" aria-label={label} className="group relative w-full">
      <div ref={track} className="track !py-0" style={edge ? ({ "--edge": edge } as React.CSSProperties) : undefined}>
        {children}
      </div>
      <button type="button" aria-label={`${label}: prethodni`} className={`${btn} left-3`} onClick={() => scroll(-1)}>
        <Chevron d="M15 6l-6 6 6 6" />
      </button>
      <button type="button" aria-label={`${label}: sljedeći`} className={`${btn} right-3`} onClick={() => scroll(1)}>
        <Chevron d="M9 6l6 6-6 6" />
      </button>
    </div>
  );
}
