"use client";

import Link from "next/link";
import { Footer2 } from "@/components/home2/Sections";
import { Header2 } from "@/components/home2/Header2";
import { OglasView2 } from "@/components/oglas2/OglasView2";
import { useNalog } from "@/lib/auth/useNalog";
import type { Market } from "@/lib/i18n";
import { postaviJavnoZavrsen } from "@/lib/auth/demo";
import { smijeUredjivatiOglase } from "@/lib/korisnici";
import { jeJavan, oglasIzDemo, oglasIzJedinice, oznakaZavrsenog, vidiArhivu } from "./oglasDemo";
import { nadjiJedinicu } from "@/lib/jediniceOglasnik";
import { uOglasniku } from "@/lib/jedinice";
import { btnMalo } from "./ui";
import { datumObjave, fmtCijena, fmtDatum, fmtPct, historijaCijena, nazivProdaje, rastaviCijenu, VRSTE, Znacka } from "./Zavrseni";

import { T, TX } from "@/components/T";
import { useTr } from "@/lib/useTrziste";
const DAN = 86_400_000;

function Okvir({ m, children }: { m: Market; children: React.ReactNode }) {
  return (
    <div className="bg-white text-navy">
      <Header2 />
      <main className="mx-auto flex min-h-[50vh] max-w-[760px] flex-col items-start gap-4 px-4 py-14 md:px-8 md:py-20">{children}</main>
      <Footer2 m={m} />
    </div>
  );
}

function NijeDostupan({ m, arhiva }: { m: Market; arhiva?: string }) {
  return (
    <Okvir m={m}>
      <h1 className="h-display m-0 text-[28px] md:text-[36px]"><T>Oglas više nije dostupan</T></h1>
      <p className="m-0 text-[17px] text-ink"><T>Ovaj oglas je prodan, iznajmljen ili uklonjen s Kvadratora. Pogledajte slične nekretnine u ponudi.</T></p>
      <div className="flex flex-wrap gap-2.5">
        <Link href="/oglasi" className="btn-primary h-[52px] px-8 text-base">
          <T>Pretraži oglase</T>
        </Link>
        {arhiva && (
          <Link href={arhiva} className="h-display flex h-[52px] items-center border border-sky bg-white px-6 text-base no-underline">
            <T>Otvori u arhivi (samo za vas)</T>
          </Link>
        )}
      </div>
    </Okvir>
  );
}

/**
 * Javna stranica oglasa objavljenog u profilu. Dok je oglas aktivan prikazuje se kao svaki drugi oglas;
 * kad se proda, završi ili obriše, javni link prestaje raditi, a prodavac oglas vidi u arhivi.
 */
export function JavniDemoOglas({ id, m }: { id: string; m: Market }) {
  const s = useNalog();
  if (!s) return <div className="min-h-screen bg-sand" />;
  // jedinica projekta novogradnje: oglas dok je slobodna
  if (id.startsWith("j-")) {
    const x = nadjiJedinicu(s.baza, id);
    return x && uOglasniku(x.j) ? <OglasView2 oglas={oglasIzJedinice(x, s.baza)} m={m} /> : <NijeDostupan m={m} />;
  }
  const o = s.baza.oglasi.find((x) => x.id === id);
  if (!o || !jeJavan(o)) return <NijeDostupan m={m} arhiva={o && vidiArhivu(s.korisnik, o) ? `/alati/oglas/${o.id}` : undefined} />;
  return <OglasView2 oglas={oglasIzDemo(o, s.baza)} m={m} oznaka={oznakaZavrsenog(o)} />;
}

function Podatak({ naslov, vrijednost, mali }: { naslov: string; vrijednost: string; mali?: string }) {
  return (
    <div className="flex min-w-[150px] flex-1 flex-col gap-0.5 bg-white px-4 py-3">
      <span className="text-[13px] text-muted"><TX>{naslov}</TX></span>
      <span className="h-display text-[18px] leading-tight"><TX>{vrijednost}</TX></span>
      {mali && <span className="text-[13px] text-muted"><TX>{mali}</TX></span>}
    </div>
  );
}

