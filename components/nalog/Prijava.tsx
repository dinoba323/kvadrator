"use client";

import Link from "next/link";
import { useState } from "react";
import { prijava, prijavaDemo } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { jeInterni, nazivTipa } from "@/lib/korisnici";
import { DrustvenaPrijava } from "./Drustvena";
import { useNakonPrijave } from "./pocetna";
import { DemoNapomena, Kartica, Polje, Poruka, btnMalo } from "./ui";


import { T, TX } from "@/components/T";
export function PrijavaForma() {
  const nakonPrijave = useNakonPrijave();
  const [greska, setGreska] = useState("");
  const [salje, setSalje] = useState(false);

  async function posalji(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSalje(true);
    const r = await prijava(String(f.get("email")), String(f.get("lozinka")));
    setSalje(false);
    if (!r.ok) return setGreska(r.greska);
    nakonPrijave();
  }

  return (
    <Kartica naslov="Prijava">
      <form onSubmit={posalji} className="flex flex-col gap-3">
        <Polje label="Email" id="p-email" name="email" type="email" required autoComplete="email" />
        <Polje label="Lozinka" id="p-lozinka" name="lozinka" type="password" required autoComplete="current-password" />
        <Link href="/zaboravljena-lozinka" className="self-end text-[14px]">
          <T>Zaboravljena lozinka?</T>
        </Link>
        {greska && <Poruka><TX>{greska}</TX></Poruka>}
        <button type="submit" disabled={salje} className="btn-primary h-[52px] text-base disabled:opacity-60">
          <TX>{salje ? "Prijava…" : "Prijavi se"}</TX>
        </button>
      </form>
      <div className="flex items-center gap-3 text-[13px] text-muted" aria-hidden="true">
        <span className="h-px flex-1 bg-sky" />
        <T>ili</T>
        <span className="h-px flex-1 bg-sky" />
      </div>
      <DrustvenaPrijava />
      <p className="m-0 text-center text-[15px]">
        <T>Nemate nalog?</T> <Link href="/registracija"><T>Registrujte se</T></Link>
      </p>
    </Kartica>
  );
}

/** Brza prijava na demo naloge, po jedan za svaki tip korisnika iz tabele. */
export function DemoNalozi() {
  const nakonPrijave = useNakonPrijave();
  const s = useNalog();
  if (!s) return null;
  const demo = s.baza.korisnici.filter((k) => k.demo);
  const grupe: [string, typeof demo][] = [
    ["Vanjski korisnici", demo.filter((k) => !jeInterni(k.sifra))],
    ["Interni (Kvadrator)", demo.filter((k) => jeInterni(k.sifra))],
  ];
  return (
    <Kartica naslov="Demo nalozi">
      <DemoNapomena><T>Prijavite se jednim klikom kao bilo koji tip korisnika i pogledajte koje su mu opcije dostupne. Podaci se čuvaju samo u ovom pregledniku.</T></DemoNapomena>
      {grupe.map(([naslov, lista]) => (
        <div key={naslov} className="flex flex-col">
          <h3 className="m-0 mb-1 text-[13px] font-bold uppercase tracking-wide text-muted"><TX>{naslov}</TX></h3>
          <ul className="m-0 list-none p-0">
            {lista.map((k) => (
              <li key={k.id} className="flex items-center gap-3 border-b border-line-soft py-2">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px]"><TX>{nazivTipa(k.sifra)}</TX></span>
                  <span className="block truncate text-[13px] text-muted">
                    <TX>{k.ime}</TX>
                  </span>
                </span>
                <button
                  type="button"
                  className={btnMalo}
                  disabled={k.blokiran}
                  onClick={() => {
                    const r = prijavaDemo(k.id);
                    if (r.ok) nakonPrijave();
                  }}
                >
                  <TX>{k.blokiran ? "Blokiran" : "Prijavi se"}</TX>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Kartica>
  );
}
