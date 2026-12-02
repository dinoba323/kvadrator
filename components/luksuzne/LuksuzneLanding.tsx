"use client";

import { useState } from "react";
import { CheckGroup, legend } from "@/components/filteri/CheckGroup";
import { LokacijaFilter, useLokacijaFilter } from "@/components/filteri/LokacijaFilter";
import type { Lokacija, RegijaMjesta } from "@/lib/lokacija";
import { POGODNOSTI, type Luksuzna } from "@/lib/luksuzne";
import { useTr } from "@/lib/useTrziste";
import { LuksuznaCard } from "./LuksuznaCard";

import { T, TX } from "@/components/T";
const VRSTE = ["Sve", "Prodaja", "Najam"] as const;
const ETAZE = [
  { id: "", label: "Sve etaže" },
  { id: "1", label: "Jedan nivo" },
  { id: "2", label: "Dvije etaže" },
  { id: "3", label: "Tri i više etaža" },
];

/** 1 nekretnina, 2–4 nekretnine, 5 i više nekretnina (11–14 nekretnina). */
function nekretnina(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "nekretnina";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "nekretnine";
  return "nekretnina";
}

/**
 * Stranica luksuznih nekretnina: traka s filterima lijevo (vrsta oglasa, regija i mjesto, etaže, kvadratura,
 * spavaće sobe, kupatila, pogodnosti), a desno velike kartice s fotografijama koje se prevlače.
 */
