"use client";

import { useState } from "react";
import { CheckGroup, legend } from "@/components/filteri/CheckGroup";
import { LokacijaFilter, useLokacijaFilter } from "@/components/filteri/LokacijaFilter";
import type { Lokacija, RegijaMjesta } from "@/lib/lokacija";
import { POGODNOSTI_STANA, TIPOVI_STANA, type Stan } from "@/lib/stanovi";
import { PrikaziJos, usePrikaziJos } from "@/components/filteri/PrikaziJos";
import { useTr, useTrziste } from "@/lib/useTrziste";
import { useNalog } from "@/lib/auth/useNalog";
import { zemlja } from "@/lib/i18n";
import { jedinicaKaoStan, objavljeneJedinice } from "@/lib/jediniceOglasnik";
import { StanCard } from "./StanCard";

import { T, TX } from "@/components/T";
const VRSTE = ["Sve", "Prodaja", "Najam"] as const;
const SPRATOVI = [
  { id: "", label: "Svi spratovi", test: () => true },
  { id: "p", label: "Prizemlje", test: (s: number) => s === 0 },
  { id: "1-3", label: "1. do 3. sprat", test: (s: number) => s >= 1 && s <= 3 },
  { id: "4-6", label: "4. do 6. sprat", test: (s: number) => s >= 4 && s <= 6 },
  { id: "7", label: "7. sprat i više", test: (s: number) => s >= 7 },
];
const SORT = [
  { id: "novi", label: "Najnoviji" },
  { id: "jeftini", label: "Cijena: od najniže" },
  { id: "skupi", label: "Cijena: od najviše" },
  { id: "m2", label: "Površina: od najveće" },
];

/** 1 oglas, 2–4 oglasa, 5 i više oglasa. */
const oglasa = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? "oglas" : "oglasa");
/** "289.000 KM" -> 289000 (za sortiranje po cijeni). */
const iznos = (s: string) => Number(s.replace(/[^\d]/g, ""));

/**
 * Stranica stanova: traka s filterima lijevo (vrsta oglasa, tip stana, regija i mjesto, sprat, kvadratura, spavaće sobe,
 * kupatila, pogodnosti), a desno kartice oglasa u mreži, sa sortiranjem.
 */
