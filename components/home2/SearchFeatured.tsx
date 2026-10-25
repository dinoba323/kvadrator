"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { Photo } from "@/components/Photo";
import type { CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";
import { localize, MARKET_SEARCH, tr, type Market } from "@/lib/i18n";
import type { PhotoKey } from "@/lib/photos";

/** Fotografije punih oglasa po slug-u; puni ih stranica na serveru da se cijeli katalog oglasa ne šalje u preglednik. */
export type Gallery = Record<string, PhotoKey[]>;
import { BareRow } from "./ScrollRow";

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

type RowCard = (typeof HOME2.rows)[number]["cards"][number];

/** Kartica trake "Novi oglasi": podaci kartice i naziv kategorije za čitače ekrana. */
export type NewListing = { f: RowCard; label: string };

/** Brzi linkovi iznad pretrage (vode na zasebne stranice rubrika). */
const QUICK = [
  { label: "Novogradnja", href: "/novogradnja" },
  { label: "Montažne kuće", href: "/montazne-kuce" },
  { label: "Javne prodaje", href: "/javne-prodaje" },
];

/** Vrste oglasa za padajući meni u traci pretrage. */
const VRSTE = ["Prodaja", "Najam", "Zakup"];

/** Površina iz prvog dijela opisa ("78 m², 3 sobe" -> "78 m²"), ako ga ima. */
function area(facts: string) {
  // dijeli se na ", " da decimalni zarez ("2,4 ha") ostane cijel
  const first = facts.split(", ")[0].trim();
  return /\d.*(m²|ha)$/.test(first) ? first : "";
}

const arrowBtn =
  "absolute top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border-0 bg-white/90 text-navy opacity-0 shadow-[0_2px_8px_rgba(0,0,0,0.25)] transition-opacity focus:opacity-100 group-hover/photo:opacity-100 disabled:hidden";

/** Kvadratne fotografije oglasa koje se prevlače vodoravno (strelice na računaru, tačke za poziciju). */
function PhotoStrip({ keys, title, href, vrsta }: { keys: PhotoKey[]; title: string; href: string; vrsta: string }) {
  const strip = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const go = (dir: number) => {
    const s = strip.current;
    if (!s) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.scrollBy({ left: dir * s.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className="group/photo relative aspect-square bg-ice">
      {/* overscroll-contain: prevlačenje fotografija ne pomjera red kartica */}
      <div
        ref={strip}
        onScroll={(e) => setCur(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {keys.map((k, i) => (
          <Link key={k} href={href} tabIndex={i ? -1 : undefined} className="block h-full w-full flex-none snap-start">
            <Photo k={k} alt={`${title}, fotografija ${i + 1} od ${keys.length}`} />
          </Link>
        ))}
      </div>
      {keys.length > 1 && (
        <>
          <button type="button" aria-label="Prethodna fotografija" disabled={cur === 0} onClick={() => go(-1)} className={`${arrowBtn} left-1.5`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" aria-label="Sljedeća fotografija" disabled={cur === keys.length - 1} onClick={() => go(1)} className={`${arrowBtn} right-1.5`}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-1.5 left-1/2 flex -translate-x-1/2 gap-1">
            {keys.map((k, i) => (
              <span key={k} className={`h-1.5 w-1.5 rounded-full shadow-[0_0_2px_rgba(0,0,0,0.5)] ${i === cur ? "bg-white" : "bg-white/50"}`} />
            ))}
          </span>
        </>
      )}
      <span className="pointer-events-none absolute bottom-0 right-0 bg-neutral-700/60 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-[2px]">
        {vrsta}
      </span>
    </div>
  );
}

/** Fotografije kartice: njena naslovna pa ostale iz punog oglasa, najviše šest. */
function cardPhotos(f: RowCard, gallery: Gallery) {
  return [...new Set([f.photo, ...(gallery[f.slug] ?? [])])].slice(0, 6);
}

function card(f: RowCard, catLabel: string, gallery: Gallery) {
  const href = `/oglas/${f.slug}`;
  return (
    // ključ: slug + naslov, jer izdvojene kartice dijele slug, a neki puni oglasi dijele naslov
    <div key={`${f.slug}|${f.title}`} className="flex w-[149px] flex-col bg-white text-[#333333] transition-transform hover:-translate-y-1 motion-reduce:transition-none md:w-[192px]">
      <PhotoStrip keys={cardPhotos(f, gallery)} title={f.title} href={href} vrsta={f.vrsta} />
      <Link href={href} className="relative flex flex-col gap-1.5 px-2 pb-3 pt-3.5 text-inherit no-underline">
        <span className="sr-only">{catLabel}</span>
        <span className="h-display line-clamp-2 min-h-[2.5em] text-[12px] leading-[1.25] md:text-[13px]">{f.title}</span>
        <span className="truncate text-[11px] md:text-[12px]">{f.loc}</span>
        {/* površina dolje lijevo, cijena dolje desno */}
        <span className="flex items-baseline justify-between gap-2">
          <span className="whitespace-nowrap text-[12px] md:text-[13px]">{area(f.facts)}</span>
          <span className="h-display whitespace-nowrap text-[13px] leading-tight md:text-[14px]">{f.price}</span>
        </span>
      </Link>
    </div>
  );
}


/** Mala traka pametne pretrage i ispod nje izdvojeni oglasi koji se prevlače vodoravno. */
export function SearchFeatured({
  m,
  gallery = {},
  novi = [],
  tv,
  children,
}: {
  m: Market;
  gallery?: Gallery;
  /** zadnje objavljeni oglasi, najnoviji prvi (puni ih stranica na serveru) */
  novi?: NewListing[];
  /** traka Kvadrator TV-a pored brzih linkova (serverska komponenta, pa epizode ne idu u preglednik kao podaci) */
  tv?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const H = localize(m, HOME2);
  const S = MARKET_SEARCH[m];
  const [q, setQ] = useState("");
  const [done, setDone] = useState("");
  const [vrsta, setVrsta] = useState("");

  const wanted = done ? findCats(done) : [];
  // sve izdvojene nekretnine izmiješane (stan, kuća, poslovni, zemljište, pa ispočetka) u jednom redu koji se prevlači
  const pool = H.rows
    .filter((r) => !done || wanted.includes(r.cat))
    .map((r) => ({ ...r, cards: r.cards.filter((f) => !vrsta || f.vrsta === vrsta) }));
  const mixed: { f: RowCard; cat: CategoryId; label: string }[] = [];
  for (let i = 0; i < Math.max(0, ...pool.map((r) => r.cards.length)); i++)
    for (const r of pool) if (r.cards[i]) mixed.push({ f: r.cards[i], cat: r.cat, label: r.label });
  const n = mixed.length;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(q.trim());
  };

  return (
    <>
      <section aria-label="Pametna pretraga" className="bg-white py-3.5 md:py-4">
        <div className="max-w-[1920px] px-4 md:px-8">
          {/* iznad pretrage: tri brza linka lijevo, traka Kvadrator TV-a desno (na mobitelu ispod linkova) */}
          <div className="mb-3.5 flex flex-col gap-3 md:mb-4 md:flex-row">
            <nav aria-label="Brzi linkovi" className="grid grid-cols-3 gap-3 md:flex md:flex-none">
              {QUICK.map((x) => (
                <Link
                  key={x.label}
                  href={x.href}
                  className="lift flex h-24 flex-col items-center justify-end rounded-lg border border-sky bg-white p-2 pb-3 text-center text-[13px] leading-tight text-[#333333] no-underline md:h-[166px] md:w-[124px] md:pb-4 md:text-[14px]"
                >
                  {x.label}
                </Link>
              ))}
            </nav>
            {tv && <div className="min-w-0 md:h-[166px] md:flex-1">{tv}</div>}
          </div>
          {/* svijetlosiva podloga iza trake pretrage (ista nijansa kao izdvojene nekretnine) */}
          <div className="rounded-lg bg-neutral-200 px-4 py-3 md:py-3.5">
          {/* na širokim ekranima traka i "Detaljna pretraga" su u jednom redu, centrirani zajedno; na užim je dugme ispod trake */}
          <div className="md:mx-auto md:w-3/5 lg:flex lg:w-full lg:items-center lg:justify-center lg:gap-4">
          <form
            onSubmit={submit}
            role="search"
            className="m-0 flex items-center gap-2 rounded-xl bg-white py-1.5 pl-1.5 pr-1.5 shadow-[0_6px_20px_rgba(0,51,102,0.10)] lg:w-3/5"
          >
            <label htmlFor="ai-vrsta" className="sr-only">
              Vrsta oglasa
            </label>
            <select
              id="ai-vrsta"
              value={vrsta}
              onChange={(e) => setVrsta(e.target.value)}
              className="ml-[10px] h-9 w-36 flex-none cursor-pointer rounded-lg border border-sky bg-white px-3 text-[15px] text-navy outline-none md:w-44 md:px-4"
            >
              <option value="">Sve vrste</option>
              {VRSTE.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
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
            <button type="submit" aria-label="Traži" className="btn-primary h-11 flex-none rounded-lg bg-[#3399cc] px-4 text-white md:h-[46px] md:px-6">
              {/* lupa */}
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                <path d="M15.5 15.5L20.5 20.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </button>
          </form>
          <Link
            href="/oglasi"
            className="mt-2.5 flex h-11 items-center justify-center whitespace-nowrap rounded-lg border border-navy bg-white px-5 text-[15px] text-navy no-underline hover:bg-ice md:mx-auto md:w-fit lg:mx-0 lg:mt-0 lg:h-[46px] lg:flex-none"
          >
            Detaljna pretraga
          </Link>
          </div>
          {done && (
            <p className="m-0 mt-2.5 text-center text-[15px] text-[#333333]" aria-live="polite">
              {n
                ? `Za „${done}“: ${n} ${nekretnina(n)}.`
                : `Za „${done}“ nema nekretnina. Probajte drugu riječ.`}{" "}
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
        </div>
      </section>

      {/* traka preko cijele širine: kategorije (children) pa izdvojene nekretnine na istoj svijetloplavoj podlozi */}
      {children}
      <section aria-label="Izdvojene nekretnine" className="flex flex-col gap-2 border-b border-neutral-300 bg-neutral-200 pb-1 pt-0 md:gap-3 md:pb-5 md:pt-0">
        <div className="flex w-full max-w-[1920px] items-center justify-between gap-6 px-4 pt-3 md:px-8 md:pt-5">
          {/* manji naslov bez kvadrata: 60% veličine naslova traka (24/34 px), normalne debljine */}
          <h2 className="m-0 text-[14px] font-normal leading-[1.15] text-[#333333] md:text-[20px]">
            {done || vrsta ? "Nekretnine za vaš upit" : "Izdvojene nekretnine"}
          </h2>
          <Link href="/oglasi" className="h-display flex-none py-2 text-[15px] text-[#333333] no-underline hover:underline">
            Svi oglasi ›
          </Link>
        </div>
        {n > 0 && <BareRow label="Izdvojene nekretnine">{mixed.map((x) => card(x.f, x.label, gallery))}</BareRow>}
      </section>

      {/* zadnje objavljeni oglasi: isti izgled kao izdvojene nekretnine, na bijeloj podlozi */}
      {novi.length > 0 && (
        <section aria-label="Novi oglasi" className="flex flex-col gap-2 bg-white pb-1 md:gap-3 md:pb-5">
          <div className="flex w-full max-w-[1920px] items-center justify-between gap-6 px-4 pt-3 md:px-8 md:pt-5">
            <h2 className="m-0 text-[14px] font-normal leading-[1.15] text-[#333333] md:text-[20px]">Novi oglasi</h2>
            <Link href="/oglasi" className="h-display flex-none py-2 text-[15px] text-[#333333] no-underline hover:underline">
              Svi oglasi ›
            </Link>
          </div>
          <BareRow label="Novi oglasi">{novi.map((x) => card(x.f, x.label, gallery))}</BareRow>
        </section>
      )}
    </>
  );
}
