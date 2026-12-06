"use client";

import Link from "next/link";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { projektiFirme } from "@/lib/auth/demo";
import { useNalog } from "@/lib/auth/useNalog";
import { localize } from "@/lib/i18n";
import { putanjaInvestitora, vrstaInvestitora, zavrsen, type Investitor, type ProjekatInvestitora, type Referenca, type VrstaProjekata } from "@/lib/investitori";
import { fmtCijena, uOglasniku, type Jedinica } from "@/lib/jedinice";
import { putanjaModela, putanjaTipa } from "@/lib/tipoviKuca";
import { useTrziste } from "@/lib/useTrziste";

/**
 * Projekti investitora: za investitora povezanog s firmom, u pregledniku projekti iz Alata → Projekti
 * (demo baza), prevedeni i prilagođeni zemlji kao ostali podaci; na serveru i bez firme projekti iz lib/investitori.ts.
 */
function useProjekti(inv: Investitor): ProjekatInvestitora[] {
  const s = useNalog();
  const m = useTrziste();
  if (!s || !inv.firmaId) return inv.projekti;
  return localize(
    m,
    projektiFirme(s.baza, inv.firmaId).map((p) => ({ ...p, slug: p.id })),
  );
}

/**
 * Tekstovi stranice za investitora u novogradnji i za proizvođača montažnih kuća (ista stranica, projekti su tipovi
 * kuća). Prevode se kao i ostali tekstovi (lib/jezikStraniInvestitor.ts).
 */
const RIJECI = {
  novogradnja: {
    uloga: "Investitor",
    izdvojeni: "Izdvojeni projekat",
    broj: "Stanova",
    pogledaj: "Pogledaj stanove",
    pogledajHref: "/novogradnja",
    aktuelni: "Aktuelni projekti",
    aktuelniOpis: "Projekti u pripremi i izgradnji, sa stanovima u prodaji.",
    zavrseni: "Završeni projekti",
    zavrseniOpis: "Useljene zgrade; u nekima su još stanovi u ponudi.",
  },
  montazne: {
    uloga: "Proizvođač montažnih kuća",
    izdvojeni: "Izdvojeni tip kuće",
    broj: "Modela",
    pogledaj: "Pogledaj tip kuće",
    pogledajHref: "/kuce",
    aktuelni: "Tipovi kuća",
    aktuelniOpis: "Tipovi kuća u ponudi i uskoro u ponudi, s modelima i cijenama ključ u ruke.",
    zavrseni: "Povučeni iz ponude",
    zavrseniOpis: "Tipovi kuća koji se više ne proizvode.",
  },
} as const;

/** 1 stan, 2–4 stana, 5 i više stanova (11–14 stanova). */
function stanova(n: number) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "stan";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "stana";
  return "stanova";
}

/** Naljepnica na fotografiji (status, "3D prikaz", "Izdvojeni projekat"). */
export function Oznaka({ children, boja = "navy" }: { children: React.ReactNode; boja?: "navy" | "zlatna" | "bijela" }) {
  const stil = { navy: "bg-navy text-white", zlatna: "bg-[#c9a659] text-white", bijela: "bg-white text-navy" }[boja];
  return <span className={`inline-block px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide ${stil}`}>{children}</span>;
}

/** Traka prodanih stanova. */
function Prodano({ posto, svijetla = false }: { posto: number; svijetla?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <div className={`flex justify-between text-[13px] ${svijetla ? "text-white" : "text-muted"}`}>
        <span><T>Prodano</T></span>
        <span className="font-bold">{posto}%</span>
      </div>
      <div className={`h-1.5 w-full overflow-hidden ${svijetla ? "bg-white/25" : "bg-sky"}`}>
        <div className={`h-full ${svijetla ? "bg-[#c9a659]" : "bg-blue"}`} style={{ width: `${posto}%` }} />
      </div>
    </div>
  );
}

