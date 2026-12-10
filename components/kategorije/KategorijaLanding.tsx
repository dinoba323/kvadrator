"use client";

import { useState, type ReactNode } from "react";
import { CheckGroup, legend } from "@/components/filteri/CheckGroup";
import { LokacijaFilter, useLokacijaFilter } from "@/components/filteri/LokacijaFilter";
import { StanCard } from "@/components/stanovi/StanCard";
import type { Ponuda } from "@/lib/kategorije";
import type { RegijaMjesta } from "@/lib/lokacija";
import { PrikaziJos, usePrikaziJos } from "@/components/filteri/PrikaziJos";
import { useTr, useTrziste } from "@/lib/useTrziste";
import { useNalog } from "@/lib/auth/useNalog";
import type { CategoryId } from "@/lib/categories";
import { zemlja } from "@/lib/i18n";
import { jedinicaKaoPonuda, objavljeneJedinice } from "@/lib/jediniceOglasnik";

import { T, TX } from "@/components/T";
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
 * Landing stranica kategorije (kuće, zemljišta, poslovni prostori…), isti raspored kao /stanovi:
 * traka s filterima lijevo (vrsta oglasa, tip, regija i mjesto iz tabele lokacija, površina, broj soba gdje ima smisla, pogodnosti),
 * a desno kartice oglasa u mreži, sa sortiranjem. Na mobitelu su filteri u sklopivom bloku iznad kartica.
 */
