"use client";

import Link from "next/link";
import { useState } from "react";
import { dodijeliKredite, postaviBlokadu, postaviOglas, postaviPaket, postaviTip, resetujDemo, stanjeKredita, type Korisnik } from "@/lib/auth/demo";
import { fmtKrediti, novcanik, VRSTE_TRANSAKCIJA } from "@/lib/krediti";
import { useNalog, type Stanje } from "@/lib/auth/useNalog";
import { GRUPE, imaPanel, INTERNE, jeInterni, nazivTipa, PAKETI, PAKETI_REDOM, rastavi, SVE_SIFRE, type Paket, type Sifra } from "@/lib/korisnici";
import { Brava, DemoNapomena, Kartica, NaslovStranice, Poruka, Ucitavanje, btnMalo, btnSek, selectCls } from "./ui";

import { T, TX } from "@/components/T";
import type { UzivoIzvor } from "@/lib/javneProdaje";
import { PanelJavneProdaje } from "./PanelJavneProdaje";
import { useTr } from "@/lib/useTrziste";
type Tab = "korisnici" | "firme" | "oglasi" | "krediti" | "javne";

/**
 * Interni kontrolni panel Kvadratora: korisnici (tip, firma, blokada), firme (paket) i moderacija oglasa.
 * Šta ko smije određuje `pravaPanela` u lib/korisnici.ts (Demonstrator samo gleda).
 * U demo verziji provjera je samo u pregledniku; prava verzija provjerava prava na serveru.
 */
export function Panel({ uzivo }: { /** stanje i arhiva konektora javnih prodaja koji rade uživo */ uzivo?: UzivoIzvor[] }) {
  const tj = useTr();
  const s = useNalog();
  const [tab, setTab] = useState<Tab>("korisnici");
  if (!s) return <Ucitavanje />;
  const k = s.korisnik;
  if (!k || !imaPanel(k.sifra))
    return (
      <>
        <NaslovStranice naslov="Kontrolni panel" opis="Interni dio Kvadratora." />
        <div className="max-w-[560px] px-4 md:px-8">
          <Kartica naslov="Nemate pristup">
            <p className="m-0 flex items-center gap-2 text-[15px] text-muted">
              <Brava /> Kontrolni panel je dostupan samo internim korisnicima Kvadratora.
            </p>
            <Link href={k ? "/moj-profil" : "/prijava"} className="btn-primary h-[52px] self-start px-8 text-base">
              <TX>{k ? "Moj profil" : "Prijava"}</TX>
            </Link>
          </Kartica>
        </div>
      </>
    );

  const tabovi: [Tab, string][] = [
    ["korisnici", `Korisnici (${s.baza.korisnici.length})`],
    ["firme", `Firme (${s.baza.firme.length})`],
    ["oglasi", `Oglasi (${s.baza.oglasi.length})`],
    ["krediti", "Krediti"],
    ["javne", "Javne prodaje"],
  ];
  return (
    <>
      <NaslovStranice naslov="Kontrolni panel" opis={`${INTERNE[k.sifra as keyof typeof INTERNE]} · ${k.ime}`}>
        <Link href="/moj-profil" className={btnSek}>
          <T>Moj profil</T>
        </Link>
        {imaPanel(k.sifra, "interni") && (
          <button type="button" className={btnSek} onClick={() => confirm(tj("Vratiti sve demo podatke na početno stanje? Novi nalozi i izmjene će biti obrisani.")) && resetujDemo()}>
            <T>Resetuj demo podatke</T>
          </button>
        )}
      </NaslovStranice>
      <div className="max-w-[1400px] px-4 md:px-8">
        {!imaPanel(k.sifra, "moderacija") && !imaPanel(k.sifra, "blokiranje") && (
          <div className="mb-4">
            <Poruka tip="info"><T>Imate pristup samo za pregled. Izmjene nisu dostupne.</T></Poruka>
          </div>
        )}
        <nav aria-label={tj("Dijelovi panela")} className="mb-5 flex gap-1 overflow-x-auto border-b border-sky [scrollbar-width:none]">
          {tabovi.map(([id, naziv]) => (
            <button
              key={id}
              type="button"
              aria-current={tab === id ? "page" : undefined}
              onClick={() => setTab(id)}
              className={`-mb-px min-h-11 shrink-0 border-0 border-b-[3px] bg-transparent px-4 text-[15px] ${tab === id ? "border-navy font-bold text-navy" : "border-transparent text-muted hover:text-navy"}`}
            >
              <TX>{naziv}</TX>
            </button>
          ))}
        </nav>
        {tab === "korisnici" && <Korisnici s={s} ja={k} />}
        {tab === "firme" && <Firme s={s} ja={k} />}
        {tab === "oglasi" && <OglasiPanel s={s} ja={k} />}
        {tab === "krediti" && <KreditiPanel s={s} ja={k} />}
        {tab === "javne" && <PanelJavneProdaje uzivo={uzivo} />}
        <div className="mt-5">
          <DemoNapomena><T>Demo: izmjene se čuvaju samo u ovom pregledniku. U pravoj verziji panel radi nad bazom i bilježi ko je šta promijenio.</T></DemoNapomena>
        </div>
      </div>
    </>
  );
}

