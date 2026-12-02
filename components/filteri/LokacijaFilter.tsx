"use client";

import { useMemo, useState } from "react";
import { useTr } from "@/lib/useTrziste";
import type { Lokacija, RegijaMjesta } from "@/lib/lokacija";
import { legend } from "./CheckGroup";

import { T, TX } from "@/components/T";
const field = "h-11 w-full border border-sky bg-white px-3 text-[14px] text-[#333333] outline-none focus:border-navy";

/** Stanje filtera lokacije i provjera da li oglas odgovara odabranoj regiji i mjestu. */
export function useLokacijaFilter() {
  const [regija, setRegija] = useState("");
  const [mjesto, setMjesto] = useState("");
  return {
    regija,
    mjesto,
    setRegija: (r: string) => {
      setRegija(r);
      setMjesto("");
    },
    setMjesto,
    /** broj aktivnih filtera lokacije (za "Filteri (n)") */
    aktivno: (regija ? 1 : 0) + (mjesto ? 1 : 0),
    ponisti: () => {
      setRegija("");
      setMjesto("");
    },
    odgovara: (x: Lokacija) => (!regija || x.regija === regija) && (!mjesto || x.mjesto === mjesto),
  };
}

/**
 * Dva padajuća menija iz tabele lokacija: regija (kanton / regija / županija / region) i mjesto / grad.
 * Liste su za državu odabranu na vrhu stranice. Bez odabrane regije meni mjesta nudi sva mjesta, grupisana
 * po regijama; odabir mjesta tada postavi i njegovu regiju. Uz nazive je broj oglasa ako ih ima.
 */
export function LokacijaFilter({
  pre,
  regije,
  items,
  f,
}: {
  /** prefiks id-a (filteri se crtaju dvaput: računar i mobitel) */
  pre: string;
  regije: RegijaMjesta[];
  items: Lokacija[];
  f: ReturnType<typeof useLokacijaFilter>;
}) {
  const tj = useTr();
  const t = useTr();
  // broj oglasa po regiji i po mjestu (računa se jednom; liste mjesta imaju i po nekoliko stotina opcija)
  const brojevi = useMemo(() => {
    const regija = new Map<string, number>();
    const mjesto = new Map<string, number>();
    for (const x of items) {
      if (x.regija) regija.set(x.regija, (regija.get(x.regija) ?? 0) + 1);
      if (x.mjesto) mjesto.set(`${x.regija}|${x.mjesto}`, (mjesto.get(`${x.regija}|${x.mjesto}`) ?? 0) + 1);
    }
    return { regija, mjesto };
  }, [items]);
  const uRegiji = (r: string) => brojevi.regija.get(r) ?? 0;
  const uMjestu = (r: string, mj: string) => brojevi.mjesto.get(`${r}|${mj}`) ?? 0;
  const broj = (n: number) => (n ? ` (${n})` : "");
  const odabrana = regije.find((r) => r.regija === f.regija);

  const opcije = (r: string, mjesta: string[]) =>
    mjesta.map((mj) => (
      <option key={mj} value={mj}>
        {mj}
        {broj(uMjestu(r, mj))}
      </option>
    ));

  return (
    <>
      <div>
        <label htmlFor={`${pre}-regija`} className={`${legend} block`}>
          <T>Regija</T>
        </label>
        <select id={`${pre}-regija`} value={f.regija} onChange={(e) => f.setRegija(e.target.value)} className={`${field} cursor-pointer`}>
          <option value="">{tj(String(t("Sve regije")))}</option>
          {regije.map((r) => (
            <option key={r.regija} value={r.regija}>
              {r.regija}
              {broj(uRegiji(r.regija))}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${pre}-mjesto`} className={`${legend} block`}>
          <T>Mjesto / grad</T>
        </label>
        <select
          id={`${pre}-mjesto`}
          value={f.mjesto}
          onChange={(e) => {
            const mj = e.target.value;
            // bez odabrane regije: postavi regiju kojoj mjesto pripada
            if (mj && !f.regija) {
              const r = regije.find((x) => x.mjesta.includes(mj));
              if (r) f.setRegija(r.regija);
            }
            f.setMjesto(mj);
          }}
          className={`${field} cursor-pointer`}
        >
          <option value="">{tj(String(t("Sva mjesta")))}</option>
          {odabrana
            ? opcije(odabrana.regija, odabrana.mjesta)
            : regije.map((r) => (
                <optgroup key={r.regija} label={r.regija}>
                  <TX>{opcije(r.regija, r.mjesta)}</TX>
                </optgroup>
              ))}
        </select>
      </div>
    </>
  );
}
