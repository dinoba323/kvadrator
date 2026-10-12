"use client";

import Link from "next/link";
import { useState } from "react";
import { Diamond, HeartIcon } from "@/components/brand/icons";
import { Photo } from "@/components/Photo";
import { CATS, getCategory, type CategoryId } from "@/lib/categories";
import { FEATURED } from "@/lib/listings";

const TABS: { id: CategoryId | "sve"; label: string }[] = [
  { id: "sve", label: "Sve kategorije" },
  ...CATS.filter((c) => FEATURED.some((l) => l.cat === c.id)).map((c) => ({ id: c.id, label: c.label })),
];

export function FeaturedListings() {
  const [lcat, setLcat] = useState<CategoryId | "sve">("sve");
  const listings = FEATURED.filter((l) => lcat === "sve" || l.cat === lcat);

  return (
    <section id="ponuda" className="bg-sand px-6 py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div>
            <h2 className="h-display m-0 mb-1.5 text-[34px] leading-[1.15]">Izdvojeni oglasi</h2>
            <p className="m-0 text-[17px] text-muted">
              Primjeri po kategorijama – svaka kartica prikazuje ono što je važno za tu vrstu nekretnine.
            </p>
          </div>
          <a href="#" className="font-bold">Svi oglasi ›</a>
        </div>
        <div role="tablist" aria-label="Filter izdvojenih oglasa" className="mb-7 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const selected = lcat === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setLcat(t.id)}
                className={`h-display min-h-[42px] rounded-full border-0 px-5 text-sm ${
                  selected ? "bg-navy text-white" : "bg-white text-navy"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-6">
          {listings.map((l) => (
            <Link
              key={l.title}
              href={l.href ?? "#"}
              className="card flex min-w-[250px] flex-[1_1_270px] flex-col overflow-hidden rounded-[20px] bg-white text-navy no-underline shadow-[0_8px_24px_rgba(0,51,102,0.10)] xl:max-w-[calc(25%-18px)]"
            >
              <div className="relative flex h-[210px] items-center justify-center overflow-hidden bg-sky">
                <Photo k={l.photo} alt={getCategory(l.cat).label} />
                <span className="absolute left-3.5 top-3.5 rounded-lg bg-navy px-3 py-[5px] text-[13px] font-bold text-white">{l.badge}</span>
                <span className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white" aria-label="Spremi oglas">
                  <HeartIcon />
                </span>
              </div>
              <div className="flex flex-col gap-1.5 px-5 pb-[22px] pt-[18px]">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="h-display text-[25px]">{l.price}</span>
                  <span className="text-[13px] text-muted">{l.alt}</span>
                </div>
                <span className="text-base font-bold leading-[1.3]">{l.title}</span>
                <span className="flex items-center gap-2 text-sm text-muted">
                  <Diamond width={14} height={10} />
                  {l.loc}
                </span>
                <div className="mt-2 border-t border-line pt-3 text-sm font-bold text-ink">{l.facts}</div>
              </div>
            </Link>
          ))}
        </div>
        <p className="m-0 mt-7 text-sm text-muted">
          Primjeri oglasa, cijene i fotografije su ilustrativni. Cijene su u eurima, uz približnu protuvrijednost u KM (kurs 1 EUR
          = 1,95583 KM).
        </p>
      </div>
    </section>
  );
}
