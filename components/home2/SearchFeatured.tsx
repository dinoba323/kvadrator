"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { Photo } from "@/components/Photo";
import { SrceDugme } from "@/components/nalog/SpremiDugme";
import { m2IzTeksta } from "@/lib/kategorijaIzNaslova";
import type { CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";
import { localize, tr, type Market } from "@/lib/i18n";
import type { PhotoKey } from "@/lib/photos";

/** Fotografije punih oglasa po slug-u; puni ih stranica na serveru da se cijeli katalog oglasa ne šalje u preglednik. */
export type Gallery = Record<string, PhotoKey[]>;
import { BareRow } from "./ScrollRow";

import { T, TX } from "@/components/T";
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


/** 1 nekretnina, 2–4 nekretnine, 5 i više nekretnina (11–14 nekretnina). */
function nekretnina(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "nekretnina";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "nekretnine";
  return "nekretnina";
}

type RowCard = (typeof HOME2.rows)[number]["cards"][number];

/** Kartica trake "Novo u ponudi": podaci kartice i naziv kategorije za čitače ekrana. */
export type NewListing = { f: RowCard; label: string };

/** Brzi linkovi iznad pretrage (vode na zasebne stranice rubrika). */
const QUICK: { label: string; href: string; photo: PhotoKey }[] = [
  { label: "Novogradnja", href: "/novogradnja", photo: "kartica-novogradnja" },
  { label: "Montažne kuće", href: "/montazne-kuce", photo: "kartica-montazne-kuce" },
  { label: "Javne prodaje", href: "/javne-prodaje", photo: "kartica-javne-prodaje" },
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
    // fotografija: 104×119 px na mobitelu, 188×134 px na računaru
    <div className="group/photo relative h-[119px] flex-none overflow-hidden bg-ice md:h-[134px]">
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
    <div key={`${f.slug}|${f.title}`} className="relative flex w-[104px] flex-col bg-white text-[#333333] transition-transform hover:-translate-y-1 motion-reduce:transition-none md:w-[188px]">
      <PhotoStrip keys={cardPhotos(f, gallery)} title={f.title} href={href} vrsta={f.vrsta} />
      <SrceDugme mali className="right-1.5 top-1.5" o={{ slug: f.slug, title: f.title, loc: f.loc, vrsta: f.vrsta, kategorija: catLabel, m2: m2IzTeksta(area(f.facts)), povrsina: area(f.facts) || undefined, price: f.price, dana: -1, photos: cardPhotos(f, gallery) }} />
      {/* tekst zauzima 30% visine kartice: naslov, lokacija i cijena/površina, svako u jednom redu */}
      <Link href={href} className="relative flex h-[51px] flex-none flex-col justify-between px-1.5 py-1 text-inherit no-underline md:h-[62px] md:py-1.5">
        <span className="sr-only">{catLabel}</span>
        <span className="h-display truncate text-[11px] leading-tight md:text-[12px]">{f.title}</span>
        <span className="truncate text-[10px] leading-tight md:text-[11px]">{f.loc}</span>
        {/* cijena lijevo, površina desno */}
        <span className="flex items-baseline justify-between gap-1">
          <span className="h-display whitespace-nowrap text-[11px] leading-tight md:text-[12px]">{f.price}</span>
          <span className="truncate text-[10px] leading-tight md:text-[11px]">{area(f.facts)}</span>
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
  children,
}: {
  m: Market;
  gallery?: Gallery;
  /** zadnje objavljeni oglasi, najnoviji prvi (puni ih stranica na serveru) */
  novi?: NewListing[];
  children?: React.ReactNode;
}) {
  const H = localize(m, HOME2);
  const [q, setQ] = useState("");
  const [done, setDone] = useState("");
  const [vrsta, setVrsta] = useState("");
  // vrsta oglasa je samo pomoć pretrazi: uzima se tek kad se pretraga pokrene, sam izbor u meniju ne mijenja oglase na početnoj
  const [doneVrsta, setDoneVrsta] = useState("");

  const wanted = done ? findCats(done) : [];
  // sve izdvojene nekretnine izmiješane (stan, kuća, poslovni, zemljište, pa ispočetka) u jednom redu koji se prevlači
  const pool = H.rows
    .filter((r) => !done || wanted.includes(r.cat))
    .map((r) => ({ ...r, cards: r.cards.filter((f) => !done || !doneVrsta || f.vrsta === doneVrsta) }));
  const mixed: { f: RowCard; cat: CategoryId; label: string }[] = [];
  for (let i = 0; i < Math.max(0, ...pool.map((r) => r.cards.length)); i++)
    for (const r of pool) if (r.cards[i]) mixed.push({ f: r.cards[i], cat: r.cat, label: r.label });
  const n = mixed.length;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setDone(q.trim());
    setDoneVrsta(vrsta);
  };

  return (
    <>
      <section aria-label="Pametna pretraga" className="bg-white pb-1 pt-2 md:py-4">
        <div className="max-w-[1920px] px-4 md:px-8">
          {/* računar: plava podloga počinje od polovine dugmadi i reklame i ide iza pretrage; mobitel: plava je samo iza pretrage, a brzi linkovi su dugmad u kategorijama */}
          <div className="relative flex flex-col md:block">
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-0 bg-[#3399cc] md:top-[83px]" />
          {/* iznad pretrage: tri brza linka i reklamni baner širine 728 px (standardni leaderboard), zajedno centrirani; na mobitelu ih nema (rubrike su među kategorijama) */}
          {/* md:px-6: kartice i baner malo uvučeni od rubova plave podloge (baner se suzi, podloga ostaje iste širine) */}
          <div className="relative hidden gap-3 md:mb-4 md:flex md:flex-row md:justify-center md:px-6">
            <nav aria-label="Brzi linkovi" className="grid grid-cols-3 gap-2 md:flex md:flex-none md:gap-3">
              {QUICK.map((x) => (
                // fotografija preko cijelog dugmeta, tamni prelaz dolje i bijeli naziv
                <Link
                  key={x.label}
                  href={x.href}
                  className="lift group/kartica relative flex h-[38px] flex-col items-center justify-center overflow-hidden bg-navy p-1 text-center text-[13px] leading-tight md:justify-end md:p-2 text-white no-underline md:h-[166px] md:w-[124px] md:pb-4 md:text-[14px]"
                >
                  <Photo k={x.photo} alt="" className="absolute inset-0" />
                  <span aria-hidden="true" className="absolute inset-0 bg-black/50 md:bg-transparent md:bg-gradient-to-b md:from-transparent md:from-35% md:to-black/80" />
                  {/* svijetlo plavi sjaj teksta pri prelasku mišem ili fokusu tastaturom */}
                  <span className="h-display relative uppercase transition-[text-shadow] duration-200 group-hover/kartica:[text-shadow:0_0_6px_#fff,0_0_14px_#4fb3e8,0_0_26px_#4fb3e8] group-focus-visible/kartica:[text-shadow:0_0_6px_#fff,0_0_14px_#4fb3e8,0_0_26px_#4fb3e8]"><T>{x.label}</T></span>
                </Link>
              ))}
            </nav>
            {/* reklamni baner (primjer oglašivača): fotografija zgrade, tekst na tamnoplavom prelazu lijevo */}
            <aside aria-label="Reklama" className="relative hidden h-[100px] min-w-0 overflow-hidden bg-navy md:block md:h-[166px] md:w-[728px] md:flex-shrink">
              <Link href="/novogradnja" className="absolute inset-0 flex text-white no-underline">
                <Photo k="baner-zgrada" alt="Moderna stambena zgrada s 12 spratova" className="absolute inset-0" style={{ objectPosition: "70% 45%" }} />
                <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,51,102,0.95)_0%,rgba(0,51,102,0.82)_34%,rgba(0,51,102,0)_60%)]" />
                <span className="relative flex flex-col justify-center gap-0.5 px-4 md:gap-1 md:px-7">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#9fd3ee] md:text-[11px]"><T>Novogradnja · useljenje 2027.</T></span>
                  <span className="h-display text-[18px] leading-tight md:text-[28px]">Rezidencija Horizont</span>
                  <span className="text-[12px] leading-snug md:text-[15px]"><T>Moderna zgrada, 12 spratova · stanovi od 38 do 140 m²</T></span>
                  <span className="mt-1 hidden self-start bg-white px-3.5 py-1.5 text-[13px] text-navy md:mt-2 md:inline-block"><T>Pogledaj stanove →</T></span>
                </span>
                <span className="absolute right-1.5 top-1.5 bg-black/40 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-white/80"><T>Reklama</T></span>
              </Link>
            </aside>
          </div>
          <div className="relative p-1 md:px-4 md:pb-3.5 md:pt-0">
          <TX>{/* na širokim ekranima traka i "Mapa" su u jednom redu, centrirani zajedno; na tabletu je dugme ispod trake, a na mobitelu ga nema */}</TX>
          <div className="md:mx-auto md:w-3/5 lg:flex lg:w-full lg:items-center lg:justify-center lg:gap-4">
          <form
            onSubmit={submit}
            role="search"
            className="m-0 flex items-center gap-2 bg-white py-1 pl-1.5 pr-1.5 md:py-1.5 shadow-[0_6px_20px_rgba(0,51,102,0.10)] lg:w-3/5"
          >
            <label htmlFor="ai-vrsta" className="sr-only">
              <T>Vrsta oglasa</T>
            </label>
            <select
              id="ai-vrsta"
              value={vrsta}
              onChange={(e) => setVrsta(e.target.value)}
              className="ml-[10px] hidden h-9 w-36 flex-none cursor-pointer border border-sky bg-white px-3 text-[15px] text-navy outline-none md:block md:w-44 md:px-4"
            >
              <option value="">{tr(m, "Vrsta oglasa")}</option>
              {VRSTE.map((v) => (
                <option key={v} value={v}>
                  {tr(m, v)}
                </option>
              ))}
            </select>
            {/* lupa na početku polja za upis (pretraga se pokreće tipkom Enter) */}
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="ml-[10px] flex-none text-navy md:ml-1">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
              <path d="M15.5 15.5L20.5 20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <label htmlFor="ai-q" className="sr-only">
              <TX>{tr(m, "Pametna pretraga: opišite šta tražite")}</TX>
            </label>
            <input
              id="ai-q"
              type="search"
              enterKeyHint="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="h-[31px] min-w-0 flex-auto border-0 bg-transparent pr-2 text-base text-navy outline-none md:h-[46px]"
            />
          </form>
          {/* pretraga na mapi: na širokim ekranima desno od trake, na užim ispod nje */}
          <Link
            href="/mapa"
            className="mt-2.5 hidden h-11 items-center justify-center gap-2 whitespace-nowrap border border-navy bg-white px-5 text-[15px] text-navy no-underline hover:bg-ice md:mx-auto md:flex md:w-fit lg:mx-0 lg:mt-0 lg:h-[46px] lg:flex-none"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className="flex-none">
              <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="2.4" fill="currentColor" />
            </svg>
            <T>Mapa</T>
          </Link>
          </div>
          {done && (
            <p className="m-0 mt-2.5 text-center text-[15px] text-white" aria-live="polite">
              {n
                ? `Za „${done}“: ${n} ${nekretnina(n)}.`
                : `Za „${done}“ nema nekretnina. Probajte drugu riječ.`}{" "}
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setDone("");
                }}
                className="border-0 bg-transparent p-1 text-[15px] text-white underline"
              >
                <T>Poništi</T>
              </button>
            </p>
          )}
          </div>
          </div>
        </div>
      </section>

      {/* traka preko cijele širine: kategorije (children) pa izdvojene nekretnine na istoj svijetloplavoj podlozi */}
      {children}
      {/* računar: tanak zlatni okvir oko izdvojenih, uvučen tako da su kartice poravnate s ostalim trakama (16 + 1 + 15 = 32 px); mobitel: bez okvira */}
      <section
        aria-label="Preporučeno"
        className="flex flex-col gap-0.5 pb-1 md:mx-4 md:mt-3 md:gap-1.5 md:border md:border-[#c9a659] md:bg-[#fdf9ef] md:pb-4 md:shadow-[0_2px_12px_rgba(201,166,89,0.18)]"
      >
        <div className="flex w-full max-w-[1920px] items-center justify-between gap-6 px-4 md:px-[15px] md:pt-2">
          {/* manji naslov bez kvadrata: 60% veličine naslova traka (24/34 px), normalne debljine */}
          <h2 className="m-0 text-[14px] font-normal leading-[1.15] text-[#333333] md:text-[20px]">
            <TX>{tr(m, done ? "Nekretnine za vaš upit" : "Preporučeno")}</TX>
          </h2>
          <Link href="/oglasi" className="h-display flex-none py-2 text-[15px] text-[#333333] no-underline hover:underline">
            <T>Svi oglasi ›</T>
          </Link>
        </div>
        {n > 0 && (
          <div className="md:[&_.track]:[--edge:15px]">
            <BareRow label="Preporučeno">{mixed.map((x) => card(x.f, x.label, gallery))}</BareRow>
          </div>
        )}
      </section>

      {/* zadnje objavljeni oglasi: isti izgled kao izdvojene nekretnine, na bijeloj podlozi */}
      {novi.length > 0 && (
        <section aria-label="Novo u ponudi" className="flex flex-col gap-0.5 bg-white pb-1 md:gap-3 md:pb-3">
          <div className="relative flex w-full max-w-[1920px] items-center justify-between gap-6 px-4 md:top-[10px] md:px-8">
            <h2 className="m-0 text-[14px] font-normal leading-[1.15] text-[#333333] md:text-[20px]"><T>Novo u ponudi</T></h2>
            <Link href="/oglasi" className="h-display flex-none py-2 text-[15px] text-[#333333] no-underline hover:underline">
              <T>Svi oglasi ›</T>
            </Link>
          </div>
          <BareRow label="Novo u ponudi">{novi.map((x) => card(x.f, x.label, gallery))}</BareRow>
        </section>
      )}
    </>
  );
}
