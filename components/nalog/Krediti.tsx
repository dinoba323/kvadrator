"use client";

import { useState } from "react";
import { kupiKredite, stanjeKredita, type Korisnik } from "@/lib/auth/demo";
import type { Stanje } from "@/lib/auth/useNalog";
import { fmtKrediti, novcanik, PAKETI_KREDITA, smijeKupovati, VRSTE_TRANSAKCIJA } from "@/lib/krediti";
import { rastavi } from "@/lib/korisnici";
import { Brava, DemoNapomena, Dijalog, Kartica, Poruka, btnSek, selectCls } from "./ui";

import { T, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
/** Ikona kredita (novčić u bojama sajta). */
export function Novcic({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" className="shrink-0">
      <circle cx="12" cy="12" r="10" fill="#ffc93c" stroke="#003366" strokeWidth="2" />
      <path d="M9 7.5v9M9 12l5-4.5M10.5 11l4 5.5" fill="none" stroke="#003366" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const fmtDatum = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}.`;
};
const pocetakMjeseca = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString();
};

function Stat({ naslov, vrijednost, mali, ikona }: { naslov: string; vrijednost: string; mali?: string; ikona?: boolean }) {
  return (
    <div className="flex flex-col gap-1 bg-ice px-5 py-4">
      <span className="text-[14px] text-muted"><TX>{naslov}</TX></span>
      <span className="h-display flex items-center gap-2 text-[22px] leading-tight">
        {ikona && <Novcic size={22} />}
        <TX>{vrijednost}</TX>
      </span>
      {mali && <span className="text-[13px] text-muted"><TX>{mali}</TX></span>}
    </div>
  );
}

/** Kupovina paketa kredita (demo: bez stvarnog plaćanja). */
function KupiDijalog({ k, ko, paketId, zatvori }: { k: Korisnik; ko: string; paketId: string; zatvori: (poruka?: string) => void }) {
  const p = PAKETI_KREDITA.find((x) => x.id === paketId)!;
  return (
    <Dijalog naslov="Kupovina kredita" opis={`${fmtKrediti(p.krediti)}${p.bonus ? ` + ${p.bonus} bonus` : ""}`} zatvori={() => zatvori()}>
      <div className="flex flex-col gap-4">
        <dl className="m-0 grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 border border-sky bg-ice px-4 py-3 text-[15px]">
          <dt className="text-muted"><T>Krediti</T></dt>
          <dd className="m-0 text-right font-bold"><TX>{fmtKrediti(p.krediti)}</TX></dd>
          {p.bonus > 0 && (
            <>
              <dt className="text-muted"><T>Bonus</T></dt>
              <dd className="m-0 text-right font-bold text-[#1e5e3a]">+ {fmtKrediti(p.bonus)}</dd>
            </>
          )}
          <dt className="border-t border-sky pt-2 font-bold"><T>Za uplatu</T></dt>
          <dd className="m-0 border-t border-sky pt-2 text-right text-[18px] font-bold">{p.cijena.toLocaleString("de-DE")} KM</dd>
        </dl>
        <DemoNapomena><T>Demo: plaćanje karticom ili uplatnicom i izdavanje fakture povezuju se kasnije. Krediti se dodaju odmah.</T></DemoNapomena>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            className="btn-primary h-[52px] px-8 text-base"
            onClick={() => {
              const r = kupiKredite(ko, k.id, p.id);
              zatvori(r.ok ? `Dodano je ${fmtKrediti(r.data.krediti)}.` : r.greska);
            }}
          >
            <T>Plati</T> {p.cijena.toLocaleString("de-DE")} KM
          </button>
          <button type="button" className={`${btnSek} h-[52px]`} onClick={() => zatvori()}>
            <T>Odustani</T>
          </button>
        </div>
      </div>
    </Dijalog>
  );
}

/** Alati → Krediti: stanje, kupovina, cjenovnik i historija transakcija. */
export function KreditiTab({ s, k }: { s: Stanje; k: Korisnik }) {
  const tj = useTr();
  const ko = novcanik(k);
  const firma = !!rastavi(k.sifra) && !!s.firma;
  const kupuje = smijeKupovati(k.sifra);
  const stanje = stanjeKredita(s.baza, ko);
  const [kupuj, setKupuj] = useState<string | null>(null);
  const [poruka, setPoruka] = useState("");
  const [vrsta, setVrsta] = useState("");
  // ko nema pravo naplate vidi samo svoje transakcije
  const sve = (s.baza.transakcije ?? []).filter((t) => t.ko === ko && (kupuje || t.korisnikId === k.id));
  const lista = sve.filter((t) => !vrsta || t.vrsta === vrsta);
  const od = pocetakMjeseca();
  const potroseno = sve.filter((t) => t.iznos < 0 && t.datum >= od).reduce((a, t) => a - t.iznos, 0);
  const kupljeno = sve.filter((t) => t.vrsta === "kupovina").reduce((a, t) => a + t.iznos, 0);
  const imena = new Map(s.baza.korisnici.map((x) => [x.id, x.ime]));

  return (
    <div className="flex flex-col gap-5">
      {kupuj && (
        <KupiDijalog
          k={k}
          ko={ko}
          paketId={kupuj}
          zatvori={(p) => {
            setKupuj(null);
            if (p) setPoruka(p);
          }}
        />
      )}
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat naslov={firma ? "Stanje kredita firme" : "Stanje kredita"} vrijednost={fmtKrediti(stanje)} ikona />
        <Stat naslov="Potrošeno ovog mjeseca" vrijednost={fmtKrediti(potroseno)} mali={kupuje ? undefined : "Vaša potrošnja"} />
        <Stat naslov="Kupljeno ukupno" vrijednost={fmtKrediti(kupljeno)} mali={firma ? "Zajednički novčanik firme" : undefined} />
      </div>
      {poruka && <Poruka tip="uspjeh"><TX>{poruka}</TX></Poruka>}

      <Kartica naslov="Kupi kredite">
        <p className="m-0 text-[15px] text-muted">
          <T>Kreditima plaćate izdvajanje oglasa, paket firme i ostale usluge Kvadratora. Uz veće pakete dobijate bonus kredite.</T>
          {firma && <> <T>Krediti su zajednički za cijelu firmu: troše ih svi članovi tima koji smiju izdvajati oglase.</T></>}
        </p>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {PAKETI_KREDITA.map((p) => (
            <div key={p.id} className={`relative flex flex-col gap-2 border p-5 ${p.istaknut ? "border-navy bg-ice" : "border-sky bg-white"}`}>
              {p.istaknut && <span className="absolute -top-3 left-5 bg-sun px-2 py-0.5 text-[12px] font-bold text-navy"><T>Najpopularniji</T></span>}
              <span className="h-display flex items-center gap-2 text-[24px] leading-none">
                <Novcic size={24} />
                <TX>{p.krediti}</TX>
              </span>
              <span className="text-[14px] text-muted"><T>kredita</T></span>
              {p.bonus > 0 ? <span className="self-start bg-[#eef8f2] px-2 py-0.5 text-[13px] font-bold text-[#1e5e3a]">+ {p.bonus} bonus</span> : <span className="h-[24px]" />}
              <span className="text-[18px] font-bold">{p.cijena.toLocaleString("de-DE")} KM</span>
              <button type="button" disabled={!kupuje} className="btn-primary mt-1 min-h-11 px-4 text-[15px] disabled:opacity-40" onClick={() => setKupuj(p.id)}>
                <T>Kupi</T>
              </button>
            </div>
          ))}
        </div>
        {!kupuje && (
          <p className="m-0 flex items-center gap-2 text-[14px] text-muted">
            <Brava /> Kredite kupuje vlasnik firme. Vi ih trošite na izdvajanje svojih oglasa.
          </p>
        )}
      </Kartica>

      <div>
        <Kartica naslov="Kako rade krediti">
          <ul className="m-0 flex flex-col gap-2 pl-5 text-[15px] text-ink">
            <li><T>Kupite paket kredita jednom, trošite ih kad vam zatreba.</T></li>
            <li><T>Krediti ne ističu dok je nalog aktivan.</T></li>
            <li><T>Svaka uplata i potrošnja vidi se u historiji ispod, s datumom i članom tima.</T></li>
            <li><T>Za veće iznose i fakturu na firmu javite se na prodaja@kvadrator.ba.</T></li>
          </ul>
        </Kartica>
      </div>

      <Kartica>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="h-display m-0 text-[20px] leading-tight md:text-[22px]"><TX>{kupuje ? "Historija transakcija" : "Moje transakcije"}</TX></h2>
          {sve.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="kr-vrsta" className="text-sm font-bold">
                <T>Vrsta</T>
              </label>
              <select id="kr-vrsta" className={selectCls} value={vrsta} onChange={(e) => setVrsta(e.target.value)}>
                <option value="">{tj("Sve transakcije")}</option>
                {Object.entries(VRSTE_TRANSAKCIJA).map(([v, n]) => (
                  <option key={v} value={v}>
                    {tj(String(n))}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        {lista.length === 0 ? (
          <p className="m-0 text-muted"><TX>{sve.length ? "Nema transakcija ove vrste." : "Još nema transakcija."}</TX></p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-[14px]">
              <thead>
                <tr>
                  {["Datum", "Opis", firma ? "Član tima" : null, "Iznos"].filter(Boolean).map((h) => (
                    <th key={h} className={`border-b border-sky px-3 py-2.5 text-[13px] font-bold uppercase tracking-wide text-muted ${h === "Iznos" ? "text-right" : "text-left"}`}>
                      <TX>{h}</TX>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lista.map((t) => (
                  <tr key={t.id}>
                    <td className="whitespace-nowrap border-b border-line-soft px-3 py-2.5 align-top"><TX>{fmtDatum(t.datum)}</TX></td>
                    <td className="border-b border-line-soft px-3 py-2.5 align-top">
                      <span className="block font-bold"><TX>{VRSTE_TRANSAKCIJA[t.vrsta]}</TX></span>
                      <span className="block text-[13px] text-muted"><TX>{t.opis}</TX></span>
                    </td>
                    {firma && <td className="border-b border-line-soft px-3 py-2.5 align-top">{imena.get(t.korisnikId) ?? "Kvadrator"}</td>}
                    <td className={`whitespace-nowrap border-b border-line-soft px-3 py-2.5 text-right align-top font-bold tabular-nums ${t.iznos > 0 ? "text-[#1e5e3a]" : "text-[#8e2a1f]"}`}>
                      {t.iznos > 0 ? "+" : "−"}
                      {fmtKrediti(Math.abs(t.iznos))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Kartica>
    </div>
  );
}
