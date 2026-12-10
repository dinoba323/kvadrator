"use client";

import Link from "next/link";
import { useState } from "react";
import { T } from "@/components/T";
import { zemlja } from "@/lib/i18n";
import { idOglasa, istekao, naStranici, oglasiIzvora, VRSTE_IZVORA, type UzivoIzvor, type VrstaIzvora } from "@/lib/javneProdaje";
import { useTr, useTrziste } from "@/lib/useTrziste";

/** Ikona vrste izvora: sud (stubovi), porezna uprava (dokument s postotkom), stečaj (aktovka), općina (zgrada). */
function IkonaIzvora({ vrsta }: { vrsta: VrstaIzvora }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className="flex-none">
      {vrsta === "sud" && <path {...p} d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3.5 20.5h17" />}
      {vrsta === "porezna" && <path {...p} d="M6 3.5h8.5L19 8v12.5H6zM14 3.5V8h5M9 17l6-6M9.5 11.5h.01M14.5 16.5h.01" />}
      {vrsta === "stecaj" && <path {...p} d="M4 8h16v11H4zM9 8V5.5h6V8M4 13h16" />}
      {vrsta === "uprava" && <path {...p} d="M5 20.5V6l7-3 7 3v14.5M3.5 20.5h17M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10.5 20.5v-4h3v4" />}
    </svg>
  );
}

/**
 * Modul „Javni izvori" desno na /javne-prodaje: oglasi o prodaji nekretnina preuzeti sa stranica sudova, poreznih
 * uprava, stečajnih upravnika, općina i javnih preduzeća odabrane države, s filterom po vrsti izvora.
 * Prikazuju se aktivni oglasi i oni istekli prije najviše 60 dana (s oznakom); stariji su samo u internoj arhivi.
 */
export function JavniIzvori({ uzivo = [] }: { /** oglasi konektora koji rade uživo (zamjenjuju primjere tih izvora) */ uzivo?: UzivoIzvor[] }) {
  const t = useTr();
  const oglasi = oglasiIzvora(zemlja(useTrziste()), uzivo).filter((o) => naStranici(o) && o.tip !== "Poništenje oglasa");
  const [vrsta, setVrsta] = useState<VrstaIzvora | "">("");
  const vrste = VRSTE_IZVORA.filter((v) => oglasi.some((o) => o.vrsta === v.id));
  const prikazani = oglasi.filter((o) => !vrsta || o.vrsta === vrsta);
  const dugme = (aktivno: boolean) =>
    `h-8 whitespace-nowrap border-0 px-2.5 text-[13px] ${aktivno ? "bg-white text-navy shadow-[0_1px_4px_rgba(0,0,0,0.12)]" : "bg-transparent text-[#333333] hover:text-navy"}`;

  return (
    <section aria-labelledby="javni-izvori" className="border border-sky bg-white">
      <div className="border-b border-neutral-200 px-5 pb-4 pt-5">
        <p className="m-0 text-[12px] font-bold uppercase tracking-[0.12em] text-blue">
          <T>Javni izvori</T>
        </p>
        <h2 id="javni-izvori" className="h-display m-0 mt-1 text-[19px] leading-[1.2] text-navy">
          <T>Oglasi sudova i institucija</T>
        </h2>
        <p className="m-0 mt-1.5 text-[13px] leading-snug text-muted">
          <T>Prodaje nekretnina sa stranica sudova, poreznih uprava i drugih javnih institucija.</T>
        </p>
        <div role="group" aria-label={t("Vrsta izvora")} className="mt-3 flex flex-wrap gap-1 bg-[#f4f6f8] p-1">
          <button type="button" aria-pressed={!vrsta} onClick={() => setVrsta("")} className={dugme(!vrsta)}>
            <T>Svi</T> ({oglasi.length})
          </button>
          {vrste.map((v) => (
            <button key={v.id} type="button" aria-pressed={vrsta === v.id} onClick={() => setVrsta(v.id)} className={dugme(vrsta === v.id)}>
              {t(v.naziv)} ({oglasi.filter((o) => o.vrsta === v.id).length})
            </button>
          ))}
        </div>
      </div>
      <ul className="m-0 list-none p-0">
        {prikazani.map((o) => (
          <li key={idOglasa(o)} className="border-b border-neutral-200 last:border-b-0">
            {/* cijeli red vodi na stranicu oglasa (tamo je i originalni PDF); lijevo izvor, nekretnina i mjesto, desno
                cijena i tip prodaje, ispod datum objave i datum isteka */}
            <Link
              href={`/javne-prodaje/${idOglasa(o)}`}
              className={`grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 px-5 py-3.5 text-inherit no-underline hover:bg-[#f4f8fb] ${istekao(o) ? "bg-[#f7f7f7] opacity-75" : ""}`}
            >
            <span className="flex min-w-0 items-center gap-1.5 text-[12px] font-bold text-blue">
              <IkonaIzvora vrsta={o.vrsta} />
              <span className="min-w-0 truncate">{t(o.izvor)}</span>
            </span>
            <span className={`justify-self-end border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${istekao(o) ? "border-[#8e2a1f]/40 text-[#8e2a1f]" : "border-navy/25 text-navy"}`}>{t(istekao(o) ? "Istekao" : o.tip)}</span>
            <span className="text-[15px] leading-snug text-[#333333]">
              {t(o.naslov)}
              {o.povrsina && <span className="text-muted">, {o.povrsina}</span>}
            </span>
            {/* bez cijene u oglasu (npr. direktna prodaja bez najniže cijene): prodaja po ponudi */}
            <span className="h-display justify-self-end whitespace-nowrap text-[16px] text-navy">{o.cijena || t("Po ponudi")}</span>
            <span className="col-span-2 text-[13px] text-muted">{t(o.mjesto)}</span>
            <span className="col-span-2 mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
              <span className="text-muted">
                <T>Objavljeno</T>: <span className="font-bold text-[#333333]">{o.objavljeno}</span>
              </span>
              <span className="text-muted">
                <T>{istekao(o) ? "Isteklo" : "Ističe"}</T>: <span className="font-bold text-[#333333]">{o.istice}</span>
              </span>
            </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="m-0 border-t border-neutral-200 bg-[#f4f6f8] px-5 py-3 text-[12px] leading-snug text-muted">
        <T>Oglasi se preuzimaju sa službenih stranica institucija. Mjerodavan je oglas objavljen kod izvora.</T>
      </p>
    </section>
  );
}