/** Naslov rubrike: kvadratić i naslov, kao naslovi stranica na sajtu, s brojem stavki. */
export function NaslovRubrike({ id, naslov, podnaslov, broj }: { id: string; naslov: string; podnaslov: string; broj?: number }) {
  return (
    <div className="flex flex-col gap-1">
      <h2 id={id} className="h-display m-0 flex items-center gap-3 text-[24px] leading-[1.15] md:text-[32px]">
        <span aria-hidden="true" className="h-2.5 w-2.5 flex-none bg-current md:h-3 md:w-3" />
        <T>{naslov}</T>
        {broj !== undefined && <span className="text-[15px] font-normal text-muted md:text-[18px]">({broj})</span>}
      </h2>
      <p className="m-0 text-[15px] text-muted md:text-[17px]"><T>{podnaslov}</T></p>
    </div>
  );
}

/**
 * Izdvojeni projekat preko većeg dijela ekrana: glavna fotografija ili 3D prikaz, naziv, ključni podaci i radnje.
 * Služi za promociju jednog projekta investitora.
 */
function IzdvojeniProjekat({ p, investitor, vrsta, href }: { p: ProjekatInvestitora; investitor: string; vrsta: VrstaProjekata; /** stranica tipa kuće */ href?: string }) {
  const R = RIJECI[vrsta];
  const podaci: [string, React.ReactNode][] = [
    ["Rok", <TX key="r">{p.rok}</TX>],
    [R.broj, p.stanova],
    ["Površine", p.povrsine],
    ["Cijena od", p.cijenaOd],
  ];
  return (
    <section aria-labelledby="izdvojeni-projekat" className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-navy text-white md:h-[min(78vh,780px)] md:min-h-[600px]">
      <div className="absolute inset-0 -z-10">
        <Photo k={p.photo} alt={p.naziv} />
      </div>
      {/* zatamnjenje: odozdo za tekst, slijeva na računaru */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,24,48,0.92)_0%,rgba(0,24,48,0.55)_45%,rgba(0,24,48,0.1)_75%)] md:bg-[linear-gradient(to_right,rgba(0,24,48,0.9)_0%,rgba(0,24,48,0.6)_40%,rgba(0,24,48,0)_70%)]" />
      <div className="absolute left-4 top-4 flex flex-wrap gap-2 md:left-8 md:top-6">
        <Oznaka boja="zlatna"><T>{R.izdvojeni}</T></Oznaka>
        {p.render && <Oznaka boja="bijela"><T>3D prikaz</T></Oznaka>}
      </div>
      <div className="flex w-full max-w-[720px] flex-col gap-4 px-4 pb-6 pt-24 md:gap-5 md:px-8 md:pb-12">
        <div className="flex flex-col gap-1.5">
          <span className="text-[14px] text-white/85 md:text-[16px]">
            <TX>{investitor}</TX> · <TX>{p.status}</TX>
          </span>
          <h2 id="izdvojeni-projekat" className="h-display m-0 text-[34px] leading-[1.05] md:text-[60px]">
            <TX>{p.naziv}</TX>
          </h2>
          <span className="text-[16px] md:text-[19px]"><TX>{p.lokacija}</TX></span>
        </div>
        <p className="m-0 max-w-[560px] text-[15px] leading-relaxed text-white/90 md:text-[17px]"><TX>{p.opis}</TX></p>
        <dl className="m-0 grid grid-cols-2 gap-px bg-white/20 sm:grid-cols-4">
          {podaci.map(([dt, dd]) => (
            <div key={dt} className="flex flex-col gap-0.5 bg-[rgba(0,24,48,0.55)] px-3 py-2.5">
              <dt className="text-[12px] uppercase tracking-wide text-white/75"><T>{dt}</T></dt>
              <dd className="m-0 text-[16px] font-bold md:text-[18px]">{dd}</dd>
            </div>
          ))}
        </dl>
        {vrsta === "novogradnja" && (
          <div className="max-w-[420px]">
            <Prodano posto={p.prodano} svijetla />
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          <Link href={href ?? R.pogledajHref} className="inline-flex min-h-12 items-center bg-[#c9a659] px-6 text-[15px] font-bold text-white no-underline hover:bg-[#b8964a]">
            <T>{R.pogledaj}</T>
          </Link>
          <a href="#kontakt" className="inline-flex min-h-12 items-center border border-white px-6 text-[15px] text-white no-underline hover:bg-white/10">
            <T>Pošalji upit</T>
          </a>
        </div>
      </div>
    </section>
  );
}

