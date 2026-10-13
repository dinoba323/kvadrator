"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Photo } from "@/components/Photo";
import type { CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";
import { RowHeading, ScrollRow } from "./ScrollRow";

/** Ključne riječi upita -> kategorija (jednostavno pravilo u pregledniku, demo pametne pretrage). */
const KW: [string, CategoryId][] = [
  ["garsonijer", "stanovi"], ["dvosob", "stanovi"], ["trosob", "stanovi"], ["jednosob", "stanovi"], ["stan", "stanovi"],
  ["kuć", "kuce"], ["kuc", "kuce"], ["zemlj", "zemljista"], ["parcel", "zemljista"], ["plac", "zemljista"],
  ["vikend", "odmor"], ["brvnar", "odmor"], ["apartman", "odmor"], ["jahorin", "odmor"], ["ured", "poslovni"],
  ["lokal", "poslovni"], ["poslov", "poslovni"], ["hotel", "turisticki"], ["pansion", "turisticki"],
  ["investic", "investicione"], ["prinos", "investicione"], ["vil", "luksuzne"], ["luksuz", "luksuzne"],
  ["penthouse", "luksuzne"], ["more", "luksuzne"], ["garaž", "garaze"], ["garaz", "garaze"], ["parking", "garaze"],
  ["sob", "sobe"], ["cimer", "sobe"], ["student", "sobe"], ["kampus", "sobe"], ["škol", "ostalo"],
];

function findCats(q: string): CategoryId[] {
  const s = q.toLowerCase();
  const out: CategoryId[] = [];
  for (const [k, c] of KW) if (s.includes(k) && !out.includes(c)) out.push(c);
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

const COLORS = Object.fromEntries(HOME2.cats.map((c) => [c.id, c.colors]));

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
                ? `Za „${done}“ ${n === 1 ? "izdvojili smo 1 oglas." : `izdvojili smo ${n} oglasa.`}`
                : `Za „${done}“ nemamo izdvojen oglas. Probajte drugu riječ ili pretragu s filterima ispod.`}{" "}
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

      <ScrollRow
        label="Izdvojeni oglasi"
        heading={
          <RowHeading
            title={done ? "Izdvojeno za vaš upit" : "Izdvojeno ovog tjedna"}
            sub="Ručno odabrani oglasi iz svih kategorija. Prevucite za još, a klik otvara cijeli oglas."
          />
        }
        more={{ href: "/oglasi", text: "Svi oglasi" }}
        className="!pt-6 md:!pt-10"
      >
        {feat.map((f) => {
          const c = COLORS[f.cat];
          return (
            <Link
              key={f.slug}
              href={`/oglas/${f.slug}`}
              className="lift flex w-[260px] flex-col gap-2.5 rounded-3xl p-2.5 text-navy no-underline md:w-[300px]"
              style={{ background: c.t }}
            >
              <div className="relative h-[230px] overflow-hidden rounded-[18px] md:h-[300px]" style={{ background: c.l }}>
                <Photo k={f.photo} alt={f.title} />
                <span className="absolute left-2.5 top-2.5 rounded-full px-[11px] py-[5px] text-[13px] font-bold text-white" style={{ background: c.d }}>
                  {f.catLabel}
                </span>
                <span className="absolute right-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-[5px] text-xs font-bold">{f.vrsta}</span>
                <span className="h-display absolute bottom-2.5 left-2.5 rounded-xl bg-white px-3 py-[7px] text-[17px] shadow-[0_6px_16px_rgba(0,0,0,0.14)] md:text-[19px]">
                  {f.price}
                </span>
              </div>
              <div className="flex flex-col gap-1 px-1.5 pb-1.5">
                <span className="h-display line-clamp-2 min-h-[2.6em] text-[15px] leading-[1.3] md:text-base">{f.title}</span>
                <span className="text-sm text-ink">{f.loc}</span>
                <span className="text-[13px] text-muted">{f.facts}</span>
              </div>
            </Link>
          );
        })}
      </ScrollRow>
    </>
  );
}
