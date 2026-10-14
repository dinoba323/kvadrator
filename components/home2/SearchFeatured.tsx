"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Photo } from "@/components/Photo";
import type { CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";
import { localize, MARKET_SEARCH, tr, type Market } from "@/lib/i18n";
import { RowHeading, BareRow } from "./ScrollRow";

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
    <Link key={f.title} href={`/oglas/${f.slug}`} className="lift flex w-[146px] flex-col bg-white text-navy no-underline md:w-[200px]">
      {/* kvadratna fotografija s oznakama u uglovima */}
      <div className="relative aspect-square overflow-hidden" style={{ background: c.l }}>
        <Photo k={f.photo} alt={f.title} />
        <span className="absolute left-0 top-0 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white" style={{ background: c.d }}>
          {f.vrsta}
        </span>
        <span className="sr-only">{catLabel}</span>
        <span className="h-display absolute bottom-0 left-0 bg-white px-2.5 py-1.5 text-[14px] leading-none md:text-[16px]">{f.price}</span>
      </div>
      <div className="flex flex-col gap-0.5 border-l-4 px-2.5 pb-2 pt-2" style={{ borderColor: c.r }}>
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
  // sve izdvojene nekretnine izmiješane (stan, kuća, poslovni, zemljište, pa ispočetka) i podijeljene u četiri reda
  const pool = H.rows.filter((r) => !done || wanted.includes(r.cat));
  const mixed: { f: RowCard; cat: CategoryId; label: string }[] = [];
  for (let i = 0; i < Math.max(0, ...pool.map((r) => r.cards.length)); i++)
    for (const r of pool) if (r.cards[i]) mixed.push({ f: r.cards[i], cat: r.cat, label: r.label });
  const n = mixed.length;
  const per = Math.ceil(n / 4);
  const rows = per ? [0, 1, 2, 3].map((i) => mixed.slice(i * per, (i + 1) * per)).filter((r) => r.length) : [];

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
            className="m-0 flex items-center gap-2 bg-white py-1.5 pl-3 pr-1.5 shadow-[0_6px_20px_rgba(0,51,102,0.10)] md:pl-4"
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
            <button type="submit" className="btn-primary h-11 flex-none px-4 text-[15px] md:h-[46px] md:px-6">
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
                className="border border-sky bg-white px-3 py-1 text-sm text-navy"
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

      <section aria-label="Izdvojene nekretnine" className="bg-white px-4 pt-5 md:px-8 md:pt-8">
        {/* uokviren prostor: redovi se prevlače unutar okvira, ne do ruba ekrana */}
        <div className="flex max-w-[1856px] flex-col gap-2 overflow-hidden border-2 border-navy pb-3 md:gap-3 md:pb-4">
          <div className="flex items-end justify-between gap-6 px-3 pt-3 md:px-4 md:pt-4">
            <RowHeading title={done ? "Nekretnine za vaš upit" : "Izdvojene nekretnine"} />
            <Link href="/oglasi" className="h-display flex-none py-2 text-[15px] no-underline hover:underline">
              Svi oglasi ›
            </Link>
          </div>
          {rows.map((r, i) => (
            <BareRow key={i} label={`Izdvojene nekretnine, red ${i + 1}`} edge="12px">
              {r.map((x) => card(x.f, x.cat, x.label))}
            </BareRow>
          ))}
        </div>
      </section>
    </>
  );
}