/** Kartica projekta u mreži (aktuelni i završeni). */
function ProjekatKartica({ p, vrsta, proizvodjac }: { p: ProjekatInvestitora & { jedinice?: Jedinica[] }; vrsta: VrstaProjekata; /** slug proizvođača: tip kuće i modeli vode na svoje stranice */ proizvodjac?: string }) {
  const gotov = zavrsen(p);
  const mk = vrsta === "montazne";
  // modeli tipa kuće u ponudi (slobodne jedinice), s vezom na oglas
  const modeli = mk ? (p.jedinice ?? []).filter(uOglasniku) : [];
  return (
    <article className={`${mk && proizvodjac ? "relative hover:border-navy" : ""} flex flex-col overflow-hidden border border-sky bg-white text-navy`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Photo k={p.photo} alt={p.naziv} />
        <div className="absolute left-0 top-0 flex gap-px">
          <Oznaka><TX>{p.status}</TX></Oznaka>
          {p.render && <Oznaka boja="bijela"><T>3D prikaz</T></Oznaka>}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex flex-col gap-0.5">
          <h3 className="h-display m-0 text-[18px] leading-tight">
            {mk && proizvodjac ? (
              <Link href={putanjaTipa(proizvodjac, p)} className="text-navy no-underline after:absolute after:inset-0 hover:underline">
                <TX>{p.naziv}</TX>
              </Link>
            ) : (
              <TX>{p.naziv}</TX>
            )}
          </h3>
          <span className="text-[14px] text-muted"><TX>{p.lokacija}</TX></span>
        </div>
        <p className="m-0 text-[14px] leading-snug text-ink"><TX>{p.opis}</TX></p>
        <ul className="m-0 flex list-none flex-wrap gap-x-3 gap-y-1 p-0 text-[13px] text-muted">
          <li>{mk ? <TF s="{n} modela" v={{ n: p.stanova }} /> : <TF s={`{n} ${stanova(p.stanova)}`} v={{ n: p.stanova }} />}</li>
          <li>{p.povrsine}</li>
          <li>{mk ? p.spratova === 1 ? <T>Prizemnica</T> : <TF s="{n} etaže" v={{ n: p.spratova }} /> : <TF s="{n} spratova" v={{ n: p.spratova }} />}</li>
        </ul>
        <span className="self-start bg-ice px-2.5 py-1 text-[13px] font-bold"><TX>{p.rok}</TX></span>
        <div className="mt-auto flex flex-col gap-2.5 pt-1">
          {mk ? (
            modeli.length > 0 && (
              <ul className="m-0 flex list-none flex-col gap-1 border-t border-line-soft p-0 pt-2 text-[14px]">
                {modeli.map((j) => (
                  <li key={j.id} className="flex items-baseline justify-between gap-2">
                    <Link href={proizvodjac ? putanjaModela(proizvodjac, p, j) : `/oglas/${j.id}`} className="relative z-[1] text-navy underline-offset-2 hover:underline">
                      <TX>{j.oznaka}</TX>
                    </Link>
                    <span className="text-muted">{fmtCijena(j)}</span>
                  </li>
                ))}
              </ul>
            )
          ) : gotov && p.prodano === 100 ? (
            <span className="text-[14px] font-bold text-[#1e5e3a]"><T>Rasprodano</T></span>
          ) : (
            <Prodano posto={p.prodano} />
          )}
          {p.cijenaOd && (
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13px] text-muted"><T>Cijena od</T></span>
              <span className="text-[17px] font-bold">{p.cijenaOd}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function ReferencaKartica({ r }: { r: Referenca }) {
  return (
    <li className="flex gap-3 border border-sky bg-white p-2.5 text-navy md:flex-col md:gap-0 md:p-0">
      <div className="relative h-[84px] w-[112px] flex-none overflow-hidden md:aspect-[16/10] md:h-auto md:w-full">
        <Photo k={r.photo} alt={r.naziv} />
      </div>
      <div className="flex min-w-0 flex-col gap-1 md:p-3.5">
        <span className="text-[12px] font-bold uppercase tracking-wide text-blue">
          {r.godina} · <TX>{r.vrsta}</TX>
        </span>
        <h3 className="h-display m-0 text-[16px] leading-tight"><TX>{r.naziv}</TX></h3>
        <span className="text-[13px] text-muted"><TX>{r.lokacija}</TX></span>
        <span className="text-[13px] text-muted">
          <T>Naručilac</T>: <TX>{r.narucilac}</TX>
        </span>
      </div>
    </li>
  );
}

/**
 * Stranica investitora u novogradnji: (po želji) izdvojeni projekat preko većeg dijela ekrana,
 * predstavljanje investitora s brojkama, aktuelni projekti, završeni projekti, reference i kontakt.
 */
export function InvestitorLanding({ inv }: { inv: Investitor }) {
  const vrsta = vrstaInvestitora(inv);
  const R = RIJECI[vrsta];
  const projekti = useProjekti(inv);
  const izdvojeni = projekti.find((p) => p.izdvojen && !zavrsen(p));
  const aktuelni = projekti.filter((p) => !zavrsen(p));
  const zavrseni = projekti.filter(zavrsen);
  const izgradjenih = zavrseni.reduce((s, p) => s + p.stanova, 0);
  const brojke: [number, string][] =
    vrsta === "montazne"
      ? [
          [aktuelni.length, "tipova kuća u ponudi"],
          [aktuelni.reduce((s, p) => s + p.stanova, 0), "modela kuća"],
          [inv.reference.length, "referentnih objekata"],
          [inv.osnovan, "godina osnivanja"],
        ]
      : [
          [aktuelni.length, "aktuelnih projekata"],
          [zavrseni.length, "završenih projekata"],
          [izgradjenih, "izgrađenih stanova"],
          [inv.osnovan, "godina osnivanja"],
        ];
  const mreza = "m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 md:gap-6 lg:grid-cols-3";
  return (
    <main className="pb-12 md:pb-16">
      {izdvojeni && <IzdvojeniProjekat p={izdvojeni} investitor={inv.naziv} vrsta={vrsta} href={vrsta === "montazne" ? putanjaTipa(inv.slug, izdvojeni) : undefined} />}

      {/* investitor: znak, naziv, opis i brojke, u zlatnom okviru na krem podlozi kao istaknuti dijelovi sajta */}
      <section aria-labelledby="investitor" className="px-4 pt-6 md:px-8 md:pt-10">
        <div className="flex flex-col gap-5 border border-[#c9a659] bg-[#fdf9ef] p-4 shadow-[0_2px_12px_rgba(201,166,89,0.18)] md:flex-row md:items-center md:gap-8 md:p-7">
          <div className="flex flex-col gap-3 md:flex-1">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-display flex h-16 w-16 flex-none items-center justify-center bg-navy text-[22px] text-white md:h-20 md:w-20 md:text-[28px]">
                {inv.inicijali}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-[13px] uppercase tracking-wide text-muted"><T>{R.uloga}</T></span>
                <h1 id="investitor" className="h-display m-0 text-[26px] leading-[1.1] text-navy md:text-[34px]"><TX>{inv.naziv}</TX></h1>
              </div>
            </div>
            {/* na računaru poravnat s nazivom (desno od znaka), na mobitelu preko cijele širine */}
            <p className="m-0 max-w-[620px] text-[15px] leading-snug text-ink md:pl-24"><TX>{inv.opis}</TX></p>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-px bg-[#e8dcc0] md:w-[440px] md:flex-none">
            {brojke.map(([n, opis]) => (
              <div key={opis} className="flex flex-col-reverse bg-[#fdf9ef] px-3 py-2.5">
                <dt className="mt-1 text-[13px] text-muted"><T>{opis}</T></dt>
                <dd className="h-display m-0 text-[26px] leading-none text-navy md:text-[30px]">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {aktuelni.length > 0 && (
        <section aria-labelledby="aktuelni" className="flex flex-col gap-4 px-4 pt-8 md:gap-6 md:px-8 md:pt-12">
          <NaslovRubrike id="aktuelni" naslov={R.aktuelni} podnaslov={R.aktuelniOpis} broj={aktuelni.length} />
          <ul className={mreza}>
            {aktuelni.map((p) => (
              <li key={p.slug} className="flex">
                <ProjekatKartica p={p} vrsta={vrsta} proizvodjac={vrsta === "montazne" ? inv.slug : undefined} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {zavrseni.length > 0 && (
        <section aria-labelledby="zavrseni" className="flex flex-col gap-4 px-4 pt-8 md:gap-6 md:px-8 md:pt-12">
          <NaslovRubrike id="zavrseni" naslov={R.zavrseni} podnaslov={R.zavrseniOpis} broj={zavrseni.length} />
          <ul className={mreza}>
            {zavrseni.map((p) => (
              <li key={p.slug} className="flex">
                <ProjekatKartica p={p} vrsta={vrsta} proizvodjac={vrsta === "montazne" ? inv.slug : undefined} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {inv.reference.length > 0 && (
        <section aria-labelledby="reference" className="flex flex-col gap-4 px-4 pt-8 md:gap-6 md:px-8 md:pt-12">
          <NaslovRubrike id="reference" naslov="Reference" podnaslov="Ranije izvedeni radovi, i za druge naručioce." broj={inv.reference.length} />
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] md:gap-5">
            {inv.reference.map((r) => (
              <ReferencaKartica key={r.naziv} r={r} />
            ))}
          </ul>
        </section>
      )}

      {/* kontakt prodaje */}
      <section id="kontakt" aria-labelledby="kontakt-naslov" className="scroll-mt-4 px-4 pt-8 md:px-8 md:pt-12">
        <div className="flex flex-col gap-4 bg-navy p-5 text-white md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex flex-col gap-1">
            <h2 id="kontakt-naslov" className="h-display m-0 text-[22px] md:text-[28px]"><T>Kontakt prodaje</T></h2>
            <p className="m-0 text-[15px] text-white/85">
              <TX>{inv.naziv}</TX> · <TX>{inv.sjediste}</TX> · <TF s="osnovan {g}." v={{ g: inv.osnovan }} />
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`tel:${inv.telefon.replace(/\s/g, "")}`} className="inline-flex min-h-12 items-center bg-white px-5 text-[15px] font-bold text-navy no-underline hover:bg-ice">
              {inv.telefon}
            </a>
            <a href={`mailto:${inv.email}`} className="inline-flex min-h-12 items-center border border-white px-5 text-[15px] text-white no-underline hover:bg-white/10">
              {inv.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/**
 * Kratki pregled investitora (stranica Novogradnja) ili proizvođača montažnih kuća (stranica Montažne kuće):
 * znak, naziv, broj projekata ili tipova kuća, veza na stranicu firme.
 */
export function InvestitoriTraka({ investitori, naslov = "Investitori" }: { investitori: Investitor[]; naslov?: string }) {
  const s = useNalog();
  // broj projekata: iz Alata za investitore povezane s firmom (kao na stranici investitora)
  const projektiOd = (i: Investitor) => (s && i.firmaId ? projektiFirme(s.baza, i.firmaId) : i.projekti);
  return (
    <section aria-labelledby="investitori" className="flex flex-col gap-3 px-4 pb-12 md:gap-4 md:px-8 md:pb-16">
      <h2 id="investitori" className="m-0 text-[14px] font-normal leading-[1.15] text-[#333333] md:text-[20px]"><T>{naslov}</T></h2>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {investitori.map((i) => {
          const svi = projektiOd(i);
          const akt = svi.filter((p) => !zavrsen(p)).length;
          return (
            <li key={i.slug}>
              <Link href={putanjaInvestitora(i)} className="flex items-center gap-3 border border-sky bg-white p-3 text-navy no-underline hover:border-navy">
                <span aria-hidden="true" className="h-display flex h-12 w-12 flex-none items-center justify-center bg-navy text-[17px] text-white">{i.inicijali}</span>
                <span className="flex min-w-0 flex-col">
                  <span className="h-display text-[16px]"><TX>{i.naziv}</TX></span>
                  <span className="text-[13px] text-muted">
                    {i.vrsta === "montazne" ? <TF s="{a} tipova kuća u ponudi" v={{ a: akt }} /> : <TF s="{a} aktuelnih, {z} završenih projekata" v={{ a: akt, z: svi.length - akt }} />}
                  </span>
                </span>
                <span aria-hidden="true" className="ml-auto text-[20px]">›</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