const th = "border-b border-sky px-3 py-2.5 text-left text-[13px] font-bold uppercase tracking-wide text-muted";
const td = "border-b border-line-soft px-3 py-2.5 align-middle text-[14px]";

function Korisnici({ s, ja }: { s: Stanje; ja: Korisnik }) {
  const tj = useTr();
  const [trazi, setTrazi] = useState("");
  const q = trazi.trim().toLowerCase();
  const firme = new Map(s.baza.firme.map((f) => [f.id, f]));
  const lista = s.baza.korisnici.filter((k) => !q || [k.ime, k.email, nazivTipa(k.sifra), firme.get(k.firmaId ?? "")?.naziv ?? ""].some((x) => x.toLowerCase().includes(q)));
  return (
    <Kartica>
      <label htmlFor="panel-trazi" className="sr-only">
        <T>Pretraga korisnika</T>
      </label>
      <input
        id="panel-trazi"
        type="search"
        placeholder={tj("Pretraga: ime, email, tip, firma…")}
        value={trazi}
        onChange={(e) => setTrazi(e.target.value)}
        className="field max-w-[420px] px-3"
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse">
          <thead>
            <tr>
              <th className={th}><T>Korisnik</T></th>
              <th className={th}><T>Tip korisnika</T></th>
              <th className={th}><T>Firma</T></th>
              <th className={th}><T>Status</T></th>
              <th className={th}>
                <span className="sr-only"><T>Radnje</T></span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lista.map((k) => (
              <RedKorisnika key={k.id} s={s} k={k} ja={ja} />
            ))}
          </tbody>
        </table>
      </div>
    </Kartica>
  );
}