/** Interni pregled oglasa (i završenog): vidi ga samo prodavac, odnosno njegova firma, i Kvadrator. */
export function ArhivaOglasa({ id, m }: { id: string; m: Market }) {
  const tj = useTr();
  const s = useNalog();
  if (!s) return <div className="min-h-screen bg-sand" />;
  const k = s.korisnik;
  if (!k)
    return (
      <Okvir m={m}>
        <h1 className="h-display m-0 text-[28px] md:text-[36px]"><T>Prijavite se</T></h1>
        <p className="m-0 text-[17px] text-ink"><T>Arhiva oglasa dostupna je samo prodavcu, nakon prijave.</T></p>
        <Link href="/prijava" className="btn-primary h-[52px] px-8 text-base">
          <T>Prijava</T>
        </Link>
      </Okvir>
    );
  const o = s.baza.oglasi.find((x) => x.id === id);
  if (!o || !vidiArhivu(k, o))
    return (
      <Okvir m={m}>
        <h1 className="h-display m-0 text-[28px] md:text-[36px]"><T>Oglas nije pronađen</T></h1>
        <p className="m-0 text-[17px] text-ink"><T>Oglas ne postoji ili nemate pristup njegovoj arhivi.</T></p>
        <Link href="/alati" className="btn-primary h-[52px] px-8 text-base">
          <T>Alati</T>
        </Link>
      </Okvir>
    );

  const z = o.zavrsen;
  const javan = !!z && jeJavan(o);
  const uredjuje = smijeUredjivatiOglase(k.sifra);
  const c = rastaviCijenu(o.cijena);
  const h = historijaCijena(o);
  const objavljena = rastaviCijenu(h[0].cijena).iznos;
  const ime = (kid?: string | null) => s.baza.korisnici.find((x) => x.id === kid)?.ime;
  const dana = z ? Math.max(0, Math.round((new Date(z.datum).getTime() - new Date(datumObjave(o)).getTime()) / DAN)) : null;

  const traka = (
    <section aria-label={tj("Arhiva oglasa")} className="border-b border-[#e8dcc0] bg-[#fdf9ef]">
      <div className="flex max-w-[1320px] flex-col gap-4 px-4 py-5 md:px-8 md:py-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href={z ? "/alati?tab=zavrseni" : "/alati"} className="text-[15px] font-bold text-blue no-underline">
            ← {z ? "Historijski podaci" : "Alati"}
          </Link>
          <span className="flex items-center gap-2 border border-[#c9a659] bg-white px-2.5 py-1 text-[13px] text-ink">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            <TX>{!z ? "Interni pregled oglasa" : javan ? `Javno dostupan s oznakom „${oznakaZavrsenog(o)}”` : "Arhiva: javni link je ugašen, oglas vidite samo vi i Kvadrator"}</TX>
          </span>
          {jeJavan(o) && (
            <Link href={`/oglas/${o.id}`} className="text-[15px] text-blue">
              <T>Javna stranica oglasa</T>
            </Link>
          )}
          {z?.vrsta === "prodano" && uredjuje && (
            <button type="button" className={`${btnMalo} ml-auto`} onClick={() => postaviJavnoZavrsen(o.id, !javan)}>
              <TX>{javan ? "Sakrij sa sajta" : `Prikaži javno s oznakom „${nazivProdaje(o)}”`}</TX>
            </button>
          )}
        </div>
        {z && (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <Znacka v={z.vrsta} najam={c.najam} />
              <span className="text-[15px] text-ink">
                {z.vrsta === "prodano" ? nazivProdaje(o) : VRSTE[z.vrsta]} {fmtDatum(z.datum)}
                {ime(z.korisnikId) && `, zatvorio ${ime(z.korisnikId)}`}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Podatak naslov="Objavljena cijena" vrijednost={fmtCijena(objavljena, c.valuta, c.sufiks)} mali={`objavljeno ${fmtDatum(datumObjave(o))}`} />
              {h.length > 1 && <Podatak naslov="Zadnja cijena" vrijednost={o.cijena} mali={`${h.length - 1}× promijenjena`} />}
              {z.vrsta === "prodano" && z.realizovanaCijena ? (
                <Podatak
                  naslov={c.najam ? "Ugovorena cijena" : "Realizovana cijena"}
                  vrijednost={fmtCijena(z.realizovanaCijena, z.valuta ?? c.valuta, c.sufiks)}
                  mali={objavljena ? `${fmtPct((z.realizovanaCijena - objavljena) / objavljena)} od objavljene` : undefined}
                />
              ) : (
                <Podatak naslov="Razlog" vrijednost={z.razlog ?? "—"} />
              )}
              <Podatak naslov="Trajanje oglasa" vrijednost={`${dana} dana`} mali="od objave do zaključenja" />
            </div>
            {(z.kupac || z.placanje || z.izvorKupca || z.agentId || z.napomena) && (
              <dl className="m-0 grid gap-x-6 gap-y-1 text-[14px] sm:grid-cols-2">
                {[
                  [c.najam ? "Zakupac" : "Kupac", z.kupac],
                  [c.najam ? "Trajanje najma" : "Način plaćanja", z.placanje],
                  ["Izvor kupca", z.izvorKupca],
                  ["Zaključio", ime(z.agentId)],
                  ["Napomena", z.napomena],
                ]
                  .filter(([, v]) => v)
                  .map(([dt, dd]) => (
                    <div key={dt} className="flex gap-2">
                      <dt className="text-muted">{dt}:</dt>
                      <dd className="m-0 font-bold text-ink"><TX>{dd}</TX></dd>
                    </div>
                  ))}
              </dl>
            )}
          </>
        )}
      </div>
    </section>
  );

  return <OglasView2 oglas={oglasIzDemo(o, s.baza)} m={m} traka={traka} arhiva={!!z} oznaka={oznakaZavrsenog(o)} />;
}
