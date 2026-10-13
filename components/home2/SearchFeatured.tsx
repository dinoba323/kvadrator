"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Photo } from "@/components/Photo";
import type { CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";
import { localize, MARKET_SEARCH, tr, type Market } from "@/lib/i18n";
import { CatIcon } from "./CatIcon";
import { RowHeading, TrackRow } from "./ScrollRow";

/** Ključne riječi upita -> kategorija (jednostavno pravilo u pregledniku, demo pametne pretrage). */
const KW: [string, CategoryId][] = [
  ["garsonijer", "stanovi"], ["dvosob", "stanovi"], ["trosob", "stanovi"], ["jednosob", "stanovi"], ["stan", "stanovi"],
  ["kuć", "kuce"], ["kuc", "kuce"], ["zemlj", "zemljista"], ["parcel", "zemljista"], ["plac", "zemljista"],
  ["vikend", "odmor"], ["brvnar", "odmor"], ["apartman", "odmor"], ["jahorin", "odmor"], ["ured", "poslovni"],
  ["lokal", "poslovni"], ["poslov", "poslovni"], ["hotel", "turisticki"], ["pansion", "turisticki"],
  ["investic", "investicione"], ["prinos", "investicione"], ["vil", "luksuzne"], ["luksuz", "luksuzne"],
  ["penthouse", "luksuzne"], ["mor", "luksuzne"], ["garaž", "garaze"], ["garaz", "garaze"], ["parking", "garaze"],
  ["sob", "sobe"], ["cimer", "sobe"], ["student", "sobe"], ["kampus", "sobe"], ["škol", "ostalo"],
];

function findCats(q: string): CategoryId[] {
  // riječ mora počinjati ključem, pa "trosoban" ne znači "soba"
  const words = q.toLowerCase().split(/[^a-zčćžšđ0-9]+/);
  const out: CategoryId[] = [];
  for (const [k, c] of KW) if (words.some((w) => w.startsWith(k)) && !out.includes(c)) out.push(c);
  return out;
}

function Spark() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="flex-none">
      <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" fill="#3399cc" />
      <path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#003366" />
    </svg>
  );
}

/** 1 nekretnina, 2–4 nekretnine, 5 i više nekretnina (11–14 nekretnina). */
function nekretnina(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "nekretnina";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "nekretnine";
  return "nekretnina";
}

const COLORS: Record<string, (typeof HOME2.cats)[number]["colors"]> = Object.fromEntries(HOME2.cats.map((c) => [c.id, c.colors]));

type RowCard = (typeof HOME2.rows)[number]["cards"][number];

function card(f: RowCard, cat: CategoryId, catLabel: string) {
  const c = COLORS[cat];
  return (
    <Link
      key={f.title}
      href={`/oglas/${f.slug}`}
      className="lift flex w-[168px] flex-col gap-1.5 rounded-[20px] p-1.5 text-navy no-underline md:w-[208px]"
      style={{ background: c.t }}
    >
      <div className="relative h-[118px] overflow-hidden rounded-2xl md:h-[148px]" style={{ background: c.l }}>
        <Photo k={f.photo} alt={f.title} />
        <span className="absolute left-2 top-2 rounded-full px-2 py-0.5 text-[11px] font-bold text-white" style={{ background: c.d }}>
          {f.vrsta}
        </span>
        <span className="sr-only">{catLabel}</span>
        <span className="h-display absolute bottom-2 left-2 rounded-lg bg-white px-2 py-1 text-[13px] shadow-[0_4px_12px_rgba(0,0,0,0.14)] md:text-[15px]">
          {f.price}
        </span>
      </div>
      <div className="flex flex-col gap-0.5 px-1 pb-1">
        <span className="h-display line-clamp-2 min-h-[2.5em] text-[13px] leading-[1.25] md:text-sm">{f.title}</span>
        <span className="truncate text-[12px] text-muted md:text-[13px]">{f.loc}</span>
      </div>
    </Link>
  );
}


/** Mala traka pametne pretrage i ispod nje izdvojeni oglasi koji se prevlače vodoravno. */
export function SearchFeatured({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  const S = MARKET_SEARCH[m];
  const [q, setQ] = useState("");
  const [done, setDone] = useState("");

  const wanted = done ? findCats(done) : [];
  const rows = done ? H.rows.filter((r) => wanted.includes(r.cat)) : H.rows;
  const n = rows.reduce((k, r) => k + r.cards.length, 0);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(q.trim());
  };

  return (
    <>
      <section aria-label="Pametna pretraga" className="bg-ice py-3.5 md:py-4">
        <div className="max-w-[1920px] px-4 md:px-8">
          <form
            onSubmit={submit}
            role="search"
            className="m-0 flex items-center gap-2 rounded-2xl bg-white py-1.5 pl-3 pr-1.5 shadow-[0_6px_20px_rgba(0,51,102,0.10)] md:pl-4"
          >
            <Spark />
            <label htmlFor="ai-q" className="sr-only">
              {tr(m, "Pametna pretraga: opišite šta tražite")}
            </label>
            <input
              id="ai-q"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={S.placeholder}
              className="h-11 min-w-0 flex-auto border-0 bg-transparent text-base text-navy outline-none placeholder:text-muted md:h-[46px]"
            />
            <button type="submit" className="btn-primary h-11 flex-none rounded-xl px-4 text-[15px] md:h-[46px] md:px-6">
              Traži
            </button>
          </form>
          <div className="mt-2.5 hidden flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-muted md:flex">
            <span>Probajte:</span>
            {S.examples.map((x) => (
              <button
                key={x}
                type="button"
                onClick={() => {
                  setQ(x);
                  setDone(x);
                }}
                className="rounded-full border border-sky bg-white px-3 py-1 text-sm text-navy"
              >
                {x}
              </button>
            ))}
          </div>
          {done && (
            <p className="m-0 mt-2.5 text-[15px] text-ink" aria-live="polite">
              {n
                ? `Za „${done}“: ${n} ${nekretnina(n)}.`
                : `Za „${done}“ nema nekretnina. Probajte drugu riječ ili pretragu ispod.`}{" "}
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setDone("");
                }}
                className="border-0 bg-transparent p-1 text-[15px] text-navy underline"
              >
                Poništi
              </button>
            </p>
          )}
        </div>
      </section>

      <section aria-label="Izdvojene nekretnine" className="flex flex-col gap-2 bg-white pb-2 pt-6 md:gap-3 md:pb-4 md:pt-10">
        <div className="mb-1 flex w-full max-w-[1920px] flex-wrap items-end justify-between gap-x-6 gap-y-2 px-4 md:mb-4 md:px-8">
          <div className="min-w-0 flex-[1_1_320px]">
            <RowHeading title={done ? "Nekretnine za vaš upit" : "Izdvojene nekretnine"} sub="Stanovi, kuće, poslovni prostori i zemljišta." />
          </div>
          <Link href="/oglasi" className="h-display py-2.5 text-[15px] no-underline hover:underline">
            Svi oglasi ›
          </Link>
        </div>
        {rows.map((r) => (
          <TrackRow key={r.cat} label={r.label} count={`${r.cards.length} ${nekretnina(r.cards.length)}`} icon={<CatIcon id={r.cat} height={30} shadow={false} />}>
            {r.cards.map((f) => card(f, r.cat, r.label))}
          </TrackRow>
        ))}
      </section>
    </>
  );
}