function RedKorisnika({ s, k, ja }: { s: Stanje; k: Korisnik; ja: Korisnik }) {
  const tj = useTr();
  const [sifra, setSifra] = useState<Sifra>(k.sifra);
  const [firmaId, setFirmaId] = useState<string>(k.firmaId ?? "");
  const [greska, setGreska] = useState("");
  // interne naloge (i dodjelu internih uloga) mijenja samo super administrator; sebi niko ne mijenja tip
  const smijeTip = imaPanel(ja.sifra, "tipIPaket") && k.id !== ja.id && (!jeInterni(k.sifra) || imaPanel(ja.sifra, "interni"));
  const smijeBlok = imaPanel(ja.sifra, "blokiranje") && k.id !== ja.id && (!jeInterni(k.sifra) || imaPanel(ja.sifra, "interni"));
  const ponuda = SVE_SIFRE.filter((x) => !jeInterni(x) || imaPanel(ja.sifra, "interni"));
  const t = rastavi(sifra);
  const trebaFirmu = t !== null || sifra === "K_PRO_0";
  const firmeZaTip = s.baza.firme.filter((f) => (t ? f.grupa === t.grupa : f.grupa === null));
  const promijenjeno = sifra !== k.sifra || (trebaFirmu && firmaId !== (k.firmaId ?? ""));
  const firma = s.baza.firme.find((f) => f.id === k.firmaId);

  return (
    <tr className={k.blokiran ? "bg-[#fdf0ee]" : undefined}>
      <td className={td}>
        <span className="block font-bold"><TX>{k.ime}</TX></span>
        <span className="block text-[13px] text-muted">
          {k.email}
          {k.provider !== "email" && ` · ${k.provider === "google" ? "Google" : "Facebook"}`}
        </span>
      </td>
      <td className={td}>
        {smijeTip ? (
          <>
            <label htmlFor={`tip-${k.id}`} className="sr-only">
              Tip korisnika za {k.ime}
            </label>
            <select
              id={`tip-${k.id}`}
              className={`${selectCls} max-w-[300px]`}
              // vrijednost opcije je redni broj, da se interna šifra ne pojavi ni u kodu stranice
              value={SVE_SIFRE.indexOf(sifra)}
              onChange={(e) => {
                const n = SVE_SIFRE[Number(e.target.value)];
                setSifra(n);
                setGreska("");
                const nt = rastavi(n);
                const prva = s.baza.firme.find((f) => (nt ? f.grupa === nt.grupa : f.grupa === null));
                if (nt || n === "K_PRO_0") setFirmaId(s.baza.firme.find((f) => f.id === firmaId && (nt ? f.grupa === nt.grupa : f.grupa === null))?.id ?? prva?.id ?? "");
              }}
            >
              {ponuda.map((x) => (
                <option key={x} value={SVE_SIFRE.indexOf(x)}>
                  {tj(String(nazivTipa(x)))}
                </option>
              ))}
            </select>
          </>
        ) : (
          <span><TX>{nazivTipa(k.sifra)}</TX></span>
        )}
      </td>
      <td className={td}>
        {smijeTip && trebaFirmu ? (
          <>
            <label htmlFor={`firma-${k.id}`} className="sr-only">
              Firma za {k.ime}
            </label>
            <select id={`firma-${k.id}`} className={`${selectCls} max-w-[240px]`} value={firmaId} onChange={(e) => setFirmaId(e.target.value)}>
              {firmeZaTip.length === 0 && <option value="">{tj("Nema firme te vrste")}</option>}
              {firmeZaTip.map((f) => (
                <option key={f.id} value={f.id}>
                  {tj(String(f.naziv))}
                </option>
              ))}
            </select>
          </>
        ) : (
          <span>{trebaFirmu ? (firma?.naziv ?? "—") : "—"}</span>
        )}
        {greska && <span className="mt-1 block text-[13px] text-[#8e2a1f]"><TX>{greska}</TX></span>}
      </td>
      <td className={td}>{k.blokiran ? <span className="font-bold text-[#8e2a1f]"><T>Blokiran</T></span> : "Aktivan"}</td>
      <td className={`${td} whitespace-nowrap text-right`}>
        <span className="inline-flex gap-2">
          {smijeTip && promijenjeno && (
            <button
              type="button"
              className="btn-primary min-h-9 px-3 text-[14px] font-normal"
              onClick={() => {
                const r = postaviTip(k.id, sifra, trebaFirmu ? firmaId : null);
                setGreska(r.ok ? "" : r.greska);
              }}
            >
              <T>Sačuvaj</T>
            </button>
          )}
          {smijeBlok && (
            <button type="button" className={btnMalo} onClick={() => postaviBlokadu(k.id, !k.blokiran)}>
              <TX>{k.blokiran ? "Deblokiraj" : "Blokiraj"}</TX>
            </button>
          )}
        </span>
      </td>
    </tr>
  );
}

