"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { StanCard } from "@/components/stanovi/StanCard";
import { idSpremljenog, ukloniSpremljeno, type SpremljeniOglas } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { useSpremljeni } from "./spremanje";
import { Kartica, NaslovStranice, Ucitavanje, btnSek, selectCls } from "./ui";

import { T, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
const SORT = [
  ["novi", "Najnovije spremljeni"],
  ["stari", "Najstarije spremljeni"],
  ["cijena-rast", "Cijena: od najniže"],
  ["cijena-pad", "Cijena: od najviše"],
  ["m2-pad", "Površina: od najveće"],
  ["m2-rast", "Površina: od najmanje"],
  ["naziv", "Naziv (A–Ž)"],
  ["lokacija", "Lokacija (A–Ž)"],
] as const;
type Sort = (typeof SORT)[number][0];

/** Cijena kao broj za filter i sortiranje ("289.000 KM" → 289000, "1.800 KM/mj." → 1800); "Na upit" nema broj. */
const cijenaBroj = (p: string) => {
  const d = p.match(/\d[\d.,\s]*/)?.[0].replace(/[.\s]/g, "").replace(",", ".");
  return d ? Number(d) : null;
};
const grad = (loc: string) => loc.split(",")[0].trim();
const jedinstveno = (a: string[]) => [...new Set(a.filter(Boolean))].sort((x, y) => x.localeCompare(y, "bs"));
const fmtDatum = (iso: string) => new Date(iso).toLocaleDateString("de-DE");

type Filteri = { q: string; kategorija: string; vrsta: string; grad: string; od: string; do: string };
const PRAZNO: Filteri = { q: "", kategorija: "", vrsta: "", grad: "", od: "", do: "" };

function filtriraj(lista: SpremljeniOglas[], f: Filteri, sort: Sort) {
  const q = f.q.trim().toLowerCase();
  const od = f.od ? Number(f.od) : null;
  const doC = f.do ? Number(f.do) : null;
  const out = lista.filter((o) => {
    if (q && !`${o.title} ${o.loc}`.toLowerCase().includes(q)) return false;
    if (f.kategorija && o.kategorija !== f.kategorija) return false;
    if (f.vrsta && o.vrsta !== f.vrsta) return false;
    if (f.grad && grad(o.loc) !== f.grad) return false;
    if (od !== null || doC !== null) {
      const c = cijenaBroj(o.price);
      if (c === null || (od !== null && c < od) || (doC !== null && c > doC)) return false;
    }
    return true;
  });
  // oglasi bez cijene ("Na upit") idu na kraj kod sortiranja po cijeni
  const cij = (o: SpremljeniOglas, pad: boolean) => cijenaBroj(o.price) ?? (pad ? -Infinity : Infinity);
  const cmp: Record<Sort, (a: SpremljeniOglas, b: SpremljeniOglas) => number> = {
    novi: (a, b) => b.spremljen.localeCompare(a.spremljen),
    stari: (a, b) => a.spremljen.localeCompare(b.spremljen),
    "cijena-rast": (a, b) => cij(a, false) - cij(b, false),
    "cijena-pad": (a, b) => cij(b, true) - cij(a, true),
    "m2-pad": (a, b) => b.m2 - a.m2,
    "m2-rast": (a, b) => a.m2 - b.m2,
    naziv: (a, b) => a.title.localeCompare(b.title, "bs"),
    lokacija: (a, b) => a.loc.localeCompare(b.loc, "bs"),
  };
  return out.sort(cmp[sort]);
}

function Izbor({ id, label, value, onChange, prazno, opcije }: { id: string; label: string; value: string; onChange: (v: string) => void; prazno: string; opcije: string[] }) {
  const tj = useTr();
  return (
    <div className="flex min-w-[150px] flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold">
        <TX>{label}</TX>
      </label>
      <select id={id} className={selectCls} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{tj(String(prazno))}</option>
        {opcije.map((o) => (
          <option key={o} value={o}>
            {tj(String(o))}
          </option>
        ))}
      </select>
    </div>
  );
}

/** Stranica "Spremljeni oglasi": oglasi spremljeni srcem, s filterima (pretraga, vrsta nekretnine, tip oglasa, lokacija, cijena) i sortiranjem. */
export function Spremljeni() {
  const tj = useTr();
  const s = useNalog();
  const { k, lista } = useSpremljeni();
  const [f, setF] = useState<Filteri>(PRAZNO);
  const [sort, setSort] = useState<Sort>("novi");
  const prikaz = useMemo(() => filtriraj(lista, f, sort), [lista, f, sort]);
  const postavi = (p: Partial<Filteri>) => setF((x) => ({ ...x, ...p }));
  const aktivni = Object.values(f).some(Boolean);

  if (!s) return <Ucitavanje />;
  if (!k)
    return (
      <>
        <NaslovStranice naslov="Spremljeni oglasi" />
        <div className="max-w-[560px] px-4 md:px-8">
          <Kartica naslov="Prijavite se">
            <p className="m-0 text-[15px] text-muted"><T>Spremljeni oglasi se čuvaju na vašem nalogu. Prijavite se da biste ih vidjeli.</T></p>
            <Link href="/prijava" className="btn-primary h-[52px] self-start px-8 text-base">
              <T>Prijava</T>
            </Link>
          </Kartica>
        </div>
      </>
    );

  return (
    <>
      <NaslovStranice naslov="Spremljeni oglasi" opis={lista.length ? `${lista.length} ${lista.length % 10 === 1 && lista.length % 100 !== 11 ? "spremljen oglas" : "spremljenih oglasa"}` : "Oglasi koje spremite srcem pojavljuju se ovdje."} />
      <div className="flex max-w-[1920px] flex-col gap-5 px-4 md:px-8">
        {lista.length === 0 ? (
          <Kartica naslov="Još nemate spremljenih oglasa">
            <p className="m-0 text-[15px] text-muted"><T>Kliknite srce na kartici ili dugme „Spremi oglas“ na stranici oglasa i oglas će se pojaviti ovdje.</T></p>
            <div className="flex flex-wrap gap-2">
              <Link href="/stanovi" className="btn-primary h-11 px-6 text-[15px]">
                <T>Pregledaj stanove</T>
              </Link>
              <Link href="/kuce" className={`${btnSek} h-11 px-6`}>
                <T>Kuće</T>
              </Link>
              <Link href="/luksuzne-nekretnine" className={`${btnSek} h-11 px-6`}>
                <T>Luksuzne nekretnine</T>
              </Link>
            </div>
          </Kartica>
        ) : (
          <>
            <section aria-label={tj("Filteri i sortiranje")} className="flex flex-col gap-3 border border-sky bg-ice p-4">
              <div className="flex flex-wrap items-end gap-3">
                <div className="flex min-w-[220px] flex-[2] flex-col gap-1.5">
                  <label htmlFor="sp-q" className="text-sm font-bold">
                    <T>Pretraga</T>
                  </label>
                  <input id="sp-q" type="search" className="field h-11 px-3" placeholder={tj("Naslov ili lokacija")} value={f.q} onChange={(e) => postavi({ q: e.target.value })} />
                </div>
                <Izbor id="sp-kat" label="Vrsta nekretnine" value={f.kategorija} onChange={(v) => postavi({ kategorija: v })} prazno="Sve" opcije={jedinstveno(lista.map((o) => o.kategorija))} />
                <Izbor id="sp-vrsta" label="Tip oglasa" value={f.vrsta} onChange={(v) => postavi({ vrsta: v })} prazno="Svi" opcije={jedinstveno(lista.map((o) => o.vrsta))} />
                <Izbor id="sp-grad" label="Lokacija" value={f.grad} onChange={(v) => postavi({ grad: v })} prazno="Sve lokacije" opcije={jedinstveno(lista.map((o) => grad(o.loc)))} />
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm font-bold" id="sp-cijena">
                    <T>Cijena</T>
                  </span>
                  <div className="flex items-center gap-1.5" role="group" aria-labelledby="sp-cijena">
                    <input type="number" min={0} inputMode="numeric" aria-label={tj("Cijena od")} placeholder={tj("od")} className="field h-11 w-[110px] px-3" value={f.od} onChange={(e) => postavi({ od: e.target.value })} />
                    <span aria-hidden="true">–</span>
                    <input type="number" min={0} inputMode="numeric" aria-label={tj("Cijena do")} placeholder={tj("do")} className="field h-11 w-[110px] px-3" value={f.do} onChange={(e) => postavi({ do: e.target.value })} />
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sky pt-3">
                <p className="m-0 text-[15px]" role="status">
                  <T>Prikazano</T> <b><TX>{prikaz.length}</TX></b> od {lista.length}
                  {aktivni && (
                    <button type="button" onClick={() => setF(PRAZNO)} className="ml-3 border-0 bg-transparent p-0 text-[15px] text-navy underline">
                      <T>Poništi filtere</T>
                    </button>
                  )}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 text-sm font-bold">
                    <T>Sortiraj</T>
                    <select className={`${selectCls} font-normal`} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                      {SORT.map(([v, t]) => (
                        <option key={v} value={v}>
                          {tj(String(t))}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    className={`${btnSek} h-11 px-4`}
                    onClick={() => {
                      const n = prikaz.length;
                      if (n && confirm(`Ukloniti ${n === lista.length ? "sve spremljene oglase" : `${n} prikazanih oglasa`} iz spremljenih?`)) ukloniSpremljeno(k.id, prikaz.map(idSpremljenog));
                    }}
                    disabled={!prikaz.length}
                  >
                    <TX>{aktivni ? "Ukloni prikazane" : "Ukloni sve"}</TX>
                  </button>
                </div>
              </div>
            </section>

            {prikaz.length ? (
              <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 md:gap-6 xl:grid-cols-3 2xl:grid-cols-4">
                {prikaz.map((o) => (
                  <li key={idSpremljenog(o)} className="flex flex-col gap-1.5">
                    <StanCard x={o} kategorija={o.kategorija} />
                    <span className="text-[13px] text-muted">
                      {o.kategorija} · spremljeno {fmtDatum(o.spremljen)}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <Kartica naslov="Nema oglasa za izabrane filtere">
                <button type="button" onClick={() => setF(PRAZNO)} className={`${btnSek} h-11 self-start px-6`}>
                  <T>Poništi filtere</T>
                </button>
              </Kartica>
            )}
          </>
        )}
      </div>
    </>
  );
}