export function KategorijaLanding({
  items: primjeri,
  cat,
  tipNaziv,
  tipovi,
  pogodnosti,
  sobe: imaSobe = false,
  regije,
  kategorija,
  bezVrste = false,
  desno,
}: {
  items: Ponuda[];
  /** kategorija sajta: njene slobodne jedinice iz projekata novogradnje dodaju se oglasima (javne prodaje je nemaju) */
  cat?: CategoryId;
  /** bez filtera vrste oglasa (javne prodaje: vrsta je vrsta prodaje, a filtrira se po tipu) */
  bezVrste?: boolean;
  /** modul u traci desno od kartica (računar), na mobitelu ispod kartica */
  desno?: ReactNode;
  /** naziv kategorije (za spremljene oglase) */
  kategorija: string;
  /** regije i mjesta države odabrane na vrhu stranice */
  regije: RegijaMjesta[];
  tipNaziv: string;
  tipovi: string[];
  pogodnosti: string[];
  sobe?: boolean;
}) {
  const tj = useTr();
  const s = useNalog();
  const z = zemlja(useTrziste());
  const items = s && cat ? [...objavljeneJedinice(s.baza, cat, z).map((x) => jedinicaKaoPonuda(x, z)), ...primjeri] : primjeri;
  const vrste = ["Sve", ...new Set(items.map((x) => x.vrsta))];
  const [vrsta, setVrsta] = useState("Sve");
  const [tip, setTip] = useState("");
  const lok = useLokacijaFilter();
  const [minM2, setMinM2] = useState("");
  const [maxM2, setMaxM2] = useState("");
  const [sobe, setSobe] = useState<string[]>([]);
  const [pog, setPog] = useState<string[]>([]);
  const [sort, setSort] = useState("novi");
  const t = useTr();
  // lista u dijelovima od 24; promjena filtera ili sortiranja vraća na prvi dio
  const lista = usePrikaziJos(JSON.stringify([vrsta, tip, lok.regija, lok.mjesto, minM2, maxM2, sobe, pog, sort]));

  const toggle = (list: string[], set: (v: string[]) => void) => (v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const sobeKey = (n?: number) => (n === undefined ? "" : n >= 5 ? "5+" : String(n));

  const aktivno = (vrsta !== "Sve" ? 1 : 0) + (tip ? 1 : 0) + lok.aktivno + (minM2 ? 1 : 0) + (maxM2 ? 1 : 0) + sobe.length + pog.length;
  const ponisti = () => {
    setVrsta("Sve");
    setTip("");
    lok.ponisti();
    setMinM2("");
    setMaxM2("");
    setSobe([]);
    setPog([]);
  };

  const shown = items
    .filter(
      (x) =>
        (vrsta === "Sve" || x.vrsta === vrsta) &&
        (!tip || x.tip === tip) &&
        lok.odgovara(x) &&
        (!minM2 || x.m2 >= Number(minM2)) &&
        (!maxM2 || x.m2 <= Number(maxM2)) &&
        (!sobe.length || sobe.includes(sobeKey(x.sobe))) &&
        pog.every((p) => x.pogodnosti.includes(p)),
    )
    .sort((a, b) =>
      sort === "jeftini" ? iznos(a.price) - iznos(b.price) : sort === "skupi" ? iznos(b.price) - iznos(a.price) : sort === "m2" ? b.m2 - a.m2 : a.dana - b.dana,
    );

  const sobeOpts = ["1", "2", "3", "4", "5+"].filter((o) => items.some((x) => sobeKey(x.sobe) === o));
  const tipOpts = tipovi.filter((o) => items.some((x) => x.tip === o));
  const field = "h-11 w-full border border-sky bg-white px-3 text-[14px] text-[#333333] outline-none focus:border-navy";

  const filteri = (pre: string) => (
    <div className="flex flex-col gap-5">
      {vrste.length > 2 && !bezVrste && (
        <fieldset className="m-0 border-0 p-0">
          <legend className={legend}><T>Vrsta oglasa</T></legend>
          <div className="flex flex-wrap gap-1 bg-[#f4f6f8] p-1">
            {vrste.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={vrsta === v}
                onClick={() => setVrsta(v)}
                className={`h-9 flex-1 whitespace-nowrap border-0 px-2 text-[14px] ${vrsta === v ? "bg-white text-navy shadow-[0_1px_4px_rgba(0,0,0,0.12)]" : "bg-transparent text-[#333333] hover:text-navy"}`}
              >
                {t(v)}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <div className={vrste.length > 2 && !bezVrste ? "border-t border-neutral-200 pt-5" : ""}>
        <label htmlFor={`${pre}-tip`} className={`${legend} block`}>
          {t(tipNaziv)}
        </label>
        <select id={`${pre}-tip`} value={tip} onChange={(e) => setTip(e.target.value)} className={`${field} cursor-pointer`}>
          <option value="">{tj(String(t("Sve")))}</option>
          {tipOpts.map((o) => (
            <option key={o} value={o}>
              {t(o)}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-4 border-t border-neutral-200 pt-5">
        <LokacijaFilter pre={pre} regije={regije} items={items} f={lok} />
      </div>
      <fieldset className="m-0 border-0 border-t border-neutral-200 p-0 pt-5">
        <legend className={legend}>Površina (m²)</legend>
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
      {imaSobe && sobeOpts.length > 0 && (
        <CheckGroup label={t} title={tj("Broj soba")} options={sobeOpts} sel={sobe} toggle={toggle(sobe, setSobe)} count={(o) => items.filter((x) => sobeKey(x.sobe) === o).length} />
      )}
      <CheckGroup label={t} title={tj("Pogodnosti")} options={pogodnosti} sel={pog} toggle={toggle(pog, setPog)} count={(o) => items.filter((x) => x.pogodnosti.includes(o)).length} />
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
        <TX>{filteri("kd")}</TX>
      </aside>
      <details className="border border-sky bg-white lg:hidden">
        <summary className="h-display cursor-pointer px-4 py-3 text-[15px] text-navy">Filteri{aktivno > 0 ? ` (${aktivno})` : ""}</summary>
        <div className="px-4 pb-4"><TX>{filteri("km")}</TX></div>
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
            <ul className={`m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 md:gap-6 ${desno ? "" : "xl:grid-cols-3"}`}>
              {shown.slice(0, lista.n).map((x) => (
                <li key={`${x.slug}|${x.title}|${x.loc}|${x.regija ?? ""}`}>
                  <StanCard x={x} kategorija={kategorija} />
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
      {/* modul desno (npr. oglasi javnih izvora na javnim prodajama): na računaru široka traka (kartice ostaju u dvije kolone), na mobitelu ispod kartica */}
      {desno && <aside className="w-full flex-none lg:sticky lg:top-4 lg:w-[340px] xl:w-[440px] 2xl:w-[560px]">{desno}</aside>}
    </div>
  );
}