export function LuksuzneLanding({ items, regije }: { items: (Luksuzna & Lokacija)[]; regije: RegijaMjesta[] }) {
  const tj = useTr();
  const [vrsta, setVrsta] = useState<(typeof VRSTE)[number]>("Sve");
  const lok = useLokacijaFilter();
  const [etaze, setEtaze] = useState("");
  const [minM2, setMinM2] = useState("");
  const [maxM2, setMaxM2] = useState("");
  const [sobe, setSobe] = useState<string[]>([]);
  const [kupatila, setKupatila] = useState<string[]>([]);
  const [pog, setPog] = useState<string[]>([]);
  const t = useTr();

  const toggle = (list: string[], set: (v: string[]) => void) => (v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const nivoi = (x: Luksuzna) => (x.etaze >= 3 ? "3" : String(x.etaze));
  const bucket = (n: number) => (n >= 6 ? "6+" : String(n));

  const aktivno = (vrsta !== "Sve" ? 1 : 0) + lok.aktivno + (etaze ? 1 : 0) + (minM2 ? 1 : 0) + (maxM2 ? 1 : 0) + sobe.length + kupatila.length + pog.length;
  const ponisti = () => {
    setVrsta("Sve");
    lok.ponisti();
    setEtaze("");
    setMinM2("");
    setMaxM2("");
    setSobe([]);
    setKupatila([]);
    setPog([]);
  };

  const shown = items.filter(
    (x) =>
      (vrsta === "Sve" || x.vrsta === vrsta) &&
      lok.odgovara(x) &&
      (!etaze || nivoi(x) === etaze) &&
      (!minM2 || x.m2 >= Number(minM2)) &&
      (!maxM2 || x.m2 <= Number(maxM2)) &&
      (!sobe.length || sobe.includes(bucket(x.sobe))) &&
      (!kupatila.length || kupatila.includes(bucket(x.kupatila))) &&
      pog.every((p) => x.pogodnosti.includes(p)),
  );

  const sobeOpts = [...new Set(items.map((x) => bucket(x.sobe)))].sort();
  const kupatilaOpts = [...new Set(items.map((x) => bucket(x.kupatila)))].sort();
  const field = "h-11 w-full border border-sky bg-white px-3 text-[14px] text-[#333333] outline-none focus:border-navy";

  const filteri = (pre: string) => (
    <div className="flex flex-col gap-5">
      <fieldset className="m-0 border-0 p-0">
        <legend className={legend}><T>Vrsta oglasa</T></legend>
        <div className="grid grid-cols-3 bg-[#f4f6f8] p-1">
          {VRSTE.map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={vrsta === v}
              onClick={() => setVrsta(v)}
              className={`h-9 border-0 text-[14px] ${vrsta === v ? "bg-white text-navy shadow-[0_1px_4px_rgba(0,0,0,0.12)]" : "bg-transparent text-[#333333] hover:text-navy"}`}
            >
              {t(v)}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-col gap-4 border-t border-neutral-200 pt-5">
        <LokacijaFilter pre={pre} regije={regije} items={items} f={lok} />
      </div>
      <div className="border-t border-neutral-200 pt-5">
        <label htmlFor={`${pre}-etaze`} className={`${legend} block`}>
          <T>Spratnost</T>
        </label>
        <select id={`${pre}-etaze`} value={etaze} onChange={(e) => setEtaze(e.target.value)} className={`${field} cursor-pointer`}>
          {ETAZE.map((o) => (
            <option key={o.id} value={o.id}>
              <TX>{o.label}</TX>
            </option>
          ))}
        </select>
      </div>
      <fieldset className="m-0 border-0 border-t border-neutral-200 p-0 pt-5">
        <legend className={legend}>Kvadratura (m²)</legend>
        <div className="grid grid-cols-2 gap-2">
          <label className="flex flex-col items-center gap-0.5 bg-[#f4f6f8] px-2 py-2 text-[11px] uppercase tracking-wide text-muted">
            <T>Min m²</T>
            <input type="number" min={0} inputMode="numeric" placeholder="—" value={minM2} onChange={(e) => setMinM2(e.target.value)} className="w-full border-0 bg-transparent text-center text-[15px] font-bold text-[#333333] outline-none" />
          </label>
          <label className="flex flex-col items-center gap-0.5 bg-[#f4f6f8] px-2 py-2 text-[11px] uppercase tracking-wide text-muted">
            <T>Max m²</T>
            <input type="number" min={0} inputMode="numeric" placeholder="—" value={maxM2} onChange={(e) => setMaxM2(e.target.value)} className="w-full border-0 bg-transparent text-center text-[15px] font-bold text-[#333333] outline-none" />
          </label>
        </div>
      </fieldset>
      <CheckGroup label={t} title={tj("Spavaće sobe")} options={sobeOpts} sel={sobe} toggle={toggle(sobe, setSobe)} count={(o) => items.filter((x) => bucket(x.sobe) === o).length} />
      <CheckGroup label={t} title={t("Kupatila")} options={kupatilaOpts} sel={kupatila} toggle={toggle(kupatila, setKupatila)} count={(o) => items.filter((x) => bucket(x.kupatila) === o).length} />
      <CheckGroup label={t} title={tj("Pogodnosti")} options={POGODNOSTI} sel={pog} toggle={toggle(pog, setPog)} count={(o) => items.filter((x) => x.pogodnosti.includes(o)).length} />
      {aktivno > 0 && (
        <button type="button" onClick={ponisti} className="self-start border-0 bg-transparent p-0 text-[14px] text-navy underline">
          <T>Poništi filtere</T>
        </button>
      )}
    </div>
  );

  return (
    <div className="flex max-w-[1920px] flex-col gap-4 px-4 md:px-8 lg:flex-row lg:items-start lg:gap-6">
      {/* računar: stalna traka lijevo; mobitel: sklopivi blok iznad kartica */}
      <aside aria-label={tj("Filteri")} className="hidden w-[280px] flex-none border border-sky bg-white p-6 lg:sticky lg:top-4 lg:block">
        <TX>{filteri("ld")}</TX>
      </aside>
      <details className="border border-sky bg-white lg:hidden">
        <summary className="h-display cursor-pointer px-4 py-3 text-[15px] text-navy">Filteri{aktivno > 0 ? ` (${aktivno})` : ""}</summary>
        <div className="px-4 pb-4"><TX>{filteri("lm")}</TX></div>
      </details>

      <div className="min-w-0 flex-1">
        <p className="m-0 mb-3 text-[14px] text-muted" aria-live="polite">
          {shown.length} {nekretnina(shown.length)}
        </p>
        {shown.length ? (
          <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 md:gap-6 2xl:grid-cols-3">
            {shown.map((x) => (
              <li key={x.slug + x.title}>
                <LuksuznaCard x={x} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 border border-sky p-6 text-[15px] text-[#333333]">
            <T>Nema nekretnina za odabrane filtere.</T>{" "}
            <button type="button" onClick={ponisti} className="border-0 bg-transparent p-0 text-[15px] text-navy underline">
              <T>Poništi filtere</T>
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
