"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Photo } from "@/components/Photo";
import type { CategoryId } from "@/lib/categories";
import { HOME2, type Home2Featured } from "@/lib/home2";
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

const COLORS = Object.fromEntries(HOME2.cats.map((c) => [c.id, c.colors]));

function card(f: Home2Featured) {
  const c = COLORS[f.cat];
  return (
    <Link
      key={f.slug}
      href={`/oglas/${f.slug}`}
      className="lift flex w-[220px] flex-col gap-2 rounded-3xl p-2 text-navy no-underline md:w-[270px]"
      style={{ background: c.t }}
    >
      <div className="relative h-[150px] overflow-hidden rounded-[18px] md:h-[210px]" style={{ background: c.l }}>
        <Photo k={f.photo} alt={f.title} />
        <span className="absolute left-2.5 top-2.5 rounded-full px-[11px] py-[5px] text-[13px] font-bold text-white" style={{ background: c.d }}>
          {f.catLabel}
        </span>
        {f.vrsta !== "Prodaja" && f.vrsta !== "Najam" && (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-[5px] text-xs font-bold">{f.vrsta}</span>
        )}
        <span className="h-display absolute bottom-2.5 left-2.5 rounded-xl bg-white px-3 py-[6px] text-[15px] shadow-[0_6px_16px_rgba(0,0,0,0.14)] md:text-[17px]">
          {f.price}
        </span>
      </div>
      <div className="flex flex-col gap-1 px-1.5 pb-1.5">
        <span className="h-display line-clamp-2 min-h-[2.6em] text-sm leading-[1.3] md:text-[15px]">{f.title}</span>
        <span className="text-sm text-ink">{f.loc}</span>
        <span className="text-[13px] text-muted">{f.facts}</span>
      </div>
    </Link>
  );
}

const ROWS: [Home2Featured["tx"], string][] = [
  ["prodaja", "Na prodaju"],
  ["najam", "Za najam"],
];

/** Mala traka pametne pretrage i ispod nje izdvojeni oglasi koji se prevlače vodoravno. */
export function SearchFeatured() {
  const [q, setQ] = useState("");
  const [done, setDone] = useState("");

  const wanted = done ? findCats(done) : [];
  const feat = wanted.length ? HOME2.featured.filter((f) => wanted.includes(f.cat)) : done ? [] : HOME2.featured;
  const n = feat.length;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(q.trim());
  };

  return (
    <>
      <section aria-label="Pametna pretraga" className="bg-ice py-3.5 md:py-4">
        <div className="mx-auto max-w-[1240px] px-4 md:px-6">
          <form
            onSubmit={submit}
            role="search"
            className="m-0 flex items-center gap-2 rounded-2xl bg-white py-1.5 pl-3 pr-1.5 shadow-[0_6px_20px_rgba(0,51,102,0.10)] md:pl-4"
          >
            <Spark />
            <label htmlFor="ai-q" className="sr-only">
              Pametna pretraga: opišite šta tražite
            </label>
            <input
              id="ai-q"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Opišite šta tražite, npr. dvosoban stan na Grbavici do 200.000 KM"
              className="h-11 min-w-0 flex-auto border-0 bg-transparent text-base text-navy outline-none placeholder:text-muted md:h-[46px]"
            />
            <button type="submit" className="btn-primary h-11 flex-none rounded-xl px-4 text-[15px] md:h-[46px] md:px-6">
              Traži
            </button>
          </form>
          <div className="mt-2.5 hidden flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-muted md:flex">
            <span>Probajte:</span>
            {HOME2.examples.map((x) => (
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

      <section aria-label="Izdvojene nekretnine" className="bg-white pb-2 pt-6 md:pb-5 md:pt-10">
        <div className="mx-auto mb-3 flex max-w-[1240px] flex-wrap items-end justify-between gap-x-6 gap-y-2 px-4 md:mb-4 md:px-6">
          <div className="min-w-0 flex-[1_1_320px]">
            <RowHeading title={done ? "Nekretnine za vaš upit" : "Izdvojene nekretnine"} sub="Prodaja i najam iz svih kategorija." />
          </div>
          <a href="/oglasi" className="h-display py-2.5 text-[15px] no-underline hover:underline">
            Svi oglasi ›
          </a>
        </div>
        {ROWS.map(([tx, label]) => {
          const items = feat.filter((f) => f.tx === tx);
          if (!items.length) return null;
          return (
            <TrackRow key={tx} label={label} count={`${items.length} ${nekretnina(items.length)}`}>
              {items.map((f) => card(f))}
            </TrackRow>
          );
        })}
      </section>
    </>
  );
}
