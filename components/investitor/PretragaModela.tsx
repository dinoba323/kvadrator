"use client";

import Link from "next/link";
import { useState } from "react";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { pocetniProjektiFirme, sviProjekti } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { localize } from "@/lib/i18n";
import { INVESTITORI } from "@/lib/investitori";
import { fmtCijena, sPodacimaProjekta, uOglasniku } from "@/lib/jedinice";
import { brojEtaza, PROSTORIJE, prostorijeModela, putanjaModela } from "@/lib/tipoviKuca";
import { useTr, useTrziste } from "@/lib/useTrziste";

const PROIZVODJACI = INVESTITORI.filter((i) => i.vrsta === "montazne" && i.firmaId);
const ETAZE = ["Sve", "Prizemnica", "Sa spratom"] as const;
const polje = "h-11 w-full border border-field bg-white px-3 text-[15px] text-navy outline-none focus:border-navy";

/**
 * Pretraga modela montažnih kuća svih proizvođača: po prostorijama (model mora imati sve označene), etažama,
 * površini i najvišoj cijeni, i po nazivu. Modeli su iz Alata (demo baza), a prije učitavanja iz početnih podataka.
 */
export function PretragaModela() {
  const s = useNalog();
  const m = useTrziste();
  const tj = useTr();
  const [trazene, setTrazene] = useState<string[]>([]);
  const [etaze, setEtaze] = useState<(typeof ETAZE)[number]>("Sve");
  const [odM2, setOdM2] = useState("");
  const [doCijene, setDoCijene] = useState("");
  const [naziv, setNaziv] = useState("");

  const projekti = s ? sviProjekti(s.baza) : PROIZVODJACI.flatMap((i) => pocetniProjektiFirme(i.firmaId!));
  const svi = projekti
    .filter((p) => p.vrsta === "montazne" && !p.zavrsen)
    .flatMap((izvor) => {
      const inv = PROIZVODJACI.find((i) => i.firmaId === izvor.firmaId);
      if (!inv) return [];
      const p = localize(m, izvor);
      return (p.jedinice ?? [])
        .filter((j) => uOglasniku(j) && j.vrsta === "Kuća")
        .map((x) => {
          const j = sPodacimaProjekta(x, p);
          return { j, p, inv, prostorije: prostorijeModela(j, p.spratova), etaza: brojEtaza(j, p.spratova) };
        });
    });
  const ponudjene = PROSTORIJE.filter((x) => svi.some((r) => r.prostorije.includes(x)));
  const q = naziv.trim().toLowerCase();
  const nadjeni = svi.filter(
    (r) =>
      trazene.every((x) => r.prostorije.includes(x)) &&
      (etaze === "Sve" || (etaze === "Prizemnica" ? r.etaza === 1 : r.etaza > 1)) &&
      (!Number(odM2) || (parseFloat(r.j.detalji.povrsina ?? "") || 0) >= Number(odM2)) &&
      (!Number(doCijene) || r.j.cijena <= Number(doCijene)) &&
      (!q || `${r.j.oznaka} ${r.p.naziv} ${r.inv.naziv}`.toLowerCase().includes(q)),
  );

  return (
    <section aria-labelledby="pretraga-modela" className="flex flex-col gap-4 px-4 pb-10 md:gap-5 md:px-8 md:pb-14">
      <div className="flex flex-col gap-1">
        <h2 id="pretraga-modela" className="h-display m-0 flex items-center gap-3 text-[24px] leading-[1.15] md:text-[32px]">
          <span aria-hidden="true" className="h-2.5 w-2.5 flex-none bg-current md:h-3 md:w-3" />
          <T>Pretraga modela kuća</T>
        </h2>
        <p className="m-0 text-[15px] text-muted md:text-[17px]"><T>Modeli svih proizvođača, po prostorijama, veličini i cijeni.</T></p>
      </div>

      <div className="flex flex-col gap-4 border border-sky bg-ice p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            <T>Naziv modela ili proizvođača</T>
            <input className={`${polje} font-normal`} value={naziv} onChange={(e) => setNaziv(e.target.value)} placeholder={tj("npr. Alpina")} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            <T>Etaže</T>
            <select className={`${polje} cursor-pointer font-normal`} value={etaze} onChange={(e) => setEtaze(e.target.value as (typeof ETAZE)[number])}>
              {ETAZE.map((x) => <option key={x} value={x}>{tj(x)}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            <T>Površina od (m²)</T>
            <input inputMode="numeric" className={`${polje} font-normal`} value={odM2} onChange={(e) => setOdM2(e.target.value.replace(/\D/g, ""))} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">
            <T>Cijena do</T>
            <input inputMode="numeric" className={`${polje} font-normal`} value={doCijene ? Number(doCijene).toLocaleString("de-DE") : ""} onChange={(e) => setDoCijene(e.target.value.replace(/\D/g, ""))} />
          </label>
        </div>
        <div role="group" aria-label={tj("Prostorije")} className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] font-bold"><T>Prostorije:</T></span>
          {ponudjene.map((x) => {
            const on = trazene.includes(x);
            return (
              <button key={x} type="button" aria-pressed={on} onClick={() => setTrazene(on ? trazene.filter((y) => y !== x) : [...trazene, x])} className={`cursor-pointer border px-3 py-1.5 text-[14px] ${on ? "border-navy bg-navy text-white" : "border-sky bg-white text-navy hover:border-navy"}`}>
                {on && "✓ "}
                {tj(x)}
              </button>
            );
          })}
        </div>
      </div>

      <p className="m-0 text-[15px]" role="status"><TF s="Pronađeno modela: {n}" v={{ n: nadjeni.length }} /></p>
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {nadjeni.map(({ j, p, inv, etaza }) => (
          <li key={j.id} className="flex">
            <Link href={putanjaModela(inv.slug, p, j)} className="flex w-full flex-col overflow-hidden border border-sky bg-white text-navy no-underline hover:border-navy">
              <div className="relative aspect-[4/3] overflow-hidden">
                {j.tlocrti?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element -- tlocrt koji je učitao proizvođač
                  <img src={j.tlocrti[0].slika} alt="" className="h-full w-full bg-white object-contain" />
                ) : (
                  <Photo k={p.photo} alt={p.naziv} />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1 p-3.5">
                <span className="h-display text-[17px]"><TX>{j.oznaka}</TX></span>
                <span className="text-[13px] text-muted"><TX>{inv.naziv}</TX> · <T>tip</T> <TX>{p.naziv}</TX></span>
                <span className="text-[14px]">
                  {j.detalji.povrsina} m² · {etaza === 1 ? <T>Prizemnica</T> : <TF s="{n} etaže" v={{ n: etaza }} />}
                  {j.detalji.sobe && <> · <TF s="sobe: {n}" v={{ n: j.detalji.sobe }} /></>}
                </span>
                <span className="h-display mt-auto pt-1 text-[18px]">{fmtCijena(j)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
