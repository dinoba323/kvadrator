"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Photo } from "@/components/Photo";
import { T, TF, TX } from "@/components/T";
import { arhivirajRazgovor, dodijeliUpit, odgovoriURazgovoru, oznaciOdgovorenVani, oznaciProcitano, type Korisnik, type Razgovor } from "@/lib/auth/demo";
import { useNalog, type Stanje } from "@/lib/auth/useNalog";
import { dosegOglasa } from "@/lib/korisnici";
import { fmtTrajanje, fmtVrijeme, neprocitan, odgovoren, odOglasivaca, smijeDodjeljivati, strana, vidljivi, vrijemeOdgovora } from "@/lib/poruke";
import { useTr } from "@/lib/useTrziste";
import { Kartica, NaslovStranice, Poruka, Ucitavanje, btnMalo, btnSek, selectCls } from "./ui";

// ---------------------------------------------------------------------------------------------------------------
// Sitni dijelovi

/** Oznaka stanja upita za oglašivača: čeka odgovor (žuto) ili odgovoreno. */
export function StatusUpita({ r }: { r: Razgovor }) {
  const da = odgovoren(r);
  return (
    <span className={`inline-flex shrink-0 items-center px-2 py-0.5 text-[12px] font-bold uppercase tracking-wide ${da ? "bg-ice text-navy" : "bg-sun text-navy"}`}>
      <T>{da ? "Odgovoreno" : "Čeka odgovor"}</T>
    </span>
  );
}

/** Mala kartica oglasa na koji se odnosi razgovor. */
function OglasUpita({ r }: { r: Razgovor }) {
  return (
    <Link href={r.oglas.href} className="flex min-w-0 items-center gap-3 border border-sky bg-white p-2 pr-4 no-underline hover:border-navy">
      <span className="relative h-14 w-14 flex-none overflow-hidden bg-ice">{r.oglas.foto && <Photo k={r.oglas.foto} alt="" className="absolute inset-0" />}</span>
      <span className="min-w-0">
        <span className="block truncate font-bold">{r.oglas.naslov}</span>
        <span className="block truncate text-[14px] text-muted">
          {r.oglas.mjesto} · <TX>{r.oglas.cijena}</TX>
        </span>
      </span>
    </Link>
  );
}

const ime = (s: Stanje, id: string | null) => (id ? (s.baza.korisnici.find((k) => k.id === id)?.ime ?? "") : "");

/** Kako se druga strana zove u listi: kupcu oglašivač (firma ili ime), oglašivaču kupac. */
function drugaStrana(s: Stanje, k: Korisnik, r: Razgovor) {
  if (strana(r, k) === "oglasivac") return r.kupacId ? ime(s, r.kupacId) || r.kupacIme : r.kupacKontakt;
  return (r.firmaId && s.baza.firme.find((f) => f.id === r.firmaId)?.naziv) || ime(s, r.vlasnikId);
}