export function StanoviLanding({ items: primjeri, regije }: { items: (Stan & Lokacija)[]; regije: RegijaMjesta[] }) {
  const tj = useTr();
  // slobodni stanovi iz projekata novogradnje (Alati → Projekti) su oglasi kao i ostali, s istim filterima
  const s = useNalog();
  const z = zemlja(useTrziste());
  const items = s ? [...objavljeneJedinice(s.baza, "stanovi", z).map((x) => jedinicaKaoStan(x, z)), ...primjeri] : primjeri;
  const [vrsta, setVrsta] = useState<(typeof VRSTE)[number]>("Sve");
  const [tip, setTip] = useState("");
  const lok = useLokacijaFilter();
  const [sprat, setSprat] = useState("");
  const [minM2, setMinM2] = useState("");
  const [maxM2, setMaxM2] = useState("");
  const [sobe, setSobe] = useState<string[]>([]);
  const [kupatila, setKupatila] = useState<string[]>([]);
  const [pog, setPog] = useState<string[]>([]);
  const [sort, setSort] = useState("novi");
  const t = useTr();
  // lista u dijelovima od 24; promjena filtera ili sortiranja vraća na prvi dio
  const lista = usePrikaziJos(JSON.stringify([vrsta, tip, lok.regija, lok.mjesto, sprat, minM2, maxM2, sobe, kupatila, pog, sort]));

  const toggle = (list: string[], set: (v: string[]) => void) => (v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const sobeKey = (n: number) => (n === 0 ? "Garsonjera" : n >= 4 ? "4+" : String(n));
  const kupKey = (n: number) => (n >= 3 ? "3+" : String(n));

  const aktivno = (vrsta !== "Sve" ? 1 : 0) + (tip ? 1 : 0) + lok.aktivno + (sprat ? 1 : 0) + (minM2 ? 1 : 0) + (maxM2 ? 1 : 0) + sobe.length + kupatila.length + pog.length;
  const ponisti = () => {
    setVrsta("Sve");
    setTip("");
    lok.ponisti();
    setSprat("");
    setMinM2("");
    setMaxM2("");
    setSobe([]);
    setKupatila([]);
    setPog([]);
  };

  const spratTest = SPRATOVI.find((s) => s.id === sprat)!.test;
  const shown = items
    .filter(
      (x) =>
        (vrsta === "Sve" || x.vrsta === vrsta) &&
        (!tip || x.tip === tip) &&
        lok.odgovara(x) &&
        spratTest(x.sprat) &&
        (!minM2 || x.m2 >= Number(minM2)) &&
        (!maxM2 || x.m2 <= Number(maxM2)) &&
        (!sobe.length || sobe.includes(sobeKey(x.sobe))) &&
        (!kupatila.length || kupatila.includes(kupKey(x.kupatila))) &&
        pog.every((p) => x.pogodnosti.includes(p)),
    )
    .sort((a, b) =>
      sort === "jeftini" ? iznos(a.price) - iznos(b.price) : sort === "skupi" ? iznos(b.price) - iznos(a.price) : sort === "m2" ? b.m2 - a.m2 : a.dana - b.dana,
    );

  const sobeOpts = ["Garsonjera", "1", "2", "3", "4+"].filter((o) => items.some((x) => sobeKey(x.sobe) === o));
  const kupOpts = ["1", "2", "3+"].filter((o) => items.some((x) => kupKey(x.kupatila) === o));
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
      <div className="border-t border-neutral-200 pt-5">
        <label htmlFor={`${pre}-tip`} className={`${legend} block`}>
          <T>Tip stana</T>
        </label>
        <select id={`${pre}-tip`} value={tip} onChange={(e) => setTip(e.target.value)} className={`${field} cursor-pointer`}>
          <option value="">{tj(String(t("Svi stanovi")))}</option>
          {TIPOVI_STANA.map((tip) => (
            <option key={tip} value={tip}>
              {tj(String(t(tip)))}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-4 border-t border-neutral-200 pt-5">
        <LokacijaFilter pre={pre} regije={regije} items={items} f={lok} />
      </div>
      <div className="border-t border-neutral-200 pt-5">
        <label htmlFor={`${pre}-sprat`} className={`${legend} block`}>
          {t("Sprat")}
        </label>
        <select id={`${pre}-sprat`} value={sprat} onChange={(e) => setSprat(e.target.value)} className={`${field} cursor-pointer`}>
          {SPRATOVI.map((o) => (
            <option key={o.id} value={o.id}>
              {t(o.label)}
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
      <CheckGroup label={t} title={tj("Spavaće sobe")} options={sobeOpts} sel={sobe} toggle={toggle(sobe, setSobe)} count={(o) => items.filter((x) => sobeKey(x.sobe) === o).length} />
      <CheckGroup label={t} title={t("Kupatila")} options={kupOpts} sel={kupatila} toggle={toggle(kupatila, setKupatila)} count={(o) => items.filter((x) => kupKey(x.kupatila) === o).length} />
      <CheckGroup label={t} title={tj("Pogodnosti")} options={POGODNOSTI_STANA} sel={pog} toggle={toggle(pog, setPog)} count={(o) => items.filter((x) => x.pogodnosti.includes(o)).length} />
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
        <TX>{filteri("sd")}</TX>
      </aside>
      <details className="border border-sky bg-white lg:hidden">
        <summary className="h-display cursor-pointer px-4 py-3 text-[15px] text-navy">Filteri{aktivno > 0 ? ` (${aktivno})` : ""}</summary>
        <div className="px-4 pb-4"><TX>{filteri("sm")}</TX></div>
      </details>

      <div className="min-w-0 flex-1">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <p className="m-0 text-[14px] text-muted" aria-live="polite">
            {shown.length} {oglasa(shown.length)}
          </p>
          <label className="flex items-center gap-2 text-[14px] text-muted">
            <T>Sortiraj:</T>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 cursor-pointer border border-sky bg-white px-2.5 text-[14px] text-[#333333] outline-none focus:border-navy">
              {SORT.map((o) => (
                <option key={o.id} value={o.id}>
                  {t(o.label)}
                </option>
              ))}
            </select>
          </label>
        </div>
        {shown.length ? (
          <>
            <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 md:gap-6 xl:grid-cols-3">
              {shown.slice(0, lista.n).map((x) => (
                <li key={`${x.slug}|${x.title}|${x.loc}|${x.regija ?? ""}`}>
                  <StanCard x={x} />
                </li>
              ))}
            </ul>
            <PrikaziJos prikazano={Math.min(lista.n, shown.length)} ukupno={shown.length} jos={lista.jos} />
          </>
        ) : (
          <p className="m-0 border border-sky p-6 text-[15px] text-[#333333]">
            <T>Nema oglasa za odabrane filtere.</T>{" "}
            <button type="button" onClick={ponisti} className="border-0 bg-transparent p-0 text-[15px] text-navy underline">
              <T>Poništi filtere</T>
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