function Firme({ s, ja }: { s: Stanje; ja: Korisnik }) {
  const tj = useTr();
  const smije = imaPanel(ja.sifra, "tipIPaket");
  return (
    <Kartica>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse">
          <thead>
            <tr>
              <th className={th}><T>Firma</T></th>
              <th className={th}><T>Vrsta</T></th>
              <th className={th}><T>Članova</T></th>
              <th className={th}><T>Aktivnih oglasa</T></th>
              <th className={th}><T>Paket</T></th>
            </tr>
          </thead>
          <tbody>
            {s.baza.firme.map((f) => {
              const clanova = s.baza.korisnici.filter((k) => k.firmaId === f.id).length;
              const oglasa = s.baza.oglasi.filter((o) => o.firmaId === f.id && o.aktivan).length;
              return (
                <tr key={f.id}>
                  <td className={td}>
                    <span className="block font-bold"><TX>{f.naziv}</TX></span>
                    <span className="block text-[13px] text-muted">
                      JIB {f.jib}
                      {f.adresa && ` · ${f.adresa}`}
                    </span>
                  </td>
                  <td className={td}><TX>{f.grupa ? GRUPE[f.grupa].naziv : "Pravno lice (jedan korisnik)"}</TX></td>
                  <td className={td}><TX>{clanova}</TX></td>
                  <td className={td}><TX>{oglasa}</TX></td>
                  <td className={td}>
                    {f.grupa === null ? (
                      <span className="text-muted">Bez paketa (do 10 oglasa)</span>
                    ) : smije ? (
                      <>
                        <label htmlFor={`paket-${f.id}`} className="sr-only">
                          Paket za {f.naziv}
                        </label>
                        <select id={`paket-${f.id}`} className={selectCls} value={f.paket} onChange={(e) => postaviPaket(f.id, e.target.value as Paket)}>
                          {PAKETI_REDOM.map((p) => (
                            <option key={p} value={p}>
                              {tj(String(PAKETI[p].naziv))}
                            </option>
                          ))}
                        </select>
                      </>
                    ) : (
                      PAKETI[f.paket].naziv
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Kartica>
  );
}

function OglasiPanel({ s, ja }: { s: Stanje; ja: Korisnik }) {
  const smije = imaPanel(ja.sifra, "moderacija");
  const imena = new Map(s.baza.korisnici.map((k) => [k.id, k.ime]));
  const firme = new Map(s.baza.firme.map((f) => [f.id, f.naziv]));
  return (
    <Kartica>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse">
          <thead>
            <tr>
              <th className={th}><T>Oglas</T></th>
              <th className={th}><T>Oglašivač</T></th>
              <th className={th}><T>Status</T></th>
              <th className={th}>
                <span className="sr-only"><T>Radnje</T></span>
              </th>
            </tr>
          </thead>
          <tbody>
            {s.baza.oglasi.map((o) => (
              <tr key={o.id} className={o.sakriven ? "bg-[#fdf0ee]" : undefined}>
                <td className={td}>
                  <span className="block font-bold"><TX>{o.naslov}</TX></span>
                  <span className="block text-[13px] text-muted">
                    {o.mjesto} · {o.cijena}
                  </span>
                </td>
                <td className={td}>
                  {imena.get(o.korisnikId) ?? "?"}
                  {o.firmaId && <span className="block text-[13px] text-muted"><TX>{firme.get(o.firmaId)}</TX></span>}
                </td>
                <td className={td}>{o.sakriven ? <span className="font-bold text-[#8e2a1f]"><T>Sakriven</T></span> : o.aktivan ? "Aktivan" : "Neaktivan"}</td>
                <td className={`${td} text-right`}>
                  {smije && (
                    <button type="button" className={btnMalo} onClick={() => postaviOglas(o.id, { sakriven: !o.sakriven })}>
                      <TX>{o.sakriven ? "Prikaži" : "Sakrij"}</TX>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Kartica>
  );
}

/** Novčanici kredita (firme s timom i pojedinačni korisnici), dodjela i oduzimanje kredita. */
function KreditiPanel({ s, ja }: { s: Stanje; ja: Korisnik }) {
  const tj = useTr();
  const smije = imaPanel(ja.sifra, "tipIPaket");
  const [poruka, setPoruka] = useState<{ tip: "greska" | "uspjeh"; t: string } | null>(null);
  // jedan red po novčaniku: firma s timom ili korisnik bez tima
  const novcanici = new Map<string, string>();
  for (const k of s.baza.korisnici) {
    if (jeInterni(k.sifra)) continue;
    const ko = novcanik(k);
    if (!novcanici.has(ko)) novcanici.set(ko, ko === k.id ? `${k.ime} · ${nazivTipa(k.sifra)}` : (s.baza.firme.find((f) => f.id === ko)?.naziv ?? ko));
  }
  const redovi = [...novcanici].sort((a, b) => stanjeKredita(s.baza, b[0]) - stanjeKredita(s.baza, a[0]) || a[1].localeCompare(b[1], "bs"));
  const zadnje = (s.baza.transakcije ?? []).slice(0, 15);
  return (
    <div className="flex flex-col gap-5">
      {smije && (
        <Kartica naslov="Dodjela kredita">
          <form
            className="grid gap-3 md:grid-cols-[2fr_1fr_2fr_auto] md:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const iznos = Math.round(Number(f.get("iznos")));
              const r = dodijeliKredite(String(f.get("ko")), ja.id, iznos, String(f.get("opis") ?? ""));
              setPoruka(r.ok ? { tip: "uspjeh", t: `${iznos > 0 ? "Dodano" : "Oduzeto"}: ${fmtKrediti(Math.abs(iznos))}.` } : { tip: "greska", t: r.greska });
              if (r.ok) e.currentTarget.reset();
            }}
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="kp-ko" className="text-sm font-bold">
                <T>Novčanik</T>
              </label>
              <select id="kp-ko" name="ko" className={`${selectCls} h-[52px]`}>
                {redovi.map(([ko, naziv]) => (
                  <option key={ko} value={ko}>
                    {tj(String(naziv))}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="kp-iznos" className="text-sm font-bold">
                <T>Krediti (minus oduzima)</T>
              </label>
              <input id="kp-iznos" name="iznos" type="number" step={1} required className="field px-3" placeholder="50" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="kp-opis" className="text-sm font-bold">
                <T>Razlog</T>
              </label>
              <input id="kp-opis" name="opis" className="field px-3" placeholder={tj("npr. Promocija, povrat za izdvajanje")} />
            </div>
            <button type="submit" className="btn-primary h-[52px] px-6 text-base">
              <T>Sačuvaj</T>
            </button>
          </form>
          {poruka && <Poruka tip={poruka.tip}><TX>{poruka.t}</TX></Poruka>}
        </Kartica>
      )}
      <div className="grid items-start gap-5 md:grid-cols-2">
        <Kartica naslov="Stanje po novčaniku">
          <table className="w-full border-collapse">
            <tbody>
              {redovi.map(([ko, naziv]) => (
                <tr key={ko}>
                  <td className={td}><TX>{naziv}</TX></td>
                  <td className={`${td} text-right font-bold tabular-nums`}>{fmtKrediti(stanjeKredita(s.baza, ko))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Kartica>
        <Kartica naslov="Zadnje transakcije">
          {zadnje.length === 0 ? (
            <p className="m-0 text-muted"><T>Još nema transakcija.</T></p>
          ) : (
            <table className="w-full border-collapse">
              <tbody>
                {zadnje.map((x) => (
                  <tr key={x.id}>
                    <td className={td}>
                      <span className="block font-bold">{novcanici.get(x.ko) ?? x.ko}</span>
                      <span className="block text-[13px] text-muted">
                        {VRSTE_TRANSAKCIJA[x.vrsta]} · {x.opis}
                      </span>
                    </td>
                    <td className={`${td} whitespace-nowrap text-right font-bold tabular-nums ${x.iznos > 0 ? "text-[#1e5e3a]" : "text-[#8e2a1f]"}`}>
                      {x.iznos > 0 ? "+" : "−"}
                      {fmtKrediti(Math.abs(x.iznos))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Kartica>
      </div>
    </div>
  );
}
