"use client";

import { useState } from "react";
import { ProjektCard, type ProjektKartica } from "./ProjektCard";

const SOBE = [
  { id: "1", label: "1 soba", test: (n: number) => n === 1 },
  { id: "2", label: "2 sobe", test: (n: number) => n === 2 },
  { id: "3", label: "3 sobe", test: (n: number) => n === 3 },
  { id: "4", label: "4+ sobe", test: (n: number) => n >= 4 },
];

/** Prvi broj u tekstu: "2 sobe" -> 2, "1.250 m²" -> 1250, "52 m²" -> 52. */
const broj = (s: string) => Number((s.match(/[\d.]+/)?.[0] ?? "0").replace(/\./g, ""));

/** 1 stan, 2–4 stana, 5 i više stanova (11–14 stanova). */
function stanova(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "stan";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "stana";
  return "stanova";
}

/** 1 projekat, 2–4 projekta, 5 i više projekata. */
function projekata(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "projekat";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "projekta";
  return "projekata";
}

/** 1 model, 2–4 modela, 5 i više modela. */
const modela = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "model" : "modela");

/** 1 kuća, 2–4 kuće, 5 i više kuća. */
function kuca(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "kuća";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "kuće";
  return "kuća";
}

/**
 * "stanovi": projekti novogradnje (filter broja soba, "3 stana u ovom projektu");
 * "modeli": montažne kuće (bez filtera soba jer jedinice nose naziv modela, "3 modela ove kuće").
 */
const VRSTA = {
  stanovi: { sobe: true, count: (n: number) => `${n} ${stanova(n)} u ovom projektu`, total: (n: number) => `${n} ${projekata(n)}`, empty: "Nema projekata za odabrane filtere." },
  modeli: { sobe: false, count: (n: number) => `${n} ${modela(n)} ove kuće`, total: (n: number) => `${n} ${kuca(n)}`, empty: "Nema kuća za odabrane filtere." },
};

const chip = (on: boolean) =>
  `cursor-pointer border px-3 py-1.5 text-[14px] ${on ? "border-navy bg-navy text-white" : "border-sky bg-white text-[#333333] hover:border-navy"}`;

/**
 * Mreža projekata s trakom filtera lijevo (na mobitelu iznad, sklopljena): lokacija, broj soba i površina.
 * Projekat ostaje ako ima bar jedan stan koji odgovara filterima; na kartici se tada vide samo ti stanovi.
 */
export function ProjektiFilter({ items, href, kind = "stanovi" }: { items: ProjektKartica[]; href: string; kind?: keyof typeof VRSTA }) {
  const V = VRSTA[kind];
  const lokacije = [...new Set(items.map((p) => p.loc))].sort((a, b) => a.localeCompare(b, "bs"));
  const [loc, setLoc] = useState<string[]>([]);
  const [sobe, setSobe] = useState<string[]>([]);
  const [od, setOd] = useState("");
  const [doM2, setDoM2] = useState("");

  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const aktivno = loc.length + sobe.length + (od ? 1 : 0) + (doM2 ? 1 : 0);
  const ponisti = () => {
    setLoc([]);
    setSobe([]);
    setOd("");
    setDoM2("");
  };

  const shown = items
    .filter((p) => !loc.length || loc.includes(p.loc))
    .map((p) => {
      const units = p.units.filter((u) => {
        const n = broj(u.sobe);
        const m2 = broj(u.m2);
        if (sobe.length && !SOBE.some((s) => sobe.includes(s.id) && s.test(n))) return false;
        if (od && m2 < Number(od)) return false;
        if (doM2 && m2 > Number(doM2)) return false;
        return true;
      });
      return units.length === p.units.length ? p : { ...p, units, count: V.count(units.length) };
    })
    .filter((p) => p.units.length > 0);

  // filteri se crtaju dvaput (traka na računaru, sklopivi blok na mobitelu), pa id polja dobija prefiks
  const filteri = (pre: string) => (
    <div className="flex flex-col gap-5">
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="h-display mb-2 p-0 text-[15px] text-navy">Lokacija</legend>
        {lokacije.map((l) => (
          <label key={l} className="flex cursor-pointer items-center gap-2 text-[14px] text-[#333333]">
            <input type="checkbox" checked={loc.includes(l)} onChange={() => toggle(loc, setLoc, l)} className="h-4 w-4 accent-[#003366]" />
            {l}
          </label>
        ))}
      </fieldset>
      {V.sobe && (
      <fieldset className="m-0 border-0 p-0">
        <legend className="h-display mb-2 p-0 text-[15px] text-navy">Broj soba</legend>
        <div className="flex flex-wrap gap-2">
          {SOBE.map((s) => (
            <button key={s.id} type="button" aria-pressed={sobe.includes(s.id)} onClick={() => toggle(sobe, setSobe, s.id)} className={chip(sobe.includes(s.id))}>
              {s.label}
            </button>
          ))}
        </div>
      </fieldset>
      )}
      <fieldset className="m-0 border-0 p-0">
        <legend className="h-display mb-2 p-0 text-[15px] text-navy">Površina (m²)</legend>
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor={`${pre}-od`}>
            Površina od
          </label>
          <input id={`${pre}-od`} type="number" min={0} inputMode="numeric" placeholder="od" value={od} onChange={(e) => setOd(e.target.value)} className="h-10 w-full min-w-0 border border-sky px-2.5 text-[14px] text-[#333333] outline-none focus:border-navy" />
          <span aria-hidden="true" className="text-muted">
            –
          </span>
          <label className="sr-only" htmlFor={`${pre}-do`}>
            Površina do
          </label>
          <input id={`${pre}-do`} type="number" min={0} inputMode="numeric" placeholder="do" value={doM2} onChange={(e) => setDoM2(e.target.value)} className="h-10 w-full min-w-0 border border-sky px-2.5 text-[14px] text-[#333333] outline-none focus:border-navy" />
        </div>
      </fieldset>
      {aktivno > 0 && (
        <button type="button" onClick={ponisti} className="self-start border-0 bg-transparent p-0 text-[14px] text-navy underline">
          Poništi filtere
        </button>
      )}
    </div>
  );

  return (
    <div className="flex max-w-[1920px] flex-col gap-4 px-4 md:px-8 lg:flex-row lg:items-start lg:gap-[18px]">
      {/* računar: stalna traka lijevo; mobitel: sklopivi blok iznad mreže */}
      <aside aria-label="Filteri" className="hidden w-[260px] flex-none border border-sky bg-white p-5 lg:sticky lg:top-4 lg:block">
        <h3 className="h-display m-0 mb-4 text-[17px] text-navy">Filteri</h3>
        {filteri("fd")}
      </aside>
      <details className="border border-sky bg-white lg:hidden">
        <summary className="h-display cursor-pointer px-4 py-3 text-[15px] text-navy">Filteri{aktivno > 0 ? ` (${aktivno})` : ""}</summary>
        <div className="px-4 pb-4">{filteri("fm")}</div>
      </details>

      <div className="min-w-0 flex-1">
        <p className="m-0 mb-3 text-[14px] text-muted" aria-live="polite">
          {V.total(shown.length)}
        </p>
        {shown.length ? (
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:gap-[18px] xl:grid-cols-3">
            {shown.map((p) => (
              <li key={p.title}>
                <ProjektCard p={p} href={href} className="w-full" />
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 border border-sky p-6 text-[15px] text-[#333333]">
            {V.empty}{" "}
            <button type="button" onClick={ponisti} className="border-0 bg-transparent p-0 text-[15px] text-navy underline">
              Poništi filtere
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