/** Kartica za neprijavljene posjetioce. */
function NijePrijavljen() {
  return (
    <div className="max-w-[560px] px-4 md:px-8">
      <Kartica naslov="Niste prijavljeni">
        <p className="m-0 text-[15px] text-muted">
          <T>Prijavite se da vidite poruke i odgovore oglašivača na vaše upite.</T>
        </p>
        <Link href="/prijava" className="btn-primary h-12 self-start px-8 text-base">
          <T>Prijava</T>
        </Link>
      </Kartica>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Razgovor (nit poruka s odgovorom)

/**
 * Jedan razgovor: oglas, poruke i polje za odgovor. Oglašivač vidi i stanje upita, dodjelu agentu
 * (vlasnik i administrator firme) i, za posjetioce bez naloga, kontakt i oznaku da se javio izvan Kvadratora.
 */
export function Nit({ s, k, r, nazad }: { s: Stanje; k: Korisnik; r: Razgovor; nazad?: () => void }) {
  const tj = useTr();
  const [tekst, setTekst] = useState("");
  const [greska, setGreska] = useState("");
  const moja = strana(r, k);
  const oglasivac = moja === "oglasivac";
  const brojPoruka = r.poruke.length;

  // otvoren razgovor je pročitan (i kad stigne nova poruka dok je otvoren)
  useEffect(() => {
    oznaciProcitano(r.id, k.id);
  }, [r.id, k.id, brojPoruka]);

  const tim = r.firmaId ? s.baza.korisnici.filter((x) => x.firmaId === r.firmaId && !x.blokiran) : [];
  const firma = r.firmaId ? s.baza.firme.find((f) => f.id === r.firmaId) : null;
  const kontaktLink = /@/.test(r.kupacKontakt) ? `mailto:${r.kupacKontakt}` : `tel:${r.kupacKontakt.replace(/\s/g, "")}`;
  const arhiviran = !!r.arhiviran?.[k.id];

  const potpis = (od: string | null) => {
    if (od === k.id) return tj("Vi");
    if (od === null) return r.kupacIme === "Posjetilac" ? tj("Posjetilac") : r.kupacIme;
    const n = ime(s, od);
    return odOglasivaca(r, od) && firma ? `${n} · ${firma.naziv}` : n;
  };

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {nazad && (
          <button type="button" onClick={nazad} className={`${btnMalo} md:hidden`}>
            ‹ <T>Sve poruke</T>
          </button>
        )}
        <OglasUpita r={r} />
        <span className="ml-auto flex flex-wrap items-center gap-2">
          {oglasivac && <StatusUpita r={r} />}
          <button type="button" className={btnMalo} onClick={() => arhivirajRazgovor(r.id, k.id, !arhiviran)}>
            <T>{arhiviran ? "Vrati iz arhive" : "Arhiviraj"}</T>
          </button>
        </span>
      </div>

      {oglasivac && (
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3 border-l-4 border-sky bg-ice/60 px-4 py-3 text-[15px]">
          <div>
            <div className="text-[13px] text-muted">
              <T>Upit od</T>
            </div>
            <div className="font-bold">{r.kupacId ? ime(s, r.kupacId) || r.kupacIme : <T>Posjetilac bez naloga</T>}</div>
            <a href={kontaktLink} className="text-[14px]">
              {r.kupacKontakt}
            </a>
          </div>
          {r.firmaId && smijeDodjeljivati(k) && tim.length > 1 ? (
            <label className="flex flex-col gap-1 text-[13px] text-muted">
              <T>Agent</T>
              <select className={selectCls} value={r.agentId ?? ""} onChange={(e) => dodijeliUpit(r.id, e.target.value || null)}>
                <option value="">{tj("Bez agenta")}</option>
                {tim.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.ime}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            r.agentId && (
              <div>
                <div className="text-[13px] text-muted">
                  <T>Agent</T>
                </div>
                <div>{ime(s, r.agentId)}</div>
              </div>
            )
          )}
          {!r.kupacId && (
            <label className="flex min-h-11 cursor-pointer items-center gap-2">
              <input type="checkbox" className="h-5 w-5 accent-navy" checked={odgovoren(r)} onChange={(e) => oznaciOdgovorenVani(r.id, e.target.checked)} />
              <T>Javio/la sam se telefonom ili e-mailom</T>
            </label>
          )}
        </div>
      )}

      <ol className="m-0 flex list-none flex-col gap-3 p-0" aria-label={tj("Poruke")}>
        {r.poruke.map((p) => {
          const ja = p.od === k.id;
          return (
            <li key={p.id} className={`flex max-w-[85%] flex-col gap-1 ${ja ? "items-end self-end" : "items-start"}`}>
              <span className="text-[13px] text-muted">
                {potpis(p.od)} · {fmtVrijeme(p.datum)}
              </span>
              <p className={`m-0 whitespace-pre-line px-4 py-2.5 text-[16px] leading-snug ${ja ? "bg-navy text-white" : "border border-sky bg-white text-navy"}`}>{p.tekst}</p>
            </li>
          );
        })}
      </ol>

      {oglasivac && !r.kupacId ? (
        <p className="m-0 bg-ice px-4 py-3 text-[15px]">
          <T>Posjetilac nema nalog na Kvadratoru, pa poruka do njega ne stiže ovdje. Javite mu se telefonom ili e-mailom i označite upit kao odgovoren.</T>
        </p>
      ) : (
        <form
          className="m-0 flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const rez = odgovoriURazgovoru(r.id, k.id, tekst);
            if (!rez.ok) return setGreska(rez.greska);
            setTekst("");
            setGreska("");
          }}
        >
          <label htmlFor={`odgovor-${r.id}`} className="text-sm font-bold">
            <T>{oglasivac ? "Odgovor kupcu" : "Vaša poruka"}</T>
          </label>
          <textarea
            id={`odgovor-${r.id}`}
            rows={3}
            value={tekst}
            onChange={(e) => setTekst(e.target.value)}
            onKeyDown={(e) => {
              // Ctrl/Cmd + Enter šalje
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) e.currentTarget.form?.requestSubmit();
            }}
            className="w-full resize-y border border-[#9fb6cc] bg-white px-3 py-2.5 text-base text-navy"
          />
          {greska && (
            <Poruka>
              <TX>{greska}</TX>
            </Poruka>
          )}
          <button type="submit" className="btn-primary h-12 self-start px-8 text-base" disabled={!tekst.trim()}>
            <T>Pošalji</T>
          </button>
        </form>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Stranica Poruke

type Filter = "sve" | "primljeni" | "poslani" | "arhiva";
const FILTERI: [Filter, string][] = [
  ["sve", "Sve"],
  ["primljeni", "Upiti za moje oglase"],
  ["poslani", "Moji upiti"],
  ["arhiva", "Arhiva"],
];

/** Stranica Poruke: lista razgovora lijevo, otvoren razgovor desno (na mobitelu jedno pa drugo). */
export function Poruke() {
  const s = useNalog();
  const tj = useTr();
  const router = useRouter();
  const izabranId = useSearchParams().get("r");
  const [filter, setFilter] = useState<Filter>("sve");

  if (!s) return <Ucitavanje />;
  const k = s.korisnik;
  if (!k)
    return (
      <>
        <NaslovStranice naslov="Poruke" />
        <NijePrijavljen />
      </>
    );

  const svi = vidljivi(s.baza, k);
  const imaPrimljene = svi.some((r) => strana(r, k) === "oglasivac");
  const lista = svi.filter((r) => {
    const arh = !!r.arhiviran?.[k.id];
    if (filter === "arhiva") return arh;
    if (arh) return false;
    if (filter === "primljeni") return strana(r, k) === "oglasivac";
    if (filter === "poslani") return strana(r, k) === "kupac";
    return true;
  });
  const izabran = svi.find((r) => r.id === izabranId) ?? null;
  const otvori = (id: string | null) => router.replace(id ? `/poruke?r=${id}` : "/poruke", { scroll: false });
  const firmaVidiSve = !!k.firmaId && dosegOglasa(k.sifra) === "firma";

  return (
    <>
      <NaslovStranice naslov="Poruke" opis="Upiti uz oglase i odgovori na jednom mjestu.">
        {imaPrimljene && (
          <Link href="/alati?tab=upiti" className={btnSek}>
            <T>{firmaVidiSve ? "Upiti firme po oglasima" : "Upiti po oglasima"}</T>
          </Link>
        )}
      </NaslovStranice>
      <div className="max-w-[1400px] px-4 md:px-8">
        <div className="grid gap-5 md:grid-cols-[minmax(280px,380px)_1fr]">
          <section aria-label={tj("Razgovori")} className={`${izabran ? "hidden md:flex" : "flex"} min-w-0 flex-col gap-3`}>
            <div role="group" aria-label={tj("Prikaz")} className="flex flex-wrap gap-1.5">
              {FILTERI.filter(([id]) => imaPrimljene || id !== "primljeni").map(([id, naziv]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                  className={`border px-3 py-1.5 text-[14px] ${filter === id ? "border-navy bg-navy text-white" : "border-sky bg-white text-navy hover:border-navy"}`}
                >
                  <TX>{naziv}</TX>
                </button>
              ))}
            </div>
            {lista.length === 0 ? (
              <p className="m-0 border border-sky bg-white p-5 text-[15px] text-muted">
                <T>{filter === "arhiva" ? "Arhiva je prazna." : "Još nemate poruka. Upit oglašivaču pošaljete s forme na stranici oglasa."}</T>
              </p>
            ) : (
              <ul className="m-0 flex list-none flex-col border border-sky bg-white p-0">
                {lista.map((r) => {
                  const novo = neprocitan(r, k);
                  const zadnja = r.poruke[r.poruke.length - 1];
                  return (
                    <li key={r.id} className="border-b border-line-soft last:border-b-0">
                      <button
                        type="button"
                        aria-current={izabran?.id === r.id ? "true" : undefined}
                        onClick={() => otvori(r.id)}
                        className={`flex w-full flex-col gap-1 border-0 px-4 py-3 text-left text-navy ${izabran?.id === r.id ? "bg-ice" : "bg-white hover:bg-ice/60"}`}
                      >
                        <span className="flex items-center gap-2">
                          {novo && <span className="h-2.5 w-2.5 flex-none bg-[#3399cc]" aria-label={tj("Nepročitano")} />}
                          <span className={`min-w-0 flex-1 truncate ${novo ? "font-bold" : ""}`}>{drugaStrana(s, k, r)}</span>
                          <span className="flex-none text-[13px] text-muted">{zadnja ? fmtVrijeme(zadnja.datum) : ""}</span>
                        </span>
                        <span className="truncate text-[14px] font-bold">{r.oglas.naslov}</span>
                        <span className="flex items-center gap-2">
                          <span className="min-w-0 flex-1 truncate text-[14px] text-muted">
                            {zadnja?.od === k.id ? `${tj("Vi")}: ` : ""}
                            {zadnja?.tekst}
                          </span>
                          {strana(r, k) === "oglasivac" && <StatusUpita r={r} />}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
          <section aria-label={tj("Razgovor")} className={`${izabran ? "block" : "hidden md:block"} min-w-0 border border-sky bg-white p-4 md:p-6`}>
            {izabran ? (
              <Nit s={s} k={k} r={izabran} nazad={() => otvori(null)} />
            ) : (
              <p className="m-0 text-[15px] text-muted">
                <T>Izaberite razgovor s lijeve strane.</T>
              </p>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------------------------------------------
// Alati → Upiti: upiti sortirani uz oglase, sa stanjem odgovora

type FilterUpita = "sve" | "ceka" | "odgovoreni";

function Stat({ naslov, vrijednost }: { naslov: string; vrijednost: string }) {
  return (
    <div className="flex flex-col gap-0.5 border border-sky bg-white px-4 py-3">
      <span className="text-[13px] text-muted">
        <TX>{naslov}</TX>
      </span>
      <span className="h-display text-[24px] leading-tight">
        <TX>{vrijednost}</TX>
      </span>
    </div>
  );
}

/**
 * Upiti koje je primio oglašivač (sam ili njegova firma), grupisani po oglasu: koliko ih je, koji čekaju
 * odgovor, kome su dodijeljeni. Klik na upit otvara razgovor ispod, s odgovorom i dodjelom agentu.
 */
export function UpitiTab({ s, k }: { s: Stanje; k: Korisnik }) {
  const tj = useTr();
  const [filter, setFilter] = useState<FilterUpita>("sve");
  const [agent, setAgent] = useState("");
  const [otvoren, setOtvoren] = useState<string | null>(null);

  const primljeni = vidljivi(s.baza, k).filter((r) => strana(r, k) === "oglasivac");
  const ceka = primljeni.filter((r) => !odgovoren(r));
  const vremena = primljeni.map(vrijemeOdgovora).filter((x): x is number => x !== null);
  const prosjek = vremena.length ? fmtTrajanje(vremena.reduce((a, b) => a + b, 0) / vremena.length) : "–";
  const tim = k.firmaId && dosegOglasa(k.sifra) === "firma" ? s.baza.korisnici.filter((x) => x.firmaId === k.firmaId && !x.blokiran) : [];

  const prikaz = primljeni.filter(
    (r) =>
      (filter === "sve" || (filter === "ceka" ? !odgovoren(r) : odgovoren(r))) &&
      (!agent || (agent === "-" ? !r.agentId : r.agentId === agent)),
  );
  // grupe po oglasu, redom kao najnoviji upit; unutar grupe prvo oni koji čekaju odgovor
  const grupe = new Map<string, Razgovor[]>();
  for (const r of prikaz) grupe.set(r.oglas.slug, [...(grupe.get(r.oglas.slug) ?? []), r]);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat naslov="Upita ukupno" vrijednost={String(primljeni.length)} />
        <Stat naslov="Čeka odgovor" vrijednost={String(ceka.length)} />
        <Stat naslov="Odgovoreno" vrijednost={String(primljeni.length - ceka.length)} />
        <Stat naslov="Prosječno do odgovora" vrijednost={prosjek} />
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div role="group" aria-label={tj("Stanje upita")} className="flex flex-wrap gap-1.5">
          {(
            [
              ["sve", "Svi upiti"],
              ["ceka", "Čekaju odgovor"],
              ["odgovoreni", "Odgovoreni"],
            ] as [FilterUpita, string][]
          ).map(([id, naziv]) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`min-h-11 border px-4 text-[15px] ${filter === id ? "border-navy bg-navy text-white" : "border-sky bg-white text-navy hover:border-navy"}`}
            >
              <TX>{naziv}</TX>
              {id === "ceka" && ceka.length > 0 && ` (${ceka.length})`}
            </button>
          ))}
        </div>
        {tim.length > 1 && (
          <label className="flex flex-col gap-1 text-[13px] text-muted">
            <T>Agent</T>
            <select className={selectCls} value={agent} onChange={(e) => setAgent(e.target.value)}>
              <option value="">{tj("Svi agenti")}</option>
              <option value="-">{tj("Bez agenta")}</option>
              {tim.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.ime}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {grupe.size === 0 ? (
        <Kartica>
          <p className="m-0 text-[15px] text-muted">
            <T>{primljeni.length ? "Nema upita za izabrani prikaz." : "Još nema upita. Kad kupac pošalje poruku s oglasa, upit se ovdje pojavi uz taj oglas."}</T>
          </p>
        </Kartica>
      ) : (
        [...grupe.values()].map((lista) => {
          const r0 = lista[0];
          const cekaU = lista.filter((r) => !odgovoren(r)).length;
          const redom = [...lista].sort((a, b) => Number(odgovoren(a)) - Number(odgovoren(b)));
          return (
            <section key={r0.oglas.slug} className="flex flex-col border border-sky bg-white">
              <div className="flex flex-wrap items-center gap-3 border-b border-sky bg-band p-3 md:px-5">
                <OglasUpita r={r0} />
                <span className="text-[15px]">
                  <TF s="Upita: {a}" v={{ a: String(lista.length) }} />
                  {cekaU > 0 && (
                    <>
                      {" · "}
                      <strong>
                        <TF s="Čeka odgovor: {a}" v={{ a: String(cekaU) }} />
                      </strong>
                    </>
                  )}
                </span>
              </div>
              <ul className="m-0 flex list-none flex-col p-0">
                {redom.map((r) => {
                  const zadnja = r.poruke[r.poruke.length - 1];
                  const je = otvoren === r.id;
                  return (
                    <li key={r.id} className="border-b border-line-soft last:border-b-0">
                      <button
                        type="button"
                        aria-expanded={je}
                        onClick={() => setOtvoren(je ? null : r.id)}
                        className={`grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-0 px-3 py-3 text-left text-navy md:grid-cols-[200px_1fr_140px_auto] md:px-5 ${je ? "bg-ice" : "bg-white hover:bg-ice/60"}`}
                      >
                        <span className={`truncate ${neprocitan(r, k) ? "font-bold" : ""}`}>{drugaStrana(s, k, r)}</span>
                        <span className="col-span-2 row-start-2 truncate text-[14px] text-muted md:col-span-1 md:row-start-auto">{zadnja?.tekst}</span>
                        <span className="hidden truncate text-[14px] text-muted md:block">{r.agentId ? ime(s, r.agentId) : r.firmaId ? tj("Bez agenta") : ""}</span>
                        <span className="col-start-2 row-start-1 flex items-center gap-2 md:col-start-auto md:row-start-auto">
                          <span className="text-[13px] text-muted">{zadnja ? fmtVrijeme(zadnja.datum) : ""}</span>
                          <StatusUpita r={r} />
                        </span>
                      </button>
                      {je && (
                        <div className="border-t border-line-soft bg-white p-4 md:p-6">
                          <Nit s={s} k={k} r={r} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}

/** Broj upita koji čekaju odgovor (za oznaku na kartici Upiti u alatima). */
export const upitaNaCekanju = (s: Stanje, k: Korisnik) => vidljivi(s.baza, k).filter((r) => strana(r, k) === "oglasivac" && !odgovoren(r)).length;
