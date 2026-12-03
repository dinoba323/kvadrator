"use client";

import { useState, type FormEvent } from "react";
import { CATS, type CategoryId } from "@/lib/categories";
import { HOME2 } from "@/lib/home2";
import { localize, MARKET_SEARCH, tr, zemlja, type Market } from "@/lib/i18n";
import { OGLAS_PO_KATEGORIJI } from "@/lib/oglasPoKategoriji";
import { RowHeading } from "./ScrollRow";

import { T } from "@/components/T";
const VRSTE = [
  { id: "prodaja", label: "Prodaja" },
  { id: "najam", label: "Najam" },
  { id: "trazim", label: "Tražim" },
] as const;
const SOBE = ["1", "2", "3", "4", "5+"];
const FIELD = "h-[50px] w-full   border border-[#9fb6cc] bg-white px-3 text-base text-navy";

/** Klasična pretraga s filterima; polja i brzi filteri se prilagode kategoriji. */
export function FilterSearch({ m }: { m: Market }) {
  const H = localize(m, HOME2);
  const [vrsta, setVrsta] = useState<(typeof VRSTE)[number]["id"]>("prodaja");
  const [cat, setCat] = useState<CategoryId>("stanovi");
  const [soba, setSoba] = useState("");
  const cur = localize(m, CATS.find((c) => c.id === cat)!);
  const tint = HOME2.cats.find((c) => c.id === cat)!.colors.t;
  const showRooms = cat === "stanovi" || cat === "kuce" || cat === "odmor" || cat === "luksuzne";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.open(OGLAS_PO_KATEGORIJI[cat], "_blank", "noopener");
  };

  return (
    <section id="pretraga" aria-label="Pretraga" className="bg-sand py-8 md:py-16">
      <div className="mb-3.5 max-w-[1920px] px-4 md:mb-5 md:px-8">
        <RowHeading title="Pretraga" sub="Vrsta, mjesto, cijena i površina." />
      </div>
      <div className="max-w-[1920px] px-4 md:px-8">
        <form onSubmit={submit} className="m-0 flex flex-col gap-[18px] bg-white p-[18px] shadow-[0_10px_30px_rgba(0,51,102,0.08)] md:p-7">
          <div role="group" aria-label="Vrsta oglasa" className="flex flex-wrap gap-1.5">
            {VRSTE.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={vrsta === v.id}
                onClick={() => setVrsta(v.id)}
                className={`min-h-11   border-0 px-[18px] text-[15px] font-bold ${vrsta === v.id ? "bg-navy text-white" : "bg-ice text-navy"}`}
              >
                <T>{v.label}</T>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3.5">
            <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-1.5">
              <label htmlFor="f-kat" className="text-sm font-bold"><T>Kategorija</T></label>
              <select id="f-kat" value={cat} onChange={(e) => setCat(e.target.value as CategoryId)} className={FIELD}>
                {H.cats.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-1.5">
              <label htmlFor="f-tip" className="text-sm font-bold">{cur.type}</label>
              <select id="f-tip" className={FIELD}>
                {cur.types.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-1.5">
              <label htmlFor="f-lok" className="text-sm font-bold"><T>Mjesto</T></label>
              <input id="f-lok" type="text" placeholder={tr(m, MARKET_SEARCH[zemlja(m)].city, { premjesti: false })} className={FIELD} />
            </div>
            <div className="flex min-w-0 flex-[1_1_160px] flex-col gap-1.5">
              <label htmlFor="f-cij" className="text-sm font-bold">{tr(m, vrsta === "najam" ? "Cijena do (KM/mj.)" : "Cijena do (KM)")}</label>
              <input id="f-cij" type="text" inputMode="numeric" placeholder={vrsta === "najam" ? "npr. 900" : "npr. 250.000"} className={FIELD} />
            </div>
            <div className="flex min-w-0 flex-[1_1_160px] flex-col gap-1.5">
              <label htmlFor="f-pov" className="text-sm font-bold">{cur.area} (m²)</label>
              <input id="f-pov" type="text" inputMode="numeric" placeholder="npr. 60" className={FIELD} />
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-3.5">
            {showRooms && (
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-bold"><T>Sobe</T></span>
                <div role="group" aria-label="Broj soba" className="flex flex-wrap gap-1.5">
                  {SOBE.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={soba === s}
                      onClick={() => setSoba(soba === s ? "" : s)}
                      className={`h-11 min-w-[46px]   border text-[15px] font-bold ${
                        soba === s ? "border-navy bg-navy text-white" : "border-[#9fb6cc] bg-white text-navy"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="flex min-w-0 flex-[1_1_280px] flex-col gap-1.5">
              <span className="text-sm font-bold">Brzi filteri za {cur.label.toLowerCase()}</span>
              <div className="flex flex-wrap gap-1.5">
                {cur.chips.map((ch) => (
                  <label key={ch} className="tint inline-flex min-h-9 cursor-pointer items-center gap-2 px-3 text-sm font-bold" style={{ "--tint": tint } as React.CSSProperties}>
                    <input type="checkbox" className="h-4 w-4 accent-[#003366]" />
                    {ch}
                  </label>
                ))}
              </div>
            </div>
            <button type="submit" className="btn-primary h-[52px] w-full px-[26px] text-base md:w-auto">
              <T>Prikaži oglase</T>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
