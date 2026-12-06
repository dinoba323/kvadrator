"use client";

import { useState } from "react";
import { T, TX } from "@/components/T";
import { NAZIVI_ETAZA_UNOS, PROSTORIJE, type TlocrtSlika } from "@/lib/tipoviKuca";
import { useTr } from "@/lib/useTrziste";
import { smanjiSliku } from "./slike";
import { Poruka, btnMalo, selectCls } from "./ui";

const chip = (on: boolean) => `cursor-pointer border px-3 py-2 text-[14px] ${on ? "border-navy bg-navy text-white" : "border-sky bg-white text-[#333333] hover:border-navy"}`;

/** Slika tlocrta iz fajla: smanjena na najviše 1600 px (demo baza je u localStorage). */
const ucitaj = (f: File) => smanjiSliku(f, { maxW: 1600, maxH: 1600, tip: "image/jpeg", kvalitet: 0.82 }).then((x) => x.src);

/**
 * Tlocrti modela kuće: slika za svaku etažu (s mjerama i nazivima prostorija na crtežu) i popis prostorija
 * koje model ima, po kojem kupci filtriraju i pretražuju modele.
 */
export function TlocrtiModela({ tlocrti, promijeni, prostorije, promijeniProstorije }: { tlocrti: TlocrtSlika[]; promijeni: (t: TlocrtSlika[]) => void; prostorije: string[]; promijeniProstorije: (p: string[]) => void }) {
  const t = useTr();
  const [radi, setRadi] = useState(false);
  const [greska, setGreska] = useState("");

  const dodaj = async (f: File | undefined, i?: number) => {
    if (!f) return;
    setRadi(true);
    setGreska("");
    try {
      const slika = await ucitaj(f);
      if (i === undefined) promijeni([...tlocrti, { etaza: NAZIVI_ETAZA_UNOS.find((n) => !tlocrti.some((x) => x.etaza === n)) ?? "Sprat", slika }]);
      else promijeni(tlocrti.map((x, k) => (k === i ? { ...x, slika } : x)));
    } catch (e) {
      setGreska(e instanceof Error ? e.message : "Slika se ne može otvoriti.");
    } finally {
      setRadi(false);
    }
  };
  const pomjeri = (i: number, d: number) => {
    const l = [...tlocrti];
    [l[i], l[i + d]] = [l[i + d], l[i]];
    promijeni(l);
  };

  return (
    <>
      <fieldset className="m-0 flex flex-col gap-3 border-0 border-t border-sky p-0 pt-5">
        <legend className="float-left mb-2 w-full p-0 text-[16px] font-bold">
          <T>Tlocrti po etažama</T>
        </legend>
        <p className="m-0 text-[13px] text-muted">
          <T>Učitajte tlocrt svake etaže, s mjerama i nazivima prostorija na crtežu. Kupci ga vide na stranici modela; bez tlocrta se prikazuje okvirni raspored prostorija.</T>
        </p>
        {tlocrti.length > 0 && (
          <ol className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
            {tlocrti.map((x, i) => (
              <li key={i} className="flex flex-col gap-2 border border-sky p-3">
                <div className="flex h-[180px] items-center justify-center bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element -- učitana slika (data URL) */}
                  <img src={x.slika} alt={`${t("Tlocrt")}: ${t(x.etaza)}`} className="max-h-full max-w-full object-contain" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor={`tl-et-${i}`} className="sr-only">{t("Etaža")}</label>
                  <select id={`tl-et-${i}`} className={`${selectCls} h-9 flex-1`} value={x.etaza} onChange={(e) => promijeni(tlocrti.map((y, k) => (k === i ? { ...y, etaza: e.target.value } : y)))}>
                    {[...new Set([...NAZIVI_ETAZA_UNOS, x.etaza])].map((n) => (
                      <option key={n} value={n}>{t(n)}</option>
                    ))}
                  </select>
                  <button type="button" className={`${btnMalo} w-9 px-0`} aria-label={t("Pomjeri gore")} title={t("Pomjeri gore")} disabled={i === 0} onClick={() => pomjeri(i, -1)}>↑</button>
                  <button type="button" className={`${btnMalo} w-9 px-0`} aria-label={t("Pomjeri dole")} title={t("Pomjeri dole")} disabled={i === tlocrti.length - 1} onClick={() => pomjeri(i, 1)}>↓</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <label className={`${btnMalo} cursor-pointer`}>
                    <T>Zamijeni sliku</T>
                    <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="sr-only" disabled={radi} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; void dodaj(f, i); }} />
                  </label>
                  <button type="button" className={btnMalo} onClick={() => promijeni(tlocrti.filter((_, k) => k !== i))}>
                    <T>Ukloni</T>
                  </button>
                </div>
              </li>
            ))}
          </ol>
        )}
        <label className={`${btnMalo} cursor-pointer self-start ${radi ? "opacity-50" : ""}`}>
          + <T>{radi ? "Učitavanje…" : "Učitaj tlocrt etaže"}</T>
          <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="sr-only" disabled={radi || tlocrti.length >= 4} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; void dodaj(f); }} />
        </label>
        <span className="text-[13px] text-muted"><T>PNG, JPG, WEBP ili SVG, do 8 MB.</T></span>
        {greska && <Poruka linija={false}><TX>{greska}</TX></Poruka>}
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-2 border-0 border-t border-sky p-0 pt-5">
        <legend className="float-left mb-2 w-full p-0 text-[16px] font-bold">
          <T>Prostorije</T>
        </legend>
        <p className="m-0 text-[13px] text-muted">
          <T>Označite prostorije koje model ima: kupci po njima filtriraju i pretražuju modele kuća.</T>
        </p>
        <div className="flex flex-wrap gap-2">
          {PROSTORIJE.map((x) => {
            const on = prostorije.includes(x);
            return (
              <button key={x} type="button" aria-pressed={on} className={chip(on)} onClick={() => promijeniProstorije(on ? prostorije.filter((y) => y !== x) : PROSTORIJE.filter((y) => y === x || prostorije.includes(y)))}>
                {on && "✓ "}
                {t(x)}
              </button>
            );
          })}
        </div>
      </fieldset>
    </>
  );
}
